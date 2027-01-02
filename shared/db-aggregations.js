/**
 * Pure table-footer aggregation helpers for Notion-style database columns.
 *
 * @module dsh-my-notion/lib/db-aggregations
 */

export const VALID_AGGREGATIONS = Object.freeze([
  'none',
  'count_all',
  'count_values',
  'count_unique',
  'count_empty',
  'count_not_empty',
  'percent_empty',
  'percent_not_empty',
  'sum',
  'average',
  'median',
  'min',
  'max',
  'range',
  'checked',
  'unchecked',
  'percent_checked',
  'earliest',
  'latest',
])

const VALID_AGGREGATION_SET = new Set(VALID_AGGREGATIONS)

/**
 * Read the raw cell value for a column.
 * @param {Record<string, unknown>} propDef
 * @param {Record<string, unknown>} row
 * @returns {unknown}
 */
function columnValue(propDef, row) {
  const type = String(propDef?.type ?? '')
  if (type === 'title') return row?.title
  if (type === 'created_time') return row?.createdAt
  if (type === 'updated_time') return row?.updatedAt
  const properties = row?.properties
  if (!properties || typeof properties !== 'object') return undefined
  return properties[String(propDef?.id ?? '')]
}

/**
 * Determine whether a cell contains no meaningful value.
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
 * Flatten arrays into scalar leaves.
 * @param {unknown} value
 * @param {unknown[]} [out]
 * @returns {unknown[]}
 */
function flattenValues(value, out = []) {
  if (Array.isArray(value)) {
    for (const item of value) flattenValues(item, out)
  } else {
    out.push(value)
  }
  return out
}

/**
 * Stable serialization for distinct-value checks.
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
 * Convert a value to a finite number when possible.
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
 * Convert a date-like value to epoch milliseconds.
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
 * Preserve a friendly date value for earliest/latest.
 * @param {unknown} raw
 * @param {number} timestamp
 * @returns {string}
 */
function dateDisplayValue(raw, timestamp) {
  if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) return raw.trim()
  if (raw && typeof raw === 'object' && !Array.isArray(raw) && 'start' in raw) {
    return dateDisplayValue(raw.start, timestamp)
  }
  return new Date(timestamp).toISOString()
}

/**
 * Round a ratio to a whole percentage, returning 0 for an empty column.
 * @param {number} numerator
 * @param {number} total
 * @returns {number}
 */
function percent(numerator, total) {
  if (!Number.isFinite(total) || total <= 0) return 0
  return Math.round((numerator / total) * 100)
}

/**
 * Resolve a select/multi-select stored value to its configured option label.
 * @param {unknown} value
 * @param {Record<string, unknown>[]} options
 * @returns {unknown}
 */
const PLAIN_NUMBER_FORMATTER = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const CURRENCY_NUMBER_FORMATTER = (() => {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })
  } catch {
    return null
  }
})()

function buildOptionLabelMap(options) {
  const map = new Map()
  if (!Array.isArray(options)) return map
  for (const option of options) {
    if (!option || typeof option.label !== 'string') continue
    if (option.id !== undefined && !map.has(option.id)) map.set(option.id, option.label)
    if (!map.has(option.label)) map.set(option.label, option.label)
  }
  return map
}

function resolveLabel(value, optionMap) {
  if (Array.isArray(value)) return value.map(item => resolveLabel(item, optionMap))
  if (value === null || value === undefined) return value
  if (typeof value === 'object') {
    const obj = /** @type {Record<string, unknown>} */ (value)
    if (typeof obj.label === 'string') return obj.label
    if (typeof obj.id === 'string') return resolveLabel(obj.id, optionMap)
    return value
  }
  if (!optionMap || optionMap.size === 0) return value
  return optionMap.has(value) ? optionMap.get(value) : value
}

/**
 * Format a numeric aggregate using the column's number format.
 * @param {number} value
 * @param {unknown} format
 * @returns {string}
 */
function formatNumber(value, format) {
  if (!Number.isFinite(value)) return ''
  if (format === 'percent') return `${Number((value * 100).toFixed(2))}%`
  if (format === 'currency') {
    return CURRENCY_NUMBER_FORMATTER ? CURRENCY_NUMBER_FORMATTER.format(value) : `$${value.toFixed(2)}`
  }
  return PLAIN_NUMBER_FORMATTER.format(value)
}

function arrayMinMax(numbers) {
  let min = numbers[0]
  let max = numbers[0]
  for (let i = 1; i < numbers.length; i += 1) {
    const n = numbers[i]
    if (n < min) min = n
    if (n > max) max = n
  }
  return { min, max }
}

/**
 * Compute a column footer aggregation.
 *
 * @param {Record<string, unknown>} propDef
 * @param {{ title?: string, createdAt?: number, updatedAt?: number, properties?: Record<string, unknown> }[]} rows
 * @param {string} aggregation
 * @returns {{ value: unknown, formatted: string }}
 */
