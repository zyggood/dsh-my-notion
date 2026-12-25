/**
 * SQLite (`node:sqlite`) storage layer + SHA-256 deduplicated asset store.
 *
 * Uses WAL mode, foreign keys, synchronous=NORMAL, and FTS5 (`unicode61`) with
 * CJK `LIKE` substring fallback so Chinese queries without spaces work reliably.
 *
 * @module dsh-my-notion/lib/store
 */

import { createHash, randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

import { emptyDoc, extractFirstImageUrl, extractPageLinks, extractPlainText, welcomeDoc } from './content.js'
import {
  buildDatabaseTemplate,
  buildDefaultViewConfig,
  derivePropertyStorage,
  normalizeProperties,
  normalizeViewConfig,
  queryDatabaseRows,
  VALID_VIEW_TYPES,
} from './db-query.js'

/** Maximum upload size per image asset: 10 MiB. */
export const MAX_ASSET_BYTES = 10 * 1024 * 1024

/** Allowed MIME types mapped to safe canonical extensions. */
export const ALLOWED_ASSET_MIMES = Object.freeze({
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
})

/** Reverse extension -> MIME lookup for serving assets. */
export const EXT_TO_MIME = Object.freeze({
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
})

/** Strict SHA-256 asset ID pattern (prevents path traversal). */
export const ASSET_ID_RE = /^[a-f0-9]{64}\.(png|jpg|jpeg|webp|gif|svg)$/

/**
 * Normalize a raw MIME string (stripping parameters such as `; charset=utf-8`).
 * @param {unknown} raw
 * @returns {string}
 */
export function normalizeMime(raw) {
  if (typeof raw !== 'string') return ''
  return raw.split(';')[0].trim().toLowerCase()
}

/**
 * Map a SQLite space row into a clean API object.
 * @param {any} row
 */
function mapSpace(row) {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    sortOrder: row.sort_order,
    boundWorkspacePath: row.bound_workspace_path ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

/**
 * Map a SQLite page metadata row (no body JSON) into a clean API object.
 * @param {any} row
 */
function mapPageMeta(row) {
  const kind = row.kind || 'page'
  return {
    id: row.id,
    spaceId: row.space_id,
    parentId: row.parent_id ?? null,
    sortOrder: row.sort_order,
    title: row.title,
    icon: row.icon ?? null,
    cover: row.cover ?? null,
    isFavorite: Boolean(row.is_favorite),
    isFullWidth: Boolean(row.is_full_width),
    isTrashed: Boolean(row.is_trashed),
    trashedAt: row.trashed_at ?? null,
    kind,
    databaseId: row.database_id ?? null,
    sessionId: row.session_id ?? null,
    ...(kind === 'database' ? { isInline: Boolean(row.is_inline) } : {}),
    ...(row.hosted_database_id ? { ownedDatabaseId: row.hosted_database_id } : {}),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

/**
 * Map a SQLite `database_views` row into a `DatabaseViewSpec`.
 * @param {any} row
 * @param {any[]} properties
 */
function mapDatabaseView(row, properties = []) {
  let parsed = {}
  try {
    parsed = JSON.parse(row.config_json)
  } catch {
    parsed = {}
  }
  const config = normalizeViewConfig(parsed, buildDefaultViewConfig(properties, row.type))
  return {
    id: row.id,
    databaseId: row.database_id,
    name: row.name,
    type: row.type,
    sortOrder: row.sort_order,
    isLinked: Boolean(row.is_linked),
    config,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

/**
 * Map a SQLite `databases` row (+ view rows) into a `DatabaseSchema`.
 * @param {any} row
 * @param {any[]} viewRows
 */
function mapDatabaseSchema(row, viewRows = []) {
  let properties = []
  try {
    const parsed = JSON.parse(row.properties_json)
    if (Array.isArray(parsed)) properties = parsed
  } catch {
    properties = []
  }
  const views = viewRows.map(v => mapDatabaseView(v, properties))
  return {
    id: row.id,
    spaceId: row.space_id,
    pageId: row.page_id,
    title: row.title,
    icon: row.icon ?? null,
    description: row.description ?? '',
    isInline: Boolean(row.is_inline),
    properties,
    views,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

/**
 * Fast first-image extraction avoiding JSON.parse for text-only rows.
 * @param {string | null | undefined} contentJsonStr
 * @returns {string | null}
 */
function fastFirstImageUrl(contentJsonStr) {
  if (typeof contentJsonStr !== 'string' || !contentJsonStr.includes('"image"')) {
    return null
  }
  return extractFirstImageUrl(contentJsonStr)
}

/**
 * Map a full SQLite page row including parsed `contentJson` and `plainText`.
 * @param {any} row
 */
function mapPageFull(row) {
  let contentJson
  try {
    contentJson = JSON.parse(row.content_json)
  } catch {
    contentJson = emptyDoc()
  }
  return {
    ...mapPageMeta(row),
    contentJson,
    plainText: row.plain_text ?? '',
  }
}

/**
 * Build a safe FTS5 MATCH expression from user input.
 * Splits whitespace-delimited tokens, strips quotes/operators, quotes each term
 * with a prefix wildcard so partial typing matches quickly.
 *
 * @param {string} rawQuery
 * @returns {string | null}
 */
function buildFtsQuery(rawQuery) {
  const cleaned = rawQuery.replace(/["'()*^:]/g, ' ').trim()
  if (!cleaned) return null
  const tokens = cleaned.split(/\s+/).filter(Boolean).slice(0, 8)
  if (tokens.length === 0) return null
  return tokens.map(t => `"${t}"*`).join(' ')
}

/**
 * Escape SQLite LIKE wildcards (`\`, `%`, `_`).
 * @param {string} input
 * @returns {string}
 */
function escapeLike(input) {
  return input.replace(/[\\%_]/g, '\\$&')
}

/**
 * Build a plain-text excerpt and highlighted segments around the first match.
 * @param {string} title
 * @param {string} plainText
 * @param {string} query
 */
function buildSnippet(title, plainText, query) {
  const q = query.trim()
  const lowerQ = q.toLowerCase()
  const normalizedBody = plainText.replace(/\s+/g, ' ').trim()
  const lowerBody = normalizedBody.toLowerCase()
  const lowerTitle = title.toLowerCase()

  const titleMatchIdx = lowerQ ? lowerTitle.indexOf(lowerQ) : -1
  const bodyMatchIdx = lowerQ ? lowerBody.indexOf(lowerQ) : -1

  let source = normalizedBody
  let matchIdx = bodyMatchIdx
  let matchField = 'body'

  if (bodyMatchIdx === -1 && titleMatchIdx >= 0) {
    source = normalizedBody || title
    matchField = 'title'
    matchIdx = -1
  }

  let excerpt = source
  if (matchIdx >= 0 && source.length > 140) {
    const start = Math.max(0, matchIdx - 48)
    const end = Math.min(source.length, matchIdx + q.length + 72)
    excerpt = (start > 0 ? '…' : '') + source.slice(start, end) + (end < source.length ? '…' : '')
  } else if (source.length > 140) {
    excerpt = source.slice(0, 140) + '…'
  }

  const segments = splitHighlights(excerpt, q)
  const titleSegments = splitHighlights(title, q)

  return {
    snippet: excerpt,
    matchField,
    titleSegments,
    snippetSegments: segments,
  }
}

/**
 * Split text into plain / match segments (case-insensitive) for safe rendering.
 * @param {string} text
 * @param {string} query
 * @returns {{ text: string, match: boolean }[]}
 */
function splitHighlights(text, query) {
  if (!text) return []
  const q = query.trim()
  if (!q) return [{ text, match: false }]
  const lower = text.toLowerCase()
  const lowerQ = q.toLowerCase()
  const out = []
  let pos = 0
  while (pos < text.length) {
    const found = lower.indexOf(lowerQ, pos)
    if (found === -1) {
      out.push({ text: text.slice(pos), match: false })
      break
    }
    if (found > pos) out.push({ text: text.slice(pos, found), match: false })
    out.push({ text: text.slice(found, found + q.length), match: true })
    pos = found + q.length
  }
  return out
}

/**
 * Open (and initialize/seed) the SQLite store + assets directory.
 *
 * @param {string} dataDir - Absolute directory containing `workspace.sqlite` and `assets/`.
 */
export function createNotionStore(dataDir) {
  const resolvedDataDir = path.resolve(dataDir)
  const assetsDir = path.join(resolvedDataDir, 'assets')
  const dbPath = path.join(resolvedDataDir, 'workspace.sqlite')

  mkdirSync(assetsDir, { recursive: true })

  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA journal_mode = WAL;')
  db.exec('PRAGMA foreign_keys = ON;')
  db.exec('PRAGMA synchronous = NORMAL;')

  db.exec(`
    CREATE TABLE IF NOT EXISTS spaces (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT NOT NULL,
      sort_order REAL NOT NULL,
      bound_workspace_path TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pages (
      id TEXT PRIMARY KEY,
      space_id TEXT NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
      parent_id TEXT REFERENCES pages(id) ON DELETE SET NULL,
      sort_order REAL NOT NULL,
      title TEXT NOT NULL,
      icon TEXT,
      cover TEXT,
      is_favorite INTEGER NOT NULL DEFAULT 0,
      is_full_width INTEGER NOT NULL DEFAULT 0,
      is_trashed INTEGER NOT NULL DEFAULT 0,
      trashed_at INTEGER,
      content_json TEXT NOT NULL,
      plain_text TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_pages_space_parent
      ON pages(space_id, parent_id, sort_order);
    CREATE INDEX IF NOT EXISTS idx_pages_trashed
      ON pages(is_trashed, updated_at);

    CREATE TABLE IF NOT EXISTS page_links (
      source_page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
      target_page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
      PRIMARY KEY (source_page_id, target_page_id)
    );

    CREATE INDEX IF NOT EXISTS idx_page_links_target
      ON page_links(target_page_id);

    CREATE VIRTUAL TABLE IF NOT EXISTS pages_fts
      USING fts5(page_id UNINDEXED, title, plain_text, tokenize='unicode61');
  `)

  // Idempotent Phase 2 + Step B migrations for existing SQLite databases.
  const pageCols = new Set(db.prepare('PRAGMA table_info(pages)').all().map(col => col.name))
  if (!pageCols.has('kind')) {
    db.exec("ALTER TABLE pages ADD COLUMN kind TEXT NOT NULL DEFAULT 'page';")
  }
  if (!pageCols.has('database_id')) {
    db.exec('ALTER TABLE pages ADD COLUMN database_id TEXT;')
  }
  if (!pageCols.has('session_id')) {
    db.exec('ALTER TABLE pages ADD COLUMN session_id TEXT;')
  }
  db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_pages_session_id
      ON pages(session_id) WHERE session_id IS NOT NULL;
  `)

  db.exec(`
    CREATE TABLE IF NOT EXISTS databases (
      id TEXT PRIMARY KEY,
      space_id TEXT NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
      page_id TEXT NOT NULL UNIQUE REFERENCES pages(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      icon TEXT,
      description TEXT NOT NULL DEFAULT '',
      is_inline INTEGER NOT NULL DEFAULT 0,
      properties_json TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_databases_space
      ON databases(space_id, updated_at DESC);

    CREATE TABLE IF NOT EXISTS database_views (
      id TEXT PRIMARY KEY,
      database_id TEXT NOT NULL REFERENCES databases(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      sort_order REAL NOT NULL,
      is_linked INTEGER NOT NULL DEFAULT 0,
      config_json TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_database_views_db
      ON database_views(database_id, sort_order ASC);

    CREATE TABLE IF NOT EXISTS page_properties (
      page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
      property_id TEXT NOT NULL,
      value_json TEXT,
      sort_text TEXT,
      sort_number REAL,
      sort_bool INTEGER,
      PRIMARY KEY (page_id, property_id)
    );

    CREATE INDEX IF NOT EXISTS idx_page_props_text
      ON page_properties(property_id, sort_text);
    CREATE INDEX IF NOT EXISTS idx_page_props_number
      ON page_properties(property_id, sort_number);
    CREATE INDEX IF NOT EXISTS idx_page_props_bool
      ON page_properties(property_id, sort_bool);

    CREATE INDEX IF NOT EXISTS idx_pages_database
      ON pages(database_id, is_trashed, sort_order);

    CREATE TABLE IF NOT EXISTS database_relations (
      source_page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
      property_id TEXT NOT NULL,
      target_page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
      PRIMARY KEY (source_page_id, property_id, target_page_id)
    );

    CREATE INDEX IF NOT EXISTS idx_db_rel_source_prop
      ON database_relations(source_page_id, property_id);
    CREATE INDEX IF NOT EXISTS idx_db_rel_target
      ON database_relations(target_page_id);
  `)

  const inTransaction = (fn) => {
    db.exec('BEGIN IMMEDIATE;')
    try {
      const result = fn()
      db.exec('COMMIT;')
      return result
    } catch (error) {
      try {
        db.exec('ROLLBACK;')
      } catch {
        // Ignore rollback failure when transaction is already aborted.
      }
      throw error
    }
  }

  const upsertFts = (pageId, title, plainText) => {
    db.prepare('DELETE FROM pages_fts WHERE page_id = ?').run(pageId)
    db.prepare('INSERT INTO pages_fts (page_id, title, plain_text) VALUES (?, ?, ?)').run(pageId, title, plainText)
  }

  const deleteFts = (pageId) => {
    db.prepare('DELETE FROM pages_fts WHERE page_id = ?').run(pageId)
  }

  const syncPageLinks = (sourcePageId, targetIds) => {
    db.prepare('DELETE FROM page_links WHERE source_page_id = ?').run(sourcePageId)
    if (!Array.isArray(targetIds) || targetIds.length === 0) return
    const checkExists = db.prepare('SELECT 1 FROM pages WHERE id = ?')
    const insert = db.prepare('INSERT OR IGNORE INTO page_links (source_page_id, target_page_id) VALUES (?, ?)')
    for (const targetId of targetIds) {
      if (!targetId || targetId === sourcePageId) continue
      if (checkExists.get(targetId)) {
        insert.run(sourcePageId, targetId)
      }
    }
  }

  // Seed default Personal space + Welcome page only on first run.
  const spaceCountRow = db.prepare('SELECT COUNT(*) AS count FROM spaces').get()
  if (Number(spaceCountRow?.count ?? 0) === 0) {
    inTransaction(() => {
      const now = Date.now()
      const spaceId = `sp_${randomUUID().replace(/-/g, '').slice(0, 12)}`
      const pageId = `pg_${randomUUID().replace(/-/g, '').slice(0, 12)}`
      const doc = welcomeDoc()
      const plain = extractPlainText(doc)
      const title = 'Welcome to My Notion'

      db.prepare(`
        INSERT INTO spaces (id, name, icon, sort_order, bound_workspace_path, created_at, updated_at)
        VALUES (?, ?, ?, ?, NULL, ?, ?)
      `).run(spaceId, 'Personal', '🏠', 1000, now, now)

      db.prepare(`
        INSERT INTO pages (
          id, space_id, parent_id, sort_order, title, icon, cover,
          is_favorite, is_full_width, is_trashed, trashed_at,
          content_json, plain_text, created_at, updated_at
        ) VALUES (?, ?, NULL, ?, ?, ?, ?, 1, 0, 0, NULL, ?, ?, ?, ?)
      `).run(
        pageId,
        spaceId,
        1000,
        title,
        '✨',
        'gradient:aurora',
        JSON.stringify(doc),
        plain,
        now,
        now,
      )

      upsertFts(pageId, title, plain)
    })
  }

  const nextSpaceOrder = () => {
    const row = db.prepare('SELECT MAX(sort_order) AS m FROM spaces').get()
    return (Number(row?.m) || 0) + 1000
  }

  const nextPageOrder = (spaceId, parentId) => {
    const row = parentId
      ? db.prepare('SELECT MAX(sort_order) AS m FROM pages WHERE space_id = ? AND parent_id = ? AND is_trashed = 0').get(spaceId, parentId)
      : db.prepare('SELECT MAX(sort_order) AS m FROM pages WHERE space_id = ? AND parent_id IS NULL AND is_trashed = 0').get(spaceId)
    return (Number(row?.m) || 0) + 1000
  }

  const collectDescendantIds = (rootId) => {
    const visited = new Set([rootId])
    const queue = [rootId]
    const findChildren = db.prepare('SELECT id FROM pages WHERE parent_id = ?')
    while (queue.length > 0) {
      const current = queue.shift()
      const rows = findChildren.all(current)
      for (const row of rows) {
        if (!visited.has(row.id)) {
          visited.add(row.id)
          queue.push(row.id)
        }
      }
    }
    visited.delete(rootId)
    return [...visited]
  }

  return {
    dataDir: resolvedDataDir,
    assetsDir,
    dbPath,

    /** Return journal mode (useful for health checks & tests). */
    getJournalMode() {
      const row = db.prepare('PRAGMA journal_mode;').get()
      return String(row?.journal_mode ?? '')
    },

    listSpaces() {
      return db.prepare('SELECT * FROM spaces ORDER BY sort_order ASC, created_at ASC').all().map(mapSpace)
    },

    getSpace(id) {
      const row = db.prepare('SELECT * FROM spaces WHERE id = ?').get(id)
      return row ? mapSpace(row) : null
    },

    createSpace({ id, name, icon = '📁', boundWorkspacePath = null, sortOrder }) {
      const now = Date.now()
      const spaceId = id || `sp_${randomUUID().replace(/-/g, '').slice(0, 12)}`
      const order = typeof sortOrder === 'number' && Number.isFinite(sortOrder) ? sortOrder : nextSpaceOrder()
      const cleanName = String(name).trim() || 'Untitled space'
      const cleanIcon = typeof icon === 'string' && icon.trim() ? icon.trim() : '📁'
      const cleanBinding = typeof boundWorkspacePath === 'string' && boundWorkspacePath.trim() ? boundWorkspacePath.trim() : null

      db.prepare(`
        INSERT INTO spaces (id, name, icon, sort_order, bound_workspace_path, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(spaceId, cleanName, cleanIcon, order, cleanBinding, now, now)

      return mapSpace(db.prepare('SELECT * FROM spaces WHERE id = ?').get(spaceId))
    },

    updateSpace(id, patch = {}) {
      const existing = db.prepare('SELECT * FROM spaces WHERE id = ?').get(id)
      if (!existing) return null
      const name = patch.name !== undefined ? (String(patch.name).trim() || existing.name) : existing.name
      const icon = patch.icon !== undefined ? (String(patch.icon).trim() || existing.icon) : existing.icon
      const sortOrder = typeof patch.sortOrder === 'number' && Number.isFinite(patch.sortOrder)
        ? patch.sortOrder
        : existing.sort_order
      const boundWorkspacePath = patch.boundWorkspacePath !== undefined
        ? (typeof patch.boundWorkspacePath === 'string' && patch.boundWorkspacePath.trim() ? patch.boundWorkspacePath.trim() : null)
        : existing.bound_workspace_path
      const now = Date.now()

      db.prepare(`
        UPDATE spaces
        SET name = ?, icon = ?, sort_order = ?, bound_workspace_path = ?, updated_at = ?
        WHERE id = ?
      `).run(name, icon, sortOrder, boundWorkspacePath, now, id)

      return mapSpace(db.prepare('SELECT * FROM spaces WHERE id = ?').get(id))
    },

    deleteSpace(id) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT id FROM spaces WHERE id = ?').get(id)
        if (!existing) return false
        const pageIds = db.prepare('SELECT id FROM pages WHERE space_id = ?').all(id).map(r => r.id)
        for (const pageId of pageIds) {
          deleteFts(pageId)
        }
        db.prepare('DELETE FROM spaces WHERE id = ?').run(id)
        return true
      })
    },

    listPagesMeta({ spaceId, includeTrashed = false, includeRows = false, includeInlineDatabases = false } = {}) {
      const clauses = []
      const params = []
      if (!includeTrashed) clauses.push('p.is_trashed = 0')
      if (!includeRows) clauses.push('p.database_id IS NULL')
      if (!includeInlineDatabases) {
        clauses.push("NOT (p.kind = 'database' AND COALESCE(d.is_inline, 0) = 1)")
      }
      if (spaceId) {
        clauses.push('p.space_id = ?')
        params.push(spaceId)
      }
      const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : ''
      const rows = db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        ${where}
        ORDER BY p.sort_order ASC, p.created_at ASC
      `).all(...params)
      return rows.map(mapPageMeta)
    },

    getPageRaw(id) {
      const row = db.prepare(`
        SELECT p.*, d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.id = ?
      `).get(id)
      return row ? mapPageFull(row) : null
    },

    getPageMeta(id) {
      const row = db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.id = ?
      `).get(id)
      return row ? mapPageMeta(row) : null
    },

    getBreadcrumbs(id) {
      const crumbs = []
      const visited = new Set()
      let currentId = id
      const stmt = db.prepare('SELECT id, space_id, parent_id, title, icon, is_trashed FROM pages WHERE id = ?')
      while (currentId && !visited.has(currentId)) {
        visited.add(currentId)
        const row = stmt.get(currentId)
        if (!row) break
        crumbs.unshift({
          id: row.id,
          spaceId: row.space_id,
          title: row.title,
          icon: row.icon ?? null,
          isTrashed: Boolean(row.is_trashed),
        })
        currentId = row.parent_id
      }
      return crumbs
    },

    getChildren(id) {
      return db.prepare(`
        SELECT id, space_id, parent_id, sort_order, title, icon, cover,
               is_favorite, is_full_width, is_trashed, trashed_at, created_at, updated_at
        FROM pages
        WHERE parent_id = ? AND is_trashed = 0
        ORDER BY sort_order ASC, created_at ASC
      `).all(id).map(mapPageMeta)
    },

    getBacklinks(id) {
      return db.prepare(`
        SELECT p.id, p.space_id AS spaceId, p.title, p.icon
        FROM page_links pl
        JOIN pages p ON p.id = pl.source_page_id
        WHERE pl.target_page_id = ? AND p.is_trashed = 0
        ORDER BY p.updated_at DESC
      `).all(id).map(r => ({
        id: r.id,
        spaceId: r.spaceId,
        title: r.title,
        icon: r.icon ?? null,
      }))
    },

    getDescendantIds(id) {
      return collectDescendantIds(id)
    },

    createPage({
      id,
      spaceId,
      parentId = null,
      sortOrder,
      title = '',
      icon = null,
      cover = null,
      isFavorite = false,
      isFullWidth = false,
      contentJson,
    }) {
      return inTransaction(() => {
        const now = Date.now()
        const pageId = id || `pg_${randomUUID().replace(/-/g, '').slice(0, 12)}`
        const doc = contentJson && typeof contentJson === 'object' ? contentJson : emptyDoc()
        const plain = extractPlainText(doc)
        const links = extractPageLinks(doc)
        const order = typeof sortOrder === 'number' && Number.isFinite(sortOrder)
          ? sortOrder
          : nextPageOrder(spaceId, parentId)
        const cleanTitle = typeof title === 'string' ? title : ''

        db.prepare(`
          INSERT INTO pages (
            id, space_id, parent_id, sort_order, title, icon, cover,
            is_favorite, is_full_width, is_trashed, trashed_at,
            content_json, plain_text, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NULL, ?, ?, ?, ?)
        `).run(
          pageId,
          spaceId,
          parentId ?? null,
          order,
          cleanTitle,
          icon ?? null,
          cover ?? null,
          isFavorite ? 1 : 0,
          isFullWidth ? 1 : 0,
          JSON.stringify(doc),
          plain,
          now,
          now,
        )

        syncPageLinks(pageId, links)
        upsertFts(pageId, cleanTitle, plain)
        return mapPageFull(db.prepare('SELECT * FROM pages WHERE id = ?').get(pageId))
      })
    },

    savePage(id, patch = {}) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT * FROM pages WHERE id = ?').get(id)
        if (!existing) return null

        const title = patch.title !== undefined ? String(patch.title) : existing.title
        const icon = patch.icon !== undefined ? (patch.icon === null || patch.icon === '' ? null : String(patch.icon)) : existing.icon
        const cover = patch.cover !== undefined ? (patch.cover === null || patch.cover === '' ? null : String(patch.cover)) : existing.cover
        const isFavorite = patch.isFavorite !== undefined ? (patch.isFavorite ? 1 : 0) : existing.is_favorite
        const isFullWidth = patch.isFullWidth !== undefined ? (patch.isFullWidth ? 1 : 0) : existing.is_full_width

        let contentStr = existing.content_json
        let plainText = existing.plain_text
        let shouldSyncLinks = false
        let links = []

        if (patch.contentJson !== undefined) {
          const doc = patch.contentJson && typeof patch.contentJson === 'object' ? patch.contentJson : emptyDoc()
          contentStr = JSON.stringify(doc)
          plainText = extractPlainText(doc)
          links = extractPageLinks(doc)
          shouldSyncLinks = true
        }

        const now = Date.now()
        db.prepare(`
          UPDATE pages
          SET title = ?, icon = ?, cover = ?, is_favorite = ?, is_full_width = ?,
              content_json = ?, plain_text = ?, updated_at = ?
          WHERE id = ?
        `).run(title, icon, cover, isFavorite, isFullWidth, contentStr, plainText, now, id)

        if (shouldSyncLinks) {
          syncPageLinks(id, links)
        }
        if (!existing.is_trashed) {
          upsertFts(id, title, plainText)
        }

        return mapPageFull(db.prepare('SELECT * FROM pages WHERE id = ?').get(id))
      })
    },

    movePage(id, { targetSpaceId, targetParentId = null, sortOrder }) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT * FROM pages WHERE id = ?').get(id)
        if (!existing) return null

        const nextSpaceId = targetSpaceId || existing.space_id
        const nextParentId = targetParentId === undefined ? existing.parent_id : (targetParentId || null)
        const order = typeof sortOrder === 'number' && Number.isFinite(sortOrder)
          ? sortOrder
          : nextPageOrder(nextSpaceId, nextParentId)
        const now = Date.now()

        db.prepare(`
          UPDATE pages
          SET space_id = ?, parent_id = ?, sort_order = ?, updated_at = ?
          WHERE id = ?
        `).run(nextSpaceId, nextParentId, order, now, id)

        // If moving to a different space, move all descendants with it.
        if (nextSpaceId !== existing.space_id) {
          const descendants = collectDescendantIds(id)
          const updateSpaceStmt = db.prepare('UPDATE pages SET space_id = ?, updated_at = ? WHERE id = ?')
          for (const descId of descendants) {
            updateSpaceStmt.run(nextSpaceId, now, descId)
          }
        }

        return mapPageMeta(db.prepare(`
          SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
                 p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
                 p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
                 d.id AS hosted_database_id, d.is_inline AS is_inline
          FROM pages p
          LEFT JOIN databases d ON d.page_id = p.id
          WHERE p.id = ?
        `).get(id))
      })
    },

    trashPage(id) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT id FROM pages WHERE id = ?').get(id)
        if (!existing) return null
        const now = Date.now()
        const targets = [id, ...collectDescendantIds(id)]
        const stmt = db.prepare('UPDATE pages SET is_trashed = 1, trashed_at = ?, updated_at = ? WHERE id = ?')
        for (const targetId of targets) {
          stmt.run(now, now, targetId)
          deleteFts(targetId)
        }
        return { id, trashedIds: targets, trashedAt: now }
      })
    },

    restorePage(id) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT * FROM pages WHERE id = ?').get(id)
        if (!existing) return null

        let nextParentId = existing.parent_id
        if (nextParentId) {
          const parent = db.prepare('SELECT id, is_trashed FROM pages WHERE id = ?').get(nextParentId)
          if (!parent || parent.is_trashed) {
            nextParentId = null
          }
        }

        const now = Date.now()
        db.prepare(`
          UPDATE pages
          SET is_trashed = 0, trashed_at = NULL, parent_id = ?, updated_at = ?
          WHERE id = ?
        `).run(nextParentId, now, id)

        upsertFts(id, existing.title, existing.plain_text)

        return mapPageMeta(db.prepare(`
          SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
                 p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
                 p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
                 d.id AS hosted_database_id, d.is_inline AS is_inline
          FROM pages p
          LEFT JOIN databases d ON d.page_id = p.id
          WHERE p.id = ?
        `).get(id))
      })
    },

    purgePage(id) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT id FROM pages WHERE id = ?').get(id)
        if (!existing) return false
        deleteFts(id)
        db.prepare('DELETE FROM pages WHERE id = ?').run(id)
        return true
      })
    },

    listTrash() {
      return db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.is_trashed = 1
        ORDER BY p.trashed_at DESC, p.updated_at DESC
      `).all().map(mapPageMeta)
    },

    /**
     * Full-text search combining FTS5 match with CJK LIKE substring fallback.
     * Excludes trashed pages.
     *
     * @param {string} query
     * @param {{ spaceId?: string, limit?: number }} [opts]
     */
    search(query, { spaceId, limit = 20 } = {}) {
      const cap = Math.min(Math.max(1, Number(limit) || 20), 50)
      const trimmed = typeof query === 'string' ? query.trim() : ''

      if (!trimmed) {
        const rows = spaceId
          ? db.prepare(`
              SELECT p.id, p.space_id, p.title, p.icon, p.plain_text, p.updated_at, s.name AS space_name, s.icon AS space_icon
              FROM pages p JOIN spaces s ON s.id = p.space_id
              WHERE p.is_trashed = 0 AND p.space_id = ?
              ORDER BY p.updated_at DESC
              LIMIT ?
            `).all(spaceId, cap)
          : db.prepare(`
              SELECT p.id, p.space_id, p.title, p.icon, p.plain_text, p.updated_at, s.name AS space_name, s.icon AS space_icon
              FROM pages p JOIN spaces s ON s.id = p.space_id
              WHERE p.is_trashed = 0
              ORDER BY p.updated_at DESC
              LIMIT ?
            `).all(cap)

        return rows.map(row => ({
          id: row.id,
          spaceId: row.space_id,
          spaceName: row.space_name,
          spaceIcon: row.space_icon,
          title: row.title,
          icon: row.icon ?? null,
          updatedAt: row.updated_at,
          ...buildSnippet(row.title, row.plain_text ?? '', ''),
        }))
      }

      /** @type {Map<string, any>} */
      const results = new Map()
      const addRow = (row, score) => {
        const prev = results.get(row.id)
        if (!prev || score < prev._score) {
          results.set(row.id, { ...row, _score: score })
        }
      }

      // 1. FTS5 match (fast prefix/token search).
      const ftsQuery = buildFtsQuery(trimmed)
      if (ftsQuery) {
        try {
          const rows = spaceId
            ? db.prepare(`
                SELECT p.id, p.space_id, p.title, p.icon, p.plain_text, p.updated_at,
                       s.name AS space_name, s.icon AS space_icon,
                       bm25(pages_fts, 0.0, 4.0, 1.0) AS rank
                FROM pages_fts
                JOIN pages p ON p.id = pages_fts.page_id
                JOIN spaces s ON s.id = p.space_id
                WHERE pages_fts MATCH ? AND p.is_trashed = 0 AND p.space_id = ?
                ORDER BY rank ASC, p.updated_at DESC
                LIMIT ?
              `).all(ftsQuery, spaceId, cap)
            : db.prepare(`
                SELECT p.id, p.space_id, p.title, p.icon, p.plain_text, p.updated_at,
                       s.name AS space_name, s.icon AS space_icon,
                       bm25(pages_fts, 0.0, 4.0, 1.0) AS rank
                FROM pages_fts
                JOIN pages p ON p.id = pages_fts.page_id
                JOIN spaces s ON s.id = p.space_id
                WHERE pages_fts MATCH ? AND p.is_trashed = 0
                ORDER BY rank ASC, p.updated_at DESC
                LIMIT ?
              `).all(ftsQuery, cap)

          for (const row of rows) {
            addRow(row, Number.isFinite(row.rank) ? row.rank : 0)
          }
        } catch {
          // Malformed FTS input falls through cleanly to LIKE search below.
        }
      }

      // 2. LIKE substring fallback (handles CJK queries without whitespace).
      const likePattern = `%${escapeLike(trimmed)}%`
      const likeRows = spaceId
        ? db.prepare(`
            SELECT p.id, p.space_id, p.title, p.icon, p.plain_text, p.updated_at,
                   s.name AS space_name, s.icon AS space_icon
            FROM pages p
            JOIN spaces s ON s.id = p.space_id
            WHERE p.is_trashed = 0 AND p.space_id = ?
              AND (p.title LIKE ? ESCAPE '\\' OR p.plain_text LIKE ? ESCAPE '\\')
            ORDER BY p.updated_at DESC
            LIMIT ?
          `).all(spaceId, likePattern, likePattern, cap)
        : db.prepare(`
            SELECT p.id, p.space_id, p.title, p.icon, p.plain_text, p.updated_at,
                   s.name AS space_name, s.icon AS space_icon
            FROM pages p
            JOIN spaces s ON s.id = p.space_id
            WHERE p.is_trashed = 0
              AND (p.title LIKE ? ESCAPE '\\' OR p.plain_text LIKE ? ESCAPE '\\')
            ORDER BY p.updated_at DESC
            LIMIT ?
          `).all(likePattern, likePattern, cap)

      const lowerQ = trimmed.toLowerCase()
      for (const row of likeRows) {
        const inTitle = row.title.toLowerCase().includes(lowerQ)
        addRow(row, inTitle ? -10 : 10)
      }

      return [...results.values()]
        .sort((a, b) => a._score - b._score || b.updated_at - a.updated_at)
        .slice(0, cap)
        .map(row => ({
          id: row.id,
          spaceId: row.space_id,
          spaceName: row.space_name,
          spaceIcon: row.space_icon,
          title: row.title,
          icon: row.icon ?? null,
          updatedAt: row.updated_at,
          ...buildSnippet(row.title, row.plain_text ?? '', trimmed),
        }))
    },

    /**
     * Save image bytes with SHA-256 deduplication.
     * @param {Uint8Array | Buffer} bytes
     * @param {string} mimeType
     */
    saveAsset(bytes, mimeType) {
      const normalized = normalizeMime(mimeType)
      const ext = ALLOWED_ASSET_MIMES[normalized]
      if (!ext) {
        return { ok: false, error: { code: 'unsupported-mime', message: `unsupported image MIME type: ${normalized || 'unknown'}` } }
      }
      const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes)
      if (buf.length === 0) {
        return { ok: false, error: { code: 'empty-asset', message: 'image data is empty' } }
      }
      if (buf.length > MAX_ASSET_BYTES) {
        return { ok: false, error: { code: 'asset-too-large', message: `image exceeds ${MAX_ASSET_BYTES} bytes` } }
      }

      const hash = createHash('sha256').update(buf).digest('hex')
      const assetId = `${hash}.${ext}`
      const targetPath = path.resolve(assetsDir, assetId)
      if (path.dirname(targetPath) !== assetsDir) {
        return { ok: false, error: { code: 'invalid-asset-id', message: 'invalid asset path' } }
      }

      const deduplicated = existsSync(targetPath)
      if (!deduplicated) {
        writeFileSync(targetPath, buf)
      }

      return {
        ok: true,
        value: {
          assetId,
          url: `/api/dsh-my-notion/asset?id=${encodeURIComponent(assetId)}`,
          mimeType: normalized,
          size: buf.length,
          sha256: hash,
          deduplicated,
        },
      }
    },

    /**
     * Read a stored image asset by strict SHA-256 filename ID.
     * @param {string} assetId
     */
    readAsset(assetId) {
      if (typeof assetId !== 'string' || !ASSET_ID_RE.test(assetId)) {
        return { ok: false, error: { code: 'invalid-asset-id', message: 'invalid asset id' } }
      }
      const targetPath = path.resolve(assetsDir, assetId)
      if (path.dirname(targetPath) !== assetsDir) {
        return { ok: false, error: { code: 'invalid-asset-id', message: 'invalid asset path' } }
      }
      if (!existsSync(targetPath)) {
        return { ok: false, error: { code: 'not-found', message: 'asset not found' } }
      }
      const ext = assetId.split('.').pop() || 'png'
      const mimeType = EXT_TO_MIME[ext] || 'application/octet-stream'
      const bytes = readFileSync(targetPath)
      return { ok: true, value: { assetId, mimeType, bytes } }
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Phase 2: Databases, Views, Page-as-Row Properties & Relations
    // ─────────────────────────────────────────────────────────────────────────

    listDatabases({ spaceId } = {}) {
      const rows = spaceId
        ? db.prepare(`
            SELECT d.id, d.space_id, d.page_id, d.title, d.icon, d.is_inline, d.updated_at,
                   (SELECT COUNT(*) FROM pages p WHERE p.database_id = d.id AND p.is_trashed = 0) AS row_count
            FROM databases d
            WHERE d.space_id = ?
            ORDER BY d.updated_at DESC
          `).all(spaceId)
        : db.prepare(`
            SELECT d.id, d.space_id, d.page_id, d.title, d.icon, d.is_inline, d.updated_at,
                   (SELECT COUNT(*) FROM pages p WHERE p.database_id = d.id AND p.is_trashed = 0) AS row_count
            FROM databases d
            ORDER BY d.updated_at DESC
          `).all()

      return rows.map(r => ({
        id: r.id,
        spaceId: r.space_id,
        pageId: r.page_id,
        title: r.title,
        icon: r.icon ?? null,
        isInline: Boolean(r.is_inline),
        rowCount: Number(r.row_count ?? 0),
        updatedAt: r.updated_at,
      }))
    },

    getDatabase(databaseId) {
      const row = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
      if (!row) return null
      const viewRows = db.prepare(`
        SELECT * FROM database_views
        WHERE database_id = ?
        ORDER BY sort_order ASC, created_at ASC
      `).all(databaseId)
      return mapDatabaseSchema(row, viewRows)
    },

    getDatabaseByPageId(pageId) {
      const row = db.prepare('SELECT * FROM databases WHERE page_id = ?').get(pageId)
      if (!row) return null
      const viewRows = db.prepare(`
        SELECT * FROM database_views
        WHERE database_id = ?
        ORDER BY sort_order ASC, created_at ASC
      `).all(row.id)
      return mapDatabaseSchema(row, viewRows)
    },

    createDatabase({ spaceId, parentId = null, title, icon = null, isInline = false, template = 'blank', description }) {
      const tpl = buildDatabaseTemplate(template)
      const normProps = normalizeProperties(tpl.properties)
      if (!normProps.ok) return normProps
      const properties = normProps.value

      return inTransaction(() => {
        const now = Date.now()
        const dbId = `db_${randomUUID().replace(/-/g, '').slice(0, 12)}`
        const pageId = `pg_${randomUUID().replace(/-/g, '').slice(0, 12)}`
        const viewId = `vw_${randomUUID().replace(/-/g, '').slice(0, 12)}`

        const cleanTitle = typeof title === 'string' && title.trim() ? title.trim() : tpl.defaultTitle
        const cleanIcon = icon === null ? null : (typeof icon === 'string' && icon.trim() ? icon.trim() : tpl.defaultIcon)
        const cleanDesc = typeof description === 'string' ? description : tpl.description
        const order = nextPageOrder(spaceId, parentId ?? null)

        const hostDoc = emptyDoc()
        const hostPlain = ''

        db.prepare(`
          INSERT INTO pages (
            id, space_id, parent_id, sort_order, title, icon, cover,
            is_favorite, is_full_width, is_trashed, trashed_at,
            kind, database_id, content_json, plain_text, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, NULL, 0, 1, 0, NULL, 'database', NULL, ?, ?, ?, ?)
        `).run(
          pageId,
          spaceId,
          parentId ?? null,
          order,
          cleanTitle,
          cleanIcon,
          JSON.stringify(hostDoc),
          hostPlain,
          now,
          now,
        )

        upsertFts(pageId, cleanTitle, hostPlain)

        db.prepare(`
          INSERT INTO databases (
            id, space_id, page_id, title, icon, description, is_inline,
            properties_json, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          dbId,
          spaceId,
          pageId,
          cleanTitle,
          cleanIcon,
          cleanDesc,
          isInline ? 1 : 0,
          JSON.stringify(properties),
          now,
          now,
        )

        const defaultConfig = buildDefaultViewConfig(properties, 'table')
        db.prepare(`
          INSERT INTO database_views (
            id, database_id, name, type, sort_order, is_linked, config_json, created_at, updated_at
          ) VALUES (?, ?, 'Table', 'table', 1000, 0, ?, ?, ?)
        `).run(viewId, dbId, JSON.stringify(defaultConfig), now, now)

        // Seed template rows inside the same transaction.
        if (Array.isArray(tpl.seedRows) && tpl.seedRows.length > 0) {
          const propMap = new Map(properties.map(p => [p.id, p]))
          const insertPage = db.prepare(`
            INSERT INTO pages (
              id, space_id, parent_id, sort_order, title, icon, cover,
              is_favorite, is_full_width, is_trashed, trashed_at,
              kind, database_id, content_json, plain_text, created_at, updated_at
            ) VALUES (?, ?, NULL, ?, ?, ?, NULL, 0, 0, 0, NULL, 'page', ?, ?, '', ?, ?)
          `)
          const insertProp = db.prepare(`
            INSERT INTO page_properties (page_id, property_id, value_json, sort_text, sort_number, sort_bool)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(page_id, property_id) DO UPDATE SET
              value_json = excluded.value_json,
              sort_text = excluded.sort_text,
              sort_number = excluded.sort_number,
              sort_bool = excluded.sort_bool
          `)
          const emptyDocStr = JSON.stringify(emptyDoc())

          for (let i = 0; i < tpl.seedRows.length; i++) {
            const sr = tpl.seedRows[i]
            const rowPageId = `pg_${randomUUID().replace(/-/g, '').slice(0, 12)}`
            const rowOrder = (i + 1) * 1000
            insertPage.run(rowPageId, spaceId, rowOrder, sr.title, sr.icon ?? null, dbId, emptyDocStr, now, now)
            upsertFts(rowPageId, sr.title, '')

            if (sr.properties && typeof sr.properties === 'object') {
              for (const [propId, rawVal] of Object.entries(sr.properties)) {
                const propDef = propMap.get(propId)
                if (!propDef || propDef.type === 'title' || propDef.type === 'created_time' || propDef.type === 'updated_time') continue
                const derived = derivePropertyStorage(propDef.type, rawVal)
                if (!derived.isEmpty) {
                  insertProp.run(rowPageId, propId, derived.value_json, derived.sort_text, derived.sort_number, derived.sort_bool)
                }
              }
            }
          }
        }

        const dbRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(dbId)
        const viewRow = db.prepare('SELECT * FROM database_views WHERE id = ?').get(viewId)
        const hostPageRow = db.prepare(`
          SELECT p.*, d.id AS hosted_database_id, d.is_inline AS is_inline
          FROM pages p LEFT JOIN databases d ON d.page_id = p.id
          WHERE p.id = ?
        `).get(pageId)

        return {
          ok: true,
          value: {
            database: mapDatabaseSchema(dbRow, [viewRow]),
            page: mapPageFull(hostPageRow),
            view: mapDatabaseView(viewRow, properties),
          },
        }
      })
    },

    updateDatabase(databaseId, patch = {}) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
        if (!existing) return { ok: false, error: { code: 'not-found', message: 'database not found' } }

        let oldProps = []
        try {
          oldProps = JSON.parse(existing.properties_json)
        } catch {
          oldProps = []
        }

        let nextProps = oldProps
        if (patch.properties !== undefined) {
          const norm = normalizeProperties(patch.properties)
          if (!norm.ok) return norm
          nextProps = norm.value

          // Clean up stored values for removed properties.
          const newPropIds = new Set(nextProps.map(p => p.id))
          const removedIds = oldProps.map(p => p.id).filter(id => !newPropIds.has(id))
          if (removedIds.length > 0) {
            const delProp = db.prepare(`
              DELETE FROM page_properties
              WHERE property_id = ?
                AND page_id IN (SELECT id FROM pages WHERE database_id = ?)
            `)
            const delRel = db.prepare(`
              DELETE FROM database_relations
              WHERE property_id = ?
                AND source_page_id IN (SELECT id FROM pages WHERE database_id = ?)
            `)
            for (const rid of removedIds) {
              delProp.run(rid, databaseId)
              delRel.run(rid, databaseId)
            }
          }
        }

        const title = patch.title !== undefined ? (String(patch.title).trim() || existing.title) : existing.title
        const icon = patch.icon !== undefined ? (patch.icon === null || patch.icon === '' ? null : String(patch.icon)) : existing.icon
        const description = patch.description !== undefined ? String(patch.description) : existing.description
        const now = Date.now()

        db.prepare(`
          UPDATE databases
          SET title = ?, icon = ?, description = ?, properties_json = ?, updated_at = ?
          WHERE id = ?
        `).run(title, icon, description, JSON.stringify(nextProps), now, databaseId)

        // Keep host page metadata in sync for sidebar + FTS.
        const hostPage = db.prepare('SELECT id, plain_text, is_trashed FROM pages WHERE id = ?').get(existing.page_id)
        if (hostPage) {
          db.prepare('UPDATE pages SET title = ?, icon = ?, updated_at = ? WHERE id = ?')
            .run(title, icon, now, existing.page_id)
          if (!hostPage.is_trashed) {
            upsertFts(existing.page_id, title, hostPage.plain_text ?? '')
          }
        }

        const updatedRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
        const viewRows = db.prepare('SELECT * FROM database_views WHERE database_id = ? ORDER BY sort_order ASC, created_at ASC').all(databaseId)
        return {
          ok: true,
          value: { database: mapDatabaseSchema(updatedRow, viewRows) },
        }
      })
    },

    deleteDatabase(databaseId) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT id, page_id FROM databases WHERE id = ?').get(databaseId)
        if (!existing) return false

        const rowPageIds = db.prepare('SELECT id FROM pages WHERE database_id = ?').all(databaseId).map(r => r.id)
        for (const rId of rowPageIds) {
          deleteFts(rId)
        }
        deleteFts(existing.page_id)

        // Delete row pages first (cascades page_properties & database_relations).
        db.prepare('DELETE FROM pages WHERE database_id = ?').run(databaseId)
        // Delete database (cascades database_views).
        db.prepare('DELETE FROM databases WHERE id = ?').run(databaseId)
        // Delete host page.
        db.prepare('DELETE FROM pages WHERE id = ?').run(existing.page_id)
        return true
      })
    },

    getDatabaseView(viewId) {
      const row = db.prepare('SELECT * FROM database_views WHERE id = ?').get(viewId)
      if (!row) return null
      const dbRow = db.prepare('SELECT properties_json FROM databases WHERE id = ?').get(row.database_id)
      let props = []
      try {
        props = dbRow ? JSON.parse(dbRow.properties_json) : []
      } catch {
        props = []
      }
      return mapDatabaseView(row, props)
    },

    createDatabaseView({ databaseId, name, type = 'table', isLinked = false, config }) {
      const dbRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
      if (!dbRow) return { ok: false, error: { code: 'not-found', message: 'database not found' } }
      if (!VALID_VIEW_TYPES.has(type)) {
        return { ok: false, error: { code: 'bad-request', message: `invalid view type: ${type}` } }
      }

      let properties = []
      try {
        properties = JSON.parse(dbRow.properties_json)
      } catch {
        properties = []
      }

      const maxRow = db.prepare('SELECT MAX(sort_order) AS m FROM database_views WHERE database_id = ?').get(databaseId)
      const sortOrder = (Number(maxRow?.m) || 0) + 1000
      const now = Date.now()
      const viewId = `vw_${randomUUID().replace(/-/g, '').slice(0, 12)}`
      const defaultName = type.charAt(0).toUpperCase() + type.slice(1)
      const cleanName = typeof name === 'string' && name.trim() ? name.trim() : defaultName
      const mergedConfig = normalizeViewConfig(config, buildDefaultViewConfig(properties, type))

      db.prepare(`
        INSERT INTO database_views (
          id, database_id, name, type, sort_order, is_linked, config_json, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(viewId, databaseId, cleanName, type, sortOrder, isLinked ? 1 : 0, JSON.stringify(mergedConfig), now, now)

      const viewRow = db.prepare('SELECT * FROM database_views WHERE id = ?').get(viewId)
      return { ok: true, value: { view: mapDatabaseView(viewRow, properties) } }
    },

    updateDatabaseView(viewId, patch = {}) {
      const existing = db.prepare('SELECT * FROM database_views WHERE id = ?').get(viewId)
      if (!existing) return { ok: false, error: { code: 'not-found', message: 'view not found' } }

      const dbRow = db.prepare('SELECT properties_json FROM databases WHERE id = ?').get(existing.database_id)
      let properties = []
      try {
        properties = dbRow ? JSON.parse(dbRow.properties_json) : []
      } catch {
        properties = []
      }

      const nextType = patch.type !== undefined ? patch.type : existing.type
      if (!VALID_VIEW_TYPES.has(nextType)) {
        return { ok: false, error: { code: 'bad-request', message: `invalid view type: ${nextType}` } }
      }
      const nextName = patch.name !== undefined ? (String(patch.name).trim() || existing.name) : existing.name
      const nextSortOrder = typeof patch.sortOrder === 'number' && Number.isFinite(patch.sortOrder)
        ? patch.sortOrder
        : existing.sort_order

      let prevConfig = {}
      try {
        prevConfig = JSON.parse(existing.config_json)
      } catch {
        prevConfig = {}
      }
      const baseConfig = normalizeViewConfig(prevConfig, buildDefaultViewConfig(properties, nextType))
      const nextConfig = patch.config !== undefined ? normalizeViewConfig(patch.config, baseConfig) : baseConfig
      const now = Date.now()

      db.prepare(`
        UPDATE database_views
        SET name = ?, type = ?, sort_order = ?, config_json = ?, updated_at = ?
        WHERE id = ?
      `).run(nextName, nextType, nextSortOrder, JSON.stringify(nextConfig), now, viewId)

      const updatedRow = db.prepare('SELECT * FROM database_views WHERE id = ?').get(viewId)
      return { ok: true, value: { view: mapDatabaseView(updatedRow, properties) } }
    },

    deleteDatabaseView(viewId) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT id, database_id FROM database_views WHERE id = ?').get(viewId)
        if (!existing) return { ok: false, error: { code: 'not-found', message: 'view not found' } }

        const countRow = db.prepare('SELECT COUNT(*) AS cnt FROM database_views WHERE database_id = ?').get(existing.database_id)
        if (Number(countRow?.cnt ?? 0) <= 1) {
          return { ok: false, error: { code: 'bad-request', message: 'cannot delete the last view of a database' } }
        }

        db.prepare('DELETE FROM database_views WHERE id = ?').run(viewId)
        return { ok: true, value: { deleted: true } }
      })
    },

    getRowProperties(pageId, properties) {
      const pageRow = db.prepare('SELECT title, created_at, updated_at FROM pages WHERE id = ?').get(pageId)
      if (!pageRow) return {}

      /** @type {Record<string, unknown>} */
      const out = {}
      const relPropIds = new Set()

      for (const prop of properties) {
        if (prop.type === 'title') out[prop.id] = pageRow.title
        else if (prop.type === 'created_time') out[prop.id] = pageRow.created_at
        else if (prop.type === 'updated_time') out[prop.id] = pageRow.updated_at
        else if (prop.type === 'relation') {
          relPropIds.add(prop.id)
          out[prop.id] = []
        } else if (prop.type === 'multi_select') out[prop.id] = []
        else if (prop.type === 'checkbox') out[prop.id] = false
        else out[prop.id] = null
      }

      const stored = db.prepare('SELECT property_id, value_json FROM page_properties WHERE page_id = ?').all(pageId)
      for (const s of stored) {
        if (relPropIds.has(s.property_id)) continue
        try {
          out[s.property_id] = s.value_json === null ? null : JSON.parse(s.value_json)
        } catch {
          out[s.property_id] = null
        }
      }

      if (relPropIds.size > 0) {
        const relRows = db.prepare(`
          SELECT dr.property_id, dr.target_page_id
          FROM database_relations dr
          JOIN pages tp ON tp.id = dr.target_page_id
          WHERE dr.source_page_id = ? AND tp.is_trashed = 0
        `).all(pageId)
        for (const r of relRows) {
          if (relPropIds.has(r.property_id)) {
            const list = Array.isArray(out[r.property_id]) ? out[r.property_id] : []
            list.push(r.target_page_id)
            out[r.property_id] = list
          }
        }
      }

      return out
    },

    queryDatabase({ databaseId, viewId, overrideConfig, search = '', offset = 0, limit = 200 }) {
      const dbRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
      if (!dbRow) return { ok: false, error: { code: 'not-found', message: 'database not found' } }

      const viewRows = db.prepare(`
        SELECT * FROM database_views
        WHERE database_id = ?
        ORDER BY sort_order ASC, created_at ASC
      `).all(databaseId)

      const schema = mapDatabaseSchema(dbRow, viewRows)
      if (schema.views.length === 0) {
        return { ok: false, error: { code: 'internal-error', message: 'database has no views' } }
      }

      const activeView = viewId
        ? schema.views.find(v => v.id === viewId)
        : schema.views[0]
      if (!activeView) {
        return { ok: false, error: { code: 'not-found', message: 'view not found' } }
      }

      const effectiveConfig = overrideConfig
        ? normalizeViewConfig(overrideConfig, activeView.config)
        : activeView.config

      const { pageRows, totalCount, hasMore, groupCounts } = queryDatabaseRows(db, {
        databaseId,
        properties: schema.properties,
        config: effectiveConfig,
        search,
        offset,
        limit,
      })

      /** @type {Record<string, { pageId: string, title: string, icon: string | null, databaseId: string }>} */
      const relationTargets = {}
      /** @type {Map<string, Record<string, unknown>>} */
      const propsByPage = new Map()
      const relPropIds = new Set(schema.properties.filter(p => p.type === 'relation').map(p => p.id))

      for (const pRow of pageRows) {
        /** @type {Record<string, unknown>} */
        const map = {}
        for (const prop of schema.properties) {
          if (prop.type === 'title') map[prop.id] = pRow.title
          else if (prop.type === 'created_time') map[prop.id] = pRow.created_at
          else if (prop.type === 'updated_time') map[prop.id] = pRow.updated_at
          else if (prop.type === 'relation' || prop.type === 'multi_select') map[prop.id] = []
          else if (prop.type === 'checkbox') map[prop.id] = false
          else map[prop.id] = null
        }
        propsByPage.set(pRow.id, map)
      }

      if (pageRows.length > 0) {
        const pageIds = pageRows.map(r => r.id)
        const placeholders = pageIds.map(() => '?').join(', ')

        const propRows = db.prepare(`
          SELECT page_id, property_id, value_json
          FROM page_properties
          WHERE page_id IN (${placeholders})
        `).all(...pageIds)

        for (const pr of propRows) {
          if (relPropIds.has(pr.property_id)) continue
          const targetMap = propsByPage.get(pr.page_id)
          if (!targetMap) continue
          try {
            targetMap[pr.property_id] = pr.value_json === null ? null : JSON.parse(pr.value_json)
          } catch {
            targetMap[pr.property_id] = null
          }
        }

        if (relPropIds.size > 0) {
          const relRows = db.prepare(`
            SELECT dr.source_page_id, dr.property_id, dr.target_page_id,
                   tp.title AS target_title, tp.icon AS target_icon, tp.database_id AS target_db_id
            FROM database_relations dr
            JOIN pages tp ON tp.id = dr.target_page_id
            WHERE dr.source_page_id IN (${placeholders}) AND tp.is_trashed = 0
          `).all(...pageIds)

          for (const rr of relRows) {
            if (!relPropIds.has(rr.property_id)) continue
            const targetMap = propsByPage.get(rr.source_page_id)
            if (targetMap) {
              const list = Array.isArray(targetMap[rr.property_id]) ? targetMap[rr.property_id] : []
              list.push(rr.target_page_id)
              targetMap[rr.property_id] = list
            }
            if (!relationTargets[rr.target_page_id]) {
              relationTargets[rr.target_page_id] = {
                pageId: rr.target_page_id,
                title: rr.target_title,
                icon: rr.target_icon ?? null,
                databaseId: rr.target_db_id ?? '',
              }
            }
          }
        }
      }

      const rows = pageRows.map(pRow => ({
        pageId: pRow.id,
        databaseId: pRow.database_id,
        spaceId: pRow.space_id,
        title: pRow.title,
        icon: pRow.icon ?? null,
        cover: pRow.cover ?? null,
        firstImageUrl: fastFirstImageUrl(pRow.content_json),
        sortOrder: pRow.sort_order,
        createdAt: pRow.created_at,
        updatedAt: pRow.updated_at,
        properties: propsByPage.get(pRow.id) ?? {},
      }))

      return {
        ok: true,
        value: {
          database: schema,
          view: activeView,
          rows,
          totalCount,
          hasMore,
          ...(groupCounts !== undefined ? { groupCounts } : {}),
          relationTargets,
        },
      }
    },

    createDatabaseRow({ databaseId, title, icon = null, cover = null, contentJson, properties = {}, sortOrder }) {
      const dbRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
      if (!dbRow) return { ok: false, error: { code: 'not-found', message: 'database not found' } }

      let schemaProps = []
      try {
        schemaProps = JSON.parse(dbRow.properties_json)
      } catch {
        schemaProps = []
      }
      const propMap = new Map(schemaProps.map(p => [p.id, p]))
      const titleProp = schemaProps.find(p => p.type === 'title')

      return inTransaction(() => {
        const now = Date.now()
        const pageId = `pg_${randomUUID().replace(/-/g, '').slice(0, 12)}`
        const doc = contentJson && typeof contentJson === 'object' ? contentJson : emptyDoc()
        const plain = extractPlainText(doc)
        const links = extractPageLinks(doc)

        let cleanTitle = typeof title === 'string' ? title : ''
        if (!cleanTitle && titleProp && properties && properties[titleProp.id] !== undefined) {
          cleanTitle = String(properties[titleProp.id] ?? '')
        }

        let order = sortOrder
        if (typeof order !== 'number' || !Number.isFinite(order)) {
          const maxRow = db.prepare('SELECT MAX(sort_order) AS m FROM pages WHERE database_id = ? AND is_trashed = 0').get(databaseId)
          order = (Number(maxRow?.m) || 0) + 1000
        }

        db.prepare(`
          INSERT INTO pages (
            id, space_id, parent_id, sort_order, title, icon, cover,
            is_favorite, is_full_width, is_trashed, trashed_at,
            kind, database_id, content_json, plain_text, created_at, updated_at
          ) VALUES (?, ?, NULL, ?, ?, ?, ?, 0, 0, 0, NULL, 'page', ?, ?, ?, ?, ?)
        `).run(
          pageId,
          dbRow.space_id,
          order,
          cleanTitle,
          icon ?? null,
          cover ?? null,
          databaseId,
          JSON.stringify(doc),
          plain,
          now,
          now,
        )

        syncPageLinks(pageId, links)
        upsertFts(pageId, cleanTitle, plain)

        if (properties && typeof properties === 'object') {
          const upsertProp = db.prepare(`
            INSERT INTO page_properties (page_id, property_id, value_json, sort_text, sort_number, sort_bool)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(page_id, property_id) DO UPDATE SET
              value_json = excluded.value_json,
              sort_text = excluded.sort_text,
              sort_number = excluded.sort_number,
              sort_bool = excluded.sort_bool
          `)
          const checkTargetExists = db.prepare('SELECT 1 FROM pages WHERE id = ? AND is_trashed = 0')
          const insertRel = db.prepare('INSERT OR IGNORE INTO database_relations (source_page_id, property_id, target_page_id) VALUES (?, ?, ?)')

          for (const [propId, rawVal] of Object.entries(properties)) {
            const propDef = propMap.get(propId)
            if (!propDef || propDef.type === 'title' || propDef.type === 'created_time' || propDef.type === 'updated_time') continue
            const derived = derivePropertyStorage(propDef.type, rawVal)

            if (propDef.type === 'relation') {
              const validTargets = (derived.relationTargetIds ?? []).filter(tid => Boolean(checkTargetExists.get(tid)))
              for (const tid of validTargets) {
                insertRel.run(pageId, propId, tid)
              }
              if (validTargets.length > 0) {
                const valJson = JSON.stringify(validTargets)
                upsertProp.run(pageId, propId, valJson, validTargets.join(','), null, null)
              }
            } else if (!derived.isEmpty) {
              upsertProp.run(pageId, propId, derived.value_json, derived.sort_text, derived.sort_number, derived.sort_bool)
            }
          }
        }

        const pRow = db.prepare('SELECT * FROM pages WHERE id = ?').get(pageId)
        const rowProps = (() => {
          /** @type {Record<string, unknown>} */
          const out = {}
          for (const prop of schemaProps) {
            if (prop.type === 'title') out[prop.id] = pRow.title
            else if (prop.type === 'created_time') out[prop.id] = pRow.created_at
            else if (prop.type === 'updated_time') out[prop.id] = pRow.updated_at
            else if (prop.type === 'relation' || prop.type === 'multi_select') out[prop.id] = []
            else if (prop.type === 'checkbox') out[prop.id] = false
            else out[prop.id] = null
          }
          for (const s of db.prepare('SELECT property_id, value_json FROM page_properties WHERE page_id = ?').all(pageId)) {
            try {
              out[s.property_id] = s.value_json === null ? null : JSON.parse(s.value_json)
            } catch {
              out[s.property_id] = null
            }
          }
          return out
        })()

        const row = {
          pageId: pRow.id,
          databaseId: pRow.database_id,
          spaceId: pRow.space_id,
          title: pRow.title,
          icon: pRow.icon ?? null,
          cover: pRow.cover ?? null,
          firstImageUrl: fastFirstImageUrl(pRow.content_json),
          sortOrder: pRow.sort_order,
          createdAt: pRow.created_at,
          updatedAt: pRow.updated_at,
          properties: rowProps,
        }

        return { ok: true, value: { row, page: mapPageFull(pRow) } }
      })
    },

    updateDatabaseRowProps({ pageId, properties = {} }) {
      return inTransaction(() => {
        const pRow = db.prepare('SELECT * FROM pages WHERE id = ?').get(pageId)
        if (!pRow) return { ok: false, error: { code: 'not-found', message: 'row page not found' } }
        if (!pRow.database_id) return { ok: false, error: { code: 'bad-request', message: 'page is not a database row' } }

        const dbRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(pRow.database_id)
        if (!dbRow) return { ok: false, error: { code: 'not-found', message: 'parent database not found' } }

        let schemaProps = []
        try {
          schemaProps = JSON.parse(dbRow.properties_json)
        } catch {
          schemaProps = []
        }
        const propMap = new Map(schemaProps.map(p => [p.id, p]))

        const upsertProp = db.prepare(`
          INSERT INTO page_properties (page_id, property_id, value_json, sort_text, sort_number, sort_bool)
          VALUES (?, ?, ?, ?, ?, ?)
          ON CONFLICT(page_id, property_id) DO UPDATE SET
            value_json = excluded.value_json,
            sort_text = excluded.sort_text,
            sort_number = excluded.sort_number,
            sort_bool = excluded.sort_bool
        `)
        const delProp = db.prepare('DELETE FROM page_properties WHERE page_id = ? AND property_id = ?')
        const delRel = db.prepare('DELETE FROM database_relations WHERE source_page_id = ? AND property_id = ?')
        const insertRel = db.prepare('INSERT OR IGNORE INTO database_relations (source_page_id, property_id, target_page_id) VALUES (?, ?, ?)')
        const checkTargetExists = db.prepare('SELECT 1 FROM pages WHERE id = ? AND is_trashed = 0')

        let nextTitle = pRow.title
        let titleChanged = false

        for (const [propId, rawVal] of Object.entries(properties)) {
          const propDef = propMap.get(propId)
          if (!propDef) continue
          if (propDef.type === 'created_time' || propDef.type === 'updated_time') continue

          if (propDef.type === 'title') {
            nextTitle = rawVal === null || rawVal === undefined ? '' : String(rawVal)
            titleChanged = true
            continue
          }

          const derived = derivePropertyStorage(propDef.type, rawVal)
          if (propDef.type === 'relation') {
            delRel.run(pageId, propId)
            const validTargets = (derived.relationTargetIds ?? []).filter(tid => Boolean(checkTargetExists.get(tid)))
            for (const tid of validTargets) {
              insertRel.run(pageId, propId, tid)
            }
            if (validTargets.length > 0) {
              upsertProp.run(pageId, propId, JSON.stringify(validTargets), validTargets.join(','), null, null)
            } else {
              delProp.run(pageId, propId)
            }
          } else if (derived.isEmpty) {
            delProp.run(pageId, propId)
          } else {
            upsertProp.run(pageId, propId, derived.value_json, derived.sort_text, derived.sort_number, derived.sort_bool)
          }
        }

        const now = Date.now()
        if (titleChanged) {
          db.prepare('UPDATE pages SET title = ?, updated_at = ? WHERE id = ?').run(nextTitle, now, pageId)
          if (!pRow.is_trashed) upsertFts(pageId, nextTitle, pRow.plain_text ?? '')
        } else {
          db.prepare('UPDATE pages SET updated_at = ? WHERE id = ?').run(now, pageId)
        }

        const updatedPage = db.prepare('SELECT * FROM pages WHERE id = ?').get(pageId)
        /** @type {Record<string, unknown>} */
        const rowProps = {}
        const relPropIds = new Set()
        for (const prop of schemaProps) {
          if (prop.type === 'title') rowProps[prop.id] = updatedPage.title
          else if (prop.type === 'created_time') rowProps[prop.id] = updatedPage.created_at
          else if (prop.type === 'updated_time') rowProps[prop.id] = updatedPage.updated_at
          else if (prop.type === 'relation') {
            relPropIds.add(prop.id)
            rowProps[prop.id] = []
          } else if (prop.type === 'multi_select') rowProps[prop.id] = []
          else if (prop.type === 'checkbox') rowProps[prop.id] = false
          else rowProps[prop.id] = null
        }
        for (const s of db.prepare('SELECT property_id, value_json FROM page_properties WHERE page_id = ?').all(pageId)) {
          if (relPropIds.has(s.property_id)) continue
          try {
            rowProps[s.property_id] = s.value_json === null ? null : JSON.parse(s.value_json)
          } catch {
            rowProps[s.property_id] = null
          }
        }
        if (relPropIds.size > 0) {
          const rels = db.prepare(`
            SELECT dr.property_id, dr.target_page_id
            FROM database_relations dr
            JOIN pages tp ON tp.id = dr.target_page_id
            WHERE dr.source_page_id = ? AND tp.is_trashed = 0
          `).all(pageId)
          for (const r of rels) {
            if (relPropIds.has(r.property_id)) {
              const list = Array.isArray(rowProps[r.property_id]) ? rowProps[r.property_id] : []
              list.push(r.target_page_id)
              rowProps[r.property_id] = list
            }
          }
        }

        return {
          ok: true,
          value: {
            row: {
              pageId: updatedPage.id,
              databaseId: updatedPage.database_id,
              spaceId: updatedPage.space_id,
              title: updatedPage.title,
              icon: updatedPage.icon ?? null,
              cover: updatedPage.cover ?? null,
              firstImageUrl: fastFirstImageUrl(updatedPage.content_json),
              sortOrder: updatedPage.sort_order,
              createdAt: updatedPage.created_at,
              updatedAt: updatedPage.updated_at,
              properties: rowProps,
            },
          },
        }
      })
    },

    reorderDatabaseRow({ databaseId, pageId, beforePageId = null, afterPageId = null, groupPropertyId = null, groupValue }) {
      const result = inTransaction(() => {
        const pRow = db.prepare('SELECT * FROM pages WHERE id = ? AND database_id = ?').get(pageId, databaseId)
        if (!pRow) return { ok: false, error: { code: 'not-found', message: 'row not found in database' } }

        const dbRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
        if (!dbRow) return { ok: false, error: { code: 'not-found', message: 'database not found' } }

        let schemaProps = []
        try {
          schemaProps = JSON.parse(dbRow.properties_json)
        } catch {
          schemaProps = []
        }

        // Update grouping property if requested (e.g. Board cross-column drag).
        if (typeof groupPropertyId === 'string' && groupPropertyId.trim()) {
          const gp = schemaProps.find(p => p.id === groupPropertyId.trim())
          if (gp && gp.type !== 'title' && gp.type !== 'created_time' && gp.type !== 'updated_time') {
            const derived = derivePropertyStorage(gp.type, groupValue)
            if (gp.type === 'relation') {
              db.prepare('DELETE FROM database_relations WHERE source_page_id = ? AND property_id = ?').run(pageId, gp.id)
              const checkTarget = db.prepare('SELECT 1 FROM pages WHERE id = ? AND is_trashed = 0')
              const insertRel = db.prepare('INSERT OR IGNORE INTO database_relations (source_page_id, property_id, target_page_id) VALUES (?, ?, ?)')
              const valid = (derived.relationTargetIds ?? []).filter(tid => Boolean(checkTarget.get(tid)))
              for (const tid of valid) insertRel.run(pageId, gp.id, tid)
              if (valid.length > 0) {
                db.prepare(`
                  INSERT INTO page_properties (page_id, property_id, value_json, sort_text, sort_number, sort_bool)
                  VALUES (?, ?, ?, ?, NULL, NULL)
                  ON CONFLICT(page_id, property_id) DO UPDATE SET
                    value_json = excluded.value_json, sort_text = excluded.sort_text,
                    sort_number = NULL, sort_bool = NULL
                `).run(pageId, gp.id, JSON.stringify(valid), valid.join(','))
              } else {
                db.prepare('DELETE FROM page_properties WHERE page_id = ? AND property_id = ?').run(pageId, gp.id)
              }
            } else if (derived.isEmpty) {
              db.prepare('DELETE FROM page_properties WHERE page_id = ? AND property_id = ?').run(pageId, gp.id)
            } else {
              db.prepare(`
                INSERT INTO page_properties (page_id, property_id, value_json, sort_text, sort_number, sort_bool)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(page_id, property_id) DO UPDATE SET
                  value_json = excluded.value_json, sort_text = excluded.sort_text,
                  sort_number = excluded.sort_number, sort_bool = excluded.sort_bool
              `).run(pageId, gp.id, derived.value_json, derived.sort_text, derived.sort_number, derived.sort_bool)
            }
          }
        }

        const getOrder = (pid) => {
          if (!pid || pid === pageId) return null
          const r = db.prepare('SELECT sort_order FROM pages WHERE id = ? AND database_id = ? AND is_trashed = 0').get(pid, databaseId)
          return r ? Number(r.sort_order) : null
        }

        let afterOrder = getOrder(afterPageId)
        let beforeOrder = getOrder(beforePageId)
        let nextOrder = pRow.sort_order

        if (afterOrder !== null && beforeOrder !== null) {
          if (Math.abs(beforeOrder - afterOrder) < 1e-6) {
            // Rebalance sort_order cleanly when gap collapses.
            const allRows = db.prepare(`
              SELECT id FROM pages
              WHERE database_id = ? AND is_trashed = 0
              ORDER BY sort_order ASC, created_at ASC
            `).all(databaseId)
            const upd = db.prepare('UPDATE pages SET sort_order = ? WHERE id = ?')
            for (let i = 0; i < allRows.length; i++) {
              upd.run((i + 1) * 1000, allRows[i].id)
            }
            afterOrder = getOrder(afterPageId) ?? 0
            beforeOrder = getOrder(beforePageId) ?? afterOrder + 1000
          }
          nextOrder = (afterOrder + beforeOrder) / 2
        } else if (beforeOrder !== null) {
          const prev = db.prepare(`
            SELECT MAX(sort_order) AS m FROM pages
            WHERE database_id = ? AND is_trashed = 0 AND sort_order < ? AND id != ?
          `).get(databaseId, beforeOrder, pageId)
          const prevOrder = prev?.m !== null && prev?.m !== undefined ? Number(prev.m) : null
          nextOrder = prevOrder !== null ? (prevOrder + beforeOrder) / 2 : beforeOrder - 1000
        } else if (afterOrder !== null) {
          const nxt = db.prepare(`
            SELECT MIN(sort_order) AS m FROM pages
            WHERE database_id = ? AND is_trashed = 0 AND sort_order > ? AND id != ?
          `).get(databaseId, afterOrder, pageId)
          const nxtOrder = nxt?.m !== null && nxt?.m !== undefined ? Number(nxt.m) : null
          nextOrder = nxtOrder !== null ? (afterOrder + nxtOrder) / 2 : afterOrder + 1000
        }

        const now = Date.now()
        db.prepare('UPDATE pages SET sort_order = ?, updated_at = ? WHERE id = ?').run(nextOrder, now, pageId)

        const updatedPage = db.prepare('SELECT * FROM pages WHERE id = ?').get(pageId)
        /** @type {Record<string, unknown>} */
        const rowProps = {}
        const relPropIds = new Set()
        for (const prop of schemaProps) {
          if (prop.type === 'title') rowProps[prop.id] = updatedPage.title
          else if (prop.type === 'created_time') rowProps[prop.id] = updatedPage.created_at
          else if (prop.type === 'updated_time') rowProps[prop.id] = updatedPage.updated_at
          else if (prop.type === 'relation') {
            relPropIds.add(prop.id)
            rowProps[prop.id] = []
          } else if (prop.type === 'multi_select') rowProps[prop.id] = []
          else if (prop.type === 'checkbox') rowProps[prop.id] = false
          else rowProps[prop.id] = null
        }
        for (const s of db.prepare('SELECT property_id, value_json FROM page_properties WHERE page_id = ?').all(pageId)) {
          if (relPropIds.has(s.property_id)) continue
          try {
            rowProps[s.property_id] = s.value_json === null ? null : JSON.parse(s.value_json)
          } catch {
            rowProps[s.property_id] = null
          }
        }
        if (relPropIds.size > 0) {
          const rels = db.prepare(`
            SELECT dr.property_id, dr.target_page_id
            FROM database_relations dr
            JOIN pages tp ON tp.id = dr.target_page_id
            WHERE dr.source_page_id = ? AND tp.is_trashed = 0
          `).all(pageId)
          for (const r of rels) {
            if (relPropIds.has(r.property_id)) {
              const list = Array.isArray(rowProps[r.property_id]) ? rowProps[r.property_id] : []
              list.push(r.target_page_id)
              rowProps[r.property_id] = list
            }
          }
        }

        return {
          ok: true,
          value: {
            row: {
              pageId: updatedPage.id,
              databaseId: updatedPage.database_id,
              spaceId: updatedPage.space_id,
              title: updatedPage.title,
              icon: updatedPage.icon ?? null,
              cover: updatedPage.cover ?? null,
              firstImageUrl: fastFirstImageUrl(updatedPage.content_json),
              sortOrder: updatedPage.sort_order,
              createdAt: updatedPage.created_at,
              updatedAt: updatedPage.updated_at,
              properties: rowProps,
            },
          },
        }
      })
      return result
    },

    close() {
      try {
        db.close()
      } catch {
        // Already closed.
      }
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Step B: Workspace-bound spaces, DSH Session mapping & Overview helpers
    // ─────────────────────────────────────────────────────────────────────────

    ensureSpaceForWorkspace({ workspacePath, workspaceName } = {}) {
      const normalizeWsPath = (p) => {
        if (typeof p !== 'string') return ''
        const trimmed = p.trim()
        if (!trimmed) return ''
        const resolved = path.resolve(trimmed).replace(/[\\/]+$/, '')
        return process.platform === 'win32' ? resolved.toLowerCase() : resolved
      }

      const targetKey = normalizeWsPath(workspacePath)
      const allSpaces = db.prepare('SELECT * FROM spaces ORDER BY sort_order ASC, created_at ASC').all()

      if (targetKey) {
        const matched = allSpaces.find(row => row.bound_workspace_path && normalizeWsPath(row.bound_workspace_path) === targetKey)
        if (matched) return mapSpace(matched)
        const cleanPath = String(workspacePath).trim()
        const cleanName = (typeof workspaceName === 'string' && workspaceName.trim())
          ? workspaceName.trim()
          : (path.basename(cleanPath) || cleanPath)
        const now = Date.now()
        const spaceId = `sp_${randomUUID().replace(/-/g, '').slice(0, 12)}`
        const order = nextSpaceOrder()
        db.prepare(`
          INSERT INTO spaces (id, name, icon, sort_order, bound_workspace_path, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `).run(spaceId, cleanName, '📁', order, cleanPath, now, now)
        return mapSpace(db.prepare('SELECT * FROM spaces WHERE id = ?').get(spaceId))
      }

      if (allSpaces.length > 0) return mapSpace(allSpaces[0])
      const now = Date.now()
      const spaceId = `sp_${randomUUID().replace(/-/g, '').slice(0, 12)}`
      db.prepare(`
        INSERT INTO spaces (id, name, icon, sort_order, bound_workspace_path, created_at, updated_at)
        VALUES (?, ?, ?, ?, NULL, ?, ?)
      `).run(spaceId, 'Personal', '🏠', 1000, now, now)
      return mapSpace(db.prepare('SELECT * FROM spaces WHERE id = ?').get(spaceId))
    },

    getPageBySessionId(sessionId) {
      if (typeof sessionId !== 'string' || !sessionId.trim()) return null
      const row = db.prepare(`
        SELECT p.*, d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.session_id = ? AND p.is_trashed = 0
        LIMIT 1
      `).get(sessionId.trim())
      return row ? mapPageFull(row) : null
    },

    setPageSessionId(pageId, sessionId) {
      const existing = db.prepare('SELECT id FROM pages WHERE id = ?').get(pageId)
      if (!existing) return null
      const nextSid = (typeof sessionId === 'string' && sessionId.trim()) ? sessionId.trim() : null
      const now = Date.now()
      db.prepare('UPDATE pages SET session_id = ?, updated_at = ? WHERE id = ?').run(nextSid, now, pageId)
      const row = db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.id = ?
      `).get(pageId)
      return row ? mapPageMeta(row) : null
    },

    listSessionPageMappings() {
      return db.prepare(`
        SELECT p.session_id AS sessionId,
               p.id AS pageId,
               p.title,
               p.icon,
               p.kind,
               d.id AS ownedDatabaseId,
               p.space_id AS spaceId
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.session_id IS NOT NULL AND p.is_trashed = 0
        ORDER BY p.updated_at DESC
      `).all().map(r => ({
        sessionId: r.sessionId,
        pageId: r.pageId,
        title: r.title,
        icon: r.icon ?? null,
        kind: r.kind || 'page',
        ownedDatabaseId: r.ownedDatabaseId ?? null,
        spaceId: r.spaceId,
      }))
    },

    findRootSessionIdForPage(pageId) {
      let currentId = pageId
      const visited = new Set()
      const stmt = db.prepare('SELECT id, parent_id, session_id FROM pages WHERE id = ? AND is_trashed = 0')
      while (currentId && !visited.has(currentId)) {
        visited.add(currentId)
        const row = stmt.get(currentId)
        if (!row) return null
        if (row.session_id) return row.session_id
        currentId = row.parent_id
      }
      return null
    },

    listOverview({ spaceId } = {}) {
      const spaces = db.prepare('SELECT * FROM spaces ORDER BY sort_order ASC, created_at ASC').all().map(mapSpace)
      const spaceFilter = typeof spaceId === 'string' && spaceId.trim() ? spaceId.trim() : null

      const resolveRootSid = (pageId, directSid) => {
        if (directSid) return directSid
        let currentId = pageId
        const visited = new Set()
        const stmt = db.prepare('SELECT id, parent_id, session_id FROM pages WHERE id = ? AND is_trashed = 0')
        while (currentId && !visited.has(currentId)) {
          visited.add(currentId)
          const r = stmt.get(currentId)
          if (!r) return null
          if (r.session_id) return r.session_id
          currentId = r.parent_id
        }
        return null
      }

      const baseWhere = spaceFilter
        ? 'WHERE p.is_trashed = 0 AND p.database_id IS NULL AND NOT (p.kind = \'database\' AND COALESCE(d.is_inline, 0) = 1) AND p.space_id = ?'
        : 'WHERE p.is_trashed = 0 AND p.database_id IS NULL AND NOT (p.kind = \'database\' AND COALESCE(d.is_inline, 0) = 1)'
      const baseParams = spaceFilter ? [spaceFilter] : []

      const favorites = db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        ${baseWhere} AND p.is_favorite = 1
        ORDER BY p.updated_at DESC
        LIMIT 30
      `).all(...baseParams).map(row => ({
        ...mapPageMeta(row),
        rootSessionId: resolveRootSid(row.id, row.session_id),
      }))

      const recent = db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        ${baseWhere}
        ORDER BY p.updated_at DESC
        LIMIT 30
      `).all(...baseParams).map(row => ({
        ...mapPageMeta(row),
        rootSessionId: resolveRootSid(row.id, row.session_id),
      }))

      const dbWhere = spaceFilter
        ? 'WHERE p.is_trashed = 0 AND d.space_id = ?'
        : 'WHERE p.is_trashed = 0'
      const databases = db.prepare(`
        SELECT d.id, d.space_id, d.page_id, d.title, d.icon, d.description, d.is_inline,
               d.created_at, d.updated_at, p.session_id,
               (SELECT COUNT(*) FROM pages rp WHERE rp.database_id = d.id AND rp.is_trashed = 0) AS row_count
        FROM databases d
        JOIN pages p ON p.id = d.page_id
        ${dbWhere}
        ORDER BY d.updated_at DESC
      `).all(...baseParams).map(r => ({
        id: r.id,
        spaceId: r.space_id,
        pageId: r.page_id,
        title: r.title,
        icon: r.icon ?? null,
        description: r.description ?? '',
        isInline: Boolean(r.is_inline),
        rowCount: Number(r.row_count ?? 0),
        sessionId: r.session_id ?? null,
        rootSessionId: resolveRootSid(r.page_id, r.session_id),
        createdAt: r.created_at,
        updatedAt: r.updated_at,
      }))

      const trashRow = spaceFilter
        ? db.prepare('SELECT COUNT(*) AS count FROM pages WHERE is_trashed = 1 AND space_id = ?').get(spaceFilter)
        : db.prepare('SELECT COUNT(*) AS count FROM pages WHERE is_trashed = 1').get()

      return {
        spaces,
        favorites,
        recent,
        databases,
        trashCount: Number(trashRow?.count ?? 0),
      }
    },
  }
}
