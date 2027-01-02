/**
 * Crisp inline cell editors and colored pill badges for all 13 Notion property types.
 */
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { notionApi } from '../api'
import { dbApi } from '../db-api'
import type {
  DatabaseRow,
  FilterOp,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  PropertyType,
  RelationTargetItem,
} from '../db-types'
import type { FileAttachmentMeta, TFn } from '../types'

export const OPTION_COLOR_LIST: OptionColor[] = [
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
]

export const PROPERTY_TYPE_META: Record<
  PropertyType,
  { icon: string; label: string; editable: boolean }
> = {
  title: { icon: 'Aa', label: 'Title', editable: true },
  text: { icon: '≡', label: 'Text', editable: true },
  number: { icon: '#', label: 'Number', editable: true },
  select: { icon: '▾', label: 'Select', editable: true },
  multi_select: { icon: '⋮', label: 'Multi-select', editable: true },
  status: { icon: '◔', label: 'Status', editable: true },
  date: { icon: '📅', label: 'Date', editable: true },
  checkbox: { icon: '☑', label: 'Checkbox', editable: true },
  url: { icon: '🔗', label: 'URL', editable: true },
  relation: { icon: '↗', label: 'Relation', editable: true },
  files: { icon: '📎', label: 'Files', editable: true },
  created_time: { icon: '◷', label: 'Created time', editable: false },
  updated_time: { icon: '↻', label: 'Updated time', editable: false },
  ai_autofill: { icon: '✦', label: 'AI autofill', editable: false },
  formula: { icon: 'ƒx', label: 'Formula', editable: false },
  rollup: { icon: '∑', label: 'Rollup', editable: false },
}

export function getPropertyTypeLabel(type: PropertyType, t?: TFn): string {
  const fallback = PROPERTY_TYPE_META[type].label
  return t ? t(`db.propType.${type}`) : fallback
}

export function generateId(prefix = 'id'): string {
  const rand = Math.random().toString(36).slice(2, 9)
  return `${prefix}_${Date.now().toString(36)}_${rand}`
}

export function safeHref(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  try {
    const u = new URL(trimmed, 'https://example.invalid')
    if (u.protocol === 'http:' || u.protocol === 'https:' || u.protocol === 'mailto:') {
      if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('mailto:')) {
        return trimmed
      }
      return `https://${trimmed}`
    }
    return null
  } catch {
    return null
  }
}

const TIMESTAMP_FORMATTER = (() => {
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return null
  }
})()

const CURRENCY_FORMATTER = (() => {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    })
  } catch {
    return null
  }
})()

const EMPTY_RELATIONS: RelationTargetItem[] = []
const EMPTY_OPTIONS: PropertyOption[] = []

export function formatTimestamp(value: unknown): string {
  if (typeof value === 'number' && Number.isFinite(value)) {
    const d = new Date(value)
    if (Number.isNaN(d.getTime())) return ''
    return TIMESTAMP_FORMATTER ? TIMESTAMP_FORMATTER.format(d) : d.toLocaleString()
  }
  if (typeof value === 'string' && value.trim()) {
    const d = new Date(value)
    if (Number.isNaN(d.getTime())) return value
    return TIMESTAMP_FORMATTER ? TIMESTAMP_FORMATTER.format(d) : d.toLocaleString()
  }
  return ''
}

export function formatDateInputValue(value: unknown): string {
  const rawVal = value && typeof value === 'object' && !Array.isArray(value) && 'start' in value
    ? (value as { start?: unknown }).start
    : value
  if (typeof rawVal !== 'string' || !rawVal.trim()) return ''
  const raw = rawVal.trim()
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw)
  if (match) return `${match[1]}-${match[2]}-${match[3]}`
  const d = new Date(raw)
  if (Number.isNaN(d.getTime())) return raw
  return d.toISOString().slice(0, 10)
}

export function formatDateValue(value: unknown): string {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'start' in value) {
    const start = formatDateInputValue((value as { start?: unknown }).start)
    if (!start) return ''
    const end = 'end' in value ? formatDateInputValue((value as { end?: unknown }).end) : ''
    return end ? `${start} → ${end}` : start
  }
  return formatDateInputValue(value)
}

export function formatNumberValue(
  value: unknown,
  format: PropertyDefinition['numberFormat'] = 'plain',
): string {
  if (value === null || value === undefined || value === '') return ''
  const num = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(num)) return String(value)
  if (format === 'percent') {
    return `${Number((num * 100).toFixed(2))}%`
  }
  if (format === 'currency') {
    return CURRENCY_FORMATTER ? CURRENCY_FORMATTER.format(num) : `$${num.toLocaleString()}`
  }
  return num.toLocaleString()
}

