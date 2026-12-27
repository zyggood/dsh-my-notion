/**
 * Multi-view database toolbar: View tabs, + Add view, Filter rule builder,
 * Multi-sort builder, Properties & Schema editor, View options, search, and + New.
 */
import { useEffect, useRef, useState } from 'react'

import { VALID_ROLLUP_FUNCTIONS } from '../../lib/rollup.js'
import { decodeModelKey, encodeModelKey, getCachedAiStatus, type AiStatusResult } from '../api'
import { dbApi } from '../db-api'
import type {
  AiAutofillConfig,
  AiAutofillMode,
  CardCoverSource,
  DatabaseListItem,
  DatabaseSchema,
  DatabaseViewConfig,
  DatabaseViewSpec,
  DatabaseViewType,
  FilterOp,
  FilterRule,
  NumberFormat,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  PropertyType,
  RollupFunction,
  SortRule,
} from '../db-types'
import type { TFn } from '../types'
import {
  FloatingPopover,
  OPTION_COLOR_LIST,
  PROPERTY_TYPE_META,
  generateId,
  getDefaultOperators,
  getFilterOpLabel,
  getPropertyTypeLabel,
} from './PropertyCell'

const VIEW_TYPE_META: Record<DatabaseViewType, { icon: string; label: string }> = {
  table: { icon: '⊞', label: 'Table' },
  board: { icon: '◫', label: 'Board' },
  gallery: { icon: '▦', label: 'Gallery' },
  list: { icon: '☰', label: 'List' },
  calendar: { icon: '📅', label: 'Calendar' },
}

const CREATABLE_TYPES: PropertyType[] = [
  'text',
  'number',
  'select',
  'multi_select',
  'status',
  'date',
  'checkbox',
  'url',
  'relation',
  'created_time',
  'updated_time',
  'ai_autofill',
  'formula',
  'rollup',
]

const ROLLUP_FUNCTION_LABELS: Record<string, string> = {
  count_all: 'Count all',
  count_values: 'Count values',
  count_unique: 'Count unique',
  count_empty: 'Count empty',
  count_not_empty: 'Count not empty',
  percent_empty: 'Percent empty',
  percent_not_empty: 'Percent not empty',
  sum: 'Sum',
  average: 'Average',
  min: 'Min',
  max: 'Max',
  show_original: 'Show original',
  show_unique: 'Show unique',
}

export interface DatabaseToolbarProps {
  schema: DatabaseSchema
  activeView: DatabaseViewSpec | null
  search: string
  availableDatabases: DatabaseListItem[]
  onSearchChange: (next: string) => void
  onSelectView: (viewId: string) => void
  onCreateView: (type: DatabaseViewType, name?: string) => void
  onRenameView: (viewId: string, name: string) => void
  onDeleteView: (viewId: string) => void
  onUpdateViewConfig: (patch: Partial<DatabaseViewConfig>) => void
  onUpdateProperties: (nextProperties: PropertyDefinition[]) => void
  onCreateRow: () => void
  onOpenDatabasesPicker?: () => void
  aiBusyColumnId?: string | null
  onRunAiAutofill?: (propertyId: string, opts: { onlyEmpty: boolean; overwrite: boolean }) => void
  t?: TFn
}

