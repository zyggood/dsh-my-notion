/**
 * Multi-view database toolbar: View tabs, + Add view, Filter rule builder,
 * Multi-sort builder, Properties & Schema editor, View options, search, and + New.
 */
import { useEffect, useRef, useState } from 'react'

import { notionApi } from '../api'
import { getCachedAiStatus, type AiStatusResult } from '../api'
import { dbApi } from '../db-api'
import type {
  ConditionalCondition,
  ConditionalRule,
  ConditionalRuleColor,
  DatabaseListItem,
  DatabaseSchema,
  DatabaseViewConfig,
  DatabaseViewSpec,
  DatabaseViewType,
  FilterOp,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  PropertyType,
} from '../db-types'
import type { TFn, TemplateItem } from '../types'
import {
  FloatingPopover,
  OPTION_COLOR_LIST,
  generateId,
  getPropertyTypeLabel,
} from './PropertyCell'
import { DatabaseFilterPopover } from './database/DatabaseFilterPopover'
import { DatabasePropertiesPopover } from './database/DatabasePropertiesPopover'
import { DatabaseSortPopover } from './database/DatabaseSortPopover'

const VIEW_TYPE_META: Record<DatabaseViewType, { icon: string; label: string }> = {
  table: { icon: '⊞', label: 'Table' },
  board: { icon: '◫', label: 'Board' },
  gallery: { icon: '▦', label: 'Gallery' },
  list: { icon: '☰', label: 'List' },
  calendar: { icon: '📅', label: 'Calendar' },
  chart: { icon: '◔', label: 'Chart' },
}