export function getDefaultOperators(type: PropertyType): FilterOp[] {
  switch (type) {
    case 'formula':
    case 'rollup':
    case 'number':
      return ['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'is_empty', 'is_not_empty']
    case 'checkbox':
      return ['eq', 'neq']
    case 'select':
    case 'status':
      return ['eq', 'neq', 'is_empty', 'is_not_empty']
    case 'multi_select':
    case 'relation':
      return ['has', 'not_has', 'is_empty', 'is_not_empty']
    case 'date':
    case 'created_time':
    case 'updated_time':
      return ['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'is_empty', 'is_not_empty']
    default:
      return ['contains', 'not_contains', 'eq', 'neq', 'is_empty', 'is_not_empty']
  }
}

/**
 * Format a computed formula/rollup value for a read-only cell.
 */
function formatComputedValue(
  value: unknown,
  numberFormat?: PropertyDefinition['numberFormat'],
): { text: string; empty: boolean; error: boolean } {
  if (value === null || value === undefined || value === '') {
    return { text: '—', empty: true, error: false }
  }
  if (typeof value === 'string' && value.startsWith('#ERR:')) {
    return { text: value, empty: false, error: true }
  }
  if (typeof value === 'number') {
    return { text: formatNumberValue(value, numberFormat), empty: false, error: false }
  }
  if (typeof value === 'boolean') {
    return { text: value ? '✓' : '✗', empty: false, error: false }
  }
  if (value instanceof Date) {
    const iso = Number.isNaN(value.getTime()) ? '' : value.toISOString()
    return iso
      ? { text: formatDateValue(iso), empty: false, error: false }
      : { text: '—', empty: true, error: false }
  }
  if (Array.isArray(value)) {
    const parts = value
      .map(item => formatComputedValue(item, numberFormat))
      .filter(part => !part.empty)
      .map(part => part.text)
    return parts.length > 0
      ? { text: parts.join(', '), empty: false, error: false }
      : { text: '—', empty: true, error: false }
  }
  if (typeof value === 'object') {
    if ('start' in value) {
      const start = (value as { start?: unknown }).start
      if (typeof start === 'string' && start.trim()) {
        return { text: formatDateValue(start), empty: false, error: false }
      }
    }
    try {
      return { text: JSON.stringify(value), empty: false, error: false }
    } catch {
      return { text: String(value), empty: false, error: false }
    }
  }
  const text = String(value)
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) {
    return { text: formatDateValue(text), empty: false, error: false }
  }
  return { text, empty: false, error: false }
}

export function getFilterOpLabel(op: FilterOp, t?: TFn): string {
  if (t) return t(`db.filterOp.${op}`)
  switch (op) {
    case 'eq': return 'is'
    case 'neq': return 'is not'
    case 'contains': return 'contains'
    case 'not_contains': return 'does not contain'
    case 'gt': return '>'
    case 'gte': return '≥'
    case 'lt': return '<'
    case 'lte': return '≤'
    case 'is_empty': return 'is empty'
    case 'is_not_empty': return 'is not empty'
    case 'has': return 'has'
    case 'not_has': return 'does not have'
  }
}

export function resolveOptionColor(opt?: PropertyOption | null): OptionColor {
  return opt?.color ?? 'default'
}

export function extractRelationIds(value: unknown): string[] {
  if (!Array.isArray(value)) {
    if (typeof value === 'string' && value.trim()) return [value.trim()]
    return []
  }
  return value.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
}

export function extractMultiSelectIds(value: unknown): string[] {
  if (!Array.isArray(value)) {
    if (typeof value === 'string' && value.trim()) return [value.trim()]
    return []
  }
  return value.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
}

function nextRandomColor(seed: number): OptionColor {
  const palette: OptionColor[] = ['blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'red', 'gray', 'brown']
  return palette[seed % palette.length]
}

interface FloatingPopoverProps {
  anchorEl: HTMLElement | null
  minWidth?: number
  maxWidth?: number
  onClose: () => void
  children: React.ReactNode
}

export function FloatingPopover({
  anchorEl,
  minWidth = 220,
  maxWidth = 340,
  onClose,
  children,
}: FloatingPopoverProps): JSX.Element | null {
  const popRef = useRef<HTMLDivElement | null>(null)
  const [coords, setCoords] = useState<{ left: number; top: number }>({ left: 0, top: 0 })

  const reposition = useCallback(() => {
    if (!anchorEl) return
    const rect = anchorEl.getBoundingClientRect()
    const popEl = popRef.current
    const popW = popEl?.offsetWidth ?? minWidth
    const popH = popEl?.offsetHeight ?? 260
    const vw = window.innerWidth
    const vh = window.innerHeight

    let left = rect.left
    let top = rect.bottom + 4

    if (left + popW > vw - 12) {
      left = Math.max(12, vw - popW - 12)
    }
    if (left < 12) left = 12

    if (top + popH > vh - 12 && rect.top - popH - 4 > 12) {
      top = rect.top - popH - 4
    } else if (top + popH > vh - 12) {
      top = Math.max(12, vh - popH - 12)
    }

    setCoords({ left, top })
  }, [anchorEl, minWidth])

  useLayoutEffect(() => {
    reposition()
  }, [reposition])

  useEffect(() => {
    const el = popRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => reposition())
    ro.observe(el)
    return () => ro.disconnect()
  }, [reposition])

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (!target) return
      if (popRef.current?.contains(target)) return
      if (anchorEl?.contains(target)) return
      onClose()
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }
    }
    const handleScroll = () => reposition()

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey, true)
    window.addEventListener('resize', handleScroll)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey, true)
      window.removeEventListener('resize', handleScroll)
    }
  }, [anchorEl, onClose, reposition])

  if (!anchorEl || typeof document === 'undefined') return null

  const clampedMaxWidth = Math.min(maxWidth, Math.max(240, window.innerWidth - 24))

  return createPortal(
    <div
      ref={popRef}
      className="mn-db-popover"
      style={{ left: coords.left, top: coords.top, minWidth: Math.min(minWidth, clampedMaxWidth), maxWidth: clampedMaxWidth }}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>,
    document.body,
  )
}

