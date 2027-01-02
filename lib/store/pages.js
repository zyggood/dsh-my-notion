/**
 * Pages CRUD, hierarchy/tree traversal, trash cascade/restore, and FTS5 + CJK search.
 *
 * @module dsh-my-notion/lib/store/pages
 */

import { randomUUID } from 'node:crypto'

import { emptyDoc, extractPageLinks, extractPlainText } from '../content.js'
import {
  buildFtsQuery,
  buildSnippet,
  escapeLike,
  fastFirstImageUrl,
  mapPageFull,
  mapPageMeta,
} from './schema.js'

const CJK_RE = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/

/**
 * Create page domain methods.
 * @param {ReturnType<import('./schema.js').initStoreDatabase>} deps
 */
export function createPagesStore({ db, inTransaction, upsertFts, deleteFts, deleteFtsByIds, deleteFtsForTrashed, syncPageLinks, nextPageOrder }) {

  const collectDescendantIds = (rootId) => {
    const rows = db.prepare(`
      WITH RECURSIVE tree(id, path, depth) AS (
        SELECT id, '|' || id || '|', 1
        FROM pages
        WHERE parent_id = ?
        UNION ALL
        SELECT p.id, t.path || p.id || '|', t.depth + 1
        FROM pages p
        JOIN tree t ON p.parent_id = t.id
        WHERE t.depth < 64 AND INSTR(t.path, '|' || p.id || '|') = 0
      )
      SELECT DISTINCT id FROM tree WHERE id != ?
    `).all(rootId, rootId)
    return rows.map(r => r.id)
  }

  let lastTrashTs = 0

  /**
   * Collect all descendant pages and hosted database rows reachable from `rootIds`
   * using single-parameter prepared statements (safe for large databases).
   * Includes the initial `rootIds`.
   * @param {string[]} rootIds
   * @returns {string[]}
   */
  const collectSubtreeWithRows = (rootIds) => {
    const ids = (Array.isArray(rootIds) ? rootIds : [rootIds]).filter(Boolean)
    const visited = new Set()
    const queue = []
    for (const id of ids) {
      if (!visited.has(id)) {
        visited.add(id)
        queue.push(id)
      }
    }
    const findChildren = db.prepare('SELECT id FROM pages WHERE parent_id = ?')
    const findOwnedRows = db.prepare(`
      SELECT p.id
      FROM pages p
      JOIN databases d ON d.id = p.database_id
      WHERE d.page_id = ?
    `)
    while (queue.length > 0) {
      const current = queue.shift()
      for (const row of findChildren.all(current)) {
        if (!visited.has(row.id)) {
          visited.add(row.id)
          queue.push(row.id)
        }
      }
      for (const row of findOwnedRows.all(current)) {
        if (!visited.has(row.id)) {
          visited.add(row.id)
          queue.push(row.id)
        }
      }
    }
    return [...visited]
  }

  /**
   * Collect row page IDs belonging to databases hosted by `hostIds` recursively
   * (following row -> hosted database -> row chains only, not ordinary child subpages).
   * Excludes the initial `hostIds`.
   * @param {string[]} hostIds
   * @returns {string[]}
   */
  const collectOwnedRowsRecursive = (hostIds) => {
    const ids = (Array.isArray(hostIds) ? hostIds : [hostIds]).filter(Boolean)
    const initial = new Set(ids)
    const seen = new Set(ids)
    const queue = [...initial]
    const findOwnedRows = db.prepare(`
      SELECT p.id
      FROM pages p
      JOIN databases d ON d.id = p.database_id
      WHERE d.page_id = ?
    `)
    const out = []
    while (queue.length > 0) {
      const current = queue.shift()
      for (const row of findOwnedRows.all(current)) {
        if (!seen.has(row.id)) {
          seen.add(row.id)
          out.push(row.id)
          queue.push(row.id)
        }
      }
    }
    return out
  }

  return {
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
               p.is_favorite, p.is_full_width, p.is_locked, p.is_trashed, p.trashed_at,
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
               p.is_favorite, p.is_full_width, p.is_locked, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.id = ?
      `).get(id)
      return row ? mapPageMeta(row) : null
    },

    getBreadcrumbs(id) {
      const rows = db.prepare(`
        WITH RECURSIVE chain(id, space_id, parent_id, title, icon, is_trashed, depth, path) AS (
          SELECT id, space_id, parent_id, title, icon, is_trashed, 0, '|' || id || '|'
          FROM pages
          WHERE id = ?
          UNION ALL
          SELECT p.id, p.space_id, p.parent_id, p.title, p.icon, p.is_trashed, c.depth + 1, c.path || p.id || '|'
          FROM pages p
          JOIN chain c ON p.id = c.parent_id
          WHERE c.depth < 64 AND INSTR(c.path, '|' || p.id || '|') = 0
        )
        SELECT id, space_id, title, icon, is_trashed
        FROM chain
        ORDER BY depth DESC
      `).all(id)
      return rows.map(row => ({
        id: row.id,
        spaceId: row.space_id,
        title: row.title,
        icon: row.icon ?? null,
        isTrashed: Boolean(row.is_trashed),
      }))
    },

    getChildren(id) {
      return db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_locked, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        WHERE p.parent_id = ? AND p.is_trashed = 0
        ORDER BY p.sort_order ASC, p.created_at ASC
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
        const docStr = JSON.stringify(doc)
        const firstImageUrl = fastFirstImageUrl(docStr)

        db.prepare(`
          INSERT INTO pages (
            id, space_id, parent_id, sort_order, title, icon, cover,
            is_favorite, is_full_width, is_trashed, trashed_at,
            content_json, plain_text, first_image_url, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NULL, ?, ?, ?, ?, ?)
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
          docStr,
          plain,
          firstImageUrl,
          now,
          now,
        )

        syncPageLinks(pageId, links)
        upsertFts(pageId, cleanTitle, plain)
        return {
          id: pageId,
          spaceId,
          parentId: parentId ?? null,
          sortOrder: order,
          title: cleanTitle,
          icon: icon ?? null,
          cover: cover ?? null,
          isFavorite: Boolean(isFavorite),
          isFullWidth: Boolean(isFullWidth),
          isLocked: false,
          isTrashed: false,
          trashedAt: null,
          kind: 'page',
          databaseId: null,
          sessionId: null,
          createdAt: now,
          updatedAt: now,
          contentJson: doc,
          plainText: plain,
        }
      })
    },

    savePage(id, patch = {}) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT * FROM pages WHERE id = ?').get(id)
        if (!existing) return null

        const unlocking = patch.isLocked === false
        const editsBodyOrTitle = patch.title !== undefined || patch.contentJson !== undefined
        if (existing.is_locked && !unlocking && editsBodyOrTitle) {
          const titleChanged = patch.title !== undefined && String(patch.title) !== existing.title
          let bodyChanged = false
          if (patch.contentJson !== undefined) {
            const doc = patch.contentJson && typeof patch.contentJson === 'object' ? patch.contentJson : emptyDoc()
            bodyChanged = JSON.stringify(doc) !== existing.content_json
          }
          if (titleChanged || bodyChanged) {
            return { locked: true, page: mapPageFull(existing) }
          }
        }

        const title = patch.title !== undefined ? String(patch.title) : existing.title
        const icon = patch.icon !== undefined ? (patch.icon === null || patch.icon === '' ? null : String(patch.icon)) : existing.icon
        const cover = patch.cover !== undefined ? (patch.cover === null || patch.cover === '' ? null : String(patch.cover)) : existing.cover
        const isFavorite = patch.isFavorite !== undefined ? (patch.isFavorite ? 1 : 0) : existing.is_favorite
        const isFullWidth = patch.isFullWidth !== undefined ? (patch.isFullWidth ? 1 : 0) : existing.is_full_width
        const isLocked = patch.isLocked !== undefined ? (patch.isLocked ? 1 : 0) : (existing.is_locked ? 1 : 0)

        let contentStr = existing.content_json
        let plainText = existing.plain_text
        let firstImageUrl = existing.first_image_url ?? null
        let parsedDocForReturn = null
        let shouldSyncLinks = false
        let links = []

        if (patch.contentJson !== undefined) {
          const doc = patch.contentJson && typeof patch.contentJson === 'object' ? patch.contentJson : emptyDoc()
          parsedDocForReturn = doc
          contentStr = JSON.stringify(doc)
          plainText = extractPlainText(doc)
          firstImageUrl = fastFirstImageUrl(contentStr)
          links = extractPageLinks(doc)
          shouldSyncLinks = true
        }

        // Forced snapshot (agent / before_restore / manual reason) before modification.
        if (typeof patch.revisionReason === 'string' && patch.revisionReason.trim()) {
          const nowCheck = Date.now()
          const safeReason = patch.revisionReason.trim().slice(0, 40)
          const revId = `rv_${randomUUID().replace(/-/g, '').slice(0, 12)}`
          db.prepare(`
            INSERT INTO page_revisions (id, page_id, title, content_json, plain_text, reason, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `).run(revId, id, existing.title, existing.content_json, existing.plain_text ?? '', safeReason, nowCheck)
          db.prepare(`
            DELETE FROM page_revisions
            WHERE page_id = ? AND id NOT IN (
              SELECT id FROM page_revisions
              WHERE page_id = ?
              ORDER BY created_at DESC, rowid DESC
              LIMIT 50
            )
          `).run(id, id)
        }

        // Throttled automatic revision snapshot before modifying title or body.
        const changed = title !== existing.title || contentStr !== existing.content_json
        if (changed) {
          const nowCheck = Date.now()
          const latestMeta = db.prepare(`
            SELECT created_at
            FROM page_revisions
            WHERE page_id = ?
            ORDER BY created_at DESC, rowid DESC
            LIMIT 1
          `).get(id)
          const minIntervalMs = 5 * 60 * 1000
          const tooSoon = latestMeta && (nowCheck - Number(latestMeta.created_at)) < minIntervalMs
          if (!tooSoon) {
            const latest = latestMeta
              ? db.prepare(`
                  SELECT title, content_json
                  FROM page_revisions
                  WHERE page_id = ?
                  ORDER BY created_at DESC, rowid DESC
                  LIMIT 1
                `).get(id)
              : null
            const sameAsLatest = latest && latest.title === existing.title && latest.content_json === existing.content_json
            if (!sameAsLatest) {
              const revId = `rv_${randomUUID().replace(/-/g, '').slice(0, 12)}`
              db.prepare(`
                INSERT INTO page_revisions (id, page_id, title, content_json, plain_text, reason, created_at)
                VALUES (?, ?, ?, ?, ?, 'auto', ?)
              `).run(revId, id, existing.title, existing.content_json, existing.plain_text ?? '', nowCheck)
              db.prepare(`
                DELETE FROM page_revisions
                WHERE page_id = ? AND id NOT IN (
                  SELECT id FROM page_revisions
                  WHERE page_id = ?
                  ORDER BY created_at DESC, rowid DESC
                  LIMIT 50
                )
              `).run(id, id)
            }
          }
        }

        const now = Date.now()
        db.prepare(`
          UPDATE pages
          SET title = ?, icon = ?, cover = ?, is_favorite = ?, is_full_width = ?, is_locked = ?,
              content_json = ?, plain_text = ?, first_image_url = ?, updated_at = ?
          WHERE id = ?
        `).run(title, icon, cover, isFavorite, isFullWidth, isLocked, contentStr, plainText, firstImageUrl, now, id)

        if (shouldSyncLinks) {
          syncPageLinks(id, links)
        }
        const ftsTextChanged = title !== existing.title || plainText !== existing.plain_text
        if (!existing.is_trashed && ftsTextChanged) {
          upsertFts(id, title, plainText)
        }

        if (parsedDocForReturn !== null) {
          return {
            ...mapPageMeta({
              ...existing,
              title,
              icon,
              cover,
              is_favorite: isFavorite,
              is_full_width: isFullWidth,
              is_locked: isLocked,
              updated_at: now,
            }),
            contentJson: parsedDocForReturn,
            plainText: plainText ?? '',
          }
        }
        return mapPageFull({
          ...existing,
          title,
          icon,
          cover,
          is_favorite: isFavorite,
          is_full_width: isFullWidth,
          is_locked: isLocked,
          content_json: contentStr,
          plain_text: plainText,
          updated_at: now,
        })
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

        // If moving to a different space, move all descendants, hosted databases, row templates, and their rows with it.
        if (nextSpaceId !== existing.space_id) {
          const movedIds = collectSubtreeWithRows([id])
          const updateSpaceStmt = db.prepare('UPDATE pages SET space_id = ?, updated_at = ? WHERE id = ?')
          const updateDbSpaceStmt = db.prepare('UPDATE databases SET space_id = ?, updated_at = ? WHERE page_id = ?')
          const updateTplSpaceStmt = db.prepare(`
            UPDATE templates SET space_id = ?, updated_at = ?
            WHERE database_id IN (SELECT id FROM databases WHERE page_id = ?)
          `)
          for (const pid of movedIds) {
            if (pid !== id) {
              updateSpaceStmt.run(nextSpaceId, now, pid)
            }
            updateDbSpaceStmt.run(nextSpaceId, now, pid)
            updateTplSpaceStmt.run(nextSpaceId, now, pid)
          }
        }

        return mapPageMeta(db.prepare(`
          SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
                 p.is_favorite, p.is_full_width, p.is_locked, p.is_trashed, p.trashed_at,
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
        const existing = db.prepare('SELECT id, is_trashed FROM pages WHERE id = ?').get(id)
        if (!existing) return null
        const now = Math.max(Date.now(), lastTrashTs + 1)
        lastTrashTs = now
        const targets = collectSubtreeWithRows([id])
        const checkStmt = db.prepare('SELECT is_trashed FROM pages WHERE id = ?')
        const stmt = db.prepare('UPDATE pages SET is_trashed = 1, trashed_at = ?, updated_at = ? WHERE id = ?')
        const trashedIds = []
        for (const targetId of targets) {
          const row = checkStmt.get(targetId)
          if (!row) continue
          if (targetId === id || !row.is_trashed) {
            stmt.run(now, now, targetId)
            trashedIds.push(targetId)
          }
        }
        deleteFtsByIds(trashedIds)
        return { id, trashedIds, trashedAt: now }
      })
    },

    restorePage(id) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT * FROM pages WHERE id = ?').get(id)
        if (!existing) return null

        if (existing.database_id) {
          const host = db.prepare(`
            SELECT host.is_trashed
            FROM databases d
            JOIN pages host ON host.id = d.page_id
            WHERE d.id = ?
          `).get(existing.database_id)
          if (host?.is_trashed) {
            return { blockedByHost: true }
          }
        }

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

        // Cascade-restore descendants (and hosted database rows) trashed in the same batch.
        if (existing.trashed_at !== null && existing.trashed_at !== undefined) {
          const cascadeIds = collectSubtreeWithRows([id]).filter(cid => cid !== id)
          const getDesc = db.prepare('SELECT id, title, plain_text, is_trashed, trashed_at FROM pages WHERE id = ?')
          const restoreDesc = db.prepare('UPDATE pages SET is_trashed = 0, trashed_at = NULL, updated_at = ? WHERE id = ?')
          for (const descId of cascadeIds) {
            const desc = getDesc.get(descId)
            if (desc && desc.is_trashed === 1 && desc.trashed_at === existing.trashed_at) {
              restoreDesc.run(now, descId)
              upsertFts(descId, desc.title, desc.plain_text)
            }
          }
        }

        return mapPageMeta(db.prepare(`
          SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
                 p.is_favorite, p.is_full_width, p.is_locked, p.is_trashed, p.trashed_at,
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
        // Remove rows of databases hosted by this page before the host cascades the database.
        const ownedRows = collectOwnedRowsRecursive([id])
        deleteFtsByIds([...ownedRows, id])
        const delPage = db.prepare('DELETE FROM pages WHERE id = ?')
        for (const rowId of ownedRows) {
          delPage.run(rowId)
        }
        delPage.run(id)
        return true
      })
    },

    emptyTrash() {
      return inTransaction(() => {
        const rows = db.prepare('SELECT id FROM pages WHERE is_trashed = 1').all()
        const trashedIds = new Set(rows.map(r => r.id))
        // Rows of databases hosted by trashed pages must be removed too, even if a row
        // was individually restored while its host page is still in the Trash.
        const orphanRows = collectOwnedRowsRecursive([...trashedIds]).filter(rid => !trashedIds.has(rid))
        deleteFtsForTrashed()
        deleteFtsByIds(orphanRows)
        const delPage = db.prepare('DELETE FROM pages WHERE id = ?')
        let purgedCount = 0
        for (const rid of orphanRows) {
          const orphanInfo = delPage.run(rid)
          purgedCount += Number(orphanInfo?.changes ?? 0)
        }
        const info = db.prepare('DELETE FROM pages WHERE is_trashed = 1').run()
        purgedCount += Number(info?.changes ?? rows.length)
        return { purgedCount }
      })
    },

    listTrash() {
      return db.prepare(`
        SELECT p.id, p.space_id, p.parent_id, p.sort_order, p.title, p.icon, p.cover,
               p.is_favorite, p.is_full_width, p.is_locked, p.is_trashed, p.trashed_at,
               p.kind, p.database_id, p.session_id, p.created_at, p.updated_at,
               d.id AS hosted_database_id, d.is_inline AS is_inline
        FROM pages p
        LEFT JOIN databases d ON d.page_id = p.id
        LEFT JOIN databases parent_db ON parent_db.id = p.database_id
        LEFT JOIN pages host_page ON host_page.id = parent_db.page_id
        WHERE p.is_trashed = 1
          AND (p.database_id IS NULL OR COALESCE(host_page.is_trashed, 0) = 0)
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

      // 2. LIKE substring fallback (handles CJK queries without whitespace, or when FTS5 didn't fill `cap`).
      if (results.size < cap || CJK_RE.test(trimmed)) {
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

    getGraph({ spaceId } = {}) {
      const nodeRows = spaceId
        ? db.prepare(`
            SELECT p.id, p.space_id, p.title, p.icon, p.kind, p.database_id, s.name AS space_name
            FROM pages p
            JOIN spaces s ON s.id = p.space_id
            WHERE p.is_trashed = 0 AND p.space_id = ?
            ORDER BY p.updated_at DESC
          `).all(spaceId)
        : db.prepare(`
            SELECT p.id, p.space_id, p.title, p.icon, p.kind, p.database_id, s.name AS space_name
            FROM pages p
            JOIN spaces s ON s.id = p.space_id
            WHERE p.is_trashed = 0
            ORDER BY p.updated_at DESC
          `).all()

      const nodeIds = new Set(nodeRows.map(r => r.id))
      const degree = new Map()
      const edges = []
      const seenEdge = new Set()

      const pushEdge = (source, target, kind) => {
        if (!nodeIds.has(source) || !nodeIds.has(target) || source === target) return
        const key = `${source}|${target}|${kind}`
        if (seenEdge.has(key)) return
        seenEdge.add(key)
        edges.push({ source, target, kind })
        degree.set(source, (degree.get(source) ?? 0) + 1)
        degree.set(target, (degree.get(target) ?? 0) + 1)
      }

      const linkRows = spaceId
        ? db.prepare(`
            SELECT pl.source_page_id, pl.target_page_id
            FROM page_links pl
            JOIN pages sp ON sp.id = pl.source_page_id
            JOIN pages tp ON tp.id = pl.target_page_id
            WHERE sp.space_id = ? AND tp.space_id = ? AND sp.is_trashed = 0 AND tp.is_trashed = 0
          `).all(spaceId, spaceId)
        : db.prepare('SELECT source_page_id, target_page_id FROM page_links').all()
      for (const r of linkRows) {
        pushEdge(r.source_page_id, r.target_page_id, 'page_link')
      }

      const relRows = spaceId
        ? db.prepare(`
            SELECT dr.source_page_id, dr.target_page_id
            FROM database_relations dr
            JOIN pages sp ON sp.id = dr.source_page_id
            JOIN pages tp ON tp.id = dr.target_page_id
            WHERE sp.space_id = ? AND tp.space_id = ? AND sp.is_trashed = 0 AND tp.is_trashed = 0
          `).all(spaceId, spaceId)
        : db.prepare('SELECT source_page_id, target_page_id FROM database_relations').all()
      for (const r of relRows) {
        pushEdge(r.source_page_id, r.target_page_id, 'relation')
      }

      const nodes = nodeRows.map(r => ({
        id: r.id,
        spaceId: r.space_id,
        spaceName: r.space_name,
        title: r.title || 'Untitled',
        icon: r.icon ?? null,
        kind: r.kind || (r.database_id ? 'row' : 'page'),
        degree: degree.get(r.id) ?? 0,
      }))

      return { nodes, edges }
    },
  }
}
