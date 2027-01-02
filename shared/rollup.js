/**
 * Batched rollup computation for Notion-style relation properties.
 *
 * A rollup follows one relation property to its target pages and aggregates a
 * chosen target property. Queries are batched and chunked safely below
 * SQLite's parameter limit.
 *
 * @module dsh-my-notion/lib/rollup
 */

const MAX_SQL_PARAMS = 900

/**
 * Split an array into chunks of at most `size` items.
 * @template T
 * @param {T[]} items
 * @param {number} size
 * @returns {T[][]}
 */
function chunkArray(items, size) {
  const step = Math.max(1, Math.min(400, Math.floor(size)))
  const out = []
  for (let i = 0; i < items.length; i += step) {
    out.push(items.slice(i, i + step))
  }
  return out
}

export const VALID_ROLLUP_FUNCTIONS = Object.freeze([
  'count_all',
  'count_values',
  'count_unique',
  'count_empty',
  'count_not_empty',
  'percent_empty',
  'percent_not_empty',
  'sum',
  'average',
  'min',
  'max',
  'show_original',
  'show_unique',
])

const VALID_ROLLUP_SET = new Set(VALID_ROLLUP_FUNCTIONS)

const META_TITLE_KEYS = new Set(['title', 'page_title', 'pagetitle'])
const META_CREATED_KEYS = new Set([
  'created_time',
  'created_at',
  'createdtime',
  'createdat',
  'created',
])
const META_UPDATED_KEYS = new Set([
  'updated_time',
  'updated_at',
  'updatedtime',
  'updatedat',
  'updated',
])

/**
 * Normalize a JSON value without ever throwing on malformed stored data.
 * @param {unknown} raw
 * @returns {unknown}
 */
function parseStoredValue(raw) {
  if (raw === null || raw === undefined) return null
  if (typeof raw !== 'string') return raw
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return raw
  }
}

/**
 * Treat nulls, blank strings, empty arrays and empty values as empty.
 * @param {unknown} value
 * @returns {boolean}
 */
function isEmptyValue(value) {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (typeof value === 'number') return Number.isNaN(value)
  if (Array.isArray(value)) return value.every(item => isEmptyValue(item))
  if (value instanceof Date) return Number.isNaN(value.getTime())
  if (typeof value === 'object') {
    if ('start' in value) return isEmptyValue(value.start)
    return Object.keys(value).length === 0
  }
  return false
}

/**
 * Flatten arrays into their non-array leaves.
 * @param {unknown} value
 * @param {unknown[]} [out]
 * @returns {unknown[]}
 */
function flattenLeaves(value, out = []) {
  if (Array.isArray(value)) {
    for (const item of value) flattenLeaves(item, out)
  } else {
    out.push(value)
  }
  return out
}

/**
 * Stable serialization used for distinct-value counting.
 * @param {unknown} value
 * @returns {string}
 */
function stableKey(value) {
  if (value === null || value === undefined) return 'null'
  if (value instanceof Date) return `date:${value.toISOString()}`
  switch (typeof value) {
    case 'string': return `string:${value}`
    case 'number': return `number:${Object.is(value, -0) ? '0' : String(value)}`
    case 'boolean': return `boolean:${value}`
    case 'object': {
      if (Array.isArray(value)) return `array:[${value.map(stableKey).join(',')}]`
      const keys = Object.keys(value).sort()
      return `object:{${keys.map(key => `${JSON.stringify(key)}:${stableKey(value[key])}`).join(',')}}`
    }
    default: return `${typeof value}:${String(value)}`
  }
}

/**
 * Convert a numeric scalar (or numeric string) to a finite number.
 * @param {unknown} value
 * @returns {number | null}
 */
function numericValue(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null
  if (typeof value === 'boolean') return value ? 1 : 0
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return null
    const parsed = Number(trimmed)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

/**
 * Parse date-like values for min/max date comparison.
 * @param {unknown} value
 * @returns {number | null}
 */
function timestampValue(value) {
  if (value === null || value === undefined || value === '') return null
  if (typeof value === 'number') return Number.isFinite(value) ? value : null
  if (value instanceof Date) {
    const ms = value.getTime()
    return Number.isFinite(ms) ? ms : null
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return null
    if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
      const numeric = Number(trimmed)
      return Number.isFinite(numeric) ? numeric : null
    }
    const ms = Date.parse(trimmed)
    return Number.isFinite(ms) ? ms : null
  }
  if (typeof value === 'object' && !Array.isArray(value) && 'start' in value) {
    return timestampValue(value.start)
  }
  return null
}