export function computeColumnAggregation(propDef, rows, aggregation) {
  if (aggregation === 'none' || !VALID_AGGREGATION_SET.has(aggregation)) {
    return { value: null, formatted: '' }
  }

  const rowList = Array.isArray(rows) ? rows : []
  const type = String(propDef?.type ?? '')
  const options = Array.isArray(propDef?.options) ? propDef.options : []
  const rawValues = rowList.map(row => columnValue(propDef ?? {}, row))

  if (aggregation === 'count_all') {
    return { value: rowList.length, formatted: String(rowList.length) }
  }

  const nonEmptyEntries = rawValues.filter(value => !isEmptyValue(value))
  const leaves = []
  for (const value of rawValues) {
    if (isEmptyValue(value)) continue
    for (const leaf of flattenValues(value)) {
      if (!isEmptyValue(leaf)) leaves.push(leaf)
    }
  }

  if (aggregation === 'count_values') {
    return { value: nonEmptyEntries.length, formatted: String(nonEmptyEntries.length) }
  }

  if (aggregation === 'count_empty') {
    const value = rowList.length - nonEmptyEntries.length
    return { value, formatted: String(value) }
  }

  if (aggregation === 'count_not_empty') {
    return { value: nonEmptyEntries.length, formatted: String(nonEmptyEntries.length) }
  }

  if (aggregation === 'count_unique') {
    const useLabels = type === 'select' || type === 'multi_select' || type === 'status'
    const optionMap = useLabels ? buildOptionLabelMap(options) : null
    const unique = new Set()
    for (const leaf of leaves) {
      const display = optionMap ? resolveLabel(leaf, optionMap) : leaf
      unique.add(stableKey(display))
    }
    const value = unique.size
    return { value, formatted: String(value) }
  }

  if (aggregation === 'percent_empty') {
    const value = percent(rowList.length - nonEmptyEntries.length, rowList.length)
    return { value, formatted: `${value}%` }
  }

  if (aggregation === 'percent_not_empty') {
    const value = percent(nonEmptyEntries.length, rowList.length)
    return { value, formatted: `${value}%` }
  }

  if (aggregation === 'checked' || aggregation === 'unchecked' || aggregation === 'percent_checked') {
    const checked = rawValues.filter(value => value === true || value === 1 || value === 'true').length
    const unchecked = rowList.length - checked
    if (aggregation === 'checked') return { value: checked, formatted: String(checked) }
    if (aggregation === 'unchecked') return { value: unchecked, formatted: String(unchecked) }
    const value = percent(checked, rowList.length)
    return { value, formatted: `${value}%` }
  }

  if (aggregation === 'earliest' || aggregation === 'latest') {
    let selected = null
    for (const value of leaves) {
      const timestamp = timestampValue(value)
      if (timestamp === null) continue
      if (!selected || (aggregation === 'earliest' ? timestamp < selected.timestamp : timestamp > selected.timestamp)) {
        selected = { raw: value, timestamp }
      }
    }
    if (!selected) return { value: null, formatted: '' }
    const display = dateDisplayValue(selected.raw, selected.timestamp)
    return { value: display, formatted: display }
  }

  if (aggregation === 'sum' || aggregation === 'average' || aggregation === 'median' ||
      aggregation === 'min' || aggregation === 'max' || aggregation === 'range') {
    const numbers = []
    for (const leaf of leaves) {
      const numeric = numericValue(leaf)
      if (numeric !== null) numbers.push(numeric)
    }

    if (aggregation === 'sum') {
      const value = numbers.reduce((sum, item) => sum + item, 0)
      return { value, formatted: formatNumber(value, propDef?.numberFormat) }
    }

    if (numbers.length === 0) {
      return { value: null, formatted: '' }
    }

    if (aggregation === 'average') {
      const value = numbers.reduce((sum, item) => sum + item, 0) / numbers.length
      return { value, formatted: formatNumber(value, propDef?.numberFormat) }
    }

    if (aggregation === 'median') {
      const sorted = [...numbers].sort((a, b) => a - b)
      const middle = Math.floor(sorted.length / 2)
      const value = sorted.length % 2 === 1
        ? sorted[middle]
        : (sorted[middle - 1] + sorted[middle]) / 2
      return { value, formatted: formatNumber(value, propDef?.numberFormat) }
    }

    const { min, max } = arrayMinMax(numbers)
    if (aggregation === 'min') {
      return { value: min, formatted: formatNumber(min, propDef?.numberFormat) }
    }

    if (aggregation === 'max') {
      return { value: max, formatted: formatNumber(max, propDef?.numberFormat) }
    }

    const value = max - min
    return { value, formatted: formatNumber(value, propDef?.numberFormat) }
  }

  return { value: null, formatted: '' }
}