const RULE_COLOR_META: ReadonlyArray<{ id: ConditionalRuleColor; dot: string; tint: string; label: string }> = [
  { id: 'red', dot: '#ef4444', tint: 'rgba(239, 68, 68, 0.14)', label: 'Red' },
  { id: 'orange', dot: '#f97316', tint: 'rgba(249, 115, 22, 0.14)', label: 'Orange' },
  { id: 'yellow', dot: '#eab308', tint: 'rgba(234, 179, 8, 0.18)', label: 'Yellow' },
  { id: 'green', dot: '#10b981', tint: 'rgba(16, 185, 129, 0.14)', label: 'Green' },
  { id: 'blue', dot: '#3b82f6', tint: 'rgba(59, 130, 246, 0.14)', label: 'Blue' },
  { id: 'purple', dot: '#8b5cf6', tint: 'rgba(139, 92, 246, 0.14)', label: 'Purple' },
  { id: 'gray', dot: '#64748b', tint: 'rgba(100, 116, 139, 0.16)', label: 'Gray' },
]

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
  const highlightBtnRef = useRef<HTMLButtonElement | null>(null)
  const propsBtnRef = useRef<HTMLButtonElement | null>(null)
  const tplBtnRef = useRef<HTMLButtonElement | null>(null)

  const [openMenu, setOpenMenu] = useState<'addView' | 'filter' | 'sort' | 'highlight' | 'props' | 'templates' | null>(null)
  const [highlightColorRuleId, setHighlightColorRuleId] = useState<string | null>(null)
  const [rowTemplates, setRowTemplates] = useState<TemplateItem[]>([])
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
          ref={highlightBtnRef}
          type="button"
          className={`mn-db-btn sm${(config.conditionalRules?.length ?? 0) > 0 ? ' active' : ''}`}
          onClick={() => setOpenMenu(prev => (prev === 'highlight' ? null : 'highlight'))}
        >
          <span>{tx('db.toolbar.highlight', 'Highlight')}</span>
          {(config.conditionalRules?.length ?? 0) > 0 && (
            <span className="mn-db-badge">{config.conditionalRules!.length}</span>
          )}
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

        <button
          ref={tplBtnRef}
          type="button"
          className="mn-db-btn sm"
          title={tx('tpl.rowTemplates', 'Row templates')}
          onClick={() => {
            const next = openMenu === 'templates' ? null : 'templates'
            setOpenMenu(next)
            if (next === 'templates') {
              notionApi.listTemplates({ databaseId: schema.id, kind: 'row' })
                .then(r => setRowTemplates(r.templates))
                .catch(() => setRowTemplates([]))
            }
          }}
        >
          <span>📑</span>
        </button>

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
          onClose={() => {
            setHighlightColorRuleId(null)
            setOpenMenu(null)
          }}
        >
          <div className="mn-db-menu-label">{tx('db.toolbar.addView', 'Add view')}</div>
          {(['table', 'board', 'gallery', 'list', 'calendar', 'chart'] as DatabaseViewType[]).map((vt) => (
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
        <DatabaseFilterPopover
          anchorEl={filterBtnRef.current}
          config={config}
          sortedProps={sortedProps}
          queryableProps={queryableProps}
          onUpdateViewConfig={onUpdateViewConfig}
          onClose={() => {
            setHighlightColorRuleId(null)
            setOpenMenu(null)
          }}
          t={t}
        />
      )}

      {/* Conditional Formatting (Highlight) Popover */}
      {openMenu === 'highlight' && (
        <FloatingPopover
          anchorEl={highlightBtnRef.current}
          minWidth={310}
          maxWidth={390}
          onClose={() => {
            setHighlightColorRuleId(null)
            setOpenMenu(null)
          }}
        >
          <div className="mn-db-menu-label">{tx('db.toolbar.highlight', 'Highlight rules')}</div>
          <div style={{ padding: '0 4px 6px', fontSize: 11, opacity: 0.65 }}>
            {tx('db.highlight.priorityHint', 'Evaluated top-to-bottom; first matching rule wins.')}
          </div>
          {(config.conditionalRules ?? []).length === 0 && (
            <div style={{ padding: '6px 8px', fontSize: 12, opacity: 0.65 }}>
              {tx('db.highlight.empty', 'No highlight rules yet.')}
            </div>
          )}
          {(config.conditionalRules ?? []).map((rule, ruleIdx, allRules) => {
            const conds: ConditionalCondition[] = Array.isArray(rule.conditions) && rule.conditions.length > 0
              ? rule.conditions
              : [{ propertyId: rule.propertyId, op: rule.op, ...(rule.value !== undefined ? { value: rule.value } : {}) }]
            const combinator = rule.combinator === 'or' ? 'or' : 'and'

            const updateRuleConds = (nextConds: ConditionalCondition[]) => {
              const first = nextConds[0]
              const next = allRules.map(r => (r.id === rule.id
                ? {
                    ...r,
                    propertyId: first.propertyId,
                    op: first.op,
                    value: first.value,
                    conditions: nextConds,
                  }
                : r))
              onUpdateViewConfig({ conditionalRules: next })
            }

            const moveRule = (delta: -1 | 1) => {
              const target = ruleIdx + delta
              if (target < 0 || target >= allRules.length) return
              const next = [...allRules]
              const [item] = next.splice(ruleIdx, 1)
              next.splice(target, 0, item)
              onUpdateViewConfig({ conditionalRules: next })
            }

            return (
              <div
                key={rule.id}
                style={{
                  border: '1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1))',
                  borderRadius: 8,
                  padding: 7,
                  marginBottom: 7,
                  background: 'var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02))',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, opacity: 0.65, minWidth: 20 }}>#{ruleIdx + 1}</span>
                  {(() => {
                    const activeColor = RULE_COLOR_META.find(c => c.id === rule.color) ?? RULE_COLOR_META[2]
                    const menuOpen = highlightColorRuleId === rule.id
                    return (
                      <div style={{ position: 'relative', flexShrink: 0 }}>
                        <button
                          type="button"
                          className="mn-db-color-btn"
                          style={{ background: activeColor.tint }}
                          onClick={(e) => {
                            e.stopPropagation()
                            setHighlightColorRuleId(prev => (prev === rule.id ? null : rule.id))
                          }}
                        >
                          <span className="mn-db-color-dot" style={{ background: activeColor.dot }} />
                          <span>{tx(`db.color.${activeColor.id}`, activeColor.label)}</span>
                          <span style={{ fontSize: 9, opacity: 0.65 }}>▾</span>
                        </button>
                        {menuOpen && (
                          <div className="mn-db-color-menu" onMouseDown={e => e.stopPropagation()}>
                            {RULE_COLOR_META.map(c => (
                              <button
                                key={c.id}
                                type="button"
                                className={`mn-db-color-option${rule.color === c.id ? ' active' : ''}`}
                                style={rule.color === c.id ? { background: c.tint } : undefined}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  const next = allRules.map(r => (r.id === rule.id ? { ...r, color: c.id } : r))
                                  onUpdateViewConfig({ conditionalRules: next })
                                  setHighlightColorRuleId(null)
                                }}
                              >
                                <span className="mn-db-color-dot" style={{ background: c.dot }} />
                                <span style={{ flex: 1, textAlign: 'left' }}>{tx(`db.color.${c.id}`, c.label)}</span>
                                {rule.color === c.id && <span style={{ fontSize: 11, fontWeight: 700 }}>✓</span>}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })()}
                  {conds.length > 1 && (
                    <div
                      className="mn-db-logic-seg"
                      role="group"
                      aria-label={tx('db.highlight.toggleLogic', 'Switch AND / OR')}
                      title={tx('db.highlight.toggleLogic', 'Switch AND / OR')}
                    >
                      <button
                        type="button"
                        className={`mn-db-logic-btn${combinator === 'and' ? ' active' : ''}`}
                        onClick={() => {
                          if (combinator === 'and') return
                          const next = allRules.map(r => (r.id === rule.id ? { ...r, combinator: 'and' as const } : r))
                          onUpdateViewConfig({ conditionalRules: next })
                        }}
                      >
                        {tx('db.toolbar.and', 'AND')}
                      </button>
                      <button
                        type="button"
                        className={`mn-db-logic-btn${combinator === 'or' ? ' active' : ''}`}
                        onClick={() => {
                          if (combinator === 'or') return
                          const next = allRules.map(r => (r.id === rule.id ? { ...r, combinator: 'or' as const } : r))
                          onUpdateViewConfig({ conditionalRules: next })
                        }}
                      >
                        {tx('db.toolbar.or', 'OR')}
                      </button>
                    </div>
                  )}
                  <div style={{ flex: 1 }} />
                  <button
                    type="button"
                    className="mn-db-btn sm icon"
                    disabled={ruleIdx === 0}
                    title={tx('db.toolbar.moveUp', 'Move up')}
                    onClick={() => moveRule(-1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="mn-db-btn sm icon"
                    disabled={ruleIdx === allRules.length - 1}
                    title={tx('db.toolbar.moveDown', 'Move down')}
                    onClick={() => moveRule(1)}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="mn-db-btn sm icon"
                    title={tx('db.toolbar.removeRule', 'Remove rule')}
                    onClick={() => {
                      const next = allRules.filter(r => r.id !== rule.id)
                      onUpdateViewConfig({ conditionalRules: next })
                    }}
                  >
                    ✕
                  </button>
                </div>

                {conds.map((cond, condIdx) => {
                  const condProp = sortedProps.find(p => p.id === cond.propertyId)
                  const hasOptions = Boolean(condProp && (condProp.type === 'select' || condProp.type === 'status') && condProp.options?.length)
                  return (
                    <div key={`${rule.id}-c${condIdx}`} style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 4 }}>
                      <select
                        className="mn-db-select"
                        style={{ width: 88, minWidth: 0, flexShrink: 1 }}
                        value={cond.propertyId}
                        onChange={e => {
                          const nextPropId = e.target.value
                          const nextProp = sortedProps.find(p => p.id === nextPropId)
                          const defaultVal = nextProp && (nextProp.type === 'select' || nextProp.type === 'status')
                            ? (nextProp.options?.[0]?.id ?? '')
                            : ''
                          updateRuleConds(conds.map((c, i) => (i === condIdx ? { ...c, propertyId: nextPropId, value: defaultVal } : c)))
                        }}
                      >
                        {sortedProps.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                      </select>
                      <select
                        className="mn-db-select"
                        style={{ width: 52, minWidth: 0, flexShrink: 0 }}
                        value={cond.op}
                        onChange={e => {
                          updateRuleConds(conds.map((c, i) => (i === condIdx ? { ...c, op: e.target.value as FilterOp } : c)))
                        }}
                      >
                        <option value="eq">=</option>
                        <option value="neq">≠</option>
                        <option value="contains">~</option>
                        <option value="gt">&gt;</option>
                        <option value="lt">&lt;</option>
                        <option value="is_empty">∅</option>
                        <option value="is_not_empty">≠∅</option>
                      </select>
                      {cond.op !== 'is_empty' && cond.op !== 'is_not_empty' && (
                        hasOptions ? (
                          <select
                            className="mn-db-select"
                            style={{ flex: 1, minWidth: 54 }}
                            value={String(cond.value ?? '')}
                            onChange={e => {
                              updateRuleConds(conds.map((c, i) => (i === condIdx ? { ...c, value: e.target.value } : c)))
                            }}
                          >
                            <option value="">{tx('db.toolbar.selectOption', 'Select…')}</option>
                            {condProp!.options!.map(opt => (
                              <option key={opt.id} value={opt.id}>{opt.label}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="text"
                            className="mn-db-input"
                            style={{ flex: 1, minWidth: 48 }}
                            value={String(cond.value ?? '')}
                            onChange={e => {
                              updateRuleConds(conds.map((c, i) => (i === condIdx ? { ...c, value: e.target.value } : c)))
                            }}
                          />
                        )
                      )}
                      {conds.length > 1 && (
                        <button
                          type="button"
                          className="mn-db-btn sm icon"
                          style={{ flexShrink: 0 }}
                          onClick={() => updateRuleConds(conds.filter((_, i) => i !== condIdx))}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  )
                })}

                <button
                  type="button"
                  className="mn-db-btn sm"
                  style={{ fontSize: 11, height: 22, padding: '0 7px', marginTop: 2 }}
                  onClick={() => {
                    const firstProp = sortedProps[0]
                    if (!firstProp) return
                    const val = (firstProp.type === 'select' || firstProp.type === 'status')
                      ? (firstProp.options?.[0]?.id ?? '')
                      : ''
                    updateRuleConds([...conds, { propertyId: firstProp.id, op: 'eq', value: val }])
                  }}
                >
                  {tx('db.highlight.addCondition', '+ Add condition')}
                </button>
              </div>
            )
          })}
          <button
            type="button"
            className="mn-db-menu-item"
            onClick={() => {
              const firstProp = sortedProps[0]
              if (!firstProp) return
              const val = (firstProp.type === 'select' || firstProp.type === 'status')
                ? (firstProp.options?.[0]?.id ?? '')
                : ''
              const rule: ConditionalRule = {
                id: generateId('cnd'),
                propertyId: firstProp.id,
                op: 'eq',
                value: val,
                combinator: 'and',
                conditions: [{ propertyId: firstProp.id, op: 'eq', value: val }],
                color: 'yellow',
              }
              onUpdateViewConfig({ conditionalRules: [...(config.conditionalRules ?? []), rule] })
            }}
          >
            {tx('db.highlight.add', '+ Add highlight rule')}
          </button>
        </FloatingPopover>
      )}

      {/* Row Templates Popover */}
      {openMenu === 'templates' && (
        <FloatingPopover
          anchorEl={tplBtnRef.current}
          minWidth={210}
          maxWidth={280}
          onClose={() => {
            setHighlightColorRuleId(null)
            setOpenMenu(null)
          }}
        >
          <div className="mn-db-menu-label">{tx('tpl.rowTemplates', 'Row templates')}</div>
          {rowTemplates.length === 0 ? (
            <div style={{ padding: '6px 8px', fontSize: 12, opacity: 0.65 }}>
              {tx('tpl.empty', 'No saved templates yet.')}
            </div>
          ) : rowTemplates.map(tpl => (
            <div key={tpl.id} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button
                type="button"
                className="mn-db-menu-item"
                style={{ flex: 1 }}
                onClick={() => {
                  setOpenMenu(null)
                  void notionApi.applyTemplate({ id: tpl.id, databaseId: schema.id })
                    .then(() => onSearchChange(search))
                }}
              >
                <span>{tpl.icon || '📄'}</span>
                <span>{tpl.title}</span>
              </button>
              <button
                type="button"
                className="mn-db-btn sm icon"
                onClick={() => {
                  void notionApi.deleteTemplate(tpl.id).then(() => {
                    setRowTemplates(prev => prev.filter(item => item.id !== tpl.id))
                  })
                }}
              >
                ×
              </button>
            </div>
          ))}
        </FloatingPopover>
      )}

      {/* Multi-Sort Builder Popover */}
      {openMenu === 'sort' && (
        <DatabaseSortPopover
          anchorEl={sortBtnRef.current}
          config={config}
          sortedProps={sortedProps}
          queryableProps={queryableProps}
          onUpdateViewConfig={onUpdateViewConfig}
          onClose={() => {
            setHighlightColorRuleId(null)
            setOpenMenu(null)
          }}
          t={t}
        />
      )}

      {/* Properties Visibility & Schema Editor Popover */}
      {openMenu === 'props' && (
        <DatabasePropertiesPopover
          anchorEl={propsBtnRef.current}
          activeView={activeView}
          config={config}
          sortedProps={sortedProps}
          visibleIds={visibleIds}
          cardPropIds={cardPropIds}
          groupableProps={groupableProps}
          relationProps={relationProps}
          dateProps={dateProps}
          availableDatabases={availableDatabases}
          propsTab={propsTab}
          editingPropId={editingPropId}
          colorPickerOptId={colorPickerOptId}
          newPropName={newPropName}
          newPropType={newPropType}
          newOptLabel={newOptLabel}
          propNameDrafts={propNameDrafts}
          formulaDrafts={formulaDrafts}
          optionLabelDrafts={optionLabelDrafts}
          targetSchemaCache={targetSchemaCache}
          loadingTargetDbId={loadingTargetDbId}
          aiStatus={aiStatus}
          aiBusyColumnId={aiBusyColumnId}
          onSetPropsTab={setPropsTab}
          onSetEditingPropId={setEditingPropId}
          onSetColorPickerOptId={setColorPickerOptId}
          onSetNewPropName={setNewPropName}
          onSetNewPropType={setNewPropType}
          onSetNewOptLabel={setNewOptLabel}
          onSetPropNameDrafts={setPropNameDrafts}
          onSetFormulaDrafts={setFormulaDrafts}
          onSetOptionLabelDrafts={setOptionLabelDrafts}
          onScheduleDebounced={scheduleDebounced}
          onFlushDebounced={flushDebounced}
          onTogglePropVisibility={togglePropVisibility}
          onToggleCardPropVisibility={toggleCardPropVisibility}
          onMoveProperty={moveProperty}
          onUpdateProperty={updateProperty}
          onDeleteProperty={deleteProperty}
          onAddProperty={handleAddProperty}
          onUpdateOption={updateOption}
          onDeleteOption={deleteOption}
          onAddOptionToProperty={addOptionToProperty}
          onUpdateViewConfig={onUpdateViewConfig}
          onRunAiAutofill={onRunAiAutofill}
          onClose={() => {
            flushAllDebounced()
            setPropNameDrafts({})
            setFormulaDrafts({})
            setOptionLabelDrafts({})
            setOpenMenu(null)
            setColorPickerOptId(null)
          }}
          t={t}
        />
      )}
    </div>
  )
}
