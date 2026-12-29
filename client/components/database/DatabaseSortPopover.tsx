/**
 * Multi-sort rule builder popover for `DatabaseToolbar`.
 */
import type { DatabaseViewConfig, PropertyDefinition, SortRule } from '../../db-types'
import type { TFn } from '../../types'
import { FloatingPopover } from '../PropertyCell'

interface DatabaseSortPopoverProps {
  anchorEl: HTMLElement | null
  config: DatabaseViewConfig
  sortedProps: PropertyDefinition[]
  queryableProps: PropertyDefinition[]
  onUpdateViewConfig: (patch: Partial<DatabaseViewConfig>) => void
  onClose: () => void
  t?: TFn
}

export function DatabaseSortPopover({
  anchorEl,
  config,
  sortedProps,
  queryableProps,
  onUpdateViewConfig,
  onClose,
  t,
}: DatabaseSortPopoverProps): JSX.Element {
  const tx = (key: string, fallback: string) => (t ? t(key) : fallback)
  const sorts = config.sorts ?? []

  const addSortRule = () => {
    const candidate = queryableProps.find(p => !sorts.some(s => s.propertyId === p.id)) ?? queryableProps[0]
    if (!candidate) return
    const next: SortRule[] = [...sorts, { propertyId: candidate.id, direction: 'asc' }]
    onUpdateViewConfig({ sorts: next })
  }

  const updateSortRule = (index: number, patch: Partial<SortRule>) => {
    onUpdateViewConfig({ sorts: sorts.map((s, i) => (i === index ? { ...s, ...patch } : s)) })
  }

  const moveSortRule = (index: number, delta: -1 | 1) => {
    const target = index + delta
    if (target < 0 || target >= sorts.length) return
    const next = [...sorts]
    const [item] = next.splice(index, 1)
    next.splice(target, 0, item)
    onUpdateViewConfig({ sorts: next })
  }

  const removeSortRule = (index: number) => {
    onUpdateViewConfig({ sorts: sorts.filter((_, i) => i !== index) })
  }

  return (
    <FloatingPopover
      anchorEl={anchorEl}
      minWidth={310}
      maxWidth={380}
      onClose={onClose}
    >
      <div className="mn-db-popover-head">
        <span>{tx('db.toolbar.sort', 'Sort')}</span>
        {sorts.length > 0 && (
          <button
            type="button"
            className="mn-db-btn sm danger"
            onClick={() => onUpdateViewConfig({ sorts: [] })}
          >
            {tx('db.toolbar.clear', 'Clear')}
          </button>
        )}
      </div>

      {sorts.length === 0 ? (
        <div style={{ padding: '8px 4px', opacity: 0.65, fontSize: 12 }}>
          {tx('db.toolbar.noSorts', 'No active sorts. Add a sort rule to order rows.')}
        </div>
      ) : (
        sorts.map((sort, idx) => (
          <div key={`${sort.propertyId}-${idx}`} className="mn-db-rule-row">
            <select
              className="mn-db-select"
              value={sort.propertyId}
              onChange={(e) => updateSortRule(idx, { propertyId: e.target.value })}
            >
              {queryableProps.some(p => p.id === sort.propertyId) ? null : (() => {
                const fallback = sortedProps.find(p => p.id === sort.propertyId)
                return fallback ? (
                  <option key={fallback.id} value={fallback.id}>
                    {fallback.name}
                  </option>
                ) : null
              })()}
              {queryableProps.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <select
              className="mn-db-select"
              style={{ maxWidth: 112 }}
              value={sort.direction}
              onChange={(e) => updateSortRule(idx, { direction: e.target.value as 'asc' | 'desc' })}
            >
              <option value="asc">{tx('db.toolbar.ascending', 'Ascending')}</option>
              <option value="desc">{tx('db.toolbar.descending', 'Descending')}</option>
            </select>

            <button
              type="button"
              className="mn-db-btn sm icon"
              disabled={idx === 0}
              title={tx('db.toolbar.moveUp', 'Move up')}
              onClick={() => moveSortRule(idx, -1)}
            >
              ↑
            </button>
            <button
              type="button"
              className="mn-db-btn sm icon"
              disabled={idx === sorts.length - 1}
              title={tx('db.toolbar.moveDown', 'Move down')}
              onClick={() => moveSortRule(idx, 1)}
            >
              ↓
            </button>
            <button
              type="button"
              className="mn-db-btn sm icon"
              title={tx('db.toolbar.removeSort', 'Remove sort')}
              onClick={() => removeSortRule(idx)}
            >
              ✕
            </button>
          </div>
        ))
      )}

      <button type="button" className="mn-db-btn sm" style={{ marginTop: 4 }} onClick={addSortRule}>
        {tx('db.toolbar.addSort', '+ Add sort')}
      </button>
    </FloatingPopover>
  )
}
