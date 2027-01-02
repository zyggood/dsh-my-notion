/**
 * Pure parameterized SQLite query builder & property derivation helpers for
 * `dsh-my-notion` Phase 2 databases.
 *
 * Every user-supplied value is strictly bound via `?` parameters — zero string
 * interpolation of user input anywhere.
 *
 * @module dsh-my-notion/lib/db-query
 */

import { randomUUID } from 'node:crypto'

import { VALID_AGGREGATIONS } from '../shared/db-aggregations.js'
import { VALID_ROLLUP_FUNCTIONS } from '../shared/rollup.js'

export const VALID_PROPERTY_TYPES = Object.freeze(new Set([
  'title',
  'text',
  'number',
  'select',
  'multi_select',
  'status',
  'date',
  'checkbox',
  'url',
  'relation',
  'files',
  'created_time',
  'updated_time',
  'ai_autofill',
  'formula',
  'rollup',
]))

export const VALID_OPTION_COLORS = Object.freeze(new Set([
  'default',
  'gray',
  'brown',
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
  'pink',
  'red',
]))

export const VALID_VIEW_TYPES = Object.freeze(new Set([
  'table',
  'board',
  'gallery',
  'list',
  'calendar',
  'chart',
]))

export const VALID_CHART_TYPES = Object.freeze(new Set(['bar', 'line', 'donut']))
export const VALID_CHART_AGGS = Object.freeze(new Set(['count', 'sum', 'avg']))
export const VALID_RULE_COLORS = Object.freeze(new Set([
  'red',
  'orange',
  'yellow',
  'green',
  'blue',
  'purple',
  'gray',
]))

export const VALID_FILTER_OPS = Object.freeze(new Set([
  'eq',
  'neq',
  'contains',
  'not_contains',
  'gt',
  'gte',
  'lt',
  'lte',
  'is_empty',
  'is_not_empty',
  'has',
  'not_has',
]))

export const VALID_NUMBER_FORMATS = Object.freeze(new Set([
  'plain',
  'percent',
  'currency',
]))

export const VALID_AI_AUTOFILL_MODES = Object.freeze(new Set([
  'summary',
  'extract',
  'translate',
  'action_items',
  'custom',
]))

export const VALID_COVER_SOURCES = Object.freeze(new Set([
  'none',
  'page_cover',
  'first_image',
]))

export const DEFAULT_QUERY_LIMIT = 200
export const MAX_QUERY_LIMIT = 500

const STATUS_GROUP_IDS = new Set(['todo', 'in_progress', 'complete'])

/**
 * Escape SQLite LIKE wildcards (`\`, `%`, `_`).
 * @param {string} input
 * @returns {string}
 */
export function escapeLike(input) {
  return String(input).replace(/[\\%_]/g, '\\$&')
}

/**
 * Safely parse a numeric value. Returns `null` when empty or non-finite.
 * @param {unknown} raw
 * @returns {number | null}
 */
export function toNumber(raw) {
  if (raw === null || raw === undefined || raw === '') return null
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (!trimmed) return null
    const parsed = Number(trimmed)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

/**
 * Safely convert a date value (epoch ms, ISO string, or `{ start, end }`) to epoch ms.
 * @param {unknown} raw
 * @returns {number | null}
 */
export function toTimestamp(raw) {
  if (raw === null || raw === undefined || raw === '') return null
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (!trimmed) return null
    if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
      const n = Number(trimmed)
      return Number.isFinite(n) ? n : null
    }
    const ms = Date.parse(trimmed)
    return Number.isFinite(ms) ? ms : null
  }
  if (typeof raw === 'object' && !Array.isArray(raw) && 'start' in raw) {
    return toTimestamp(raw.start)
  }
  return null
}

/**
 * Derive SQLite storage columns for any property value.
 *
 * @param {string} type - PropertyType
 * @param {unknown} rawValue
 * @returns {{
 *   value: unknown,
 *   value_json: string | null,
 *   sort_text: string | null,
 *   sort_number: number | null,
 *   sort_bool: number | null,
 *   isEmpty: boolean,
 *   relationTargetIds: string[] | null,
 * }}
 */
