/**
 * SQLite schema initialization, idempotent migrations, seed, row mappers,
 * and shared internal helpers for `lib/store.js`.
 *
 * @module dsh-my-notion/lib/store/schema
 */

import { randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

import { emptyDoc, extractFirstImageUrl, extractPlainText, welcomeDoc } from '../content.js'
import { buildDefaultViewConfig, normalizeViewConfig } from '../db-query.js'

/**
 * Map a SQLite space row into a clean API object.
 * @param {any} row
 */
export function mapSpace(row) {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    sortOrder: row.sort_order,
    boundWorkspacePath: row.bound_workspace_path ?? null,
    storageKind: row.storage_kind === 'local_markdown' ? 'local_markdown' : 'sqlite',
    localRootPath: row.local_root_path ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

/**
 * Map a SQLite page metadata row (no body JSON) into a clean API object.
 * @param {any} row
 */
export function mapPageMeta(row) {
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
    isLocked: Boolean(row.is_locked),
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
export function mapDatabaseView(row, properties = []) {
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
export function mapDatabaseSchema(row, viewRows = []) {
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
export function fastFirstImageUrl(contentJsonStr) {
  if (typeof contentJsonStr !== 'string' || !contentJsonStr.includes('"image"')) {
    return null
  }
  return extractFirstImageUrl(contentJsonStr)
}

/**
 * Map a full SQLite page row including parsed `contentJson` and `plainText`.
 * @param {any} row
 */
export function mapPageFull(row) {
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
export function buildFtsQuery(rawQuery) {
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
export function escapeLike(input) {
  return input.replace(/[\\%_]/g, '\\$&')
}

/**
 * Build a plain-text excerpt and highlighted segments around the first match.
 * @param {string} title
 * @param {string} plainText
 * @param {string} query
 */
export function buildSnippet(title, plainText, query) {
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
export function splitHighlights(text, query) {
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

/**
 * Open SQLite database, run idempotent DDL/migrations, seed initial workspace if empty,
 * and return shared low-level helpers used by domain store modules.
 *
 * @param {string} dataDir
 */
function openAndMigrate(dbPath) {
  const db = new DatabaseSync(dbPath)
  db.exec('PRAGMA busy_timeout = 5000;')
  db.exec('PRAGMA journal_mode = WAL;')
  db.exec('PRAGMA foreign_keys = ON;')
  db.exec('PRAGMA synchronous = NORMAL;')
  db.exec('PRAGMA temp_store = MEMORY;')
  db.exec('PRAGMA cache_size = -32000;')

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
      is_locked INTEGER NOT NULL DEFAULT 0,
      is_trashed INTEGER NOT NULL DEFAULT 0,
      trashed_at INTEGER,
      content_json TEXT NOT NULL,
      plain_text TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_pages_space_parent
      ON pages(space_id, parent_id, sort_order);
    CREATE INDEX IF NOT EXISTS idx_pages_parent
      ON pages(parent_id, is_trashed, sort_order);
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

  // Idempotent Phase 2 + Step B + v0.4.0 + local_markdown migrations for existing SQLite databases.
  const spaceCols = new Set(db.prepare('PRAGMA table_info(spaces)').all().map(col => col.name))
  if (!spaceCols.has('storage_kind')) {
    db.exec("ALTER TABLE spaces ADD COLUMN storage_kind TEXT NOT NULL DEFAULT 'sqlite';")
  }
  if (!spaceCols.has('local_root_path')) {
    db.exec('ALTER TABLE spaces ADD COLUMN local_root_path TEXT;')
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS local_trash (
      id TEXT PRIMARY KEY,
      space_id TEXT NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
      original_rel_path TEXT NOT NULL,
      trash_rel_path TEXT NOT NULL,
      title TEXT NOT NULL,
      entry_kind TEXT NOT NULL DEFAULT 'file',
      trashed_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_local_trash_space
      ON local_trash(space_id, trashed_at DESC);
  `)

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
  if (!pageCols.has('is_locked')) {
    db.exec('ALTER TABLE pages ADD COLUMN is_locked INTEGER NOT NULL DEFAULT 0;')
  }
  if (!pageCols.has('first_image_url')) {
    db.exec('ALTER TABLE pages ADD COLUMN first_image_url TEXT;')
    const imgRows = db.prepare(`SELECT id, content_json FROM pages WHERE content_json LIKE '%"image"%'`).all()
    if (imgRows.length > 0) {
      const updImg = db.prepare('UPDATE pages SET first_image_url = ? WHERE id = ?')
      db.exec('BEGIN IMMEDIATE;')
      try {
        for (const r of imgRows) {
          const url = fastFirstImageUrl(r.content_json)
          if (url) updImg.run(url, r.id)
        }
        db.exec('COMMIT;')
      } catch (err) {
        try { db.exec('ROLLBACK;') } catch { /* ignore */ }
        throw err
      }
    }
  }
  db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_pages_session_id
      ON pages(session_id) WHERE session_id IS NOT NULL;
  `)

  // Ensure pages_fts.rowid is aligned with pages.rowid for O(log N) updates/deletes.
  const ftsMismatch = db.prepare(`
    SELECT 1 FROM pages_fts f
    LEFT JOIN pages p ON p.rowid = f.rowid AND p.id = f.page_id AND p.is_trashed = 0
    WHERE p.id IS NULL
    LIMIT 1
  `).get()
  const ftsMissing = !ftsMismatch && db.prepare(`
    SELECT 1 FROM pages p
    WHERE p.is_trashed = 0
      AND NOT EXISTS (SELECT 1 FROM pages_fts f WHERE f.rowid = p.rowid AND f.page_id = p.id)
    LIMIT 1
  `).get()
  if (ftsMismatch || ftsMissing) {
    db.exec('BEGIN IMMEDIATE;')
    try {
      db.exec('DELETE FROM pages_fts;')
      db.exec(`
        INSERT INTO pages_fts (rowid, page_id, title, plain_text)
        SELECT rowid, id, title, plain_text FROM pages WHERE is_trashed = 0;
      `)
      db.exec('COMMIT;')
    } catch (err) {
      try { db.exec('ROLLBACK;') } catch { /* ignore */ }
      throw err
    }
  }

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

    CREATE TABLE IF NOT EXISTS page_revisions (
      id TEXT PRIMARY KEY,
      page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      content_json TEXT NOT NULL,
      plain_text TEXT NOT NULL DEFAULT '',
      reason TEXT NOT NULL DEFAULT 'auto',
      created_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_page_revisions_page
      ON page_revisions(page_id, created_at DESC);

    CREATE TABLE IF NOT EXISTS templates (
      id TEXT PRIMARY KEY,
      space_id TEXT REFERENCES spaces(id) ON DELETE CASCADE,
      database_id TEXT REFERENCES databases(id) ON DELETE CASCADE,
      kind TEXT NOT NULL DEFAULT 'page',
      title TEXT NOT NULL,
      icon TEXT,
      content_json TEXT NOT NULL,
      properties_json TEXT NOT NULL DEFAULT '{}',
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_templates_space_kind
      ON templates(space_id, kind, updated_at DESC);
    CREATE INDEX IF NOT EXISTS idx_templates_db
      ON templates(database_id, updated_at DESC);
  `)

  return db
}

export function initStoreDatabase(dataDir) {
  const resolvedDataDir = path.resolve(dataDir)
  const assetsDir = path.join(resolvedDataDir, 'assets')
  const localTrashDir = path.join(resolvedDataDir, 'local-trash')
  const dbPath = path.join(resolvedDataDir, 'workspace.sqlite')

  mkdirSync(assetsDir, { recursive: true })

  const MAX_STMT_CACHE = 256
  let currentDb = openAndMigrate(dbPath)
  /** @type {Map<string, import('node:sqlite').StatementSync>} */
  const stmtCache = new Map()
  /** @type {Map<PropertyKey, unknown>} */
  const boundMethodCache = new Map()

  const cachedPrepare = (sql) => {
    const existing = stmtCache.get(sql)
    if (existing) {
      // Refresh LRU order.
      stmtCache.delete(sql)
      stmtCache.set(sql, existing)
      return existing
    }
    const stmt = currentDb.prepare(sql)
    if (stmtCache.size >= MAX_STMT_CACHE) {
      const oldestKey = stmtCache.keys().next().value
      if (oldestKey !== undefined) stmtCache.delete(oldestKey)
    }
    stmtCache.set(sql, stmt)
    return stmt
  }

  /** @type {import('node:sqlite').DatabaseSync} */
  const db = new Proxy(/** @type {any} */ ({}), {
    get(_target, prop) {
      if (prop === 'prepare') return cachedPrepare
      if (boundMethodCache.has(prop)) return boundMethodCache.get(prop)
      const val = currentDb[prop]
      if (typeof val === 'function') {
        const bound = val.bind(currentDb)
        boundMethodCache.set(prop, bound)
        return bound
      }
      return val
    },
  })

  const reopen = () => {
    stmtCache.clear()
    boundMethodCache.clear()
    try {
      currentDb.close()
    } catch {
      // Already closed.
    }
    mkdirSync(assetsDir, { recursive: true })
    currentDb = openAndMigrate(dbPath)
  }

  const closeRaw = () => {
    stmtCache.clear()
    boundMethodCache.clear()
    try {
      currentDb.close()
    } catch {
      // Already closed.
    }
  }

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
    const row = db.prepare('SELECT rowid FROM pages WHERE id = ?').get(pageId)
    if (row && row.rowid !== undefined && row.rowid !== null) {
      db.prepare('DELETE FROM pages_fts WHERE rowid = ?').run(row.rowid)
      db.prepare('INSERT INTO pages_fts (rowid, page_id, title, plain_text) VALUES (?, ?, ?, ?)').run(row.rowid, pageId, title, plainText)
    } else {
      db.prepare('DELETE FROM pages_fts WHERE page_id = ?').run(pageId)
      db.prepare('INSERT INTO pages_fts (page_id, title, plain_text) VALUES (?, ?, ?)').run(pageId, title, plainText)
    }
  }

  const deleteFts = (pageId) => {
    const row = db.prepare('SELECT rowid FROM pages WHERE id = ?').get(pageId)
    if (row && row.rowid !== undefined && row.rowid !== null) {
      db.prepare('DELETE FROM pages_fts WHERE rowid = ?').run(row.rowid)
    } else {
      db.prepare('DELETE FROM pages_fts WHERE page_id = ?').run(pageId)
    }
  }

  const deleteFtsByIds = (pageIds) => {
    if (!Array.isArray(pageIds) || pageIds.length === 0) return
    const CHUNK = 400
    for (let i = 0; i < pageIds.length; i += CHUNK) {
      const slice = pageIds.slice(i, i + CHUNK)
      const ph = slice.map(() => '?').join(', ')
      db.prepare(`DELETE FROM pages_fts WHERE rowid IN (SELECT rowid FROM pages WHERE id IN (${ph}))`).run(...slice)
    }
  }

  const deleteFtsForSpace = (spaceId) => {
    db.prepare('DELETE FROM pages_fts WHERE rowid IN (SELECT rowid FROM pages WHERE space_id = ?)').run(spaceId)
  }

  const deleteFtsForDatabase = (databaseId, hostPageId) => {
    db.prepare('DELETE FROM pages_fts WHERE rowid IN (SELECT rowid FROM pages WHERE database_id = ? OR id = ?)').run(databaseId, hostPageId)
  }

  const deleteFtsForTrashed = () => {
    db.prepare('DELETE FROM pages_fts WHERE rowid IN (SELECT rowid FROM pages WHERE is_trashed = 1)').run()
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

  return {
    resolvedDataDir,
    assetsDir,
    localTrashDir,
    dbPath,
    db,
    reopen,
    closeRaw,
    inTransaction,
    upsertFts,
    deleteFts,
    deleteFtsByIds,
    deleteFtsForSpace,
    deleteFtsForDatabase,
    deleteFtsForTrashed,
    syncPageLinks,
    nextSpaceOrder,
    nextPageOrder,
  }
}