/**
 * Produce a stable display value for min/max date rollups.
 * @param {unknown} raw
 * @param {number} timestamp
 * @returns {unknown}
 */
function dateDisplayValue(raw, timestamp) {
  if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) return raw.trim()
  if (raw && typeof raw === 'object' && !Array.isArray(raw) && 'start' in raw) {
    return dateDisplayValue(raw.start, timestamp)
  }
  return new Date(timestamp).toISOString()
}

/**
 * Round a percentage to a whole number in the 0..100 range.
 * @param {number} numerator
 * @param {number} total
 * @returns {number}
 */
function percent(numerator, total) {
  if (!Number.isFinite(total) || total <= 0) return 0
  return Math.round((numerator / total) * 100)
}

/**
 * Resolve whether a target property is page metadata rather than a stored row property.
 * @param {unknown} targetPropertyId
 * @param {Record<string, unknown>[]} properties
 * @returns {'title' | 'created_time' | 'updated_time' | null}
 */
function resolveMetaField(targetPropertyId, properties) {
  if (typeof targetPropertyId !== 'string' || !targetPropertyId) return null
  const raw = targetPropertyId.trim()
  const lower = raw.toLowerCase()

  if (META_TITLE_KEYS.has(lower)) return 'title'
  if (META_CREATED_KEYS.has(lower)) return 'created_time'
  if (META_UPDATED_KEYS.has(lower)) return 'updated_time'

  const def = properties.find(property => property && property.id === raw)
  if (!def) return null
  if (def.type === 'title') return 'title'
  if (def.type === 'created_time') return 'created_time'
  if (def.type === 'updated_time') return 'updated_time'
  return null
}

/**
 * Build an empty rollup result object for one source page.
 * @param {Record<string, unknown>[]} rollups
 * @returns {Record<string, unknown>}
 */
function emptyRowResult(rollups) {
  /** @type {Record<string, unknown>} */
  const out = {}
  for (const rollup of rollups) out[String(rollup.id)] = null
  return out
}

function arrayMin(numbers) {
  let min = numbers[0]
  for (let i = 1; i < numbers.length; i += 1) {
    if (numbers[i] < min) min = numbers[i]
  }
  return min
}

function arrayMax(numbers) {
  let max = numbers[0]
  for (let i = 1; i < numbers.length; i += 1) {
    if (numbers[i] > max) max = numbers[i]
  }
  return max
}

function collectNumericValues(entries) {
  const numbers = /** @type {number[]} */ ([])
  for (const entry of entries) {
    let entryNumeric = false
    if (!isEmptyValue(entry.value)) {
      const entryValues = flattenLeaves(entry.value)
      for (const value of entryValues) {
        const numeric = numericValue(value)
        if (numeric !== null) {
          numbers.push(numeric)
          entryNumeric = true
        }
      }
    }
    if (!entryNumeric && typeof entry.sortNumber === 'number' && Number.isFinite(entry.sortNumber)) {
      numbers.push(entry.sortNumber)
    }
  }
  return numbers
}

/**
 * Calculate every supported rollup function from linked target entries.
 * @param {string} func
 * @param {{ value: unknown, sortNumber: unknown }[]} entries
 * @returns {unknown}
 */
