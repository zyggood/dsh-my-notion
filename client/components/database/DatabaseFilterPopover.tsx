/**
 * Filter rule builder popover for `DatabaseToolbar`.
 */
import type {
  DatabaseViewConfig,
  FilterOp,
  FilterRule,
  PropertyDefinition,
} from '../../db-types'
import type { TFn } from '../../types'
import {
  FloatingPopover,
  generateId,
  getDefaultOperators,
  getFilterOpLabel,
} from '../PropertyCell'

interface DatabaseFilterPopoverProps {
  anchorEl: HTMLElement | null
  config: DatabaseViewConfig
  sortedProps: PropertyDefinition[]
  queryableProps: PropertyDefinition[]
  onUpdateViewConfig: (patch: Partial<DatabaseViewConfig>) => void
  onClose: () => void
  t?: TFn
}

export function DatabaseFilterPopover({
  anchorEl,
  config,
  sortedProps,
  queryableProps,
  onUpdateViewConfig,
  onClose,
  t,
}: DatabaseFilterPopoverProps): JSX.Element {
  const tx = (key: string, fallback: string) => (t ? t(key) : fallback)
  const filters = config.filters ?? []

  const addFilterRule = () => {
    const firstProp = queryableProps.find(p => p.type !== 'title') ?? queryableProps[0]
    if (!firstProp) return
    const ops = getDefaultOperators(firstProp.type)
    const rule: FilterRule = {
      id: generateId('flt'),
      propertyId: firstProp.id,
      op: ops[0],
      value: firstProp.type === 'checkbox' ? true : '',
    }
    onUpdateViewConfig({ filters: [...filters, rule] })
  }

  const updateFilterRule = (id: string, patch: Partial<FilterRule>) => {
    onUpdateViewConfig({ filters: filters.map(r => (r.id === id ? { ...r, ...patch } : r)) })
  }

  const removeFilterRule = (id: string) => {
    onUpdateViewConfig({ filters: filters.filter(r => r.id !== id) })
  }

  return (
    <FloatingPopover
      anchorEl={anchorEl}
      minWidth={360}
      maxWidth={460}
      onClose={onClose}
    >
      <div className="mn-db-popover-head">
        <span>{tx('db.toolbar.filters', 'Filters')}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div className="mn-db-combinator">
            <button
              type="button"
              className={config.filterCombinator !== 'or' ? 'active' : ''}
              onClick={() => onUpdateViewConfig({ filterCombinator: 'and' })}
            >
              {tx('db.toolbar.and', 'AND')}
            </button>
            <button
              type="button"
              className={config.filterCombinator === 'or' ? 'active' : ''}
              onClick={() => onUpdateViewConfig({ filterCombinator: 'or' })}
            >
              {tx('db.toolbar.or', 'OR')}
            </button>
          </div>
          {filters.length > 0 && (
            <button
              type="button"
              className="mn-db-btn sm danger"
              onClick={() => onUpdateViewConfig({ filters: [] })}
            >
              {tx('db.toolbar.clear', 'Clear')}
            </button>
          )}
        </div>
      </div>

      {filters.length === 0 ? (
        <div style={{ padding: '8px 4px', opacity: 0.65, fontSize: 12 }}>
          {tx('db.toolbar.noFilters', 'No active filters. Add a rule to narrow rows.')}
        </div>
      ) : (
        filters.map((rule) => {
          const prop = sortedProps.find(p => p.id === rule.propertyId) ?? sortedProps[0]
          if (!prop) return null
          const ops = getDefaultOperators(prop.type)
          const hideVal = rule.op === 'is_empty' || rule.op === 'is_not_empty'

          return (
            <div key={rule.id} className="mn-db-rule-row">
              <select
                className="mn-db-select"
                value={prop.id}
                onChange={(e) => {
                  const nextProp = sortedProps.find(p => p.id === e.target.value)
                  if (!nextProp) return
                  const nextOps = getDefaultOperators(nextProp.type)
                  updateFilterRule(rule.id, {
                    propertyId: nextProp.id,
                    op: nextOps[0],
                    value: nextProp.type === 'checkbox' ? true : '',
                  })
                }}
              >
                {queryableProps.some(p => p.id === prop.id) ? null : (
                  <option key={prop.id} value={prop.id}>
                    {prop.name}
                  </option>
                )}
                {queryableProps.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                className="mn-db-select"
                style={{ maxWidth: 122 }}
                value={rule.op}
                onChange={(e) => updateFilterRule(rule.id, { op: e.target.value as FilterOp })}
              >
                {ops.map(op => (
                  <option key={op} value={op}>
                    {getFilterOpLabel(op, t)}
                  </option>
                ))}
              </select>

              {!hideVal && (
                prop.type === 'checkbox' ? (
                  <select
                    className="mn-db-select"
                    style={{ maxWidth: 92 }}
                    value={String(Boolean(rule.value))}
                    onChange={(e) => updateFilterRule(rule.id, { value: e.target.value === 'true' })}
                  >
                    <option value="true">{tx('db.toolbar.checked', 'Checked')}</option>
                    <option value="false">{tx('db.toolbar.unchecked', 'Unchecked')}</option>
                  </select>
                ) : prop.type === 'select' || prop.type === 'status' || prop.type === 'multi_select' ? (
                  <select
                    className="mn-db-select"
                    value={typeof rule.value === 'string' ? rule.value : ''}
                    onChange={(e) => updateFilterRule(rule.id, { value: e.target.value })}
                  >
                    <option value="">{tx('db.toolbar.selectOption', 'Select…')}</option>
                    {(prop.options ?? []).map(o => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={prop.type === 'number' ? 'number' : prop.type === 'date' ? 'date' : 'text'}
                    className="mn-db-input"
                    placeholder={tx('db.toolbar.valuePlaceholder', 'Value…')}
                    value={rule.value === null || rule.value === undefined ? '' : String(rule.value)}
                    onChange={(e) =>
                      updateFilterRule(rule.id, {
                        value: prop.type === 'number'
                          ? (e.target.value === '' ? '' : Number(e.target.value))
                          : e.target.value,
                      })
                    }
                  />
                )
              )}

              <button
                type="button"
                className="mn-db-btn sm icon"
                title={tx('db.toolbar.removeRule', 'Remove rule')}
                onClick={() => removeFilterRule(rule.id)}
              >
                ✕
              </button>
            </div>
          )
        })
      )}

      <button type="button" className="mn-db-btn sm" style={{ marginTop: 4 }} onClick={addFilterRule}>
        {tx('db.toolbar.addFilterRule', '+ Add filter rule')}
      </button>
    </FloatingPopover>
  )
}
