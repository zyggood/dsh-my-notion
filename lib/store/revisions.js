/**
 * Page revision snapshots & safe restore for `lib/store.js`.
 *
 * @module dsh-my-notion/lib/store/revisions
 */

import { randomUUID } from 'node:crypto'

import { emptyDoc, extractPageLinks } from '../content.js'
import { mapPageFull } from './schema.js'

const DEFAULT_MIN_INTERVAL_MS = 5 * 60 * 1000
const DEFAULT_MAX_PER_PAGE = 50

/**
 * Create page revision domain methods.
 * @param {ReturnType<import('./schema.js').initStoreDatabase>} deps
 */
export function createRevisionsStore({ db, inTransaction, upsertFts, syncPageLinks }) {
  const createRevisionInternal = (pageId, {
    reason = 'manual',
    force = false,
    minIntervalMs = DEFAULT_MIN_INTERVAL_MS,
    maxPerPage = DEFAULT_MAX_PER_PAGE,
  } = {}) => {
    const page = db.prepare('SELECT id, title, content_json, plain_text FROM pages WHERE id = ?').get(pageId)
    if (!page) return null

    const now = Date.now()
    const latest = db.prepare(`
      SELECT id, title, content_json, created_at
      FROM page_revisions
      WHERE page_id = ?
      ORDER BY created_at DESC, rowid DESC
      LIMIT 1
    `).get(pageId)

    if (!force && latest) {
      if (latest.title === page.title && latest.content_json === page.content_json) {
        return null
      }
      if ((now - Number(latest.created_at)) < minIntervalMs) {
        return null
      }
    }

    const revId = `rv_${randomUUID().replace(/-/g, '').slice(0, 12)}`
    const safeReason = typeof reason === 'string' && reason.trim() ? reason.trim().slice(0, 40) : 'manual'
    db.prepare(`
      INSERT INTO page_revisions (id, page_id, title, content_json, plain_text, reason, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(revId, pageId, page.title, page.content_json, page.plain_text ?? '', safeReason, now)

    const cap = Math.max(1, Math.min(Number(maxPerPage) || DEFAULT_MAX_PER_PAGE, 200))
    db.prepare(`
      DELETE FROM page_revisions
      WHERE page_id = ? AND id NOT IN (
        SELECT id FROM page_revisions
        WHERE page_id = ?
        ORDER BY created_at DESC, rowid DESC
        LIMIT ?
      )
    `).run(pageId, pageId, cap)

    return {
      id: revId,
      pageId,
      title: page.title,
      reason: safeReason,
      createdAt: now,
      charCount: String(page.plain_text ?? '').length,
    }
  }

  return {
    createRevision(pageId, opts = {}) {
      return inTransaction(() => createRevisionInternal(pageId, opts))
    },

    listRevisions(pageId, { limit = 50 } = {}) {
      const cap = Math.max(1, Math.min(Number(limit) || 50, 200))
      const rows = db.prepare(`
        SELECT id, page_id, title, LENGTH(plain_text) AS char_count, reason, created_at
        FROM page_revisions
        WHERE page_id = ?
        ORDER BY created_at DESC, rowid DESC
        LIMIT ?
      `).all(pageId, cap)
      return rows.map(row => ({
        id: row.id,
        pageId: row.page_id,
        title: row.title,
        reason: row.reason || 'auto',
        createdAt: Number(row.created_at),
        charCount: Number(row.char_count ?? 0),
      }))
    },

    getRevision(revisionId) {
      const row = db.prepare(`
        SELECT id, page_id, title, content_json, plain_text, reason, created_at
        FROM page_revisions
        WHERE id = ?
      `).get(revisionId)
      if (!row) return null
      let contentJson
      try {
        contentJson = JSON.parse(row.content_json)
      } catch {
        contentJson = emptyDoc()
      }
      return {
        id: row.id,
        pageId: row.page_id,
        title: row.title,
        contentJson,
        plainText: row.plain_text ?? '',
        reason: row.reason || 'auto',
        createdAt: Number(row.created_at),
      }
    },

    restoreRevision(revisionId) {
      return inTransaction(() => {
        const rev = db.prepare(`
          SELECT id, page_id, title, content_json, plain_text
          FROM page_revisions
          WHERE id = ?
        `).get(revisionId)
        if (!rev) return null

        const existing = db.prepare('SELECT id, is_trashed, is_locked FROM pages WHERE id = ?').get(rev.page_id)
        if (!existing) return null
        if (existing.is_locked) return { locked: true }

        createRevisionInternal(rev.page_id, { reason: 'before_restore', force: true })

        let parsedDoc
        try {
          parsedDoc = JSON.parse(rev.content_json)
        } catch {
          parsedDoc = emptyDoc()
        }
        const links = extractPageLinks(parsedDoc)
        const now = Date.now()

        db.prepare(`
          UPDATE pages
          SET title = ?, content_json = ?, plain_text = ?, updated_at = ?
          WHERE id = ?
        `).run(rev.title, rev.content_json, rev.plain_text ?? '', now, rev.page_id)

        syncPageLinks(rev.page_id, links)
        if (!existing.is_trashed) {
          upsertFts(rev.page_id, rev.title, rev.plain_text ?? '')
        }

        const updated = db.prepare(`
          SELECT p.*, d.id AS hosted_database_id, d.is_inline AS is_inline
          FROM pages p
          LEFT JOIN databases d ON d.page_id = p.id
          WHERE p.id = ?
        `).get(rev.page_id)
        return updated ? mapPageFull(updated) : null
      })
    },
  }
}