function computeRollup(func, entries) {
  const total = entries.length
  if (func === 'count_all') return total

  switch (func) {
    case 'count_values':
    case 'count_not_empty': {
      let count = 0
      for (const entry of entries) {
        if (!isEmptyValue(entry.value)) count += 1
      }
      return count
    }

    case 'count_empty': {
      let empty = 0
      for (const entry of entries) {
        if (isEmptyValue(entry.value)) empty += 1
      }
      return empty
    }

    case 'percent_empty': {
      let empty = 0
      for (const entry of entries) {
        if (isEmptyValue(entry.value)) empty += 1
      }
      return percent(empty, total)
    }

    case 'percent_not_empty': {
      let nonEmpty = 0
      for (const entry of entries) {
        if (!isEmptyValue(entry.value)) nonEmpty += 1
      }
      return percent(nonEmpty, total)
    }

    case 'count_unique': {
      const unique = new Set()
      for (const entry of entries) {
        if (isEmptyValue(entry.value)) continue
        for (const leaf of flattenLeaves(entry.value)) {
          if (!isEmptyValue(leaf)) unique.add(stableKey(leaf))
        }
      }
      return unique.size
    }

    case 'sum': {
      let sum = 0
      let found = false
      for (const entry of entries) {
        let entryNumeric = false
        if (!isEmptyValue(entry.value)) {
          for (const value of flattenLeaves(entry.value)) {
            const numeric = numericValue(value)
            if (numeric !== null) {
              sum += numeric
              found = true
              entryNumeric = true
            }
          }
        }
        if (!entryNumeric && typeof entry.sortNumber === 'number' && Number.isFinite(entry.sortNumber)) {
          sum += entry.sortNumber
          found = true
        }
      }
      return found ? sum : 0
    }

    case 'average': {
      const numbers = collectNumericValues(entries)
      if (numbers.length === 0) return null
      let sum = 0
      for (const n of numbers) sum += n
      return sum / numbers.length
    }

    case 'min':
    case 'max': {
      const numbers = collectNumericValues(entries)
      if (numbers.length > 0) {
        return func === 'min' ? arrayMin(numbers) : arrayMax(numbers)
      }

      const leaves = []
      for (const entry of entries) {
        if (isEmptyValue(entry.value)) continue
        for (const leaf of flattenLeaves(entry.value)) {
          if (!isEmptyValue(leaf)) leaves.push(leaf)
        }
      }

      let selected = null
      for (const value of leaves) {
        const timestamp = timestampValue(value)
        if (timestamp === null) continue
        if (!selected || (func === 'min' ? timestamp < selected.timestamp : timestamp > selected.timestamp)) {
          selected = { raw: value, timestamp }
        }
      }
      if (selected) return dateDisplayValue(selected.raw, selected.timestamp)

      const strings = leaves
        .map(value => (typeof value === 'string' ? value : null))
        .filter(value => value !== null)
      if (strings.length === 0) return null
      const sorted = [...strings].sort()
      return func === 'min' ? sorted[0] : sorted[sorted.length - 1]
    }

    case 'show_original':
      return entries.map(entry => (entry.value === undefined ? null : entry.value))

    case 'show_unique': {
      const unique = []
      const seen = new Set()
      for (const entry of entries) {
        if (isEmptyValue(entry.value)) continue
        for (const leaf of flattenLeaves(entry.value)) {
          if (isEmptyValue(leaf)) continue
          const key = stableKey(leaf)
          if (seen.has(key)) continue
          seen.add(key)
          unique.push(leaf)
        }
      }
      return unique
    }

    default:
      return null
  }
}

/**
 * Read a target page's property value for a rollup.
 * @param {{ title: string, icon: string | null, createdAt: number, updatedAt: number, values: Map<string, { value: unknown, sortNumber: unknown }> }} target
 * @param {string} targetPropertyId
 * @param {'title' | 'created_time' | 'updated_time' | null} metaField
 * @returns {{ value: unknown, sortNumber: unknown }}
 */
function targetValueFor(target, targetPropertyId, metaField) {
  if (metaField === 'title') return { value: target.title, sortNumber: null }
  if (metaField === 'created_time') return { value: target.createdAt, sortNumber: null }
  if (metaField === 'updated_time') return { value: target.updatedAt, sortNumber: null }
  return target.values.get(targetPropertyId) ?? { value: null, sortNumber: null }
}

/**
 * Compute all rollup property values for the supplied source rows.
 *
 * @param {{ prepare: (sql: string) => { all: (...params: unknown[]) => Record<string, unknown>[] } }} db
 * @param {{ properties?: Record<string, unknown>[] }} databaseSchema
 * @param {string[]} pageIds
 * @param {{ targetSchemasByDbId?: Map<string, Record<string, unknown>[]> }} [options]
 * @returns {Map<string, Record<string, unknown>>}
 */
