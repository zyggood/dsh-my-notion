/**
 * Clean compact Notion List view with icon, title, right-aligned property pills,
 * hover OPEN button, + New footer, and Load more pagination.
 */
import { memo, useMemo } from 'react'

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
import { PropertyCell } from './PropertyCell'

export interface DatabaseListProps {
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
  t?: TFn
}

const EMPTY_RELATIONS: RelationTargetItem[] = []

interface ListRowItemProps {
  row: DatabaseRow
  rowProps: PropertyDefinition[]
  relationTargets: Record<string, RelationTargetItem[]>
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
  onUpdateCell: (row: DatabaseRow, property: PropertyDefinition, value: unknown) => void
  onCreateOption: (propertyId: string, label: string, color: OptionColor) => Promise<PropertyOption | null>
  t?: TFn
}

const ListRowItem = memo(function ListRowItem({
  row,
  rowProps,
  relationTargets,
  onOpenRow,
  onUpdateCell,
  onCreateOption,
  t,
}: ListRowItemProps): JSX.Element {
  const untitled = t ? t('page.untitled') : 'Untitled'
  const openLabel = t ? t('db.open') : 'Open'
  return (
    <div className="mn-db-list-row" onClick={() => onOpenRow(row.pageId, 'peek')}>
      <div className="mn-db-list-left">
        <span style={{ fontSize: 15, flexShrink: 0 }}>{row.icon || '📄'}</span>
        <span className="mn-db-list-title">{row.title || untitled}</span>
      </div>

      <div className="mn-db-list-right">
        {rowProps.map((prop) => {
          const val = row.properties[prop.id]
          const isEmpty =
            val === null ||
            val === undefined ||
            val === '' ||
            (Array.isArray(val) && val.length === 0)
          if (isEmpty && prop.type !== 'checkbox') return null
          return (
            <PropertyCell
              key={prop.id}
              property={prop}
              row={row}
              value={val}
              compact
              readOnly={prop.type !== 'checkbox'}
              relationTargets={prop.type === 'relation' ? (relationTargets[prop.id] ?? EMPTY_RELATIONS) : EMPTY_RELATIONS}
              onChange={(nextVal) => onUpdateCell(row, prop, nextVal)}
              onCreateOption={onCreateOption}
              onOpenRow={onOpenRow}
              t={t}
            />
          )
        })}

        <button
          type="button"
          className="mn-db-cell-open-btn"
          onClick={(e) => {
            e.stopPropagation()
            onOpenRow(row.pageId, 'peek')
          }}
        >
          {openLabel}
        </button>
      </div>
    </div>
  )
})

export function DatabaseList({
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
  t,
}: DatabaseListProps): JSX.Element {
  const tx = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t ? t(key, params) : fallback
  const sortedProps = useMemo(
    () => [...schema.properties].sort((a, b) => a.sortOrder - b.sortOrder),
    [schema.properties],
  )

  const rowProps = useMemo(() => {
    const ids = view?.config?.cardPropertyIds
    if (ids && ids.length > 0) {
      return ids
        .map(id => sortedProps.find(p => p.id === id))
        .filter((p): p is PropertyDefinition => Boolean(p) && p!.type !== 'title')
    }
    return sortedProps.filter(p => p.type !== 'title').slice(0, 4)
  }, [sortedProps, view?.config?.cardPropertyIds])

  return (
    <>
      <div className="mn-db-list-scroll">
        {rows.length === 0 ? (
          <div className="mn-db-empty">{tx('db.noItems', 'No items yet. Click "+ New" to add one.')}</div>
        ) : (
          rows.map((row) => (
            <ListRowItem
              key={row.pageId}
              row={row}
              rowProps={rowProps}
              relationTargets={relationTargets}
              onOpenRow={onOpenRow}
              onUpdateCell={onUpdateCell}
              onCreateOption={onCreateOption}
              t={t}
            />
          ))
        )}

        <button
          type="button"
          className="mn-db-table-new-row"
          style={{ borderBottom: 'none', marginTop: 4, borderRadius: 6 }}
          onClick={onCreateRow}
        >
          <span>+</span>
          <span>{tx('db.toolbar.new', 'New')}</span>
        </button>

        {hasMore && (
          <div className="mn-db-load-more-wrap">
            <button
              type="button"
              className="mn-db-btn outline"
              disabled={loadingMore}
              onClick={onLoadMore}
            >
              {loadingMore ? tx('common.loading', 'Loading…') : tx('db.loadMore', 'Load more')}
            </button>
          </div>
        )}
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
      </div>
    </>
  )
}
