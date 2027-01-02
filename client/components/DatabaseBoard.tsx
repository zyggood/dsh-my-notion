/**
 * Kanban Board view grouped by a `status` or `select` property.
 * Supports HTML5 drag-and-drop across columns (updating the group property)
 * and within columns (reordering via beforePageId/afterPageId), server `groupCounts`,
 * customizable visible card properties, and per-column `+ New`.
 */
import { useMemo, useState } from 'react'

import type {
  DatabaseRow,
  DatabaseSchema,
  DatabaseViewSpec,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from '../db-types'
import type { TFn } from '../types'
import { PropertyCell, resolveOptionColor } from './PropertyCell'

const UNASSIGNED_KEY = '__none__'

interface BoardColumn {
  key: string
  label: string
  color: OptionColor
  value: string | null
  isStatus: boolean
}

export interface DatabaseBoardProps {
  schema: DatabaseSchema
  view: DatabaseViewSpec | null
  rows: DatabaseRow[]
  totalCount: number
  hasMore: boolean
  loadingMore: boolean
  groupCounts?: Record<string, number>
  relationTargets?: Record<string, RelationTargetItem[]>
  onLoadMore: () => void
  onMoveCard: (
    pageId: string,
    payload: {
      beforePageId?: string | null
      afterPageId?: string | null
      groupPropertyId?: string | null
      groupValue?: unknown
    },
  ) => void
  onCreateRowInGroup: (groupPropertyId: string, groupValue: string | null) => void
  onUpdateCell: (row: DatabaseRow, property: PropertyDefinition, value: unknown) => void
  onCreateOption: (propertyId: string, label: string, color: OptionColor) => Promise<PropertyOption | null>
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
  onAddStatusProperty?: () => void
  t?: TFn
}

export function DatabaseBoard({
  schema,
  view,
  rows,
  totalCount,
  hasMore,
  loadingMore,
  groupCounts = {},
  relationTargets = {},
  onLoadMore,
  onMoveCard,
  onCreateRowInGroup,
  onUpdateCell,
  onCreateOption,
  onOpenRow,
  onAddStatusProperty,
  t,
}: DatabaseBoardProps): JSX.Element {
  const tx = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t ? t(key, params) : fallback
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [dragOverColKey, setDragOverColKey] = useState<string | null>(null)
  const [dropIndicator, setDropIndicator] = useState<{ pageId: string; position: 'before' | 'after' } | null>(null)

  const sortedProps = useMemo(
    () => [...schema.properties].sort((a, b) => a.sortOrder - b.sortOrder),
    [schema.properties],
  )

  const groupProperty = useMemo(() => {
    const requestedId = view?.config?.groupByPropertyId
    if (requestedId) {
      const found = sortedProps.find(p => p.id === requestedId && (p.type === 'status' || p.type === 'select'))
      if (found) return found
    }
    return (
      sortedProps.find(p => p.type === 'status') ??
      sortedProps.find(p => p.type === 'select') ??
      null
    )
  }, [sortedProps, view?.config?.groupByPropertyId])

  const cardProps = useMemo(() => {
    const ids = view?.config?.cardPropertyIds
    if (ids && ids.length > 0) {
      return ids
        .map(id => sortedProps.find(p => p.id === id))
        .filter((p): p is PropertyDefinition => Boolean(p) && p!.type !== 'title')
    }
    return sortedProps
      .filter(p => p.type !== 'title' && p.id !== groupProperty?.id)
      .slice(0, 3)
  }, [sortedProps, view?.config?.cardPropertyIds, groupProperty?.id])

  const columns: BoardColumn[] = useMemo(() => {
    if (!groupProperty) return []
    const isStatus = groupProperty.type === 'status'
    const opts = groupProperty.options ?? []

    // Respect statusGroups ordering when available
    let orderedOpts: PropertyOption[] = opts
    if (isStatus && groupProperty.statusGroups && groupProperty.statusGroups.length > 0) {
      const used = new Set<string>()
      const collected: PropertyOption[] = []
      for (const grp of groupProperty.statusGroups) {
        for (const oid of grp.optionIds) {
          const match = opts.find(o => o.id === oid)
          if (match && !used.has(match.id)) {
            used.add(match.id)
            collected.push(match)
          }
        }
      }
      for (const o of opts) {
        if (!used.has(o.id)) collected.push(o)
      }
      orderedOpts = collected
    }

    const cols: BoardColumn[] = orderedOpts.map(o => ({
      key: o.id,
      label: o.label,
      color: resolveOptionColor(o),
      value: o.id,
      isStatus,
    }))

    cols.push({
      key: UNASSIGNED_KEY,
      label: isStatus ? tx('db.board.noStatus', 'No status') : tx('db.board.noValue', 'No value'),
      color: 'gray',
      value: null,
      isStatus,
    })

    return cols
  }, [groupProperty, t])

  const groupedRows = useMemo(() => {
    const buckets = new Map<string, DatabaseRow[]>()
    for (const col of columns) buckets.set(col.key, [])

    if (!groupProperty) return buckets
    const opts = groupProperty.options ?? []
    const optByKey = new Map<string, PropertyOption>()
    for (const o of opts) {
      if (!optByKey.has(o.id)) optByKey.set(o.id, o)
      if (!optByKey.has(o.label)) optByKey.set(o.label, o)
    }

    for (const row of rows) {
      const raw = row.properties[groupProperty.id]
      const rawStr = typeof raw === 'string' ? raw : ''
      const matchedOpt = rawStr ? optByKey.get(rawStr) : undefined
      const bucketKey = matchedOpt ? matchedOpt.id : UNASSIGNED_KEY
      const list = buckets.get(bucketKey) ?? buckets.get(UNASSIGNED_KEY)!
      list.push(row)
    }
    return buckets
  }, [columns, groupProperty, rows])

  if (!groupProperty) {
    return (
      <div className="mn-db-empty">
        <div>{tx('db.board.requiresGroupProp', 'Board view requires a status or select property to group columns.')}</div>
        {onAddStatusProperty && (
          <button type="button" className="mn-db-btn primary sm" onClick={onAddStatusProperty}>
            {tx('db.board.addStatusProp', '+ Add status property')}
          </button>
        )}
      </div>
    )
  }

  const getServerCount = (col: BoardColumn, fallback: number): number => {
    if (col.value !== null && typeof groupCounts[col.value] === 'number') {
      return groupCounts[col.value]
    }
    if (col.value === null) {
      if (typeof groupCounts[UNASSIGNED_KEY] === 'number') return groupCounts[UNASSIGNED_KEY]
      if (typeof groupCounts[''] === 'number') return groupCounts['']
      if (typeof groupCounts['null'] === 'number') return groupCounts['null']
    }
    return fallback
  }

  const clearDragState = () => {
    setDraggingId(null)
    setDragOverColKey(null)
    setDropIndicator(null)
  }

  const handleCardDrop = (e: React.DragEvent, col: BoardColumn, targetRow: DatabaseRow) => {
    e.preventDefault()
    e.stopPropagation()
    const draggedPageId = e.dataTransfer.getData('text/plain') || draggingId
    const position = dropIndicator?.pageId === targetRow.pageId ? dropIndicator.position : 'after'
    clearDragState()
    if (!draggedPageId || draggedPageId === targetRow.pageId) return

    const colRows = (groupedRows.get(col.key) ?? []).filter(r => r.pageId !== draggedPageId)
    const idx = colRows.findIndex(r => r.pageId === targetRow.pageId)
    const afterPageId = position === 'before'
      ? (idx > 0 ? colRows[idx - 1].pageId : null)
      : targetRow.pageId
    const beforePageId = position === 'before'
      ? targetRow.pageId
      : (idx >= 0 && idx < colRows.length - 1 ? colRows[idx + 1].pageId : null)

    onMoveCard(draggedPageId, {
      beforePageId,
      afterPageId,
      groupPropertyId: groupProperty.id,
      groupValue: col.value,
    })
  }

  const handleColumnDrop = (e: React.DragEvent, col: BoardColumn) => {
    e.preventDefault()
    const draggedPageId = e.dataTransfer.getData('text/plain') || draggingId
    clearDragState()
    if (!draggedPageId) return

    const colRows = (groupedRows.get(col.key) ?? []).filter(r => r.pageId !== draggedPageId)
    const lastRow = colRows[colRows.length - 1] ?? null

    onMoveCard(draggedPageId, {
      beforePageId: null,
      afterPageId: lastRow ? lastRow.pageId : null,
      groupPropertyId: groupProperty.id,
      groupValue: col.value,
    })
  }

  return (
    <>
      <div className="mn-db-board-scroll">
        <div className="mn-db-board">
          {columns.map((col) => {
            const colRows = groupedRows.get(col.key) ?? []
            const count = getServerCount(col, colRows.length)
            const isOver = dragOverColKey === col.key

            return (
              <div
                key={col.key}
                className={`mn-db-board-col${isOver ? ' drag-over' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault()
                  e.dataTransfer.dropEffect = 'move'
                  setDragOverColKey(prev => (prev === col.key ? prev : col.key))
                  setDropIndicator(prev => (prev === null ? prev : null))
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setDragOverColKey(prev => (prev === col.key ? null : prev))
                  }
                }}
                onDrop={(e) => handleColumnDrop(e, col)}
              >
                <div className="mn-db-board-col-head">
                  <div className="mn-db-board-col-title">
                    <span className={`mn-db-pill${col.isStatus ? ' status' : ''}`} data-db-color={col.color}>
                      {col.isStatus && <span className="mn-db-status-dot" data-db-color={col.color} />}
                      <span>{col.label}</span>
                    </span>
                    <span className="mn-db-board-count">{count}</span>
                  </div>
                  <button
                    type="button"
                    className="mn-db-btn sm icon"
                    title={tx('db.board.newInGroup', `New in ${col.label}`, { group: col.label })}
                    onClick={() => onCreateRowInGroup(groupProperty.id, col.value)}
                  >
                    +
                  </button>
                </div>

                <div className="mn-db-board-cards">
                  {colRows.map((row) => {
                    const isDragging = draggingId === row.pageId
                    const dropClass =
                      dropIndicator?.pageId === row.pageId
                        ? dropIndicator.position === 'before'
                          ? ' drop-before'
                          : ' drop-after'
                        : ''

                    return (
                      <div
                        key={row.pageId}
                        className={`mn-db-board-card${isDragging ? ' dragging' : ''}${dropClass}`}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.effectAllowed = 'move'
                          e.dataTransfer.setData('text/plain', row.pageId)
                          setDraggingId(row.pageId)
                        }}
                        onDragEnd={clearDragState}
                        onDragOver={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          e.dataTransfer.dropEffect = 'move'
                          setDragOverColKey(prev => (prev === col.key ? prev : col.key))
                          const rect = e.currentTarget.getBoundingClientRect()
                          const position = e.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
                          setDropIndicator(prev => (
                            prev?.pageId === row.pageId && prev.position === position
                              ? prev
                              : { pageId: row.pageId, position }
                          ))
                        }}
                        onDrop={(e) => handleCardDrop(e, col, row)}
                        onClick={() => onOpenRow(row.pageId, 'peek')}
                      >
                        <div className="mn-db-card-title">
                          {row.icon && <span style={{ flexShrink: 0 }}>{row.icon}</span>}
                          <span>{row.title || tx('page.untitled', 'Untitled')}</span>
                        </div>

                        {cardProps.length > 0 && (
                          <div className="mn-db-card-props">
                            {cardProps.map((prop) => {
                              const val = row.properties[prop.id]
                              const isEmpty =
                                val === null ||
                                val === undefined ||
                                val === '' ||
                                (Array.isArray(val) && val.length === 0)
                              if (isEmpty && prop.type !== 'checkbox') return null
                              return (
                                <div key={prop.id} className="mn-db-card-prop-item">
                                  <PropertyCell
                                    property={prop}
                                    row={row}
                                    value={val}
                                    compact
                                    readOnly={prop.type !== 'checkbox'}
                                    relationTargets={
                                      prop.type === 'relation' ? relationTargets[prop.id] : undefined
                                    }
                                    onChange={(nextVal) => onUpdateCell(row, prop, nextVal)}
                                    onCreateOption={onCreateOption}
                                    onOpenRow={onOpenRow}
                                    t={t}
                                  />
                                </div>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>

                <button
                  type="button"
                  className="mn-db-board-new-btn"
                  onClick={() => onCreateRowInGroup(groupProperty.id, col.value)}
                >
                  <span>+</span>
                  <span>{tx('db.toolbar.new', 'New')}</span>
                </button>
              </div>
            )
          })}
        </div>
      </div>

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