export interface PropertyCellProps {
  property: PropertyDefinition
  row: DatabaseRow
  value: unknown
  compact?: boolean
  readOnly?: boolean
  showOpenButton?: boolean
  relationTargets?: RelationTargetItem[]
  onChange: (nextValue: unknown) => void
  onCreateOption?: (propertyId: string, label: string, color: OptionColor) => Promise<PropertyOption | null> | PropertyOption | null
  onOpenRow?: (pageId: string, mode: 'peek' | 'full') => void
  onTriggerAiAutofill?: (row: DatabaseRow, property: PropertyDefinition) => void
  aiGenerating?: boolean
  t?: TFn
}

export const PropertyCell = memo(function PropertyCell({
  property,
  row,
  value,
  compact = false,
  readOnly = false,
  showOpenButton = false,
  relationTargets = EMPTY_RELATIONS,
  onChange,
  onCreateOption,
  onOpenRow,
  onTriggerAiAutofill,
  aiGenerating = false,
  t,
}: PropertyCellProps): JSX.Element {
  const tx = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t ? t(key, params) : fallback
  const cellRef = useRef<HTMLDivElement | null>(null)
  const [editing, setEditing] = useState(false)
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [optionQuery, setOptionQuery] = useState('')
  const [creatingOption, setCreatingOption] = useState(false)

  // Relation search state
  const [relSearch, setRelSearch] = useState('')
  const [relResults, setRelResults] = useState<RelationTargetItem[]>([])
  const [relLoading, setRelLoading] = useState(false)

  const effectiveReadOnly =
    readOnly ||
    property.type === 'created_time' ||
    property.type === 'updated_time' ||
    property.type === 'formula' ||
    property.type === 'rollup'

  const closePopover = useCallback(() => {
    setPopoverOpen(false)
    setOptionQuery('')
    setRelSearch('')
  }, [])

  // Query target DB rows when relation picker is open
  useEffect(() => {
    if (!popoverOpen || property.type !== 'relation' || !property.relationDatabaseId) return
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setRelLoading(true)
      try {
        const res = await dbApi.get(
          {
            databaseId: property.relationDatabaseId!,
            search: relSearch.trim() || undefined,
            limit: 30,
          },
          controller.signal,
        )
        const items: RelationTargetItem[] = res.rows.map(r => ({
          pageId: r.pageId,
          title: r.title || tx('page.untitled', 'Untitled'),
          icon: r.icon,
          databaseId: r.databaseId,
        }))
        setRelResults(items)
      } catch {
        // Silently keep relationTargets fallback when aborted or offline
      } finally {
        if (!controller.signal.aborted) setRelLoading(false)
      }
    }, 180)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [popoverOpen, property.type, property.relationDatabaseId, relSearch])

  const isRelationType = property.type === 'relation'
  const isOptionType = property.type === 'select' || property.type === 'status' || property.type === 'multi_select'

  const mergedRelationItems = useMemo(() => {
    if (!isRelationType) return EMPTY_RELATIONS
    if (relResults.length === 0) return relationTargets
    const map = new Map<string, RelationTargetItem>()
    for (const item of relationTargets) map.set(item.pageId, item)
    for (const item of relResults) map.set(item.pageId, item)
    return Array.from(map.values())
  }, [isRelationType, relationTargets, relResults])

  const relationById = useMemo(() => {
    if (!isRelationType || mergedRelationItems.length === 0) return null
    const map = new Map<string, RelationTargetItem>()
    for (const item of mergedRelationItems) map.set(item.pageId, item)
    return map
  }, [isRelationType, mergedRelationItems])

  const filteredRelationItems = useMemo(() => {
    if (!isRelationType || !popoverOpen) return EMPTY_RELATIONS
    const q = relSearch.trim().toLowerCase()
    if (!q) return mergedRelationItems
    return mergedRelationItems.filter(item => (item.title || '').toLowerCase().includes(q))
  }, [isRelationType, popoverOpen, mergedRelationItems, relSearch])

  const options = property.options ?? EMPTY_OPTIONS

  const optionByKey = useMemo(() => {
    if (!isOptionType || options.length === 0) return null
    const map = new Map<string, PropertyOption>()
    for (const o of options) {
      if (!map.has(o.id)) map.set(o.id, o)
      if (!map.has(o.label)) map.set(o.label, o)
    }
    return map
  }, [isOptionType, options])

  const filteredOptions = useMemo(() => {
    if (!isOptionType || !popoverOpen) return EMPTY_OPTIONS
    const q = optionQuery.trim().toLowerCase()
    if (!q) return options
    return options.filter(o => o.label.toLowerCase().includes(q))
  }, [isOptionType, popoverOpen, options, optionQuery])

  const canCreateOption = useMemo(() => {
    if (!isOptionType || !popoverOpen || !onCreateOption) return false
    const label = optionQuery.trim()
    if (!label) return false
    const lower = label.toLowerCase()
    return !options.some(o => o.label.toLowerCase() === lower)
  }, [isOptionType, popoverOpen, optionQuery, onCreateOption, options])

  const commitInlineText = () => {
    setEditing(false)
    if (property.type === 'number') {
      const trimmed = draft.trim()
      if (!trimmed) {
        if (value !== null && value !== undefined && value !== '') onChange(null)
        return
      }
      const num = Number(trimmed)
      if (Number.isFinite(num) && num !== value) {
        onChange(num)
      }
      return
    }
    if (property.type === 'title') {
      const next = draft.trim()
      if (next !== (row.title || '')) onChange(next)
      return
    }
    if (draft !== (typeof value === 'string' ? value : '')) {
      onChange(draft)
    }
  }

  const handleQuickCreateOption = async (mode: 'single' | 'multi') => {
    const label = optionQuery.trim()
    if (!label || !onCreateOption || creatingOption) return
    setCreatingOption(true)
    try {
      const color = nextRandomColor(options.length)
      const created = await onCreateOption(property.id, label, color)
      if (created) {
        if (mode === 'single') {
          onChange(created.id)
          closePopover()
        } else {
          const current = extractMultiSelectIds(value)
          if (!current.includes(created.id)) onChange([...current, created.id])
          setOptionQuery('')
        }
      }
    } finally {
      setCreatingOption(false)
    }
  }

  // ---- Render inline input when editing text/title/number/url/date --------
  if (editing && !effectiveReadOnly) {
    if (property.type === 'date') {
      return (
        <div ref={cellRef} className={`mn-db-cell${compact ? ' compact' : ''}`} onClick={e => e.stopPropagation()}>
          <input
            type="date"
            className="mn-db-cell-input"
            autoFocus
            value={formatDateInputValue(value)}
            onChange={(e) => {
              onChange(e.target.value || null)
              setEditing(false)
            }}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault()
                e.stopPropagation()
                setEditing(false)
              }
            }}
          />
        </div>
      )
    }

    return (
      <div ref={cellRef} className={`mn-db-cell${compact ? ' compact' : ''}`} onClick={e => e.stopPropagation()}>
        <input
          type={property.type === 'number' ? 'number' : property.type === 'url' ? 'url' : 'text'}
          step={property.type === 'number' ? 'any' : undefined}
          className={`mn-db-cell-input${property.type === 'number' ? ' num' : ''}`}
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitInlineText}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
              e.preventDefault()
              commitInlineText()
            } else if (e.key === 'Escape') {
              e.preventDefault()
              e.stopPropagation()
              setEditing(false)
            }
          }}
        />
      </div>
    )
  }

  // ---- Title --------------------------------------------------------------
  if (property.type === 'title') {
    const titleStr = typeof value === 'string' ? value : row.title
    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (compact || effectiveReadOnly) return
          e.stopPropagation()
          setDraft(titleStr || '')
          setEditing(true)
        }}
      >
        {row.icon && <span style={{ fontSize: compact ? 13 : 14, flexShrink: 0 }}>{row.icon}</span>}
        <span className={`mn-db-cell-text title${!titleStr ? ' muted' : ''}`}>
          {titleStr || tx('page.untitled', 'Untitled')}
        </span>
        {showOpenButton && onOpenRow && (
          <button
            type="button"
            className="mn-db-cell-open-btn"
            onClick={(e) => {
              e.stopPropagation()
              onOpenRow(row.pageId, 'peek')
            }}
          >
            {tx('db.open', 'Open')}
          </button>
        )}
      </div>
    )
  }

  // ---- Formula / Rollup (computed, read-only) -----------------------------
  if (property.type === 'formula' || property.type === 'rollup') {
    const isWholePercentRollup =
      property.type === 'rollup' &&
      (property.rollupFunction === 'percent_empty' || property.rollupFunction === 'percent_not_empty') &&
      typeof value === 'number' &&
      Number.isFinite(value)
    const formatted = isWholePercentRollup
      ? { text: `${value}%`, empty: false, error: false }
      : formatComputedValue(value, property.numberFormat)
    return (
      <div
        ref={cellRef}
        className={`mn-db-cell readonly${compact ? ' compact' : ''}`}
        title={formatted.error ? formatted.text : undefined}
      >
        <span
          className={`mn-db-cell-text${formatted.empty ? ' muted' : ''}`}
          style={formatted.error
            ? { color: '#dc2626', fontSize: 12.5 }
            : { fontSize: 12.5 }}
        >
          {formatted.text}
        </span>
      </div>
    )
  }

  // ---- Checkbox -----------------------------------------------------------
  if (property.type === 'checkbox') {
    const checked = Boolean(value)
    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          if (!effectiveReadOnly) onChange(!checked)
        }}
      >
        <input
          type="checkbox"
          className="mn-db-checkbox"
          checked={checked}
          disabled={effectiveReadOnly}
          onChange={(e) => {
            e.stopPropagation()
            if (!effectiveReadOnly) onChange(e.target.checked)
          }}
        />
      </div>
    )
  }

  // ---- Number -------------------------------------------------------------
  if (property.type === 'number') {
    const display = formatNumberValue(value, property.numberFormat)
    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (effectiveReadOnly || compact) return
          e.stopPropagation()
          setDraft(value === null || value === undefined ? '' : String(value))
          setEditing(true)
        }}
      >
        <span className={`mn-db-cell-text num${!display ? ' muted' : ''}`}>{display}</span>
      </div>
    )
  }

  // ---- URL ----------------------------------------------------------------
  if (property.type === 'url') {
    const str = typeof value === 'string' ? value.trim() : ''
    const href = str ? safeHref(str) : null
    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (effectiveReadOnly || compact) return
          e.stopPropagation()
          setDraft(str)
          setEditing(true)
        }}
      >
        {str ? (
          <div className="mn-db-url-wrap">
            {href ? (
              <>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mn-db-url-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  {str.replace(/^https?:\/\//, '')}
                </a>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mn-db-url-ext"
                  title={tx('db.cell.openLink', 'Open link')}
                  onClick={(e) => e.stopPropagation()}
                >
                  ↗
                </a>
              </>
            ) : (
              <span className="mn-db-cell-text">{str}</span>
            )}
          </div>
        ) : (
          <span className="mn-db-cell-text muted" />
        )}
      </div>
    )
  }

  // ---- Date ---------------------------------------------------------------
  if (property.type === 'date') {
    const display = formatDateValue(value)
    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (effectiveReadOnly || compact) return
          e.stopPropagation()
          setEditing(true)
        }}
      >
        <span className={`mn-db-cell-text${!display ? ' muted' : ''}`}>{display}</span>
      </div>
    )
  }

  // ---- Select & Status ----------------------------------------------------
  if (property.type === 'select' || property.type === 'status') {
    const isStatus = property.type === 'status'
    const selectedId = typeof value === 'string' ? value : ''
    const selectedOpt = options.find(o => o.id === selectedId || o.label === selectedId) ?? null

    const statusGroups = property.statusGroups ?? []
    const groupedOptionIds = new Set(statusGroups.flatMap(g => g.optionIds))
    const ungroupedOptions = filteredOptions.filter(o => !groupedOptionIds.has(o.id))

    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (effectiveReadOnly || compact) return
          e.stopPropagation()
          setPopoverOpen(true)
        }}
      >
        {selectedOpt ? (
          <span
            className={`mn-db-pill${isStatus ? ' status' : ''}`}
            data-db-color={resolveOptionColor(selectedOpt)}
          >
            {isStatus && (
              <span className="mn-db-status-dot" data-db-color={resolveOptionColor(selectedOpt)} />
            )}
            <span>{selectedOpt.label}</span>
          </span>
        ) : selectedId ? (
          <span className={`mn-db-pill${isStatus ? ' status' : ''}`} data-db-color="default">
            {selectedId}
          </span>
        ) : null}

        {popoverOpen && (
          <FloatingPopover anchorEl={cellRef.current} minWidth={210} maxWidth={280} onClose={closePopover}>
            <input
              type="text"
              className="mn-db-input"
              style={{ width: '100%', marginBottom: 6 }}
              placeholder={tx('db.cell.searchOrCreateOption', 'Search or create option…')}
              autoFocus
              value={optionQuery}
              onChange={(e) => setOptionQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && canCreateOption) {
                  e.preventDefault()
                  void handleQuickCreateOption('single')
                }
              }}
            />

            {selectedId && (
              <button
                type="button"
                className="mn-db-menu-item"
                onClick={() => {
                  onChange(null)
                  closePopover()
                }}
              >
                <span style={{ opacity: 0.6 }}>✕</span> {tx('db.cell.clearSelection', 'Clear selection')}
              </button>
            )}

            {isStatus && statusGroups.length > 0 && !optionQuery.trim() ? (
              statusGroups.map((group) => {
                const items = group.optionIds
                  .map(id => options.find(o => o.id === id))
                  .filter((o): o is PropertyOption => Boolean(o))
                if (items.length === 0) return null
                return (
                  <div key={group.id}>
                    <div className="mn-db-menu-label">{group.label}</div>
                    {items.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`mn-db-menu-item${selectedOpt?.id === opt.id ? ' active' : ''}`}
                        onClick={() => {
                          onChange(opt.id)
                          closePopover()
                        }}
                      >
                        <span className="mn-db-pill status" data-db-color={opt.color}>
                          <span className="mn-db-status-dot" data-db-color={opt.color} />
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )
              })
            ) : null}

            {(isStatus && statusGroups.length > 0 && !optionQuery.trim() ? ungroupedOptions : filteredOptions).map(
              (opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`mn-db-menu-item${selectedOpt?.id === opt.id ? ' active' : ''}`}
                  onClick={() => {
                    onChange(opt.id)
                    closePopover()
                  }}
                >
                  <span className={`mn-db-pill${isStatus ? ' status' : ''}`} data-db-color={opt.color}>
                    {isStatus && <span className="mn-db-status-dot" data-db-color={opt.color} />}
                    {opt.label}
                  </span>
                </button>
              ),
            )}

            {canCreateOption && (
              <>
                <div className="mn-db-menu-sep" />
                <button
                  type="button"
                  className="mn-db-menu-item"
                  disabled={creatingOption}
                  onClick={() => void handleQuickCreateOption('single')}
                >
                  <span>+</span>
                  <span>{tx('db.cell.createOption', `Create "${optionQuery.trim()}"`, { label: optionQuery.trim() })}</span>
                </button>
              </>
            )}

            {filteredOptions.length === 0 && !canCreateOption && (
              <div style={{ padding: '6px 8px', opacity: 0.6, fontSize: 12 }}>{tx('db.cell.noOptions', 'No options')}</div>
            )}
          </FloatingPopover>
        )}
      </div>
    )
  }

  // ---- Multi-select -------------------------------------------------------
  if (property.type === 'multi_select') {
    const selectedIds = extractMultiSelectIds(value)
    const toggleId = (id: string) => {
      if (selectedIds.includes(id)) {
        onChange(selectedIds.filter(v => v !== id))
      } else {
        onChange([...selectedIds, id])
      }
    }

    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (effectiveReadOnly || compact) return
          e.stopPropagation()
          setPopoverOpen(true)
        }}
      >
        <div className="mn-db-pill-group">
          {selectedIds.map((id) => {
            const opt = optionByKey?.get(id)
            return (
              <span
                key={id}
                className="mn-db-pill"
                data-db-color={resolveOptionColor(opt)}
              >
                {opt ? opt.label : id}
              </span>
            )
          })}
        </div>

        {popoverOpen && (
          <FloatingPopover anchorEl={cellRef.current} minWidth={220} maxWidth={300} onClose={closePopover}>
            <input
              type="text"
              className="mn-db-input"
              style={{ width: '100%', marginBottom: 6 }}
              placeholder={tx('db.cell.searchOrCreateTag', 'Search or create tag…')}
              autoFocus
              value={optionQuery}
              onChange={(e) => setOptionQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && canCreateOption) {
                  e.preventDefault()
                  void handleQuickCreateOption('multi')
                }
              }}
            />
            {filteredOptions.map((opt) => {
              const checked = selectedIds.includes(opt.id) || selectedIds.includes(opt.label)
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`mn-db-menu-item${checked ? ' active' : ''}`}
                  onClick={() => toggleId(opt.id)}
                >
                  <span style={{ width: 14, textAlign: 'center', fontSize: 11 }}>{checked ? '✓' : ''}</span>
                  <span className="mn-db-pill" data-db-color={opt.color}>
                    {opt.label}
                  </span>
                </button>
              )
            })}
            {canCreateOption && (
              <>
                <div className="mn-db-menu-sep" />
                <button
                  type="button"
                  className="mn-db-menu-item"
                  disabled={creatingOption}
                  onClick={() => void handleQuickCreateOption('multi')}
                >
                  <span>+</span>
                  <span>{tx('db.cell.createOption', `Create "${optionQuery.trim()}"`, { label: optionQuery.trim() })}</span>
                </button>
              </>
            )}
            {selectedIds.length > 0 && (
              <>
                <div className="mn-db-menu-sep" />
                <button type="button" className="mn-db-menu-item" onClick={() => onChange([])}>
                  {tx('db.cell.clearAll', 'Clear all')}
                </button>
              </>
            )}
          </FloatingPopover>
        )}
      </div>
    )
  }

  // ---- Relation -----------------------------------------------------------
  if (property.type === 'relation') {
    const linkedIds = extractRelationIds(value)
    const toggleRel = (pageId: string) => {
      if (linkedIds.includes(pageId)) {
        onChange(linkedIds.filter(id => id !== pageId))
      } else {
        onChange([...linkedIds, pageId])
      }
    }

    return (
      <div
        ref={cellRef}
        className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (effectiveReadOnly || compact) return
          e.stopPropagation()
          setPopoverOpen(true)
        }}
      >
        <div className="mn-db-pill-group">
          {linkedIds.map((pid) => {
            const target = relationById?.get(pid)
            return (
              <span
                key={pid}
                className="mn-db-pill relation"
                title={target?.title || pid}
                onClick={(e) => {
                  if (compact && onOpenRow) {
                    e.stopPropagation()
                    onOpenRow(pid, 'peek')
                  }
                }}
              >
                <span>{target?.icon || '📄'}</span>
                <span>{target?.title || pid.slice(0, 8)}</span>
              </span>
            )
          })}
        </div>

        {popoverOpen && (
          <FloatingPopover anchorEl={cellRef.current} minWidth={250} maxWidth={320} onClose={closePopover}>
            {!property.relationDatabaseId ? (
              <div style={{ padding: '6px 8px', opacity: 0.7, fontSize: 12 }}>
                {tx('db.cell.noRelationTarget', 'No target database configured. Open Properties to link a database.')}
              </div>
            ) : (
              <>
                <input
                  type="text"
                  className="mn-db-input"
                  style={{ width: '100%', marginBottom: 6 }}
                  placeholder={tx('db.cell.searchTargetPages', 'Search target pages…')}
                  autoFocus
                  value={relSearch}
                  onChange={(e) => setRelSearch(e.target.value)}
                />
                {relLoading && (
                  <div style={{ padding: '4px 8px', opacity: 0.6, fontSize: 11.5 }}>{tx('db.cell.searching', 'Searching…')}</div>
                )}
                <div style={{ maxHeight: 220, overflowY: 'auto' }}>
                  {filteredRelationItems.map((item) => {
                    const checked = linkedIds.includes(item.pageId)
                    return (
                      <button
                        key={item.pageId}
                        type="button"
                        className={`mn-db-menu-item${checked ? ' active' : ''}`}
                        onClick={() => toggleRel(item.pageId)}
                      >
                        <span style={{ width: 14, textAlign: 'center', fontSize: 11 }}>{checked ? '✓' : ''}</span>
                        <span>{item.icon || '📄'}</span>
                        <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {item.title || tx('page.untitled', 'Untitled')}
                        </span>
                      </button>
                    )
                  })}
                  {!relLoading && filteredRelationItems.length === 0 && (
                    <div style={{ padding: '6px 8px', opacity: 0.6, fontSize: 12 }}>{tx('db.cell.noMatchingRows', 'No matching rows')}</div>
                  )}
                </div>
              </>
            )}
          </FloatingPopover>
        )}
      </div>
    )
  }

  // ---- Created / Updated Time (read-only) ---------------------------------
  if (property.type === 'created_time' || property.type === 'updated_time') {
    const raw =
      value !== undefined && value !== null
        ? value
        : property.type === 'created_time'
          ? row.createdAt
          : row.updatedAt
    const display = formatTimestamp(raw)
    return (
      <div ref={cellRef} className={`mn-db-cell readonly${compact ? ' compact' : ''}`}>
        <span className="mn-db-cell-text muted" style={{ fontSize: 12 }}>
          {display}
        </span>
      </div>
    )
  }

  // ---- AI Autofill active cell (edit + single-row trigger) ----------------
  if (property.type === 'ai_autofill') {
    const text = typeof value === 'string' && value.trim() ? value : null
    if (aiGenerating) {
      return (
        <div ref={cellRef} className={`mn-db-cell readonly${compact ? ' compact' : ''}`}>
          <span className="mn-db-pill ai mn-db-ai-busy">
            ✦ {tx('db.aiAutofill.generating', 'Generating…')}
          </span>
        </div>
      )
    }
    if (editing && !readOnly && !compact) {
      return (
        <div ref={cellRef} className="mn-db-cell editing" onClick={(e) => e.stopPropagation()}>
          <input
            type="text"
            className="mn-db-cell-input"
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => {
              setEditing(false)
              if (draft !== (text ?? '')) onChange(draft)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                e.preventDefault()
                setEditing(false)
                if (draft !== (text ?? '')) onChange(draft)
              } else if (e.key === 'Escape') {
                setEditing(false)
              }
            }}
          />
        </div>
      )
    }
    return (
      <div
        ref={cellRef}
        className={`mn-db-cell mn-db-ai-cell${compact ? ' compact' : ''}${readOnly ? ' readonly' : ''}`}
        onClick={(e) => {
          if (readOnly || compact || !text) return
          e.stopPropagation()
          setDraft(text)
          setEditing(true)
        }}
      >
        {text ? (
          <>
            <span className="mn-db-cell-text" style={{ fontSize: 12.5 }} title={text}>{text}</span>
            {onTriggerAiAutofill && !readOnly && !compact && (
              <button
                type="button"
                className="mn-db-ai-regen-btn"
                title={tx('db.aiAutofill.regenerate', 'Regenerate with AI')}
                onClick={(e) => {
                  e.stopPropagation()
                  onTriggerAiAutofill(row, property)
                }}
              >
                ✦
              </button>
            )}
          </>
        ) : onTriggerAiAutofill && !readOnly && !compact ? (
          <button
            type="button"
            className="mn-db-pill ai mn-db-ai-trigger-btn"
            title={tx('db.aiAutofill.generate', 'Generate with AI')}
            onClick={(e) => {
              e.stopPropagation()
              onTriggerAiAutofill(row, property)
            }}
          >
            ✦ {tx('db.aiAutofill.generateShort', 'Generate')}
          </button>
        ) : (
          <span className="mn-db-pill ai">
            ✦ {tx('db.propType.ai_autofill', 'AI autofill')}
          </span>
        )}
      </div>
    )
  }

  // ---- Files --------------------------------------------------------------
  if (property.type === 'files') {
    const files: FileAttachmentMeta[] = Array.isArray(value)
      ? (value as FileAttachmentMeta[]).filter(f => f && typeof f.url === 'string')
      : []
    const handleAddFile = async (file: File) => {
      try {
        const res = await notionApi.uploadFile(file)
        const next: FileAttachmentMeta = {
          assetId: res.assetId,
          name: res.filename || file.name || 'file',
          mimeType: res.mimeType,
          size: res.size,
          url: res.url,
        }
        onChange([...files, next])
      } catch {
        // Ignore failed upload inline; user can retry.
      }
    }
    return (
      <div className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}>
        <div className="mn-db-pill-group">
          {files.map((f, idx) => (
            <span key={`${f.assetId || f.url}-${idx}`} className="mn-db-pill relation">
              <a
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'inherit', textDecoration: 'none' }}
                onClick={e => e.stopPropagation()}
                title={f.name}
              >
                📎 {f.name.length > 18 ? `${f.name.slice(0, 17)}…` : f.name}
              </a>
              {!effectiveReadOnly && !compact && (
                <button
                  type="button"
                  style={{ border: 0, background: 'transparent', cursor: 'pointer', padding: '0 2px', color: 'inherit', opacity: 0.6 }}
                  onClick={(e) => {
                    e.stopPropagation()
                    onChange(files.filter((_, i) => i !== idx))
                  }}
                >
                  ×
                </button>
              )}
            </span>
          ))}
          {!effectiveReadOnly && !compact && (
            <label
              className="mn-db-pill"
              style={{ cursor: 'pointer', opacity: 0.72 }}
              onClick={e => e.stopPropagation()}
            >
              +
              <input
                type="file"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  e.target.value = ''
                  if (file) void handleAddFile(file)
                }}
              />
            </label>
          )}
        </div>
      </div>
    )
  }

  // ---- Default: Text ------------------------------------------------------
  const textVal = typeof value === 'string' ? value : value == null ? '' : String(value)
  return (
    <div
      ref={cellRef}
      className={`mn-db-cell${compact ? ' compact' : ''}${effectiveReadOnly ? ' readonly' : ''}`}
      onClick={(e) => {
        if (effectiveReadOnly || compact) return
        e.stopPropagation()
        setDraft(textVal)
        setEditing(true)
      }}
    >
      <span className={`mn-db-cell-text${!textVal ? ' muted' : ''}`}>{textVal}</span>
    </div>
  )
})