export function derivePropertyStorage(type, rawValue) {
  switch (type) {
    case 'formula':
    case 'rollup': {
      // Computed values are derived at query time and never persisted as cells.
      return {
        value: null,
        value_json: null,
        sort_text: null,
        sort_number: null,
        sort_bool: null,
        isEmpty: true,
        relationTargetIds: null,
      }
    }

    case 'title': {
      const str = rawValue === null || rawValue === undefined ? '' : String(rawValue)
      return {
        value: str,
        value_json: JSON.stringify(str),
        sort_text: str ? str.toLowerCase() : null,
        sort_number: null,
        sort_bool: null,
        isEmpty: str.trim() === '',
        relationTargetIds: null,
      }
    }

    case 'text':
    case 'ai_autofill':
    case 'url': {
      if (rawValue === null || rawValue === undefined) {
        return {
          value: null,
          value_json: null,
          sort_text: null,
          sort_number: null,
          sort_bool: null,
          isEmpty: true,
          relationTargetIds: null,
        }
      }
      const str = String(rawValue).trim()
      if (!str) {
        return {
          value: null,
          value_json: null,
          sort_text: null,
          sort_number: null,
          sort_bool: null,
          isEmpty: true,
          relationTargetIds: null,
        }
      }
      return {
        value: str,
        value_json: JSON.stringify(str),
        sort_text: str.toLowerCase(),
        sort_number: null,
        sort_bool: null,
        isEmpty: false,
        relationTargetIds: null,
      }
    }

    case 'number': {
      const num = toNumber(rawValue)
      if (num === null) {
        return {
          value: null,
          value_json: null,
          sort_text: null,
          sort_number: null,
          sort_bool: null,
          isEmpty: true,
          relationTargetIds: null,
        }
      }
      return {
        value: num,
        value_json: JSON.stringify(num),
        sort_text: String(num),
        sort_number: num,
        sort_bool: null,
        isEmpty: false,
        relationTargetIds: null,
      }
    }

    case 'select':
    case 'status': {
      if (rawValue === null || rawValue === undefined) {
        return {
          value: null,
          value_json: null,
          sort_text: null,
          sort_number: null,
          sort_bool: null,
          isEmpty: true,
          relationTargetIds: null,
        }
      }
      const str = String(rawValue).trim()
      if (!str) {
        return {
          value: null,
          value_json: null,
          sort_text: null,
          sort_number: null,
          sort_bool: null,
          isEmpty: true,
          relationTargetIds: null,
        }
      }
      return {
        value: str,
        value_json: JSON.stringify(str),
        sort_text: str,
        sort_number: null,
        sort_bool: null,
        isEmpty: false,
        relationTargetIds: null,
      }
    }

    case 'multi_select': {
      let arr = []
      if (Array.isArray(rawValue)) {
        arr = rawValue.map(v => (v === null || v === undefined ? '' : String(v).trim())).filter(Boolean)
      } else if (typeof rawValue === 'string' && rawValue.trim()) {
        arr = [rawValue.trim()]
      }
      const unique = [...new Set(arr)]
      return {
        value: unique,
        value_json: unique.length > 0 ? JSON.stringify(unique) : null,
        sort_text: unique.length > 0 ? unique.join(',') : null,
        sort_number: null,
        sort_bool: null,
        isEmpty: unique.length === 0,
        relationTargetIds: null,
      }
    }

    case 'date': {
      if (rawValue === null || rawValue === undefined || rawValue === '') {
        return {
          value: null,
          value_json: null,
          sort_text: null,
          sort_number: null,
          sort_bool: null,
          isEmpty: true,
          relationTargetIds: null,
        }
      }
      if (typeof rawValue === 'object' && !Array.isArray(rawValue) && 'start' in rawValue) {
        const start = typeof rawValue.start === 'string' ? rawValue.start.trim() : ''
        if (!start) {
          return {
            value: null,
            value_json: null,
            sort_text: null,
            sort_number: null,
            sort_bool: null,
            isEmpty: true,
            relationTargetIds: null,
          }
        }
        const end = typeof rawValue.end === 'string' && rawValue.end.trim() ? rawValue.end.trim() : null
        const val = end ? { start, end } : { start }
        return {
          value: val,
          value_json: JSON.stringify(val),
          sort_text: start,
          sort_number: toTimestamp(start),
          sort_bool: null,
          isEmpty: false,
          relationTargetIds: null,
        }
      }
      if (typeof rawValue === 'number' && Number.isFinite(rawValue)) {
        const iso = new Date(rawValue).toISOString()
        return {
          value: iso,
          value_json: JSON.stringify(iso),
          sort_text: iso,
          sort_number: rawValue,
          sort_bool: null,
          isEmpty: false,
          relationTargetIds: null,
        }
      }
      const str = String(rawValue).trim()
      if (!str) {
        return {
          value: null,
          value_json: null,
          sort_text: null,
          sort_number: null,
          sort_bool: null,
          isEmpty: true,
          relationTargetIds: null,
        }
      }
      return {
        value: str,
        value_json: JSON.stringify(str),
        sort_text: str,
        sort_number: toTimestamp(str),
        sort_bool: null,
        isEmpty: false,
        relationTargetIds: null,
      }
    }

    case 'checkbox': {
      const checked = rawValue === true || rawValue === 1 || rawValue === 'true' || rawValue === '1'
      return {
        value: checked,
        value_json: JSON.stringify(checked),
        sort_text: checked ? '1' : '0',
        sort_number: checked ? 1 : 0,
        sort_bool: checked ? 1 : 0,
        isEmpty: false,
        relationTargetIds: null,
      }
    }

    case 'relation': {
      let arr = []
      if (Array.isArray(rawValue)) {
        arr = rawValue.map(v => (typeof v === 'string' ? v.trim() : '')).filter(Boolean)
      } else if (typeof rawValue === 'string' && rawValue.trim()) {
        arr = [rawValue.trim()]
      }
      const unique = [...new Set(arr)]
      return {
        value: unique,
        value_json: unique.length > 0 ? JSON.stringify(unique) : null,
        sort_text: unique.length > 0 ? unique.join(',') : null,
        sort_number: null,
        sort_bool: null,
        isEmpty: unique.length === 0,
        relationTargetIds: unique,
      }
    }

    case 'files': {
      const files = Array.isArray(rawValue)
        ? rawValue
            .filter(f => f && typeof f === 'object' && typeof f.url === 'string' && f.url.trim())
            .map(f => ({
              assetId: typeof f.assetId === 'string' ? f.assetId : '',
              name: typeof f.name === 'string' && f.name.trim() ? f.name.trim() : 'file',
              mimeType: typeof f.mimeType === 'string' ? f.mimeType : 'application/octet-stream',
              size: Number.isFinite(Number(f.size)) ? Math.max(0, Math.round(Number(f.size))) : 0,
              url: String(f.url).trim(),
            }))
        : []
      const names = files.map(f => f.name.toLowerCase()).join(' ')
      return {
        value: files,
        value_json: files.length > 0 ? JSON.stringify(files) : null,
        sort_text: names || null,
        sort_number: files.length > 0 ? files.length : null,
        sort_bool: null,
        isEmpty: files.length === 0,
        relationTargetIds: null,
      }
    }

    case 'created_time':
    case 'updated_time':
    default: {
      return {
        value: null,
        value_json: null,
        sort_text: null,
        sort_number: null,
        sort_bool: null,
        isEmpty: true,
        relationTargetIds: null,
      }
    }
  }
}

/**
 * Normalize a single `PropertyOption`.
 * @param {any} opt
 */
function normalizeOption(opt) {
  if (!opt || typeof opt !== 'object') return null
  const label = typeof opt.label === 'string' ? opt.label.trim() : ''
  const id = typeof opt.id === 'string' && opt.id.trim()
    ? opt.id.trim()
    : `opt_${randomUUID().replace(/-/g, '').slice(0, 8)}`
  if (!label && !id) return null
  const color = typeof opt.color === 'string' && VALID_OPTION_COLORS.has(opt.color)
    ? opt.color
    : 'default'
  return { id, label: label || id, color }
}

/**
 * Validate and normalize an array of `PropertyDefinition` objects.
 *
 * @param {unknown} rawProps
 * @returns {{ ok: true, value: any[] } | { ok: false, error: { code: string, message: string } }}
 */