export function DatabaseToolbar({
  schema,
  activeView,
  search,
  availableDatabases,
  onSearchChange,
  onSelectView,
  onCreateView,
  onRenameView,
  onDeleteView,
  onUpdateViewConfig,
  onUpdateProperties,
  onCreateRow,
  onOpenDatabasesPicker,
  aiBusyColumnId = null,
  onRunAiAutofill,
  t,
}: DatabaseToolbarProps): JSX.Element {
  const tx = (key: string, fallback: string, params?: Record<string, string | number>) =>
    t ? t(key, params) : fallback
  const getViewTypeLabel = (vt: DatabaseViewType) => tx(`db.view.${vt}`, VIEW_TYPE_META[vt].label)
  const addViewBtnRef = useRef<HTMLButtonElement | null>(null)
  const filterBtnRef = useRef<HTMLButtonElement | null>(null)
  const sortBtnRef = useRef<HTMLButtonElement | null>(null)
  const propsBtnRef = useRef<HTMLButtonElement | null>(null)

  const [openMenu, setOpenMenu] = useState<'addView' | 'filter' | 'sort' | 'props' | null>(null)
  const [viewMenuTarget, setViewMenuTarget] = useState<{ view: DatabaseViewSpec; el: HTMLElement } | null>(null)
  const [renamingViewId, setRenamingViewId] = useState<string | null>(null)
  const [renameDraft, setRenameDraft] = useState('')

  // Properties popover state
  const [propsTab, setPropsTab] = useState<'props' | 'view'>('props')
  const [editingPropId, setEditingPropId] = useState<string | null>(null)
  const [colorPickerOptId, setColorPickerOptId] = useState<string | null>(null)
  const [newPropName, setNewPropName] = useState('')
  const [newPropType, setNewPropType] = useState<PropertyType>('text')
  const [newOptLabel, setNewOptLabel] = useState('')

  // Cached target DB schemas for rollup target property dropdown
  const [targetSchemaCache, setTargetSchemaCache] = useState<Record<string, PropertyDefinition[]>>({})
  const [loadingTargetDbId, setLoadingTargetDbId] = useState<string | null>(null)

  // Lazily loaded AI status for `ai_autofill` model override selector
  const [aiStatus, setAiStatus] = useState<AiStatusResult | null>(null)

  // Local drafts & debounce timers for property name, formula, and option labels
  const [propNameDrafts, setPropNameDrafts] = useState<Record<string, string>>({})
  const [formulaDrafts, setFormulaDrafts] = useState<Record<string, string>>({})
  const [optionLabelDrafts, setOptionLabelDrafts] = useState<Record<string, string>>({})

  const sortedViews = [...schema.views].sort((a, b) => a.sortOrder - b.sortOrder)
  const sortedProps = [...schema.properties].sort((a, b) => a.sortOrder - b.sortOrder)
  const queryableProps = sortedProps.filter(p => p.type !== 'formula' && p.type !== 'rollup')

  const latestPropsRef = useRef<PropertyDefinition[]>(sortedProps)
  latestPropsRef.current = sortedProps

  const editingPropType = editingPropId ? sortedProps.find(p => p.id === editingPropId)?.type : undefined
  useEffect(() => {
    if (openMenu !== 'props' || editingPropType !== 'ai_autofill') return
    let alive = true
    const ac = new AbortController()
    getCachedAiStatus(ac.signal)
      .then((res) => {
        if (alive) setAiStatus(res)
      })
      .catch(() => {
        if (alive) setAiStatus(null)
      })
    return () => {
      alive = false
      ac.abort()
    }
  }, [openMenu, editingPropType])
  const debounceTimersRef = useRef<Map<string, number>>(new Map())
  const pendingFnsRef = useRef<Map<string, () => void>>(new Map())

  const scheduleDebounced = (key: string, fn: () => void, delayMs = 380) => {
    const existing = debounceTimersRef.current.get(key)
    if (existing !== undefined) window.clearTimeout(existing)
    pendingFnsRef.current.set(key, fn)
    const timer = window.setTimeout(() => {
      debounceTimersRef.current.delete(key)
      const pending = pendingFnsRef.current.get(key)
      pendingFnsRef.current.delete(key)
      pending?.()
    }, delayMs)
    debounceTimersRef.current.set(key, timer)
  }

  const flushDebounced = (key: string) => {
    const timer = debounceTimersRef.current.get(key)
    if (timer !== undefined) {
      window.clearTimeout(timer)
      debounceTimersRef.current.delete(key)
    }
    const pending = pendingFnsRef.current.get(key)
    if (pending) {
      pendingFnsRef.current.delete(key)
      pending()
    }
  }

  const flushAllDebounced = () => {
    for (const timer of debounceTimersRef.current.values()) {
      window.clearTimeout(timer)
    }
    debounceTimersRef.current.clear()
    const fns = [...pendingFnsRef.current.values()]
    pendingFnsRef.current.clear()
    for (const fn of fns) fn()
  }

  useEffect(() => () => {
    for (const timer of debounceTimersRef.current.values()) {
      window.clearTimeout(timer)
    }
    debounceTimersRef.current.clear()
    pendingFnsRef.current.clear()
  }, [])

  const expandedProp = editingPropId ? sortedProps.find(p => p.id === editingPropId) ?? null : null
  const expandedRollupTargetDbId =
    expandedProp?.type === 'rollup' && expandedProp.relationPropertyId
      ? (sortedProps.find(p => p.id === expandedProp.relationPropertyId)?.relationDatabaseId ?? null)
      : null

  useEffect(() => {
    if (openMenu !== 'props' || !expandedRollupTargetDbId) return
    if (expandedRollupTargetDbId in targetSchemaCache) return

    const controller = new AbortController()
    setLoadingTargetDbId(expandedRollupTargetDbId)
    void dbApi
      .get({ databaseId: expandedRollupTargetDbId, limit: 1 }, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return
        const ordered = [...res.database.properties].sort((a, b) => a.sortOrder - b.sortOrder)
        setTargetSchemaCache(prev => ({ ...prev, [expandedRollupTargetDbId]: ordered }))
      })
      .catch(() => {
        if (controller.signal.aborted) return
        setTargetSchemaCache(prev => ({ ...prev, [expandedRollupTargetDbId]: [] }))
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingTargetDbId(prev => (prev === expandedRollupTargetDbId ? null : prev))
        }
      })

    return () => {
      controller.abort()
    }
  }, [openMenu, expandedRollupTargetDbId, targetSchemaCache])

  const config: DatabaseViewConfig = activeView?.config ?? {
    filters: [],
    filterCombinator: 'and',
    sorts: [],
  }

  const filters = config.filters ?? []
  const sorts = config.sorts ?? []
  const visibleIds = config.visiblePropertyIds ?? sortedProps.map(p => p.id)
  const cardPropIds = config.cardPropertyIds ?? sortedProps.filter(p => p.type !== 'title').slice(0, 4).map(p => p.id)

  const groupableProps = sortedProps.filter(p => p.type === 'status' || p.type === 'select')
  const relationProps = sortedProps.filter(p => p.type === 'relation')
  const dateProps = sortedProps.filter(p => p.type === 'date')

  const toggleMenu = (name: 'addView' | 'filter' | 'sort' | 'props') => {
    if (name === 'props') onOpenDatabasesPicker?.()
    setOpenMenu(prev => (prev === name ? null : name))
  }

  // ---- Filter helpers -----------------------------------------------------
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
    const next = filters.map(r => (r.id === id ? { ...r, ...patch } : r))
    onUpdateViewConfig({ filters: next })
  }

  const removeFilterRule = (id: string) => {
    onUpdateViewConfig({ filters: filters.filter(r => r.id !== id) })
  }

  // ---- Sort helpers -------------------------------------------------------
  const addSortRule = () => {
    const candidate = queryableProps.find(p => !sorts.some(s => s.propertyId === p.id)) ?? queryableProps[0]
    if (!candidate) return
    const next: SortRule[] = [...sorts, { propertyId: candidate.id, direction: 'asc' }]
    onUpdateViewConfig({ sorts: next })
  }

  const updateSortRule = (index: number, patch: Partial<SortRule>) => {
    const next = sorts.map((s, i) => (i === index ? { ...s, ...patch } : s))
    onUpdateViewConfig({ sorts: next })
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

  // ---- Visibility & Schema helpers ----------------------------------------
  const togglePropVisibility = (propId: string) => {
    const prop = sortedProps.find(p => p.id === propId)
    if (!prop || prop.type === 'title') return
    const isVisible = visibleIds.includes(propId)
    const nextVisible = isVisible
      ? visibleIds.filter(id => id !== propId)
      : [...visibleIds, propId]
    onUpdateViewConfig({ visiblePropertyIds: nextVisible })
  }

  const toggleCardPropVisibility = (propId: string) => {
    const isVisible = cardPropIds.includes(propId)
    const next = isVisible
      ? cardPropIds.filter(id => id !== propId)
      : [...cardPropIds, propId]
    onUpdateViewConfig({ cardPropertyIds: next })
  }

  const moveProperty = (propId: string, delta: -1 | 1) => {
    const idx = sortedProps.findIndex(p => p.id === propId)
    const target = idx + delta
    if (idx < 0 || target < 0 || target >= sortedProps.length) return
    const next = [...sortedProps]
    const [item] = next.splice(idx, 1)
    next.splice(target, 0, item)
    onUpdateProperties(next.map((p, i) => ({ ...p, sortOrder: i })))
  }

  const updateProperty = (propId: string, patch: Partial<PropertyDefinition>) => {
    const next = latestPropsRef.current.map(p => (p.id === propId ? { ...p, ...patch } : p))
    latestPropsRef.current = next
    onUpdateProperties(next)
  }

  const deleteProperty = (propId: string) => {
    const prop = sortedProps.find(p => p.id === propId)
    if (!prop || prop.type === 'title') return
    const next = sortedProps
      .filter(p => p.id !== propId)
      .map((p, i) => ({ ...p, sortOrder: i }))
    onUpdateProperties(next)
    if (editingPropId === propId) setEditingPropId(null)
  }

  const handleAddProperty = () => {
    const name = newPropName.trim() || getPropertyTypeLabel(newPropType, t)
    const newProp: PropertyDefinition = {
      id: generateId('prop'),
      name,
      type: newPropType,
      sortOrder: sortedProps.length,
      width: newPropType === 'checkbox' ? 96 : newPropType === 'number' ? 120 : 168,
    }
    if (newPropType === 'select' || newPropType === 'multi_select') {
      newProp.options = [
        { id: generateId('opt'), label: tx('db.toolbar.defaultOption1', 'Option 1'), color: 'blue' },
        { id: generateId('opt'), label: tx('db.toolbar.defaultOption2', 'Option 2'), color: 'green' },
      ]
    } else if (newPropType === 'status') {
      const optTodo: PropertyOption = { id: generateId('opt'), label: tx('db.toolbar.statusNotStarted', 'Not started'), color: 'gray' }
      const optProg: PropertyOption = { id: generateId('opt'), label: tx('db.toolbar.statusInProgress', 'In progress'), color: 'blue' }
      const optDone: PropertyOption = { id: generateId('opt'), label: tx('db.toolbar.statusDone', 'Done'), color: 'green' }
      newProp.options = [optTodo, optProg, optDone]
      newProp.statusGroups = [
        { id: 'todo', label: tx('db.toolbar.statusGroupTodo', 'To-do'), optionIds: [optTodo.id] },
        { id: 'in_progress', label: tx('db.toolbar.statusGroupInProgress', 'In progress'), optionIds: [optProg.id] },
        { id: 'complete', label: tx('db.toolbar.statusGroupComplete', 'Complete'), optionIds: [optDone.id] },
      ]
    } else if (newPropType === 'number') {
      newProp.numberFormat = 'plain'
    } else if (newPropType === 'relation') {
      newProp.relationDatabaseId = availableDatabases.find(d => d.id !== schema.id)?.id ?? null
    } else if (newPropType === 'formula') {
      newProp.formulaExpression = ''
    } else if (newPropType === 'rollup') {
      newProp.relationPropertyId = sortedProps.find(p => p.type === 'relation')?.id ?? null
      newProp.targetPropertyId = null
      newProp.rollupFunction = 'count_all'
    } else if (newPropType === 'ai_autofill') {
      newProp.aiAutofill = {
        mode: 'summary',
        prompt: '',
        sourcePropertyIds: [],
        includePageBody: true,
        model: null,
      }
    }
    const nextProps = [...sortedProps, newProp]
    onUpdateProperties(nextProps)
    if (!visibleIds.includes(newProp.id)) {
      onUpdateViewConfig({ visiblePropertyIds: [...visibleIds, newProp.id] })
    }
    setNewPropName('')
    setEditingPropId(newProp.id)
  }

  const addOptionToProperty = (prop: PropertyDefinition) => {
    const label = newOptLabel.trim()
    if (!label) return
    const existing = prop.options ?? []
    const color: OptionColor = OPTION_COLOR_LIST[(existing.length + 1) % OPTION_COLOR_LIST.length]
    const opt: PropertyOption = { id: generateId('opt'), label, color }
    const patch: Partial<PropertyDefinition> = { options: [...existing, opt] }
    if (prop.type === 'status' && prop.statusGroups && prop.statusGroups.length > 0) {
      patch.statusGroups = prop.statusGroups.map((g, i) =>
        i === 0 ? { ...g, optionIds: [...g.optionIds, opt.id] } : g,
      )
    }
    updateProperty(prop.id, patch)
    setNewOptLabel('')
  }

  const updateOption = (propId: string, optId: string, patch: Partial<PropertyOption>) => {
    const current = latestPropsRef.current.find(p => p.id === propId)
    if (!current) return
    const nextOpts = (current.options ?? []).map(o => (o.id === optId ? { ...o, ...patch } : o))
    updateProperty(propId, { options: nextOpts })
  }

  const deleteOption = (propId: string, optId: string) => {
    const prop = latestPropsRef.current.find(p => p.id === propId)
    if (!prop) return
    const nextOpts = (prop.options ?? []).filter(o => o.id !== optId)
    const patch: Partial<PropertyDefinition> = { options: nextOpts }
    if (prop.statusGroups) {
      patch.statusGroups = prop.statusGroups.map(g => ({
        ...g,
        optionIds: g.optionIds.filter(id => id !== optId),
      }))
    }
    updateProperty(propId, patch)
  }

  const commitRename = () => {
    if (renamingViewId) {
      const trimmed = renameDraft.trim()
      if (trimmed) onRenameView(renamingViewId, trimmed)
    }
    setRenamingViewId(null)
  }

  return (
    <div className="mn-db-toolbar">
      {/* View Tabs */}
      <div className="mn-db-view-tabs">
        {sortedViews.map((v) => {
          const isActive = activeView?.id === v.id
          const meta = VIEW_TYPE_META[v.type]
          if (renamingViewId === v.id) {
            return (
              <input
                key={v.id}
                type="text"
                className="mn-db-input"
                style={{ width: 120, height: 26, margin: '4px 2px' }}
                autoFocus
                value={renameDraft}
                onChange={(e) => setRenameDraft(e.target.value)}
                onBlur={commitRename}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitRename()
                  if (e.key === 'Escape') setRenamingViewId(null)
                }}
              />
            )
          }
          return (
            <button
              key={v.id}
              type="button"
              className={`mn-db-view-tab${isActive ? ' active' : ''}`}
              onClick={() => onSelectView(v.id)}
              onDoubleClick={() => {
                setRenamingViewId(v.id)
                setRenameDraft(v.name)
              }}
            >
              <span style={{ fontSize: 12, opacity: 0.8 }}>{meta.icon}</span>
              <span>{v.name}</span>
              <span
                className="mn-db-view-tab-more"
                onClick={(e) => {
                  e.stopPropagation()
                  setViewMenuTarget({ view: v, el: e.currentTarget as HTMLElement })
                }}
              >
                ⋯
              </span>
            </button>
          )
        })}

        <button
          ref={addViewBtnRef}
          type="button"
          className="mn-db-btn sm"
          style={{ marginLeft: 2 }}
          title={tx('db.toolbar.addView', 'Add view')}
          onClick={() => toggleMenu('addView')}
        >
          {tx('db.toolbar.viewBtn', '+ View')}
        </button>
      </div>

      {/* Right Controls */}
      <div className="mn-db-toolbar-controls">
        <button
          ref={filterBtnRef}
          type="button"
          className={`mn-db-btn sm${filters.length > 0 ? ' active' : ''}`}
          onClick={() => toggleMenu('filter')}
        >
          <span>{tx('db.toolbar.filter', 'Filter')}</span>
          {filters.length > 0 && <span className="mn-db-badge">{filters.length}</span>}
        </button>

        <button
          ref={sortBtnRef}
          type="button"
          className={`mn-db-btn sm${sorts.length > 0 ? ' active' : ''}`}
          onClick={() => toggleMenu('sort')}
        >
          <span>{tx('db.toolbar.sort', 'Sort')}</span>
          {sorts.length > 0 && <span className="mn-db-badge">{sorts.length}</span>}
        </button>

        <button
          ref={propsBtnRef}
          type="button"
          className={`mn-db-btn sm${openMenu === 'props' ? ' active' : ''}`}
          onClick={() => toggleMenu('props')}
        >
          <span>{tx('db.toolbar.properties', 'Properties')}</span>
        </button>

        <div className="mn-db-search-wrap">
          <span className="mn-db-search-icon">⌕</span>
          <input
            type="text"
            className="mn-db-search-input"
            placeholder={tx('db.toolbar.searchPlaceholder', 'Search…')}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="mn-db-search-clear"
              aria-label={tx('db.toolbar.clearSearch', 'Clear search')}
              onClick={() => onSearchChange('')}
            >
              ✕
            </button>
          )}
        </div>

        <button type="button" className="mn-db-btn primary sm" onClick={onCreateRow}>
          + {tx('db.toolbar.new', 'New')}
        </button>
      </div>

      {/* View Tab Context Menu */}
      {viewMenuTarget && (
        <FloatingPopover
          anchorEl={viewMenuTarget.el}
          minWidth={160}
          maxWidth={220}
          onClose={() => setViewMenuTarget(null)}
        >
          <button
            type="button"
            className="mn-db-menu-item"
            onClick={() => {
              setRenamingViewId(viewMenuTarget.view.id)
              setRenameDraft(viewMenuTarget.view.name)
              setViewMenuTarget(null)
            }}
          >
            {tx('db.toolbar.renameView', 'Rename view')}
          </button>
          <button
            type="button"
            className="mn-db-menu-item"
            onClick={() => {
              onCreateView(
                viewMenuTarget.view.type,
                tx('db.toolbar.viewCopySuffix', `${viewMenuTarget.view.name} copy`, {
                  name: viewMenuTarget.view.name,
                }),
              )
              setViewMenuTarget(null)
            }}
          >
            {tx('db.toolbar.duplicateView', 'Duplicate view')}
          </button>
          {sortedViews.length > 1 && (
            <>
              <div className="mn-db-menu-sep" />
              <button
                type="button"
                className="mn-db-menu-item danger"
                onClick={() => {
                  onDeleteView(viewMenuTarget.view.id)
                  setViewMenuTarget(null)
                }}
              >
                {tx('db.toolbar.deleteView', 'Delete view')}
              </button>
            </>
          )}
        </FloatingPopover>
      )}

      {/* + Add View Menu */}
      {openMenu === 'addView' && (
        <FloatingPopover
          anchorEl={addViewBtnRef.current}
          minWidth={170}
          maxWidth={220}
          onClose={() => setOpenMenu(null)}
        >
          <div className="mn-db-menu-label">{tx('db.toolbar.addView', 'Add view')}</div>
          {(['table', 'board', 'gallery', 'list', 'calendar'] as DatabaseViewType[]).map((vt) => (
            <button
              key={vt}
              type="button"
              className="mn-db-menu-item"
              onClick={() => {
                onCreateView(vt, getViewTypeLabel(vt))
                setOpenMenu(null)
              }}
            >
              <span style={{ width: 18, textAlign: 'center' }}>{VIEW_TYPE_META[vt].icon}</span>
              <span>{getViewTypeLabel(vt)}</span>
            </button>
          ))}
        </FloatingPopover>
      )}

      {/* Filter Builder Popover */}
      {openMenu === 'filter' && (
        <FloatingPopover
          anchorEl={filterBtnRef.current}
          minWidth={360}
          maxWidth={460}
          onClose={() => setOpenMenu(null)}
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
      )}

      {/* Multi-Sort Builder Popover */}
      {openMenu === 'sort' && (
        <FloatingPopover
          anchorEl={sortBtnRef.current}
          minWidth={310}
          maxWidth={380}
          onClose={() => setOpenMenu(null)}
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
      )}

      {/* Properties Visibility & Schema Editor Popover */}
      {openMenu === 'props' && (
        <FloatingPopover
          anchorEl={propsBtnRef.current}
          minWidth={310}
          maxWidth={370}
          onClose={() => {
            flushAllDebounced()
            setPropNameDrafts({})
            setFormulaDrafts({})
            setOptionLabelDrafts({})
            setOpenMenu(null)
            setColorPickerOptId(null)
          }}
        >
          <div className="mn-db-popover-tabs">
            <button
              type="button"
              className={`mn-db-popover-tab${propsTab === 'props' ? ' active' : ''}`}
              onClick={() => setPropsTab('props')}
            >
              {tx('db.toolbar.properties', 'Properties')}
            </button>
            <button
              type="button"
              className={`mn-db-popover-tab${propsTab === 'view' ? ' active' : ''}`}
              onClick={() => setPropsTab('view')}
            >
              {tx('db.toolbar.viewOptions', 'View options')}
            </button>
          </div>

          {propsTab === 'props' ? (
            <>
              <div className="mn-db-prop-list">
                {sortedProps.map((prop, idx) => {
                  const isVisible = prop.type === 'title' || visibleIds.includes(prop.id)
                  const isExpanded = editingPropId === prop.id
                  const meta = PROPERTY_TYPE_META[prop.type]
                  return (
                    <div key={prop.id}>
                      <div className="mn-db-prop-row">
                        <input
                          type="checkbox"
                          className="mn-db-checkbox"
                          checked={isVisible}
                          disabled={prop.type === 'title'}
                          title={
                            prop.type === 'title'
                              ? tx('db.toolbar.titleAlwaysVisible', 'Title is always visible')
                              : tx('db.toolbar.toggleVisibility', 'Toggle visibility')
                          }
                          onChange={() => togglePropVisibility(prop.id)}
                        />
                        <span style={{ fontSize: 12, opacity: 0.7, width: 16, textAlign: 'center' }}>
                          {meta.icon}
                        </span>
                        <span
                          className="mn-db-prop-name"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setEditingPropId(isExpanded ? null : prop.id)}
                        >
                          {prop.name}
                        </span>
                        <button
                          type="button"
                          className="mn-db-btn sm icon"
                          disabled={idx === 0}
                          onClick={() => moveProperty(prop.id, -1)}
                          title={tx('db.toolbar.moveUp', 'Move up')}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="mn-db-btn sm icon"
                          disabled={idx === sortedProps.length - 1}
                          onClick={() => moveProperty(prop.id, 1)}
                          title={tx('db.toolbar.moveDown', 'Move down')}
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className={`mn-db-btn sm icon${isExpanded ? ' active' : ''}`}
                          onClick={() => setEditingPropId(isExpanded ? null : prop.id)}
                          title={tx('db.toolbar.editProperty', 'Edit property')}
                        >
                          ✎
                        </button>
                      </div>

                      {isExpanded && (
                        <div
                          style={{
                            padding: '8px 10px',
                            margin: '2px 0 6px 8px',
                            borderLeft: '2px solid var(--dsw-alias-line-l1, rgba(0,0,0,0.1))',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 6,
                          }}
                        >
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                            <input
                              type="text"
                              className="mn-db-input"
                              style={{ flex: 1 }}
                              value={propNameDrafts[prop.id] ?? prop.name}
                              onChange={(e) => {
                                const next = e.target.value
                                setPropNameDrafts(prev => ({ ...prev, [prop.id]: next }))
                                scheduleDebounced(`name:${prop.id}`, () => updateProperty(prop.id, { name: next }), 380)
                              }}
                              onBlur={() => {
                                flushDebounced(`name:${prop.id}`)
                                setPropNameDrafts(prev => {
                                  if (!(prop.id in prev)) return prev
                                  const next = { ...prev }
                                  delete next[prop.id]
                                  return next
                                })
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                                  e.preventDefault()
                                  flushDebounced(`name:${prop.id}`)
                                  e.currentTarget.blur()
                                }
                              }}
                            />
                            <span className="mn-db-prop-type-badge">{getPropertyTypeLabel(prop.type, t)}</span>
                          </div>

                          {prop.type === 'number' && (
                            <select
                              className="mn-db-select"
                              value={prop.numberFormat ?? 'plain'}
                              onChange={(e) =>
                                updateProperty(prop.id, { numberFormat: e.target.value as NumberFormat })
                              }
                            >
                              <option value="plain">{tx('db.toolbar.numberPlain', 'Plain number')}</option>
                              <option value="percent">{tx('db.toolbar.numberPercent', 'Percent (%)')}</option>
                              <option value="currency">{tx('db.toolbar.numberCurrency', 'Currency ($)')}</option>
                            </select>
                          )}

                          {prop.type === 'relation' && (
                            <select
                              className="mn-db-select"
                              value={prop.relationDatabaseId ?? ''}
                              onChange={(e) =>
                                updateProperty(prop.id, { relationDatabaseId: e.target.value || null })
                              }
                            >
                              <option value="">{tx('db.toolbar.selectTargetDb', 'Select target database…')}</option>
                              {availableDatabases.map(db => (
                                <option key={db.id} value={db.id}>
                                  {db.icon ? `${db.icon} ` : ''}{db.title || tx('db.untitled', 'Untitled database')}
                                </option>
                              ))}
                            </select>
                          )}

                          {prop.type === 'formula' && (
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                {tx('db.formula.expression', 'Formula expression')}
                              </div>
                              <textarea
                                className="mn-db-input"
                                rows={2}
                                style={{ width: '100%', minHeight: 48, resize: 'vertical', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12 }}
                                placeholder={tx('db.formula.placeholder', 'prop("Price") * prop("Qty")')}
                                value={formulaDrafts[prop.id] ?? (prop.formulaExpression ?? '')}
                                onChange={(e) => {
                                  const next = e.target.value
                                  setFormulaDrafts(prev => ({ ...prev, [prop.id]: next }))
                                  scheduleDebounced(
                                    `formula:${prop.id}`,
                                    () => updateProperty(prop.id, { formulaExpression: next }),
                                    450,
                                  )
                                }}
                                onBlur={() => {
                                  flushDebounced(`formula:${prop.id}`)
                                  setFormulaDrafts(prev => {
                                    if (!(prop.id in prev)) return prev
                                    const next = { ...prev }
                                    delete next[prop.id]
                                    return next
                                  })
                                }}
                              />
                              <div style={{ marginTop: 3, fontSize: 11.5, opacity: 0.6 }}>
                                {tx('db.formula.hint', 'Reference properties with prop("Property name").')}
                              </div>
                            </div>
                          )}

                          {prop.type === 'rollup' && (() => {
                            const relProp = relationProps.find(p => p.id === prop.relationPropertyId)
                            const targetDbId = relProp?.relationDatabaseId ?? null
                            const targetProps = (targetDbId ? targetSchemaCache[targetDbId] : undefined)
                              ?.filter(tp => tp.type !== 'formula' && tp.type !== 'rollup') ?? []
                            const hasCurrentTarget = Boolean(
                              prop.targetPropertyId && targetProps.some(tp => tp.id === prop.targetPropertyId),
                            )
                            return (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                <div>
                                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                    {tx('db.rollup.relationProperty', 'Relation property')}
                                  </div>
                                  <select
                                    className="mn-db-select"
                                    style={{ width: '100%' }}
                                    value={prop.relationPropertyId ?? ''}
                                    onChange={(e) =>
                                      updateProperty(prop.id, {
                                        relationPropertyId: e.target.value || null,
                                        targetPropertyId: null,
                                      })
                                    }
                                  >
                                    <option value="">{tx('db.rollup.selectRelation', 'Select a relation property…')}</option>
                                    {relationProps.map(p => (
                                      <option key={p.id} value={p.id}>
                                        {p.name}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                    {tx('db.rollup.targetProperty', 'Target property')}
                                  </div>
                                  <select
                                    className="mn-db-select"
                                    style={{ width: '100%' }}
                                    disabled={!targetDbId}
                                    value={prop.targetPropertyId ?? ''}
                                    onChange={(e) =>
                                      updateProperty(prop.id, { targetPropertyId: e.target.value || null })
                                    }
                                  >
                                    <option value="">
                                      {!targetDbId
                                        ? tx('db.rollup.selectRelation', 'Select a relation property…')
                                        : loadingTargetDbId === targetDbId
                                          ? tx('common.loading', 'Loading…')
                                          : tx('db.rollup.targetPlaceholder', 'Select a target property…')}
                                    </option>
                                    {prop.targetPropertyId && !hasCurrentTarget && (
                                      <option value={prop.targetPropertyId}>{prop.targetPropertyId}</option>
                                    )}
                                    {targetProps.map(tp => (
                                      <option key={tp.id} value={tp.id}>
                                        {PROPERTY_TYPE_META[tp.type].icon} {tp.name}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                    {tx('db.rollup.function', 'Rollup function')}
                                  </div>
                                  <select
                                    className="mn-db-select"
                                    style={{ width: '100%' }}
                                    value={prop.rollupFunction ?? 'count_all'}
                                    onChange={(e) =>
                                      updateProperty(prop.id, {
                                        rollupFunction: e.target.value as RollupFunction,
                                      })
                                    }
                                  >
                                    {VALID_ROLLUP_FUNCTIONS.map(fn => (
                                      <option key={fn} value={fn}>
                                        {tx(`db.rollup.fn.${fn}`, ROLLUP_FUNCTION_LABELS[fn] ?? fn)}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                {relationProps.length === 0 && (
                                  <div style={{ fontSize: 11.5, opacity: 0.65 }}>
                                    {tx('db.rollup.noRelationProperty', 'Add a relation property first.')}
                                  </div>
                                )}
                              </div>
                            )
                          })()}

                          {prop.type === 'ai_autofill' && (() => {
                            const cfg: AiAutofillConfig = prop.aiAutofill ?? {
                              mode: 'summary',
                              prompt: '',
                              sourcePropertyIds: [],
                              includePageBody: true,
                              model: null,
                            }
                            const selectedSources = new Set(cfg.sourcePropertyIds ?? [])
                            const otherProps = sortedProps.filter(p => p.id !== prop.id && p.type !== 'ai_autofill' && p.type !== 'title')
                            const busy = aiBusyColumnId === prop.id
                            const patchAi = (partial: Partial<AiAutofillConfig>) => {
                              updateProperty(prop.id, { aiAutofill: { ...cfg, ...partial } })
                            }
                            return (
                              <div className="mn-db-ai-config">
                                <div>
                                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                    {tx('db.aiAutofill.mode', 'Generation mode')}
                                  </div>
                                  <select
                                    className="mn-db-select"
                                    style={{ width: '100%' }}
                                    value={cfg.mode}
                                    onChange={(e) => patchAi({ mode: e.target.value as AiAutofillMode })}
                                  >
                                    <option value="summary">{tx('db.aiAutofill.mode.summary', 'Summary')}</option>
                                    <option value="extract">{tx('db.aiAutofill.mode.extract', 'Extract keywords')}</option>
                                    <option value="translate">{tx('db.aiAutofill.mode.translate', 'Translate (ZH ↔ EN)')}</option>
                                    <option value="action_items">{tx('db.aiAutofill.mode.action_items', 'Action items')}</option>
                                    <option value="custom">{tx('db.aiAutofill.mode.custom', 'Custom instruction')}</option>
                                  </select>
                                </div>
                                <div>
                                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                    {tx('db.aiAutofill.model', 'Model')}
                                  </div>
                                  {(() => {
                                    const models = aiStatus?.models ?? []
                                    const providerCount = new Set(models.map(m => m.provider)).size
                                    const savedKey = encodeModelKey(cfg.model)
                                    const hasSavedInList = !savedKey || models.some(m => encodeModelKey({ provider: m.provider, model: m.id }) === savedKey)
                                    const defaultLabel = aiStatus?.defaultModel?.model
                                      ? `${tx('db.aiAutofill.modelFollowDefault', 'Follow DSH default')} (${aiStatus.defaultModel.model})`
                                      : tx('db.aiAutofill.modelFollowDefault', 'Follow DSH default')
                                    return (
                                      <select
                                        className="mn-db-select"
                                        style={{ width: '100%' }}
                                        value={savedKey}
                                        onChange={(e) => patchAi({ model: decodeModelKey(e.target.value) })}
                                      >
                                        <option value="">{defaultLabel}</option>
                                        {savedKey && !hasSavedInList && cfg.model && (
                                          <option value={savedKey}>{cfg.model.model}</option>
                                        )}
                                        {models.map((m) => {
                                          const key = encodeModelKey({ provider: m.provider, model: m.id })
                                          const label = providerCount > 1 ? `${m.providerName} · ${m.name}` : m.name
                                          return (
                                            <option key={key} value={key}>{label}</option>
                                          )
                                        })}
                                      </select>
                                    )
                                  })()}
                                </div>
                                <div>
                                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                    {tx('db.aiAutofill.prompt', 'Custom prompt')}
                                  </div>
                                  <textarea
                                    className="mn-db-input"
                                    rows={2}
                                    style={{ width: '100%', minHeight: 48, resize: 'vertical', fontSize: 12 }}
                                    placeholder={tx('db.aiAutofill.promptPlaceholder', 'Optional guidance for AI output…')}
                                    value={cfg.prompt}
                                    onChange={(e) => patchAi({ prompt: e.target.value })}
                                  />
                                </div>
                                {otherProps.length > 0 && (
                                  <div>
                                    <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                                      {tx('db.aiAutofill.sources', 'Source fields (none = all)')}
                                    </div>
                                    <div className="mn-db-ai-sources">
                                      {otherProps.map(op => {
                                        const checked = selectedSources.has(op.id)
                                        return (
                                          <label key={op.id} className="mn-db-ai-check">
                                            <input
                                              type="checkbox"
                                              checked={checked}
                                              onChange={() => {
                                                const next = new Set(selectedSources)
                                                if (checked) next.delete(op.id)
                                                else next.add(op.id)
                                                patchAi({ sourcePropertyIds: Array.from(next) })
                                              }}
                                            />
                                            <span>{op.name}</span>
                                          </label>
                                        )
                                      })}
                                    </div>
                                  </div>
                                )}
                                <label className="mn-db-ai-check">
                                  <input
                                    type="checkbox"
                                    checked={cfg.includePageBody !== false}
                                    onChange={(e) => patchAi({ includePageBody: e.target.checked })}
                                  />
                                  <span>{tx('db.aiAutofill.includeBody', 'Include page body content')}</span>
                                </label>
                                {onRunAiAutofill && (
                                  <div className="mn-db-ai-batch-row">
                                    <button
                                      type="button"
                                      className="mn-db-btn sm outline"
                                      disabled={busy}
                                      onClick={() => onRunAiAutofill(prop.id, { onlyEmpty: true, overwrite: false })}
                                    >
                                      {busy ? tx('db.aiAutofill.generating', 'Generating…') : `✦ ${tx('db.aiAutofill.fillEmpty', 'Fill empty')}`}
                                    </button>
                                    <button
                                      type="button"
                                      className="mn-db-btn sm"
                                      disabled={busy}
                                      onClick={() => onRunAiAutofill(prop.id, { onlyEmpty: false, overwrite: true })}
                                    >
                                      ↻ {tx('db.aiAutofill.regenAll', 'Regenerate all')}
                                    </button>
                                  </div>
                                )}
                              </div>
                            )
                          })()}

                          {(prop.type === 'select' || prop.type === 'multi_select' || prop.type === 'status') && (
                            <div>
                              <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.options', 'Options')}</div>
                              {(prop.options ?? []).map((opt) => {
                                const optKey = `${prop.id}:${opt.id}`
                                return (
                                  <div key={opt.id}>
                                    <div className="mn-db-option-edit-row">
                                      <button
                                        type="button"
                                        className="mn-db-option-dot-btn"
                                        title={tx('db.toolbar.changeColor', 'Change color')}
                                        onClick={() =>
                                          setColorPickerOptId(colorPickerOptId === opt.id ? null : opt.id)
                                        }
                                      >
                                        <span className="mn-db-option-dot" data-db-color={opt.color} />
                                      </button>
                                      <input
                                        type="text"
                                        className="mn-db-input"
                                        style={{ flex: 1, height: 24 }}
                                        value={optionLabelDrafts[optKey] ?? opt.label}
                                        onChange={(e) => {
                                          const next = e.target.value
                                          setOptionLabelDrafts(prev => ({ ...prev, [optKey]: next }))
                                          scheduleDebounced(
                                            `opt:${optKey}`,
                                            () => updateOption(prop.id, opt.id, { label: next }),
                                            380,
                                          )
                                        }}
                                        onBlur={() => {
                                          flushDebounced(`opt:${optKey}`)
                                          setOptionLabelDrafts(prev => {
                                            if (!(optKey in prev)) return prev
                                            const next = { ...prev }
                                            delete next[optKey]
                                            return next
                                          })
                                        }}
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                                            e.preventDefault()
                                            flushDebounced(`opt:${optKey}`)
                                            e.currentTarget.blur()
                                          }
                                        }}
                                      />
                                      <button
                                        type="button"
                                        className="mn-db-btn sm icon"
                                        onClick={() => deleteOption(prop.id, opt.id)}
                                        title={tx('db.toolbar.deleteOption', 'Delete option')}
                                      >
                                        ✕
                                      </button>
                                    </div>
                                    {colorPickerOptId === opt.id && (
                                      <div className="mn-db-swatch-grid">
                                        {OPTION_COLOR_LIST.map(c => (
                                          <button
                                            key={c}
                                            type="button"
                                            className={`mn-db-swatch${opt.color === c ? ' selected' : ''}`}
                                            data-db-color={c}
                                            title={c}
                                            onClick={() => {
                                              updateOption(prop.id, opt.id, { color: c })
                                              setColorPickerOptId(null)
                                            }}
                                          />
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                )
                              })}
                              <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
                                <input
                                  type="text"
                                  className="mn-db-input"
                                  style={{ flex: 1, height: 25 }}
                                  placeholder={tx('db.toolbar.newOptionPlaceholder', 'New option…')}
                                  value={newOptLabel}
                                  onChange={(e) => setNewOptLabel(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault()
                                      addOptionToProperty(prop)
                                    }
                                  }}
                                />
                                <button
                                  type="button"
                                  className="mn-db-btn sm outline"
                                  onClick={() => addOptionToProperty(prop)}
                                >
                                  {tx('db.toolbar.add', 'Add')}
                                </button>
                              </div>
                            </div>
                          )}

                          {prop.type !== 'title' && (
                            <button
                              type="button"
                              className="mn-db-btn sm danger"
                              style={{ alignSelf: 'flex-start' }}
                              onClick={() => deleteProperty(prop.id)}
                            >
                              {tx('db.toolbar.deleteProperty', 'Delete property')}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="mn-db-menu-sep" />
              <div className="mn-db-menu-label">{tx('db.toolbar.addProperty', 'Add property')}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '2px 4px' }}>
                <input
                  type="text"
                  className="mn-db-input"
                  placeholder={tx('db.toolbar.propertyNamePlaceholder', 'Property name…')}
                  value={newPropName}
                  onChange={(e) => setNewPropName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddProperty()
                    }
                  }}
                />
                <div style={{ display: 'flex', gap: 6 }}>
                  <select
                    className="mn-db-select"
                    style={{ flex: 1 }}
                    value={newPropType}
                    onChange={(e) => setNewPropType(e.target.value as PropertyType)}
                  >
                    {CREATABLE_TYPES.map(pt => (
                      <option key={pt} value={pt}>
                        {PROPERTY_TYPE_META[pt].icon} {getPropertyTypeLabel(pt, t)}
                      </option>
                    ))}
                  </select>
                  <button type="button" className="mn-db-btn primary sm" onClick={handleAddProperty}>
                    {tx('db.toolbar.add', 'Add')}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '2px 4px' }}>
              {activeView?.type === 'board' && (
                <div>
                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.groupBy', 'Group by')}</div>
                  <select
                    className="mn-db-select"
                    style={{ width: '100%' }}
                    value={config.groupByPropertyId ?? groupableProps[0]?.id ?? ''}
                    onChange={(e) => onUpdateViewConfig({ groupByPropertyId: e.target.value || null })}
                  >
                    {groupableProps.length === 0 && (
                      <option value="">{tx('db.toolbar.noGroupableProps', 'No status or select properties')}</option>
                    )}
                    {groupableProps.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {activeView?.type === 'gallery' && (
                <div>
                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.cardCover', 'Card cover')}</div>
                  <select
                    className="mn-db-select"
                    style={{ width: '100%' }}
                    value={config.cardCoverSource ?? 'page_cover'}
                    onChange={(e) =>
                      onUpdateViewConfig({ cardCoverSource: e.target.value as CardCoverSource })
                    }
                  >
                    <option value="page_cover">{tx('db.toolbar.coverPage', 'Page cover')}</option>
                    <option value="first_image">{tx('db.toolbar.coverFirstImage', 'First image in page')}</option>
                    <option value="none">{tx('db.toolbar.coverNone', 'None')}</option>
                  </select>
                </div>
              )}

              {activeView?.type === 'calendar' && (
                <div>
                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>
                    {tx('db.calendar.dateProperty', 'Date property')}
                  </div>
                  <select
                    className="mn-db-select"
                    style={{ width: '100%' }}
                    value={config.datePropertyId ?? dateProps[0]?.id ?? ''}
                    onChange={(e) => onUpdateViewConfig({ datePropertyId: e.target.value || null })}
                  >
                    {dateProps.length === 0 && (
                      <option value="">{tx('db.calendar.noDateProperties', 'No date properties')}</option>
                    )}
                    {dateProps.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {(activeView?.type === 'board' || activeView?.type === 'gallery' || activeView?.type === 'list') && (
                <div>
                  <div className="mn-db-menu-label" style={{ paddingLeft: 0 }}>{tx('db.toolbar.cardRowProps', 'Card / row properties')}</div>
                  <div className="mn-db-prop-list">
                    {sortedProps
                      .filter(p => p.type !== 'title')
                      .map((p) => {
                        const checked = cardPropIds.includes(p.id)
                        return (
                          <label key={p.id} className="mn-db-prop-row" style={{ cursor: 'pointer' }}>
                            <input
                              type="checkbox"
                              className="mn-db-checkbox"
                              checked={checked}
                              onChange={() => toggleCardPropVisibility(p.id)}
                            />
                            <span style={{ fontSize: 12, opacity: 0.7 }}>{PROPERTY_TYPE_META[p.type].icon}</span>
                            <span className="mn-db-prop-name">{p.name}</span>
                          </label>
                        )
                      })}
                  </div>
                </div>
              )}

              {activeView?.type === 'table' && (
                <div style={{ opacity: 0.7, fontSize: 12 }}>
                  {tx('db.toolbar.tableHint', 'Click column headers to sort, drag the right edge of headers to resize, and toggle visibility in the Properties tab.')}
                </div>
              )}
            </div>
          )}
        </FloatingPopover>
      )}
    </div>
  )
}
