/**
 * Windowed virtualized Table view engineered for 10,000+ rows.
 * Fixed 36px row height, overscan 12 rows, automatic LoadMore near bottom,
 * smooth column resize drag handles, sticky header, hover OPEN button.
 */
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { computeColumnAggregation, VALID_AGGREGATIONS } from '../../shared/db-aggregations.js'
import type {
  ColumnAggregation,
  ConditionalCondition,
  ConditionalRule,
  DatabaseRow,
  DatabaseSchema,
  DatabaseViewSpec,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from '../db-types'
import type { TFn } from '../types'
import { PROPERTY_TYPE_META, PropertyCell, getPropertyTypeLabel } from './PropertyCell'

const ROW_HEIGHT = 36
const OVERSCAN = 12
const DEFAULT_COL_WIDTH = 172
const MIN_COL_WIDTH = 84
const EMPTY_RELATIONS: RelationTargetItem[] = []

interface DatabaseTableRowProps {
  row: DatabaseRow
  columns: PropertyDefinition[]
  widths: number[]
  tint: string | null
  relationTargets: Record<string, RelationTargetItem[]>
  onUpdateCell: (row: DatabaseRow, property: PropertyDefinition, value: unknown) => void
  onCreateOption: (propertyId: string, label: string, color: OptionColor) => Promise<PropertyOption | null>
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
  onTriggerAiAutofill?: (row: DatabaseRow, property: PropertyDefinition) => void
  aiBusyKeys?: ReadonlySet<string>
  aiBusyColumnId: string | null
  t?: TFn
}

const DatabaseTableRow = memo(function DatabaseTableRow({
  row,
  columns,
  widths,
  tint,
  relationTargets,
  onUpdateCell,
  onCreateOption,
  onOpenRow,
  onTriggerAiAutofill,
  aiBusyKeys,
  aiBusyColumnId,
  t,
}: DatabaseTableRowProps): JSX.Element {
  return (
    <div className={`mn-db-table-row${tint ? ` mn-db-row-tint-${tint}` : ''}`}>
      {columns.map((col, idx) => {
        const value = col.type === 'title' ? row.title : row.properties[col.id]
        return (
          <div key={col.id} className="mn-db-td" style={{ width: widths[idx] }}>
            <PropertyCell
              property={col}
              row={row}
              value={value}
              showOpenButton={col.type === 'title'}
              relationTargets={col.type === 'relation' ? (relationTargets[col.id] ?? EMPTY_RELATIONS) : EMPTY_RELATIONS}
              onChange={(nextVal) => onUpdateCell(row, col, nextVal)}
              onCreateOption={onCreateOption}
              onOpenRow={onOpenRow}
              onTriggerAiAutofill={col.type === 'ai_autofill' ? onTriggerAiAutofill : undefined}
              aiGenerating={col.type === 'ai_autofill' && (aiBusyColumnId === col.id || Boolean(aiBusyKeys?.has(`${row.pageId}:${col.id}`)))}
              t={t}
            />
          </div>
        )
      })}
    </div>
  )
})

const AGGREGATION_LABELS: Record<string, string> = {
  none: 'None',
  count_all: 'Count all',
  count_values: 'Count values',
  count_unique: 'Count unique',
  count_empty: 'Count empty',
  count_not_empty: 'Count not empty',
  percent_empty: 'Percent empty',
  percent_not_empty: 'Percent not empty',
  sum: 'Sum',
  average: 'Average',
  median: 'Median',
  min: 'Min',
  max: 'Max',
  range: 'Range',
  checked: 'Checked',
  unchecked: 'Unchecked',
  percent_checked: 'Percent checked',
  earliest: 'Earliest',
  latest: 'Latest',
}

function getDefaultWidth(prop: PropertyDefinition): number {
  if (prop.width && prop.width >= MIN_COL_WIDTH) return prop.width
  switch (prop.type) {
    case 'title': return 280
    case 'checkbox': return 92
    case 'number': return 120
    case 'date': return 138
    case 'created_time':
    case 'updated_time': return 164
    case 'select':
    case 'status': return 148
    default: return DEFAULT_COL_WIDTH
  }
}

export interface DatabaseTableProps {
  schema: DatabaseSchema
  view: DatabaseViewSpec | null
  rows: DatabaseRow[]
  totalCount: number
  hasMore: boolean
  loadingMore: boolean
  relationTargets?: Record<string, RelationTargetItem[]>
  onLoadMore: () => void
  onUpdateCell: (row: DatabaseRow, property: PropertyDefinition, value: unknown) => void
  onCreateOption: (propertyId: string, label: string, color: OptionColor) => Promise<PropertyOption | null>
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
  onCreateRow: () => void
  onSortColumn: (propertyId: string) => void
  onResizeColumn: (propertyId: string, width: number) => void
  onChangeAggregation?: (propertyId: string, aggregation: ColumnAggregation) => void
  onTriggerAiAutofill?: (row: DatabaseRow, property: PropertyDefinition) => void
  onRunAiAutofillBatch?: (propertyId: string, opts: { onlyEmpty: boolean; overwrite: boolean }) => void
  aiBusyKeys?: ReadonlySet<string>
  aiBusyColumnId?: string | null
  t?: TFn
}

function evalCondition(row: DatabaseRow, cond: ConditionalCondition, propMap: Map<string, PropertyDefinition>): boolean {
  const prop = propMap.get(cond.propertyId)
  if (!prop) return false
  const raw = prop.type === 'title' ? row.title : row.properties[cond.propertyId]
  const isEmpty = raw === null || raw === undefined || raw === '' || (Array.isArray(raw) && raw.length === 0)
  if (cond.op === 'is_empty') return isEmpty
  if (cond.op === 'is_not_empty') return !isEmpty
  const target = cond.value
  switch (cond.op) {
    case 'eq':
      return String(raw ?? '').toLowerCase() === String(target ?? '').toLowerCase()
    case 'neq':
      return String(raw ?? '').toLowerCase() !== String(target ?? '').toLowerCase()
    case 'contains':
      return String(raw ?? '').toLowerCase().includes(String(target ?? '').toLowerCase())
    case 'not_contains':
      return !String(raw ?? '').toLowerCase().includes(String(target ?? '').toLowerCase())
    case 'gt':
      return Number(raw) > Number(target)
    case 'gte':
      return Number(raw) >= Number(target)
    case 'lt':
      return Number(raw) < Number(target)
    case 'lte':
      return Number(raw) <= Number(target)
    case 'has':
      return Array.isArray(raw) ? raw.map(String).includes(String(target ?? '')) : String(raw ?? '') === String(target ?? '')
    case 'not_has':
      return Array.isArray(raw) ? !raw.map(String).includes(String(target ?? '')) : String(raw ?? '') !== String(target ?? '')
    default:
      return false
  }
}

function evalRule(row: DatabaseRow, rule: ConditionalRule, propMap: Map<string, PropertyDefinition>): boolean {
  const conds = Array.isArray(rule.conditions) && rule.conditions.length > 0
    ? rule.conditions
    : [{ propertyId: rule.propertyId, op: rule.op, value: rule.value }]
  return rule.combinator === 'or'
    ? conds.some(c => evalCondition(row, c, propMap))
    : conds.every(c => evalCondition(row, c, propMap))
}

export function DatabaseTable({
  schema,
  view,
  rows,
  totalCount,
  hasMore,
  loadingMore,
  relationTargets = {},
  onLoadMore,
  onUpdateCell,
  onCreateOption,
  onOpenRow,
  onCreateRow,
  onSortColumn,
  onResizeColumn,
  onChangeAggregation,
  onTriggerAiAutofill,
  onRunAiAutofillBatch,
  aiBusyKeys,
  aiBusyColumnId = null,
  t,
}: DatabaseTableProps): JSX.Element {
  const tx = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t ? t(key, params) : fallback
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [scrollTop, setScrollTop] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(480)
  const [liveWidths, setLiveWidths] = useState<Record<string, number>>({})
  const [resizingColId, setResizingColId] = useState<string | null>(null)
  const loadMoreTriggeredRef = useRef(false)
  const rafRef = useRef<number | null>(null)
  const resizeCleanupRef = useRef<(() => void) | null>(null)

  const columns = useMemo(() => {
    const sorted = [...schema.properties].sort((a, b) => a.sortOrder - b.sortOrder)
    const visibleIds = view?.config?.visiblePropertyIds
    if (!visibleIds || visibleIds.length === 0) return sorted
    const set = new Set(visibleIds)
    return sorted.filter(p => p.type === 'title' || set.has(p.id))
  }, [schema.properties, view?.config?.visiblePropertyIds])

  const getColWidth = useCallback(
    (prop: PropertyDefinition) => {
      if (liveWidths[prop.id] !== undefined) return liveWidths[prop.id]
      const saved = view?.config?.columnWidths?.[prop.id]
      if (typeof saved === 'number' && saved >= MIN_COL_WIDTH) return saved
      return getDefaultWidth(prop)
    },
    [liveWidths, view?.config?.columnWidths],
  )

  const sortMap = useMemo(() => {
    const m = new Map<string, 'asc' | 'desc'>()
    for (const s of view?.config?.sorts ?? []) m.set(s.propertyId, s.direction)
    return m
  }, [view?.config?.sorts])

  // Observe container height for accurate virtualization window
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const update = () => setViewportHeight(el.clientHeight || 480)
    update()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Reset loadMore latch whenever row count changes or loading completes
  useEffect(() => {
    if (!loadingMore) {
      loadMoreTriggeredRef.current = false
    }
  }, [loadingMore, rows.length])

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    if (rafRef.current !== null) return
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null
      const top = el.scrollTop
      setScrollTop(top)

      if (hasMore && !loadingMore && !loadMoreTriggeredRef.current) {
        const remainingPx = el.scrollHeight - (top + el.clientHeight)
        if (remainingPx < ROW_HEIGHT * OVERSCAN) {
          loadMoreTriggeredRef.current = true
          onLoadMore()
        }
      }
    })
  }, [hasMore, loadingMore, onLoadMore])

  useEffect(() => () => {
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    if (resizeCleanupRef.current) {
      resizeCleanupRef.current()
      resizeCleanupRef.current = null
    }
  }, [])

  // Column resize drag handler (RAF-throttled)
  const startResize = useCallback(
    (e: React.MouseEvent, prop: PropertyDefinition) => {
      e.preventDefault()
      e.stopPropagation()
      const startX = e.clientX
      const startW = getColWidth(prop)
      let latestW = startW
      let moveRaf: number | null = null
      setResizingColId(prop.id)

      const onMove = (ev: MouseEvent) => {
        latestW = Math.max(MIN_COL_WIDTH, Math.round(startW + (ev.clientX - startX)))
        if (moveRaf !== null) return
        moveRaf = window.requestAnimationFrame(() => {
          moveRaf = null
          setLiveWidths(prev => (prev[prop.id] === latestW ? prev : { ...prev, [prop.id]: latestW }))
        })
      }
      const cleanup = () => {
        if (moveRaf !== null) {
          window.cancelAnimationFrame(moveRaf)
          moveRaf = null
        }
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('mouseup', onUp)
        if (resizeCleanupRef.current === cleanup) resizeCleanupRef.current = null
      }
      const onUp = (ev: MouseEvent) => {
        cleanup()
        setResizingColId(null)
        const finalW = Math.max(MIN_COL_WIDTH, Math.round(startW + (ev.clientX - startX)))
        setLiveWidths(prev => {
          const next = { ...prev }
          delete next[prop.id]
          return next
        })
        onResizeColumn(prop.id, finalW)
      }
      if (resizeCleanupRef.current) resizeCleanupRef.current()
      resizeCleanupRef.current = cleanup
      window.addEventListener('mousemove', onMove)
      window.addEventListener('mouseup', onUp)
    },
    [getColWidth, onResizeColumn],
  )

  const columnWidths = useMemo(() => columns.map(col => getColWidth(col)), [columns, getColWidth])
  const totalWidth = useMemo(() => columnWidths.reduce((acc, w) => acc + w, 0), [columnWidths])

  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN)
  const visibleCount = Math.ceil(viewportHeight / ROW_HEIGHT) + OVERSCAN * 2
  const endIndex = Math.min(rows.length, startIndex + visibleCount)

  const topSpacerHeight = startIndex * ROW_HEIGHT
  const bottomSpacerHeight = Math.max(0, (rows.length - endIndex) * ROW_HEIGHT)
  const slice = rows.slice(startIndex, endIndex)

  const propMap = useMemo(() => new Map(schema.properties.map(p => [p.id, p])), [schema.properties])
  const conditionalRules = view?.config?.conditionalRules ?? []

  // Memoize full-table column aggregations so vertical scrolling & column resize are O(1).
  const columnSummaries = useMemo(() => {
    const aggs = view?.config?.columnAggregations
    return columns.map((col) => {
      const selected = aggs?.[col.id] ?? 'none'
      const summary = computeColumnAggregation(
        col as unknown as Record<string, unknown>,
        rows as unknown as Record<string, unknown>[],
        selected,
      )
      return { selected, summary }
    })
  }, [columns, rows, view?.config?.columnAggregations])

  const getRowTint = (row: DatabaseRow): string | null => {
    for (const rule of conditionalRules) {
      if (evalRule(row, rule, propMap)) return rule.color
    }
    return null
  }

  return (
    <>
      <div ref={scrollRef} className="mn-db-table-scroll" onScroll={handleScroll}>
        <div className="mn-db-table-inner" style={{ minWidth: Math.max(totalWidth, 1) }}>
          {/* Sticky Header */}
          <div className="mn-db-table-head">
            {columns.map((col) => {
              const width = getColWidth(col)
              const isComputed = col.type === 'formula' || col.type === 'rollup'
              const sortDir = isComputed ? undefined : sortMap.get(col.id)
              const meta = PROPERTY_TYPE_META[col.type]
              return (
                <div
                  key={col.id}
                  className="mn-db-th"
                  style={{ width, cursor: isComputed ? 'default' : undefined }}
                  onClick={isComputed ? undefined : () => onSortColumn(col.id)}
                  title={isComputed
                    ? `${col.name} (${getPropertyTypeLabel(col.type, t)})`
                    : tx('db.sortColumnHint', `${col.name} (${getPropertyTypeLabel(col.type, t)}) — click to sort`, {
                        name: col.name,
                        type: getPropertyTypeLabel(col.type, t),
                      })}
                >
                  <span style={{ fontSize: 11.5, opacity: 0.72, flexShrink: 0 }}>{meta.icon}</span>
                  <span className="mn-db-th-label">{col.name}</span>
                  {col.type === 'ai_autofill' && onRunAiAutofillBatch && (
                    <button
                      type="button"
                      className="mn-db-th-ai-btn"
                      disabled={aiBusyColumnId === col.id}
                      title={tx('db.aiAutofill.fillEmpty', 'Fill empty')}
                      onClick={(e) => {
                        e.stopPropagation()
                        onRunAiAutofillBatch(col.id, { onlyEmpty: true, overwrite: false })
                      }}
                    >
                      {aiBusyColumnId === col.id ? '…' : '✦'}
                    </button>
                  )}
                  {sortDir && (
                    <span className="mn-db-th-sort">{sortDir === 'asc' ? '↑' : '↓'}</span>
                  )}
                  <div
                    className={`mn-db-col-resizer${resizingColId === col.id ? ' dragging' : ''}`}
                    onMouseDown={(e) => startResize(e, col)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              )
            })}
          </div>

          {/* Windowed Virtual Rows */}
          {topSpacerHeight > 0 && <div style={{ height: topSpacerHeight, flexShrink: 0 }} />}

          {slice.map((row) => (
            <DatabaseTableRow
              key={row.pageId}
              row={row}
              columns={columns}
              widths={columnWidths}
              tint={getRowTint(row)}
              relationTargets={relationTargets}
              onUpdateCell={onUpdateCell}
              onCreateOption={onCreateOption}
              onOpenRow={onOpenRow}
              onTriggerAiAutofill={onTriggerAiAutofill}
              aiBusyKeys={aiBusyKeys}
              aiBusyColumnId={aiBusyColumnId}
              t={t}
            />
          ))}

          {bottomSpacerHeight > 0 && <div style={{ height: bottomSpacerHeight, flexShrink: 0 }} />}

          {/* Column summary / aggregation footer */}
          <div className="mn-db-table-footer" role="row">
            {columns.map((col, idx) => {
              const width = columnWidths[idx]
              const { selected, summary } = columnSummaries[idx]
              return (
                <div key={col.id} className="mn-db-agg-cell" style={{ width }}>
                  <select
                    className="mn-db-agg-select"
                    value={selected}
                    title={tx('db.agg.summary', 'Column summary')}
                    aria-label={`${col.name} — ${tx('db.agg.summary', 'Column summary')}`}
                    onChange={(e) =>
                      onChangeAggregation?.(col.id, e.target.value as ColumnAggregation)
                    }
                  >
                    {VALID_AGGREGATIONS.map(agg => (
                      <option key={agg} value={agg}>
                        {tx(`db.agg.${agg}`, AGGREGATION_LABELS[agg] ?? agg)}
                      </option>
                    ))}
                  </select>
                  <span className="mn-db-agg-value" title={summary.formatted}>
                    {summary.formatted}
                  </span>
                </div>
              )
            })}
          </div>

          {rows.length === 0 && (
            <div className="mn-db-empty" style={{ padding: '28px 16px' }}>
              {tx('db.noRows', 'No rows yet. Click "+ New" to create your first item.')}
            </div>
          )}

          {/* Footer + New Row */}
          <button type="button" className="mn-db-table-new-row" onClick={onCreateRow}>
            <span>+</span>
            <span>{tx('db.toolbar.new', 'New')}</span>
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div className="mn-db-status-bar">
        <span>
          {rows.length < totalCount
            ? tx('db.rowsShowing', `Showing ${rows.length.toLocaleString()} of ${totalCount.toLocaleString()} rows`, {
                shown: rows.length.toLocaleString(),
                total: totalCount.toLocaleString(),
              })
            : tx(
                totalCount === 1 ? 'db.rowCountOne' : 'db.rowCountMany',
                `${totalCount.toLocaleString()} ${totalCount === 1 ? 'row' : 'rows'}`,
                { total: totalCount.toLocaleString() },
              )}
        </span>
        {hasMore && (
          <button
            type="button"
            className="mn-db-btn sm outline"
            disabled={loadingMore}
            onClick={onLoadMore}
          >
            {loadingMore ? tx('common.loading', 'Loading…') : tx('db.loadMore', 'Load more')}
          </button>
        )}
      </div>
    </>
  )
}