export function normalizeProperties(rawProps) {
  if (!Array.isArray(rawProps)) {
    return { ok: false, error: { code: 'bad-request', message: 'properties must be an array' } }
  }
  const seenIds = new Set()
  const out = []
  let hasTitle = false

  for (let i = 0; i < rawProps.length; i++) {
    const raw = rawProps[i]
    if (!raw || typeof raw !== 'object') {
      return { ok: false, error: { code: 'bad-request', message: `property at index ${i} must be an object` } }
    }
    const type = typeof raw.type === 'string' ? raw.type : ''
    if (!VALID_PROPERTY_TYPES.has(type)) {
      return { ok: false, error: { code: 'bad-request', message: `unsupported property type: ${type}` } }
    }
    const id = typeof raw.id === 'string' && raw.id.trim()
      ? raw.id.trim()
      : (type === 'title' && !hasTitle ? 'title' : `prop_${randomUUID().replace(/-/g, '').slice(0, 8)}`)
    if (seenIds.has(id)) {
      return { ok: false, error: { code: 'bad-request', message: `duplicate property id: ${id}` } }
    }
    seenIds.add(id)

    const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : (type === 'title' ? 'Title' : type)
    const sortOrder = typeof raw.sortOrder === 'number' && Number.isFinite(raw.sortOrder) ? raw.sortOrder : (i + 1) * 1000

    /** @type {Record<string, any>} */
    const def = { id, name, type, sortOrder }

    if (type === 'title') {
      if (hasTitle) {
        return { ok: false, error: { code: 'bad-request', message: 'a database can only have one title property' } }
      }
      hasTitle = true
    }

    if (raw.options !== undefined) {
      if (Array.isArray(raw.options)) {
        const opts = raw.options.map(normalizeOption).filter(Boolean)
        const optIds = new Set()
        def.options = opts.filter((o) => {
          if (optIds.has(o.id)) return false
          optIds.add(o.id)
          return true
        })
      } else {
        def.options = []
      }
    } else if (type === 'select' || type === 'multi_select' || type === 'status') {
      def.options = []
    }

    if (raw.statusGroups !== undefined) {
      if (Array.isArray(raw.statusGroups)) {
        def.statusGroups = raw.statusGroups
          .filter(g => g && typeof g === 'object' && STATUS_GROUP_IDS.has(g.id))
          .map(g => ({
            id: g.id,
            label: typeof g.label === 'string' && g.label.trim() ? g.label.trim() : g.id,
            optionIds: Array.isArray(g.optionIds) ? g.optionIds.filter(x => typeof x === 'string') : [],
          }))
      }
    }

    if (type === 'number' && raw.numberFormat !== undefined && VALID_NUMBER_FORMATS.has(raw.numberFormat)) {
      def.numberFormat = raw.numberFormat
    }

    if (raw.relationDatabaseId !== undefined) {
      def.relationDatabaseId = typeof raw.relationDatabaseId === 'string' && raw.relationDatabaseId.trim()
        ? raw.relationDatabaseId.trim()
        : null
    } else if (type === 'relation') {
      def.relationDatabaseId = null
    }

    if (type === 'formula') {
      def.formulaExpression = typeof raw.formulaExpression === 'string'
        ? raw.formulaExpression.trim()
        : ''
    }

    if (type === 'rollup') {
      def.relationPropertyId = typeof raw.relationPropertyId === 'string' && raw.relationPropertyId.trim()
        ? raw.relationPropertyId.trim()
        : null
      def.targetPropertyId = typeof raw.targetPropertyId === 'string' && raw.targetPropertyId.trim()
        ? raw.targetPropertyId.trim()
        : null
      def.rollupFunction = typeof raw.rollupFunction === 'string' && VALID_ROLLUP_FUNCTIONS.includes(raw.rollupFunction)
        ? raw.rollupFunction
        : 'count_all'
    }

    if (type === 'ai_autofill') {
      const cfg = (raw.aiAutofill && typeof raw.aiAutofill === 'object' && !Array.isArray(raw.aiAutofill))
        ? raw.aiAutofill
        : {}
      const model = (cfg.model && typeof cfg.model === 'object' && !Array.isArray(cfg.model)
        && typeof cfg.model.provider === 'string' && cfg.model.provider.trim()
        && typeof cfg.model.model === 'string' && cfg.model.model.trim())
        ? { provider: cfg.model.provider.trim(), model: cfg.model.model.trim() }
        : null
      def.aiAutofill = {
        mode: typeof cfg.mode === 'string' && VALID_AI_AUTOFILL_MODES.has(cfg.mode) ? cfg.mode : 'summary',
        prompt: typeof cfg.prompt === 'string' ? cfg.prompt.trim().slice(0, 2000) : '',
        sourcePropertyIds: Array.isArray(cfg.sourcePropertyIds)
          ? [...new Set(cfg.sourcePropertyIds.filter(x => typeof x === 'string' && x.trim()).map(x => x.trim()))]
          : [],
        includePageBody: cfg.includePageBody !== false,
        model,
      }
    }

    if (typeof raw.width === 'number' && Number.isFinite(raw.width) && raw.width > 0) {
      def.width = Math.round(raw.width)
    }

    out.push(def)
  }

  if (!hasTitle) {
    out.unshift({ id: 'title', name: 'Title', type: 'title', sortOrder: 0 })
  }

  out.sort((a, b) => a.sortOrder - b.sortOrder)
  return { ok: true, value: out }
}

/**
 * Build a default `DatabaseViewConfig` for a given view type and schema properties.
 * @param {any[]} properties
 * @param {string} [viewType]
 */
export function buildDefaultViewConfig(properties, viewType = 'table') {
  const statusOrSelect = properties.find(p => p.type === 'status') || properties.find(p => p.type === 'select')
  const firstDateProperty = properties.find(p => p.type === 'date')
  const visiblePropertyIds = properties.map(p => p.id)
  const cardPropertyIds = properties.filter(p => p.type !== 'title').slice(0, 3).map(p => p.id)
  return {
    filters: [],
    filterCombinator: 'and',
    sorts: [],
    groupByPropertyId: viewType === 'board' ? (statusOrSelect?.id ?? null) : null,
    visiblePropertyIds,
    columnWidths: {},
    cardCoverSource: viewType === 'gallery' ? 'first_image' : 'none',
    cardPropertyIds,
    datePropertyId: viewType === 'calendar' ? (firstDateProperty?.id ?? null) : null,
    columnAggregations: {},
    chartConfig: {
      chartType: 'bar',
      xPropertyId: statusOrSelect?.id ?? null,
      yAggregation: 'count',
      yPropertyId: null,
    },
    conditionalRules: [],
  }
}

/**
 * Normalize & merge a partial `DatabaseViewConfig` against a base config.
 * @param {unknown} rawConfig
 * @param {Record<string, any>} baseConfig
 */
