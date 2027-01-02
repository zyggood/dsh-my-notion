/**
 * Multi-view database schema, views, rows, formula/rollup hydration, and query methods.
 *
 * @module dsh-my-notion/lib/store/databases
 */

import { randomUUID } from 'node:crypto'

import { emptyDoc, extractPageLinks, extractPlainText } from '../content.js'
import {
  buildDatabaseTemplate,
  buildDefaultViewConfig,
  derivePropertyStorage,
  normalizeProperties,
  normalizeViewConfig,
  queryDatabaseRows,
  VALID_NUMBER_FORMATS,
  VALID_VIEW_TYPES,
} from '../db-query.js'
import { createPropertyResolver, evaluateFormula } from '../formula.js'
import { computeRollupValues } from '../../shared/rollup.js'
import { fastFirstImageUrl, mapDatabaseSchema, mapDatabaseView, mapPageFull, } from './schema.js'

const ROLLUP_FORMAT_INHERIT_FNS = new Set([
  'sum',
  'average',
  'min',
  'max',
  'show_original',
  'show_unique',
])

/**
 * Create database domain methods.
 * @param {ReturnType<import('./schema.js').initStoreDatabase>} deps
 */
export function createDatabasesStore({ db, inTransaction, upsertFts, deleteFtsForDatabase, syncPageLinks, nextPageOrder }) {
  const enrichRollupNumberFormats = (properties, outTargetSchemas) => {
    if (!Array.isArray(properties) || properties.length === 0) return properties
    const propById = new Map(properties.map(p => [p.id, p]))
    const eligible = properties.filter(p =>
      p &&
      p.type === 'rollup' &&
      ROLLUP_FORMAT_INHERIT_FNS.has(p.rollupFunction) &&
      typeof p.relationPropertyId === 'string' &&
      p.relationPropertyId &&
      typeof p.targetPropertyId === 'string' &&
      p.targetPropertyId,
    )
    if (eligible.length === 0) return properties

    const targetDbIds = new Set()
    for (const rollup of eligible) {
      const relProp = propById.get(rollup.relationPropertyId)
      const relDbId = relProp && typeof relProp.relationDatabaseId === 'string'
        ? relProp.relationDatabaseId.trim()
        : ''
      if (relDbId) targetDbIds.add(relDbId)
    }
    if (targetDbIds.size === 0) return properties

    const dbIds = [...targetDbIds]
    const placeholders = dbIds.map(() => '?').join(', ')
    const dbRows = db.prepare(`SELECT id, properties_json FROM databases WHERE id IN (${placeholders})`).all(...dbIds)
    const targetPropsByDbId = outTargetSchemas instanceof Map ? outTargetSchemas : new Map()
    for (const r of dbRows) {
      try {
        const parsed = JSON.parse(r.properties_json)
        if (Array.isArray(parsed)) targetPropsByDbId.set(r.id, parsed)
      } catch {
        // Ignore malformed target schema JSON
      }
    }

    return properties.map((p) => {
      if (!p || p.type !== 'rollup' || !ROLLUP_FORMAT_INHERIT_FNS.has(p.rollupFunction)) return p
      const relProp = propById.get(p.relationPropertyId)
      const relDbId = relProp && typeof relProp.relationDatabaseId === 'string'
        ? relProp.relationDatabaseId.trim()
        : ''
      if (!relDbId) return p
      const targetProps = targetPropsByDbId.get(relDbId)
      if (!targetProps) return p
      const targetProp = targetProps.find(tp => tp && tp.id === p.targetPropertyId)
      if (targetProp && targetProp.type === 'number' && VALID_NUMBER_FORMATS.has(targetProp.numberFormat)) {
        return { ...p, numberFormat: targetProp.numberFormat }
      }
      return p
    })
  }

  const buildDatabaseSchema = (row, viewRows = [], outTargetSchemas) => {
    const schema = mapDatabaseSchema(row, viewRows)
    schema.properties = enrichRollupNumberFormats(schema.properties, outTargetSchemas)
    return schema
  }

  const hydrateRowProperties = (pRow, schemaProps) => {
    /** @type {Record<string, unknown>} */
    const out = {}
    const relPropIds = new Set()
    let hasRollup = false
    const formulaProps = []

    for (const prop of schemaProps) {
      if (prop.type === 'title') out[prop.id] = pRow.title
      else if (prop.type === 'created_time') out[prop.id] = pRow.created_at
      else if (prop.type === 'updated_time') out[prop.id] = pRow.updated_at
      else if (prop.type === 'relation') {
        relPropIds.add(prop.id)
        out[prop.id] = []
      } else if (prop.type === 'multi_select') out[prop.id] = []
      else if (prop.type === 'checkbox') out[prop.id] = false
      else {
        if (prop.type === 'rollup') hasRollup = true
        else if (prop.type === 'formula') formulaProps.push(prop)
        out[prop.id] = null
      }
    }

    const stored = db.prepare('SELECT property_id, value_json FROM page_properties WHERE page_id = ?').all(pRow.id)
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
      `).all(pRow.id)
      for (const r of relRows) {
        if (relPropIds.has(r.property_id)) {
          const list = Array.isArray(out[r.property_id]) ? out[r.property_id] : []
          list.push(r.target_page_id)
          out[r.property_id] = list
        }
      }
    }

    if (hasRollup) {
      const rollupValues = computeRollupValues(db, { properties: schemaProps }, [pRow.id])
      const computed = rollupValues.get(pRow.id)
      if (computed) Object.assign(out, computed)
    }

    if (formulaProps.length > 0) {
      const rowContext = {
        title: pRow.title,
        createdAt: pRow.created_at,
        updatedAt: pRow.updated_at,
        properties: out,
      }
      for (const prop of formulaProps) {
        const res = evaluateFormula(prop.formulaExpression, rowContext, schemaProps)
        out[prop.id] = res.ok
          ? res.value
          : (prop.formulaExpression?.trim() ? `#ERR: ${res.error}` : null)
      }
    }

    return out
  }

  return {
    listDatabases({ spaceId } = {}) {
      const rows = spaceId
        ? db.prepare(`
            SELECT d.id, d.space_id, d.page_id, d.title, d.icon, d.is_inline, d.updated_at,
                   (SELECT COUNT(*) FROM pages p WHERE p.database_id = d.id AND p.is_trashed = 0) AS row_count
            FROM databases d
            LEFT JOIN pages owner ON owner.id = d.page_id
            WHERE d.space_id = ? AND (owner.id IS NULL OR owner.is_trashed = 0)
            ORDER BY d.updated_at DESC
          `).all(spaceId)
        : db.prepare(`
            SELECT d.id, d.space_id, d.page_id, d.title, d.icon, d.is_inline, d.updated_at,
                   (SELECT COUNT(*) FROM pages p WHERE p.database_id = d.id AND p.is_trashed = 0) AS row_count
            FROM databases d
            LEFT JOIN pages owner ON owner.id = d.page_id
            WHERE (owner.id IS NULL OR owner.is_trashed = 0)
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
      return buildDatabaseSchema(row, viewRows)
    },

    getDatabaseByPageId(pageId) {
      const row = db.prepare('SELECT * FROM databases WHERE page_id = ?').get(pageId)
      if (!row) return null
      const viewRows = db.prepare(`
        SELECT * FROM database_views
        WHERE database_id = ?
        ORDER BY sort_order ASC, created_at ASC
      `).all(row.id)
      return buildDatabaseSchema(row, viewRows)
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
            database: buildDatabaseSchema(dbRow, [viewRow]),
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
          value: { database: buildDatabaseSchema(updatedRow, viewRows) },
        }
      })
    },

    deleteDatabase(databaseId) {
      return inTransaction(() => {
        const existing = db.prepare('SELECT id, page_id FROM databases WHERE id = ?').get(databaseId)
        if (!existing) return false

        deleteFtsForDatabase(databaseId, existing.page_id)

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
      const pageRow = db.prepare('SELECT id, title, created_at, updated_at FROM pages WHERE id = ?').get(pageId)
      if (!pageRow) return {}
      return hydrateRowProperties(pageRow, properties)
    },

    queryDatabase({ databaseId, viewId, overrideConfig, search = '', offset = 0, limit = 200 }) {
      const dbRow = db.prepare('SELECT * FROM databases WHERE id = ?').get(databaseId)
      if (!dbRow) return { ok: false, error: { code: 'not-found', message: 'database not found' } }

      const viewRows = db.prepare(`
        SELECT * FROM database_views
        WHERE database_id = ?
        ORDER BY sort_order ASC, created_at ASC
      `).all(databaseId)

      const targetSchemasByDbId = new Map()
      const schema = buildDatabaseSchema(dbRow, viewRows, targetSchemasByDbId)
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

      // ---- Computed properties: rollups (batched once) then formulas ------
      if (pageRows.length > 0) {
        const hasRollup = schema.properties.some(p => p.type === 'rollup')
        const formulaProps = schema.properties.filter(p => p.type === 'formula')

        if (hasRollup) {
          const rollupValues = computeRollupValues(db, schema, pageRows.map(r => r.id), { targetSchemasByDbId })
          for (const pRow of pageRows) {
            const map = propsByPage.get(pRow.id)
            const computed = rollupValues.get(pRow.id)
            if (map && computed) Object.assign(map, computed)
          }
        }

        if (formulaProps.length > 0) {
          const resolver = createPropertyResolver(schema.properties)
          for (const pRow of pageRows) {
            const map = propsByPage.get(pRow.id)
            if (!map) continue
            const rowContext = {
              title: pRow.title,
              createdAt: pRow.created_at,
              updatedAt: pRow.updated_at,
              properties: map,
            }
            const memo = new Map()
            for (const prop of formulaProps) {
              const res = evaluateFormula(prop.formulaExpression, rowContext, schema.properties, { resolver, memo })
              if (res.ok) {
                memo.set(prop.id, res.value)
                map[prop.id] = res.value
              } else {
                map[prop.id] = prop.formulaExpression?.trim() ? `#ERR: ${res.error}` : null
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
        firstImageUrl: pRow.first_image_url ?? null,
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

        const docStr = JSON.stringify(doc)
        const firstImageUrl = fastFirstImageUrl(docStr)

        db.prepare(`
          INSERT INTO pages (
            id, space_id, parent_id, sort_order, title, icon, cover,
            is_favorite, is_full_width, is_trashed, trashed_at,
            kind, database_id, content_json, plain_text, first_image_url, created_at, updated_at
          ) VALUES (?, ?, NULL, ?, ?, ?, ?, 0, 0, 0, NULL, 'page', ?, ?, ?, ?, ?, ?)
        `).run(
          pageId,
          dbRow.space_id,
          order,
          cleanTitle,
          icon ?? null,
          cover ?? null,
          databaseId,
          docStr,
          plain,
          firstImageUrl,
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
            if (!propDef ||
                propDef.type === 'title' ||
                propDef.type === 'created_time' ||
                propDef.type === 'updated_time' ||
                propDef.type === 'formula' ||
                propDef.type === 'rollup') continue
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
        const rowProps = hydrateRowProperties(pRow, schemaProps)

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
        if (pRow.is_locked) {
          return { ok: false, error: { code: 'page-locked', message: 'page is locked and cannot be edited until unlocked' } }
        }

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
          if (propDef.type === 'created_time' ||
              propDef.type === 'updated_time' ||
              propDef.type === 'formula' ||
              propDef.type === 'rollup') continue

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
        const rowProps = hydrateRowProperties(updatedPage, schemaProps)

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
        if (typeof groupPropertyId === 'string' && groupPropertyId.trim() && pRow.is_locked) {
          return { ok: false, error: { code: 'page-locked', message: 'page is locked and cannot be edited until unlocked' } }
        }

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
        const rowProps = hydrateRowProperties(updatedPage, schemaProps)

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
  }
}
