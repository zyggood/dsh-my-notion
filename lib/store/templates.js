/**
 * Reusable page & database row templates for `lib/store.js`.
 *
 * @module dsh-my-notion/lib/store/templates
 */

import { randomUUID } from 'node:crypto'

import { emptyDoc } from '../content.js'

function mapTemplate(row) {
  let contentJson
  try {
    contentJson = JSON.parse(row.content_json)
  } catch {
    contentJson = emptyDoc()
  }
  let properties = {}
  try {
    const parsed = JSON.parse(row.properties_json || '{}')
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) properties = parsed
  } catch {
    properties = {}
  }
  return {
    id: row.id,
    spaceId: row.space_id ?? null,
    databaseId: row.database_id ?? null,
    kind: row.kind === 'row' ? 'row' : 'page',
    title: row.title,
    icon: row.icon ?? null,
    contentJson,
    properties,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at),
  }
}

/**
 * Create template domain methods.
 * @param {ReturnType<import('./schema.js').initStoreDatabase>} deps
 */
export function createTemplatesStore({ db }) {
  return {
    listTemplates({ spaceId, databaseId, kind } = {}) {
      const clauses = []
      const params = []
      if (kind === 'page' || kind === 'row') {
        clauses.push('kind = ?')
        params.push(kind)
      }
      if (databaseId) {
        clauses.push('(database_id = ? OR (database_id IS NULL AND kind = ?))')
        params.push(databaseId, 'row')
      } else if (spaceId) {
        clauses.push('(space_id = ? OR space_id IS NULL)')
        params.push(spaceId)
      }
      const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : ''
      const rows = db.prepare(`
        SELECT * FROM templates
        ${where}
        ORDER BY updated_at DESC
      `).all(...params)
      return rows.map(mapTemplate)
    },

    getTemplate(id) {
      const row = db.prepare('SELECT * FROM templates WHERE id = ?').get(id)
      return row ? mapTemplate(row) : null
    },

    createTemplate({ spaceId = null, databaseId = null, kind = 'page', title = 'Untitled template', icon = null, contentJson, properties = {} }) {
      const id = `tpl_${randomUUID().replace(/-/g, '').slice(0, 12)}`
      const now = Date.now()
      const safeKind = kind === 'row' ? 'row' : 'page'
      const safeTitle = typeof title === 'string' && title.trim() ? title.trim() : 'Untitled template'
      const doc = contentJson && typeof contentJson === 'object' ? contentJson : emptyDoc()
      const props = properties && typeof properties === 'object' && !Array.isArray(properties) ? properties : {}
      db.prepare(`
        INSERT INTO templates (id, space_id, database_id, kind, title, icon, content_json, properties_json, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        spaceId || null,
        databaseId || null,
        safeKind,
        safeTitle,
        icon ?? null,
        JSON.stringify(doc),
        JSON.stringify(props),
        now,
        now,
      )
      return mapTemplate(db.prepare('SELECT * FROM templates WHERE id = ?').get(id))
    },

    createTemplateFromPage(pageId, { title, kind } = {}) {
      const page = db.prepare('SELECT * FROM pages WHERE id = ?').get(pageId)
      if (!page) return null
      const safeKind = kind === 'row' || kind === 'page'
        ? kind
        : (page.database_id ? 'row' : 'page')
      let contentJson
      try {
        contentJson = JSON.parse(page.content_json)
      } catch {
        contentJson = emptyDoc()
      }
      const properties = {}
      if (page.database_id) {
        const propRows = db.prepare('SELECT property_id, value_json FROM page_properties WHERE page_id = ?').all(page.id)
        for (const row of propRows) {
          try {
            properties[row.property_id] = row.value_json !== null && row.value_json !== undefined ? JSON.parse(row.value_json) : null
          } catch {
            properties[row.property_id] = null
          }
        }
      }
      return this.createTemplate({
        spaceId: page.space_id,
        databaseId: page.database_id ?? null,
        kind: safeKind,
        title: typeof title === 'string' && title.trim() ? title.trim() : (page.title || 'Untitled template'),
        icon: page.icon ?? null,
        contentJson,
        properties,
      })
    },

    deleteTemplate(id) {
      const info = db.prepare('DELETE FROM templates WHERE id = ?').run(id)
      return Number(info?.changes ?? 0) > 0
    },
  }
}