export function normalizeViewConfig(rawConfig, baseConfig) {
  const src = rawConfig && typeof rawConfig === 'object' && !Array.isArray(rawConfig) ? rawConfig : {}
  const base = baseConfig && typeof baseConfig === 'object' ? baseConfig : buildDefaultViewConfig([])

  const filters = Array.isArray(src.filters)
    ? src.filters
        .filter(f => f && typeof f === 'object' && typeof f.propertyId === 'string' && VALID_FILTER_OPS.has(f.op))
        .map(f => ({
          id: typeof f.id === 'string' && f.id.trim() ? f.id.trim() : `flt_${randomUUID().replace(/-/g, '').slice(0, 8)}`,
          propertyId: f.propertyId,
          op: f.op,
          ...(f.value !== undefined ? { value: f.value } : {}),
        }))
    : (Array.isArray(base.filters) ? base.filters : [])

  const filterCombinator = src.filterCombinator === 'or' || src.filterCombinator === 'and'
    ? src.filterCombinator
    : (base.filterCombinator === 'or' ? 'or' : 'and')

  const sorts = Array.isArray(src.sorts)
    ? src.sorts
        .filter(s => s && typeof s === 'object' && typeof s.propertyId === 'string')
        .map(s => ({
          propertyId: s.propertyId,
          direction: s.direction === 'desc' ? 'desc' : 'asc',
        }))
    : (Array.isArray(base.sorts) ? base.sorts : [])

  const groupByPropertyId = src.groupByPropertyId !== undefined
    ? (typeof src.groupByPropertyId === 'string' && src.groupByPropertyId.trim() ? src.groupByPropertyId.trim() : null)
    : (base.groupByPropertyId ?? null)

  const visiblePropertyIds = Array.isArray(src.visiblePropertyIds)
    ? src.visiblePropertyIds.filter(x => typeof x === 'string')
    : (Array.isArray(base.visiblePropertyIds) ? base.visiblePropertyIds : undefined)

  const columnWidths = src.columnWidths && typeof src.columnWidths === 'object' && !Array.isArray(src.columnWidths)
    ? Object.fromEntries(
        Object.entries(src.columnWidths)
          .filter(([, v]) => typeof v === 'number' && Number.isFinite(v) && v > 0)
          .map(([k, v]) => [k, Math.round(v)]),
      )
    : (base.columnWidths && typeof base.columnWidths === 'object' ? base.columnWidths : {})

  const cardCoverSource = typeof src.cardCoverSource === 'string' && VALID_COVER_SOURCES.has(src.cardCoverSource)
    ? src.cardCoverSource
    : (typeof base.cardCoverSource === 'string' && VALID_COVER_SOURCES.has(base.cardCoverSource) ? base.cardCoverSource : 'none')

  const cardPropertyIds = Array.isArray(src.cardPropertyIds)
    ? src.cardPropertyIds.filter(x => typeof x === 'string')
    : (Array.isArray(base.cardPropertyIds) ? base.cardPropertyIds : undefined)

  const datePropertyId = src.datePropertyId !== undefined
    ? (typeof src.datePropertyId === 'string' && src.datePropertyId.trim() ? src.datePropertyId.trim() : null)
    : (typeof base.datePropertyId === 'string' && base.datePropertyId.trim() ? base.datePropertyId.trim() : null)

  const columnAggregations = src.columnAggregations && typeof src.columnAggregations === 'object' && !Array.isArray(src.columnAggregations)
    ? Object.fromEntries(
        Object.entries(src.columnAggregations)
          .filter(([, value]) => typeof value === 'string' && VALID_AGGREGATIONS.includes(value)),
      )
    : (base.columnAggregations && typeof base.columnAggregations === 'object' && !Array.isArray(base.columnAggregations)
        ? base.columnAggregations
        : {})

  const rawChart = src.chartConfig && typeof src.chartConfig === 'object' && !Array.isArray(src.chartConfig)
    ? src.chartConfig
    : (base.chartConfig && typeof base.chartConfig === 'object' ? base.chartConfig : {})
  const chartConfig = {
    chartType: typeof rawChart.chartType === 'string' && VALID_CHART_TYPES.has(rawChart.chartType) ? rawChart.chartType : 'bar',
    xPropertyId: typeof rawChart.xPropertyId === 'string' && rawChart.xPropertyId.trim() ? rawChart.xPropertyId.trim() : null,
    yAggregation: typeof rawChart.yAggregation === 'string' && VALID_CHART_AGGS.has(rawChart.yAggregation) ? rawChart.yAggregation : 'count',
    yPropertyId: typeof rawChart.yPropertyId === 'string' && rawChart.yPropertyId.trim() ? rawChart.yPropertyId.trim() : null,
  }

  const rawRules = Array.isArray(src.conditionalRules)
    ? src.conditionalRules
    : (Array.isArray(base.conditionalRules) ? base.conditionalRules : [])
  const conditionalRules = rawRules
    .filter(r => r && typeof r === 'object')
    .map(r => {
      const rawConds = Array.isArray(r.conditions) && r.conditions.length > 0
        ? r.conditions
        : (typeof r.propertyId === 'string' && VALID_FILTER_OPS.has(r.op)
            ? [{ propertyId: r.propertyId, op: r.op, ...(r.value !== undefined ? { value: r.value } : {}) }]
            : [])
      const conditions = rawConds
        .filter(c => c && typeof c === 'object' && typeof c.propertyId === 'string' && VALID_FILTER_OPS.has(c.op))
        .map(c => ({
          propertyId: c.propertyId,
          op: c.op,
          ...(c.value !== undefined ? { value: c.value } : {}),
        }))
      if (conditions.length === 0) return null
      const first = conditions[0]
      return {
        id: typeof r.id === 'string' && r.id.trim() ? r.id.trim() : `cnd_${randomUUID().replace(/-/g, '').slice(0, 8)}`,
        propertyId: first.propertyId,
        op: first.op,
        ...(first.value !== undefined ? { value: first.value } : {}),
        combinator: r.combinator === 'or' ? 'or' : 'and',
        conditions,
        color: typeof r.color === 'string' && VALID_RULE_COLORS.has(r.color) ? r.color : 'yellow',
      }
    })
    .filter(Boolean)

  return {
    filters,
    filterCombinator,
    sorts,
    groupByPropertyId,
    ...(visiblePropertyIds !== undefined ? { visiblePropertyIds } : {}),
    columnWidths,
    cardCoverSource,
    ...(cardPropertyIds !== undefined ? { cardPropertyIds } : {}),
    datePropertyId,
    columnAggregations,
    chartConfig,
    conditionalRules,
  }
}