export function computeRollupValues(db, databaseSchema, pageIds, options = {}) {
  const sourceIds = Array.isArray(pageIds) ? pageIds : []
  const result = new Map()
  for (const pageId of sourceIds) result.set(pageId, {})

  if (sourceIds.length === 0) return result

  const properties = Array.isArray(databaseSchema?.properties) ? databaseSchema.properties : []
  const rollups = properties.filter(property => property && property.type === 'rollup')

  if (rollups.length === 0) return result

  for (const pageId of result.keys()) result.set(pageId, emptyRowResult(rollups))

  const invalidRollupIds = new Set()
  const relationIds = new Set()
  const targetPropertyIds = new Set()
  const sourcePropById = new Map(properties.filter(p => p && typeof p.id === 'string').map(p => [String(p.id), p]))

  // Resolve related target database schemas so meta fields with custom IDs map accurately.
  const targetDbIds = new Set()
  for (const rollup of rollups) {
    if (!VALID_ROLLUP_SET.has(String(rollup.rollupFunction)) ||
        typeof rollup.relationPropertyId !== 'string' ||
        !rollup.relationPropertyId) {
      invalidRollupIds.add(String(rollup.id))
      continue
    }
    const relProp = sourcePropById.get(String(rollup.relationPropertyId))
    if (relProp && typeof relProp.relationDatabaseId === 'string' && relProp.relationDatabaseId.trim()) {
      targetDbIds.add(relProp.relationDatabaseId.trim())
    }
  }

  /** @type {Map<string, Record<string, unknown>[]>} */
  const targetSchemasByDbId = options?.targetSchemasByDbId instanceof Map
    ? options.targetSchemasByDbId
    : new Map()
  const missingTargetDbIds = [...targetDbIds].filter(id => !targetSchemasByDbId.has(id))
  if (missingTargetDbIds.length > 0) {
    try {
      for (const dbIdChunk of chunkArray(missingTargetDbIds, 400)) {
        const dbPlaceholders = dbIdChunk.map(() => '?').join(', ')
        const dbRows = db.prepare(`
          SELECT id, properties_json
          FROM databases
          WHERE id IN (${dbPlaceholders})
        `).all(...dbIdChunk)
        for (const row of dbRows) {
          if (typeof row.id !== 'string' || typeof row.properties_json !== 'string') continue
          try {
            const parsed = JSON.parse(row.properties_json)
            if (Array.isArray(parsed)) targetSchemasByDbId.set(row.id, parsed)
          } catch {
            // Ignore malformed stored schema JSON and fall back to source properties.
          }
        }
      }
    } catch {
      // Minimal fixtures may omit the `databases` table; fall back to source properties.
    }
  }

  /** @type {Map<string, 'title' | 'created_time' | 'updated_time' | null>} */
  const metaFieldByRollupId = new Map()
  for (const rollup of rollups) {
    const id = String(rollup.id)
    if (invalidRollupIds.has(id)) continue
    relationIds.add(rollup.relationPropertyId)
    const relProp = sourcePropById.get(String(rollup.relationPropertyId))
    const targetDbId = relProp && typeof relProp.relationDatabaseId === 'string'
      ? relProp.relationDatabaseId.trim()
      : ''
    const targetProps = (targetDbId && targetSchemasByDbId.get(targetDbId)) || properties
    if (typeof rollup.targetPropertyId === 'string' && rollup.targetPropertyId) {
      const meta = resolveMetaField(rollup.targetPropertyId, targetProps)
      metaFieldByRollupId.set(id, meta)
      if (!meta) targetPropertyIds.add(rollup.targetPropertyId)
    } else {
      metaFieldByRollupId.set(id, null)
    }
  }

  if (relationIds.size === 0) return result

  const needsOrder = rollups.some(r =>
    !invalidRollupIds.has(String(r.id)) && (r.rollupFunction === 'show_original' || r.rollupFunction === 'show_unique'),
  )
  const orderSql = needsOrder ? 'ORDER BY p.sort_order ASC, p.created_at ASC, r.target_page_id ASC' : ''

  const relationIdList = [...relationIds]
  const relationPlaceholders = relationIdList.map(() => '?').join(', ')
  const relationChunkSize = Math.max(1, Math.min(400, MAX_SQL_PARAMS - relationIdList.length))
  const relationStmtCache = new Map()
  const relationRows = []
  for (const sourceChunk of chunkArray(sourceIds, relationChunkSize)) {
    const sourcePlaceholders = sourceChunk.map(() => '?').join(', ')
    let stmt = relationStmtCache.get(sourceChunk.length)
    if (!stmt) {
      stmt = db.prepare(`
        SELECT r.source_page_id AS source_page_id,
               r.property_id AS property_id,
               r.target_page_id AS target_page_id,
               p.title AS target_title,
               p.icon AS target_icon,
               p.created_at AS target_created_at,
               p.updated_at AS target_updated_at
        FROM database_relations r
        JOIN pages p ON p.id = r.target_page_id
        WHERE p.is_trashed = 0
          AND r.source_page_id IN (${sourcePlaceholders})
          AND r.property_id IN (${relationPlaceholders})
        ${orderSql}
      `)
      relationStmtCache.set(sourceChunk.length, stmt)
    }
    relationRows.push(...stmt.all(...sourceChunk, ...relationIdList))
  }

  /** @type {Map<string, Map<string, Map<string, { title: string, icon: string | null, createdAt: number, updatedAt: number, values: Map<string, { value: unknown, sortNumber: unknown }> }>>>} */
  const linksBySource = new Map()
  const targetIds = new Set()

  for (const row of relationRows) {
    const sourceId = String(row.source_page_id)
    const relationId = String(row.property_id)
    const targetId = String(row.target_page_id)
    const title = row.target_title === null || row.target_title === undefined ? '' : String(row.target_title)
    const icon = row.target_icon === null || row.target_icon === undefined ? null : String(row.target_icon)
    const createdAt = Number(row.target_created_at)
    const updatedAt = Number(row.target_updated_at)

    if (!linksBySource.has(sourceId)) linksBySource.set(sourceId, new Map())
    const byProperty = linksBySource.get(sourceId)
    if (!byProperty.has(relationId)) byProperty.set(relationId, new Map())
    const byTarget = byProperty.get(relationId)
    byTarget.set(targetId, {
      title,
      icon,
      createdAt: Number.isFinite(createdAt) ? createdAt : 0,
      updatedAt: Number.isFinite(updatedAt) ? updatedAt : 0,
      values: new Map(),
    })
    targetIds.add(targetId)
  }

  if (targetIds.size > 0 && targetPropertyIds.size > 0) {
    const targetIdList = [...targetIds]
    const targetPropertyList = [...targetPropertyIds]
    const propertyPlaceholders = targetPropertyList.map(() => '?').join(', ')
    const targetChunkSize = Math.max(1, Math.min(400, MAX_SQL_PARAMS - targetPropertyList.length))
    const propertyStmtCache = new Map()

    /** @type {Map<string, Map<string, { value: unknown, sortNumber: unknown }>>} */
    const valuesByTarget = new Map()
    for (const targetChunk of chunkArray(targetIdList, targetChunkSize)) {
      const targetPlaceholders = targetChunk.map(() => '?').join(', ')
      let stmt = propertyStmtCache.get(targetChunk.length)
      if (!stmt) {
        stmt = db.prepare(`
          SELECT page_id, property_id, value_json, sort_number
          FROM page_properties
          WHERE page_id IN (${targetPlaceholders})
            AND property_id IN (${propertyPlaceholders})
        `)
        propertyStmtCache.set(targetChunk.length, stmt)
      }
      const propertyRows = stmt.all(...targetChunk, ...targetPropertyList)
      for (const row of propertyRows) {
        const targetId = String(row.page_id)
        const propertyId = String(row.property_id)
        if (!valuesByTarget.has(targetId)) valuesByTarget.set(targetId, new Map())
        valuesByTarget.get(targetId).set(propertyId, {
          value: parseStoredValue(row.value_json),
          sortNumber: typeof row.sort_number === 'number' && Number.isFinite(row.sort_number)
            ? row.sort_number
            : null,
        })
      }
    }

    for (const byProperty of linksBySource.values()) {
      for (const byTarget of byProperty.values()) {
        for (const [targetId, target] of byTarget) {
          const stored = valuesByTarget.get(targetId)
          if (stored) target.values = stored
        }
      }
    }
  }

  for (const [pageId, values] of result) {
    const byProperty = linksBySource.get(String(pageId))
    for (const rollup of rollups) {
      const id = String(rollup.id)
      if (invalidRollupIds.has(id)) {
        values[id] = null
        continue
      }

      const targets = byProperty?.get(String(rollup.relationPropertyId))
      const entries = []
      if (targets) {
        const meta = metaFieldByRollupId.get(id) ?? null
        const targetPropertyId = typeof rollup.targetPropertyId === 'string' ? rollup.targetPropertyId : ''
        for (const target of targets.values()) {
          entries.push(targetValueFor(target, targetPropertyId, meta))
        }
      }
      values[id] = computeRollup(String(rollup.rollupFunction), entries)
    }
  }

  return result
}
