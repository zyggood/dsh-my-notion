/**
 * Spaces CRUD and workspace-bound space ensure helper for `lib/store.js`.
 *
 * @module dsh-my-notion/lib/store/spaces
 */

import { randomUUID } from 'node:crypto'
import path from 'node:path'

import { mapSpace } from './schema.js'

/**
 * Create space domain methods.
 * @param {ReturnType<import('./schema.js').initStoreDatabase>} deps
 */
export function createSpacesStore({ db, inTransaction, deleteFts, nextSpaceOrder }) {
  return {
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

    // ─────────────────────────────────────────────────────────────────────────
    // Route A: Workspace-bound space ensure helper
    // ─────────────────────────────────────────────────────────────────────────

    ensureWorkspaceSpace({ workspacePath, workspaceName, icon } = {}) {
      const normalizeWsPath = (p) => {
        if (typeof p !== 'string') return ''
        const trimmed = p.trim()
        if (!trimmed) return ''
        const resolved = path.resolve(trimmed).replace(/[\\/]+$/, '')
        return process.platform === 'win32' ? resolved.toLowerCase() : resolved
      }

      const cleanPath = typeof workspacePath === 'string' ? workspacePath.trim() : ''
      const targetKey = normalizeWsPath(cleanPath)
      if (!targetKey) {
        return { space: null, created: false }
      }

      const allSpaces = db.prepare('SELECT * FROM spaces ORDER BY sort_order ASC, created_at ASC').all()
      const matched = allSpaces.find(row => row.bound_workspace_path && normalizeWsPath(row.bound_workspace_path) === targetKey)
      if (matched) {
        return { space: mapSpace(matched), created: false }
      }

      const cleanName = (typeof workspaceName === 'string' && workspaceName.trim())
        ? workspaceName.trim()
        : (path.basename(cleanPath) || 'Workspace')
      const cleanIcon = (typeof icon === 'string' && icon.trim()) ? icon.trim() : '📁'
      const now = Date.now()
      const spaceId = `sp_${randomUUID().replace(/-/g, '').slice(0, 12)}`
      const order = nextSpaceOrder()
      db.prepare(`
        INSERT INTO spaces (id, name, icon, sort_order, bound_workspace_path, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(spaceId, cleanName, cleanIcon, order, cleanPath, now, now)
      return {
        space: mapSpace(db.prepare('SELECT * FROM spaces WHERE id = ?').get(spaceId)),
        created: true,
      }
    },
  }
}