/**
 * Compile a single FilterRule into a parameterized SQL condition clause.
 * Returns `null` if the rule references an unknown property or incompatible value.
 *
 * @param {any} rule
 * @param {Map<string, any>} propMap
 * @returns {{ sql: string, params: any[] } | null}
 */
function compileFilterRule(rule, propMap) {
  if (!rule || !VALID_FILTER_OPS.has(rule.op)) return null
  const prop = propMap.get(rule.propertyId)
  if (!prop) return null

  const { op, value } = rule
  const propId = prop.id
  const type = prop.type

  // Built-in page title column.
  if (type === 'title') {
    if (op === 'is_empty') return { sql: "(p.title IS NULL OR TRIM(p.title) = '')", params: [] }
    if (op === 'is_not_empty') return { sql: "(p.title IS NOT NULL AND TRIM(p.title) != '')", params: [] }
    const str = value === null || value === undefined ? '' : String(value)
    switch (op) {
      case 'eq':
      case 'has':
        return { sql: 'LOWER(p.title) = LOWER(?)', params: [str] }
      case 'neq':
      case 'not_has':
        return { sql: 'LOWER(p.title) != LOWER(?)', params: [str] }
      case 'contains':
        return { sql: "p.title LIKE ? ESCAPE '\\'", params: [`%${escapeLike(str)}%`] }
      case 'not_contains':
        return { sql: "p.title NOT LIKE ? ESCAPE '\\'", params: [`%${escapeLike(str)}%`] }
      case 'gt':
        return { sql: 'LOWER(p.title) > LOWER(?)', params: [str] }
      case 'gte':
        return { sql: 'LOWER(p.title) >= LOWER(?)', params: [str] }
      case 'lt':
        return { sql: 'LOWER(p.title) < LOWER(?)', params: [str] }
      case 'lte':
        return { sql: 'LOWER(p.title) <= LOWER(?)', params: [str] }
      default:
        return null
    }
  }

  // Built-in timestamp columns.
  if (type === 'created_time' || type === 'updated_time') {
    const col = type === 'created_time' ? 'p.created_at' : 'p.updated_at'
    if (op === 'is_empty') return { sql: `${col} IS NULL`, params: [] }
    if (op === 'is_not_empty') return { sql: `${col} IS NOT NULL`, params: [] }
    const ts = toTimestamp(value)
    if (ts === null) return null
    const opMap = { eq: '=', neq: '!=', gt: '>', gte: '>=', lt: '<', lte: '<=' }
    const sqlOp = opMap[op]
    if (!sqlOp) return null
    return { sql: `${col} ${sqlOp} ?`, params: [ts] }
  }

  // Relation column via `database_relations`.
  if (type === 'relation') {
    if (op === 'is_empty') {
      return {
        sql: 'NOT EXISTS (SELECT 1 FROM database_relations dr WHERE dr.source_page_id = p.id AND dr.property_id = ?)',
        params: [propId],
      }
    }
    if (op === 'is_not_empty') {
      return {
        sql: 'EXISTS (SELECT 1 FROM database_relations dr WHERE dr.source_page_id = p.id AND dr.property_id = ?)',
        params: [propId],
      }
    }
    const targetIds = Array.isArray(value)
      ? value.map(v => (typeof v === 'string' ? v.trim() : '')).filter(Boolean)
      : (typeof value === 'string' && value.trim() ? [value.trim()] : [])
    if (targetIds.length === 0) return null
    const placeholders = targetIds.map(() => '?').join(', ')
    if (op === 'has' || op === 'eq' || op === 'contains') {
      return {
        sql: `EXISTS (SELECT 1 FROM database_relations dr WHERE dr.source_page_id = p.id AND dr.property_id = ? AND dr.target_page_id IN (${placeholders}))`,
        params: [propId, ...targetIds],
      }
    }
    if (op === 'not_has' || op === 'neq' || op === 'not_contains') {
      return {
        sql: `NOT EXISTS (SELECT 1 FROM database_relations dr WHERE dr.source_page_id = p.id AND dr.property_id = ? AND dr.target_page_id IN (${placeholders}))`,
        params: [propId, ...targetIds],
      }
    }
    return null
  }

  // Multi-select column via `json_each(pp.value_json)`.
  if (type === 'multi_select') {
    if (op === 'is_empty') {
      return {
        sql: "NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.value_json IS NOT NULL AND pp.value_json != '[]' AND pp.value_json != 'null')",
        params: [propId],
      }
    }
    if (op === 'is_not_empty') {
      return {
        sql: "EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.value_json IS NOT NULL AND pp.value_json != '[]' AND pp.value_json != 'null')",
        params: [propId],
      }
    }
    const vals = Array.isArray(value)
      ? value.map(v => (v === null || v === undefined ? '' : String(v).trim())).filter(Boolean)
      : (value !== null && value !== undefined && String(value).trim() ? [String(value).trim()] : [])
    if (vals.length === 0) return null
    const placeholders = vals.map(() => '?').join(', ')
    if (op === 'has' || op === 'contains' || op === 'eq') {
      return {
        sql: `EXISTS (SELECT 1 FROM page_properties pp, json_each(pp.value_json) je WHERE pp.page_id = p.id AND pp.property_id = ? AND je.value IN (${placeholders}))`,
        params: [propId, ...vals],
      }
    }
    if (op === 'not_has' || op === 'not_contains' || op === 'neq') {
      return {
        sql: `NOT EXISTS (SELECT 1 FROM page_properties pp, json_each(pp.value_json) je WHERE pp.page_id = p.id AND pp.property_id = ? AND je.value IN (${placeholders}))`,
        params: [propId, ...vals],
      }
    }
    return null
  }

  // Checkbox column (unset row behaves as false / 0).
  if (type === 'checkbox') {
    if (op === 'is_empty') {
      return {
        sql: 'NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_bool = 1)',
        params: [propId],
      }
    }
    if (op === 'is_not_empty') {
      return {
        sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_bool = 1)',
        params: [propId],
      }
    }
    const boolVal = value === true || value === 1 || value === 'true' || value === '1'
    const wantTrue = (op === 'eq' || op === 'has') ? boolVal : ((op === 'neq' || op === 'not_has') ? !boolVal : null)
    if (wantTrue === null) return null
    return wantTrue
      ? {
          sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_bool = 1)',
          params: [propId],
        }
      : {
          sql: 'NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_bool = 1)',
          params: [propId],
        }
  }

  // Numeric & Date columns backed by indexed `sort_number`.
  if (type === 'number' || type === 'date') {
    if (op === 'is_empty') {
      return {
        sql: 'NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND (pp.sort_number IS NOT NULL OR pp.sort_text IS NOT NULL))',
        params: [propId],
      }
    }
    if (op === 'is_not_empty') {
      return {
        sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND (pp.sort_number IS NOT NULL OR pp.sort_text IS NOT NULL))',
        params: [propId],
      }
    }
    const numVal = type === 'date' ? toTimestamp(value) : toNumber(value)
    if (numVal === null) return null
    switch (op) {
      case 'eq':
      case 'has':
        return {
          sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_number = ?)',
          params: [propId, numVal],
        }
      case 'neq':
      case 'not_has':
        return {
          sql: 'NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_number = ?)',
          params: [propId, numVal],
        }
      case 'gt':
        return {
          sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_number > ?)',
          params: [propId, numVal],
        }
      case 'gte':
        return {
          sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_number >= ?)',
          params: [propId, numVal],
        }
      case 'lt':
        return {
          sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_number < ?)',
          params: [propId, numVal],
        }
      case 'lte':
        return {
          sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_number <= ?)',
          params: [propId, numVal],
        }
      default:
        return null
    }
  }

  // String-indexed properties: text, url, ai_autofill (lowercased), select, status (exact).
  const isLowercaseStored = type === 'text' || type === 'url' || type === 'ai_autofill'
  if (op === 'is_empty') {
    return {
      sql: "NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text IS NOT NULL AND pp.sort_text != '')",
      params: [propId],
    }
  }
  if (op === 'is_not_empty') {
    return {
      sql: "EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text IS NOT NULL AND pp.sort_text != '')",
      params: [propId],
    }
  }

  if (Array.isArray(value) && (op === 'has' || op === 'not_has' || op === 'eq' || op === 'neq')) {
    const vals = value
      .map(v => (v === null || v === undefined ? '' : String(v).trim()))
      .filter(Boolean)
      .map(v => (isLowercaseStored ? v.toLowerCase() : v))
    if (vals.length === 0) return null
    const placeholders = vals.map(() => '?').join(', ')
    if (op === 'has' || op === 'eq') {
      return {
        sql: `EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text IN (${placeholders}))`,
        params: [propId, ...vals],
      }
    }
    return {
      sql: `NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text IN (${placeholders}))`,
      params: [propId, ...vals],
    }
  }

  const rawStr = value === null || value === undefined ? '' : String(value).trim()
  const matchStr = isLowercaseStored ? rawStr.toLowerCase() : rawStr
  switch (op) {
    case 'eq':
    case 'has':
      return {
        sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text = ?)',
        params: [propId, matchStr],
      }
    case 'neq':
    case 'not_has':
      return {
        sql: 'NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text = ?)',
        params: [propId, matchStr],
      }
    case 'contains':
      return {
        sql: "EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text LIKE ? ESCAPE '\\')",
        params: [propId, `%${escapeLike(matchStr)}%`],
      }
    case 'not_contains':
      return {
        sql: "NOT EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text LIKE ? ESCAPE '\\')",
        params: [propId, `%${escapeLike(matchStr)}%`],
      }
    case 'gt':
      return {
        sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text > ?)',
        params: [propId, matchStr],
      }
    case 'gte':
      return {
        sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text >= ?)',
        params: [propId, matchStr],
      }
    case 'lt':
      return {
        sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text < ?)',
        params: [propId, matchStr],
      }
    case 'lte':
      return {
        sql: 'EXISTS (SELECT 1 FROM page_properties pp WHERE pp.page_id = p.id AND pp.property_id = ? AND pp.sort_text <= ?)',
        params: [propId, matchStr],
      }
    default:
      return null
  }
}

