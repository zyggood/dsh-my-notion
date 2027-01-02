/**
 * Responsive Gallery card grid view with cover modes (page_cover, first_image, none),
 * visible property pills, Side Peek click, + New card, and Load more pagination.
 */
import { memo, useMemo } from 'react'

import { resolveCoverStyle } from '../constants'
import type {
  CardCoverSource,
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

export interface DatabaseGalleryProps {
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

interface GalleryCardProps {
  row: DatabaseRow
  coverSource: CardCoverSource
  cardProps: PropertyDefinition[]
  relationTargets: Record<string, RelationTargetItem[]>
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
  onUpdateCell: (row: DatabaseRow, property: PropertyDefinition, value: unknown) => void
  onCreateOption: (propertyId: string, label: string, color: OptionColor) => Promise<PropertyOption | null>
  t?: TFn
}

const GalleryCard = memo(function GalleryCard({
  row,
  coverSource,
  cardProps,
  relationTargets,
  onOpenRow,
  onUpdateCell,
  onCreateOption,
  t,
}: GalleryCardProps): JSX.Element {
  const untitled = t ? t('page.untitled') : 'Untitled'
  let coverEl: JSX.Element | null = null
  if (coverSource === 'first_image') {
    if (row.firstImageUrl) {
      coverEl = (
        <div className="mn-db-gallery-cover">
          <img src={row.firstImageUrl} alt={row.title || ''} loading="lazy" />
        </div>
      )
    } else {
      const fallbackBg = resolveCoverStyle(row.cover)
      coverEl = (
        <div className="mn-db-gallery-cover" style={fallbackBg ? { background: fallbackBg } : undefined}>
          {!fallbackBg && <span>{row.icon || '📄'}</span>}
        </div>
      )
    }
  } else if (coverSource !== 'none') {
    const coverStyle = resolveCoverStyle(row.cover)
    coverEl = (
      <div className="mn-db-gallery-cover" style={coverStyle ? { background: coverStyle } : undefined}>
        {!coverStyle && (
          row.firstImageUrl
            ? <img src={row.firstImageUrl} alt={row.title || ''} loading="lazy" />
            : <span>{row.icon || '📄'}</span>
        )}
      </div>
    )
  }

  return (
    <div className="mn-db-gallery-card" onClick={() => onOpenRow(row.pageId, 'peek')}>
      {coverEl}
      <div className="mn-db-gallery-body">
        <div className="mn-db-card-title">
          {row.icon && <span style={{ flexShrink: 0 }}>{row.icon}</span>}
          <span>{row.title || untitled}</span>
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
                    relationTargets={prop.type === 'relation' ? (relationTargets[prop.id] ?? EMPTY_RELATIONS) : EMPTY_RELATIONS}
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
    </div>
  )
})

export function DatabaseGallery({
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
}: DatabaseGalleryProps): JSX.Element {
  const tx = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t ? t(key, params) : fallback
  const coverSource: CardCoverSource = view?.config?.cardCoverSource ?? 'page_cover'

  const sortedProps = useMemo(
    () => [...schema.properties].sort((a, b) => a.sortOrder - b.sortOrder),
    [schema.properties],
  )

  const cardProps = useMemo(() => {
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
      <div className="mn-db-gallery-scroll">
        <div className="mn-db-gallery-grid">
          {rows.map((row) => (
            <GalleryCard
              key={row.pageId}
              row={row}
              coverSource={coverSource}
              cardProps={cardProps}
              relationTargets={relationTargets}
              onOpenRow={onOpenRow}
              onUpdateCell={onUpdateCell}
              onCreateOption={onCreateOption}
              t={t}
            />
          ))}

          <button type="button" className="mn-db-gallery-new" onClick={onCreateRow}>
            <span style={{ fontSize: 20 }}>+</span>
            <span>{tx('db.toolbar.new', 'New')}</span>
          </button>
        </div>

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