/**
 * Execute a fully parameterized query against a `DatabaseSync` instance for
 * `databases/get`.
 *
 * @param {import('node:sqlite').DatabaseSync} db
 * @param {object} opts
 * @param {string} opts.databaseId
 * @param {any[]} opts.properties
 * @param {Record<string, any>} opts.config
 * @param {string} [opts.search]
 * @param {number} [opts.offset]
 * @param {number} [opts.limit]
 */
export function queryDatabaseRows(db, {
  databaseId,
  properties,
  config,
  search = '',
  offset = 0,
  limit = DEFAULT_QUERY_LIMIT,
}) {
  const safeOffset = Math.max(0, Math.floor(Number(offset) || 0))
  const safeLimit = Math.min(MAX_QUERY_LIMIT, Math.max(1, Math.floor(Number(limit) || DEFAULT_QUERY_LIMIT)))

  const propMap = new Map(properties.map(p => [p.id, p]))
  const whereClauses = ['p.database_id = ?', 'p.is_trashed = 0']
  const whereParams = [databaseId]

  const trimmedSearch = typeof search === 'string' ? search.trim() : ''
  if (trimmedSearch) {
    const likePattern = `%${escapeLike(trimmedSearch)}%`
    whereClauses.push("(p.title LIKE ? ESCAPE '\\' OR p.plain_text LIKE ? ESCAPE '\\')")
    whereParams.push(likePattern, likePattern)
  }

  const filterRules = Array.isArray(config?.filters) ? config.filters : []
  const compiledFilters = filterRules.map(r => compileFilterRule(r, propMap)).filter(Boolean)
  if (compiledFilters.length > 0) {
    const combinator = config?.filterCombinator === 'or' ? ' OR ' : ' AND '
    whereClauses.push(`(${compiledFilters.map(f => f.sql).join(combinator)})`)
    for (const f of compiledFilters) {
      whereParams.push(...f.params)
    }
  }

  const whereSql = whereClauses.join(' AND ')

  // 1. Exact total count over filtered non-trashed rows.
  const countRow = db.prepare(`SELECT COUNT(*) AS total FROM pages p WHERE ${whereSql}`).get(...whereParams)
  const totalCount = Number(countRow?.total ?? 0)

  // 2. Multi-level sorts using LEFT JOIN on composite PK (page_id, property_id).
  const sortJoins = []
  const sortJoinParams = []
  const orderParts = []
  const sortRules = Array.isArray(config?.sorts) ? config.sorts : []

  for (let i = 0; i < sortRules.length; i++) {
    const s = sortRules[i]
    const prop = propMap.get(s?.propertyId)
    if (!prop) continue
    const dir = s.direction === 'desc' ? 'DESC' : 'ASC'

    if (prop.type === 'title') {
      orderParts.push(`CASE WHEN p.title IS NULL OR p.title = '' THEN 1 ELSE 0 END ASC`)
      orderParts.push(`LOWER(p.title) ${dir}`)
    } else if (prop.type === 'created_time') {
      orderParts.push(`p.created_at ${dir}`)
    } else if (prop.type === 'updated_time') {
      orderParts.push(`p.updated_at ${dir}`)
    } else if (prop.type === 'checkbox') {
      const alias = `s${i}`
      sortJoins.push(`LEFT JOIN page_properties ${alias} ON ${alias}.page_id = p.id AND ${alias}.property_id = ?`)
      sortJoinParams.push(prop.id)
      orderParts.push(`COALESCE(${alias}.sort_bool, 0) ${dir}`)
    } else if (prop.type === 'number' || prop.type === 'date') {
      const alias = `s${i}`
      sortJoins.push(`LEFT JOIN page_properties ${alias} ON ${alias}.page_id = p.id AND ${alias}.property_id = ?`)
      sortJoinParams.push(prop.id)
      orderParts.push(`CASE WHEN ${alias}.sort_number IS NULL THEN 1 ELSE 0 END ASC`)
      orderParts.push(`${alias}.sort_number ${dir}`)
    } else {
      const alias = `s${i}`
      sortJoins.push(`LEFT JOIN page_properties ${alias} ON ${alias}.page_id = p.id AND ${alias}.property_id = ?`)
      sortJoinParams.push(prop.id)
      orderParts.push(`CASE WHEN ${alias}.sort_text IS NULL THEN 1 ELSE 0 END ASC`)
      orderParts.push(`${alias}.sort_text ${dir}`)
    }
  }

  // Deterministic tiebreaker.
  orderParts.push('p.sort_order ASC', 'p.created_at ASC')

  const joinsSql = sortJoins.length > 0 ? sortJoins.join('\n') : ''
  const orderSql = orderParts.join(', ')

  const pageRows = db.prepare(`
    SELECT p.id, p.database_id, p.space_id, p.title, p.icon, p.cover,
           p.first_image_url, p.sort_order, p.created_at, p.updated_at
    FROM pages p
    ${joinsSql}
    WHERE ${whereSql}
    ORDER BY ${orderSql}
    LIMIT ? OFFSET ?
  `).all(...sortJoinParams, ...whereParams, safeLimit, safeOffset)

  const hasMore = safeOffset + pageRows.length < totalCount

  // 3. Exact groupCounts when `groupByPropertyId` is set.
  /** @type {Record<string, number> | undefined} */
  let groupCounts
  const groupPropId = typeof config?.groupByPropertyId === 'string' && config.groupByPropertyId.trim()
    ? config.groupByPropertyId.trim()
    : null
  const groupProp = groupPropId ? propMap.get(groupPropId) : null

  if (groupProp) {
    groupCounts = {}
    if (Array.isArray(groupProp.options)) {
      for (const opt of groupProp.options) {
        groupCounts[opt.id] = 0
      }
    }

    if (groupProp.type === 'multi_select') {
      const emptyRow = db.prepare(`
        SELECT COUNT(*) AS cnt
        FROM pages p
        WHERE ${whereSql}
          AND NOT EXISTS (
            SELECT 1 FROM page_properties gp
            WHERE gp.page_id = p.id AND gp.property_id = ?
              AND gp.value_json IS NOT NULL AND gp.value_json != '[]' AND gp.value_json != 'null'
          )
      `).get(...whereParams, groupProp.id)
      groupCounts[''] = Number(emptyRow?.cnt ?? 0)

      const tagRows = db.prepare(`
        SELECT CAST(je.value AS TEXT) AS grp_key, COUNT(DISTINCT p.id) AS cnt
        FROM pages p
        JOIN page_properties gp ON gp.page_id = p.id AND gp.property_id = ?
        JOIN json_each(gp.value_json) je
        WHERE ${whereSql}
        GROUP BY grp_key
      `).all(groupProp.id, ...whereParams)
      for (const r of tagRows) {
        groupCounts[String(r.grp_key)] = Number(r.cnt ?? 0)
      }
    } else if (groupProp.type === 'relation') {
      const emptyRow = db.prepare(`
        SELECT COUNT(*) AS cnt
        FROM pages p
        WHERE ${whereSql}
          AND NOT EXISTS (
            SELECT 1 FROM database_relations dr
            WHERE dr.source_page_id = p.id AND dr.property_id = ?
          )
      `).get(...whereParams, groupProp.id)
      groupCounts[''] = Number(emptyRow?.cnt ?? 0)

      const relRows = db.prepare(`
        SELECT dr.target_page_id AS grp_key, COUNT(DISTINCT p.id) AS cnt
        FROM pages p
        JOIN database_relations dr ON dr.source_page_id = p.id AND dr.property_id = ?
        WHERE ${whereSql}
        GROUP BY grp_key
      `).all(groupProp.id, ...whereParams)
      for (const r of relRows) {
        groupCounts[String(r.grp_key)] = Number(r.cnt ?? 0)
      }
    } else if (groupProp.type === 'checkbox') {
      const rows = db.prepare(`
        SELECT CASE WHEN COALESCE(gp.sort_bool, 0) = 1 THEN 'true' ELSE 'false' END AS grp_key,
               COUNT(*) AS cnt
        FROM pages p
        LEFT JOIN page_properties gp ON gp.page_id = p.id AND gp.property_id = ?
        WHERE ${whereSql}
        GROUP BY grp_key
      `).all(groupProp.id, ...whereParams)
      groupCounts['true'] = 0
      groupCounts['false'] = 0
      for (const r of rows) {
        groupCounts[String(r.grp_key)] = Number(r.cnt ?? 0)
      }
    } else if (groupProp.type === 'number') {
      const rows = db.prepare(`
        SELECT CASE WHEN gp.sort_number IS NULL THEN '' ELSE CAST(gp.sort_number AS TEXT) END AS grp_key,
               COUNT(*) AS cnt
        FROM pages p
        LEFT JOIN page_properties gp ON gp.page_id = p.id AND gp.property_id = ?
        WHERE ${whereSql}
        GROUP BY grp_key
      `).all(groupProp.id, ...whereParams)
      groupCounts[''] = 0
      for (const r of rows) {
        groupCounts[String(r.grp_key)] = Number(r.cnt ?? 0)
      }
    } else if (groupProp.type === 'title') {
      const rows = db.prepare(`
        SELECT COALESCE(p.title, '') AS grp_key, COUNT(*) AS cnt
        FROM pages p
        WHERE ${whereSql}
        GROUP BY grp_key
      `).all(...whereParams)
      for (const r of rows) {
        groupCounts[String(r.grp_key)] = Number(r.cnt ?? 0)
      }
    } else if (groupProp.type === 'created_time' || groupProp.type === 'updated_time') {
      const col = groupProp.type === 'created_time' ? 'p.created_at' : 'p.updated_at'
      const rows = db.prepare(`
        SELECT CASE WHEN ${col} IS NULL THEN '' ELSE CAST(${col} AS TEXT) END AS grp_key,
               COUNT(*) AS cnt
        FROM pages p
        WHERE ${whereSql}
        GROUP BY grp_key
      `).all(...whereParams)
      for (const r of rows) {
        groupCounts[String(r.grp_key)] = Number(r.cnt ?? 0)
      }
    } else {
      const rows = db.prepare(`
        SELECT COALESCE(gp.sort_text, '') AS grp_key, COUNT(*) AS cnt
        FROM pages p
        LEFT JOIN page_properties gp ON gp.page_id = p.id AND gp.property_id = ?
        WHERE ${whereSql}
        GROUP BY grp_key
      `).all(groupProp.id, ...whereParams)
      groupCounts[''] = 0
      for (const r of rows) {
        groupCounts[String(r.grp_key)] = Number(r.cnt ?? 0)
      }
    }
  }

  return {
    pageRows,
    totalCount,
    hasMore,
    groupCounts,
    limit: safeLimit,
    offset: safeOffset,
  }
}

/**
 * Build starter template definitions for `'blank' | 'tasks' | 'notes'`.
 *
 * @param {'blank' | 'tasks' | 'notes'} [template]
 */
export function buildDatabaseTemplate(template = 'blank') {
  if (template === 'tasks') {
    return {
      defaultTitle: 'Tasks',
      defaultIcon: '✅',
      description: 'Track tasks, statuses, priorities, and due dates.',
      properties: [
        { id: 'title', name: 'Task', type: 'title', sortOrder: 0 },
        {
          id: 'status',
          name: 'Status',
          type: 'status',
          sortOrder: 1000,
          options: [
            { id: 'st_todo', label: 'To do', color: 'gray' },
            { id: 'st_in_progress', label: 'In progress', color: 'blue' },
            { id: 'st_done', label: 'Done', color: 'green' },
          ],
          statusGroups: [
            { id: 'todo', label: 'To do', optionIds: ['st_todo'] },
            { id: 'in_progress', label: 'In progress', optionIds: ['st_in_progress'] },
            { id: 'complete', label: 'Complete', optionIds: ['st_done'] },
          ],
        },
        {
          id: 'priority',
          name: 'Priority',
          type: 'select',
          sortOrder: 2000,
          options: [
            { id: 'pr_high', label: 'High', color: 'red' },
            { id: 'pr_medium', label: 'Medium', color: 'yellow' },
            { id: 'pr_low', label: 'Low', color: 'gray' },
          ],
        },
        { id: 'due_date', name: 'Due Date', type: 'date', sortOrder: 3000 },
        {
          id: 'tags',
          name: 'Tags',
          type: 'multi_select',
          sortOrder: 4000,
          options: [
            { id: 'tg_design', label: 'Design', color: 'purple' },
            { id: 'tg_backend', label: 'Backend', color: 'blue' },
            { id: 'tg_docs', label: 'Docs', color: 'green' },
          ],
        },
      ],
      seedRows: [
        {
          title: 'Design database schema & views',
          icon: '📐',
          properties: { status: 'st_done', priority: 'pr_high', due_date: '2026-01-10', tags: ['tg_design', 'tg_backend'] },
        },
        {
          title: 'Build linked views & filters',
          icon: '🔗',
          properties: { status: 'st_in_progress', priority: 'pr_high', due_date: '2026-01-18', tags: ['tg_backend'] },
        },
        {
          title: 'Write user documentation',
          icon: '📝',
          properties: { status: 'st_todo', priority: 'pr_medium', due_date: '2026-01-25', tags: ['tg_docs'] },
        },
      ],
    }
  }

  if (template === 'notes') {
    return {
      defaultTitle: 'Reading & Notes',
      defaultIcon: '📚',
      description: 'Collect references, ideas, and structured notes.',
      properties: [
        { id: 'title', name: 'Title', type: 'title', sortOrder: 0 },
        {
          id: 'category',
          name: 'Category',
          type: 'select',
          sortOrder: 1000,
          options: [
            { id: 'cat_article', label: 'Article', color: 'blue' },
            { id: 'cat_book', label: 'Book', color: 'purple' },
            { id: 'cat_idea', label: 'Idea', color: 'yellow' },
          ],
        },
        { id: 'rating', name: 'Rating', type: 'number', sortOrder: 2000, numberFormat: 'plain' },
        { id: 'source', name: 'Source', type: 'url', sortOrder: 3000 },
        { id: 'created', name: 'Created', type: 'created_time', sortOrder: 4000 },
      ],
      seedRows: [
        {
          title: 'Local-First Software Principles',
          icon: '💡',
          properties: { category: 'cat_article', rating: 5, source: 'https://www.inkandswitch.com/local-first/' },
        },
        {
          title: 'SQLite Performance Tuning Notes',
          icon: '⚡',
          properties: { category: 'cat_idea', rating: 4, source: 'https://www.sqlite.org/wal.html' },
        },
      ],
    }
  }

  return {
    defaultTitle: 'Untitled Database',
    defaultIcon: '🗃️',
    description: '',
    properties: [
      { id: 'title', name: 'Title', type: 'title', sortOrder: 0 },
      { id: 'text', name: 'Text', type: 'text', sortOrder: 1000 },
      {
        id: 'select',
        name: 'Select',
        type: 'select',
        sortOrder: 2000,
        options: [
          { id: 'opt_todo', label: 'To do', color: 'gray' },
          { id: 'opt_active', label: 'Active', color: 'blue' },
          { id: 'opt_done', label: 'Done', color: 'green' },
        ],
      },
      { id: 'date', name: 'Date', type: 'date', sortOrder: 3000 },
      { id: 'done', name: 'Done', type: 'checkbox', sortOrder: 4000 },
    ],
    seedRows: [],
  }
}
