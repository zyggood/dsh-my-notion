/**
 * Unified multi-view database controller supporting BOTH full-page database mode
 * and embedded inline / linked database block mode.
 */
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { CURATED_EMOJIS } from '../constants'
import { notionApi } from '../api'
import { dbApi } from '../db-api'
import { ensureDatabaseStyles } from '../db-styles'
import type {
  ColumnAggregation,
  DatabaseListItem,
  DatabaseRow,
  DatabaseSchema,
  DatabaseViewConfig,
  DatabaseViewSpec,
  DatabaseViewType,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from '../db-types'
import type { TFn } from '../types'
import { DatabaseBoard } from './DatabaseBoard'
import { DatabaseCalendar } from './DatabaseCalendar'
import { DatabaseChart } from './DatabaseChart'
import { DatabaseGallery } from './DatabaseGallery'
import { DatabaseList } from './DatabaseList'
import { DatabaseTable } from './DatabaseTable'
import { DatabaseToolbar } from './DatabaseToolbar'
import { FloatingPopover, generateId } from './PropertyCell'

const PAGE_LIMIT = 100
const SEARCH_DEBOUNCE_MS = 250

export interface DatabaseViewProps {
  databaseId: string
  t: TFn
  embedded?: boolean
  isLinked?: boolean
  initialViewId?: string | null
  availableDatabases?: DatabaseListItem[]
  refreshKey?: number
  className?: string
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
  onOpenDatabasePage?: (pageId: string) => void
  onTitleChange?: (title: string) => void
  onSchemaChange?: (schema: DatabaseSchema) => void
  onAskDshAi?: (schema: DatabaseSchema, rows: DatabaseRow[], totalCount: number) => void
}

export const DatabaseView = memo(function DatabaseView({
  databaseId,
  t,
  embedded = false,
  isLinked = false,
  initialViewId = null,
  availableDatabases: externalDatabases,
  refreshKey = 0,
  className,
  onOpenRow,
  onOpenDatabasePage,
  onTitleChange,
  onSchemaChange,
  onAskDshAi,
}: DatabaseViewProps): JSX.Element {
  ensureDatabaseStyles()

  const [schema, setSchema] = useState<DatabaseSchema | null>(null)
  const [activeViewState, setActiveViewState] = useState<{ dbId: string; viewId: string | null }>({
    dbId: databaseId,
    viewId: initialViewId,
  })
  const activeViewId = activeViewState.dbId === databaseId ? activeViewState.viewId : initialViewId
  const setActiveViewId = useCallback(
    (viewId: string | null) => setActiveViewState({ dbId: databaseId, viewId }),
    [databaseId],
  )
  const [rows, setRows] = useState<DatabaseRow[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [groupCounts, setGroupCounts] = useState<Record<string, number>>({})
  const [relationTargets, setRelationTargets] = useState<Record<string, RelationTargetItem[]>>({})

  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [aiBusyKeys, setAiBusyKeys] = useState<Set<string>>(() => new Set())
  const [aiBusyColumnId, setAiBusyColumnId] = useState<string | null>(null)

  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const [titleDraft, setTitleDraft] = useState('')
  const [descDraft, setDescDraft] = useState('')
  const [iconPickerOpen, setIconPickerOpen] = useState(false)
  const iconBtnRef = useRef<HTMLButtonElement | null>(null)

  const [localDatabases, setLocalDatabases] = useState<DatabaseListItem[]>([])
  const availableDatabases = externalDatabases ?? localDatabases

  const abortRef = useRef<AbortController | null>(null)
  const titleSaveTimerRef = useRef<number | null>(null)
  const descSaveTimerRef = useRef<number | null>(null)
  const propsUpdateSeqRef = useRef(0)
  const rowsRef = useRef<DatabaseRow[]>([])
  rowsRef.current = rows
  const schemaRef = useRef<DatabaseSchema | null>(null)
  schemaRef.current = schema
  const onSchemaChangeRef = useRef(onSchemaChange)
  onSchemaChangeRef.current = onSchemaChange
  const skipNextViewFetchRef = useRef<string | null>(null)

  // Keep activeViewId synced when switching databaseId
  useEffect(() => {
    setActiveViewState({ dbId: databaseId, viewId: initialViewId })
    setSchema(null)
    setRows([])
    setSearchInput('')
    setDebouncedSearch('')
    setError(null)
  }, [databaseId, initialViewId])

  // Debounce search input
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim())
    }, SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  const loadDatabasesList = useCallback(async () => {
    if (externalDatabases) return
    try {
      const list = await dbApi.list()
      setLocalDatabases(list)
    } catch {
      // Non-fatal fallback for relation dropdown
    }
  }, [externalDatabases])

  const fetchData = useCallback(
    async (opts: { viewId?: string | null; offset?: number; append?: boolean; search?: string } = {}) => {
      const { viewId = activeViewId, offset = 0, append = false, search = debouncedSearch } = opts

      if (append) {
        setLoadingMore(true)
      } else {
        abortRef.current?.abort()
        setLoading(prev => prev || !schemaRef.current)
      }

      const controller = new AbortController()
      if (!append) abortRef.current = controller

      try {
        const res = await dbApi.get(
          {
            databaseId,
            viewId: viewId || undefined,
            search: search || undefined,
            offset,
            limit: PAGE_LIMIT,
          },
          controller.signal,
        )
        if (controller.signal.aborted) return

        setSchema(res.database)
        setTitleDraft(res.database.title)
        setDescDraft(res.database.description ?? '')
        onSchemaChangeRef.current?.(res.database)

        const resolvedViewId = res.view?.id ?? res.database.views[0]?.id ?? null
        if (!viewId && resolvedViewId) {
          skipNextViewFetchRef.current = `${databaseId}::${resolvedViewId}::${search}::${refreshKey}`
          setActiveViewId(resolvedViewId)
        }

        if (append) {
          setRows(prev => {
            const seen = new Set(prev.map(r => r.pageId))
            const next = [...prev]
            for (const r of res.rows) {
              if (!seen.has(r.pageId)) {
                seen.add(r.pageId)
                next.push(r)
              }
            }
            return next
          })
        } else {
          setRows(res.rows)
        }

        setTotalCount(res.totalCount)
        setHasMore(res.hasMore)
        if (res.groupCounts) setGroupCounts(res.groupCounts)
        if (res.relationTargets) setRelationTargets(res.relationTargets)
        setError(null)
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : String(err))
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
          setLoadingMore(false)
        }
      }
    },
    [activeViewId, databaseId, debouncedSearch, refreshKey, setActiveViewId],
  )

  // Initial & reactive fetch
  useEffect(() => {
    const fetchKey = `${databaseId}::${activeViewId ?? ''}::${debouncedSearch}::${refreshKey}`
    if (skipNextViewFetchRef.current === fetchKey) {
      skipNextViewFetchRef.current = null
      return
    }
    void fetchData({ viewId: activeViewId, offset: 0, append: false, search: debouncedSearch })
    return () => {
      abortRef.current?.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [databaseId, activeViewId, debouncedSearch, refreshKey])

  // Clean up save timers on unmount
  useEffect(() => () => {
    if (titleSaveTimerRef.current !== null) window.clearTimeout(titleSaveTimerRef.current)
    if (descSaveTimerRef.current !== null) window.clearTimeout(descSaveTimerRef.current)
  }, [])

  const handleTriggerAiAutofillCell = useCallback(async (row: DatabaseRow, property: PropertyDefinition) => {
    const busyKey = `${row.pageId}:${property.id}`
    setAiBusyKeys((prev) => {
      const next = new Set(prev)
      next.add(busyKey)
      return next
    })
    setError(null)
    try {
      const res = await notionApi.runAiAutofill({
        databaseId,
        propertyId: property.id,
        pageIds: [row.pageId],
        onlyEmpty: false,
        overwrite: true,
      })
      if (!res.ok) {
        setError(res.error?.message || t('db.aiAutofill.failed'))
        return
      }
      const item = res.value.results.find(r => r.pageId === row.pageId)
      if (item?.status === 'updated' && item.value !== undefined) {
        setRows(prev => prev.map(r => (
          r.pageId === row.pageId
            ? { ...r, properties: { ...r.properties, [property.id]: item.value } }
            : r
        )))
      } else if (item?.status === 'failed') {
        setError(item.error || t('db.aiAutofill.failed'))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('db.aiAutofill.failed'))
    } finally {
      setAiBusyKeys((prev) => {
        const next = new Set(prev)
        next.delete(busyKey)
        return next
      })
    }
  }, [databaseId, t])

  const handleRunAiAutofillBatch = useCallback(async (propertyId: string, opts: { onlyEmpty: boolean; overwrite: boolean }) => {
    setAiBusyColumnId(propertyId)
    setError(null)
    try {
      const res = await notionApi.runAiAutofill({
        databaseId,
        propertyId,
        onlyEmpty: opts.onlyEmpty,
        overwrite: opts.overwrite,
        maxRows: 100,
      })
      if (!res.ok) {
        setError(res.error?.message || t('db.aiAutofill.failed'))
        return
      }
      const updates = new Map<string, string>()
      for (const item of res.value.results) {
        if (item.status === 'updated' && item.value !== undefined) {
          updates.set(item.pageId, item.value)
        }
      }
      if (updates.size > 0) {
        setRows(prev => prev.map(r => (
          updates.has(r.pageId)
            ? { ...r, properties: { ...r.properties, [propertyId]: updates.get(r.pageId) } }
            : r
        )))
      }
      if (res.value.failed > 0 && res.value.updated === 0) {
        const firstErr = res.value.results.find(r => r.status === 'failed')?.error
        setError(firstErr || t('db.aiAutofill.failed'))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('db.aiAutofill.failed'))
    } finally {
      setAiBusyColumnId(null)
    }
  }, [databaseId, t])

  const activeView: DatabaseViewSpec | null = useMemo(() => {
    if (!schema) return null
    if (activeViewId) {
      const match = schema.views.find(v => v.id === activeViewId)
      if (match) return match
    }
    return schema.views[0] ?? null
  }, [schema, activeViewId])

  const handleLoadMore = useCallback(() => {
    if (loadingMore || !hasMore) return
    void fetchData({
      viewId: activeView?.id ?? activeViewId,
      offset: rowsRef.current.length,
      append: true,
      search: debouncedSearch,
    })
  }, [activeView?.id, activeViewId, debouncedSearch, fetchData, hasMore, loadingMore])

  // ---- Header edits (full-page mode) --------------------------------------
  const handleTitleEdit = (nextTitle: string) => {
    setTitleDraft(nextTitle)
    setSchema(prev => (prev ? { ...prev, title: nextTitle } : prev))
    onTitleChange?.(nextTitle)
    if (titleSaveTimerRef.current !== null) window.clearTimeout(titleSaveTimerRef.current)
    titleSaveTimerRef.current = window.setTimeout(async () => {
      try {
        await dbApi.update({ databaseId, title: nextTitle })
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
      }
    }, 350)
  }

  const handleDescEdit = (nextDesc: string) => {
    setDescDraft(nextDesc)
    setSchema(prev => (prev ? { ...prev, description: nextDesc } : prev))
    if (descSaveTimerRef.current !== null) window.clearTimeout(descSaveTimerRef.current)
    descSaveTimerRef.current = window.setTimeout(async () => {
      try {
        await dbApi.update({ databaseId, description: nextDesc })
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
      }
    }, 400)
  }

  const handleIconPick = async (icon: string | null) => {
    setIconPickerOpen(false)
    if (!schema) return
    const prevIcon = schema.icon
    setSchema({ ...schema, icon })
    try {
      await dbApi.update({ databaseId, icon })
    } catch (err) {
      setSchema(prev => (prev ? { ...prev, icon: prevIcon } : prev))
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  // ---- View CRUD & config updates -----------------------------------------
  const handleCreateView = async (type: DatabaseViewType, name?: string) => {
    if (!schema) return
    try {
      const created = await dbApi.createView({
        databaseId,
        type,
        name,
        isLinked,
        config: activeView ? { visiblePropertyIds: activeView.config.visiblePropertyIds } : undefined,
      })
      setSchema(prev => (prev ? { ...prev, views: [...prev.views, created] } : prev))
      setActiveViewId(created.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  const handleRenameView = async (viewId: string, name: string) => {
    if (!schema) return
    const prevViews = schema.views
    setSchema({
      ...schema,
      views: schema.views.map(v => (v.id === viewId ? { ...v, name } : v)),
    })
    try {
      await dbApi.updateView({ viewId, name })
    } catch (err) {
      setSchema(prev => (prev ? { ...prev, views: prevViews } : prev))
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  const handleDeleteView = async (viewId: string) => {
    if (!schema || schema.views.length <= 1) return
    const prevViews = schema.views
    const remaining = prevViews.filter(v => v.id !== viewId)
    setSchema({ ...schema, views: remaining })
    if (activeViewId === viewId) {
      setActiveViewId(remaining[0]?.id ?? null)
    }
    try {
      await dbApi.deleteView(viewId)
    } catch (err) {
      setSchema(prev => (prev ? { ...prev, views: prevViews } : prev))
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  const handleUpdateViewConfig = useCallback(
    async (patch: Partial<DatabaseViewConfig>) => {
      if (!schema || !activeView) return
      const prevView = activeView
      const nextConfig: DatabaseViewConfig = { ...activeView.config, ...patch }
      const nextView: DatabaseViewSpec = { ...activeView, config: nextConfig }
      setSchema(prev =>
        prev
          ? { ...prev, views: prev.views.map(v => (v.id === activeView.id ? nextView : v)) }
          : prev,
      )
      try {
        const updated = await dbApi.updateView({ viewId: activeView.id, config: patch })
        setSchema(prev =>
          prev
            ? { ...prev, views: prev.views.map(v => (v.id === activeView.id ? updated : v)) }
            : prev,
        )
        const needsRefetch =
          'filters' in patch ||
          'filterCombinator' in patch ||
          'sorts' in patch ||
          'groupByPropertyId' in patch
        if (needsRefetch) {
          void fetchData({ viewId: activeView.id, offset: 0, append: false, search: debouncedSearch })
        }
      } catch (err) {
        setSchema(prev =>
          prev
            ? { ...prev, views: prev.views.map(v => (v.id === prevView.id ? prevView : v)) }
            : prev,
        )
        setError(err instanceof Error ? err.message : String(err))
      }
    },
    [activeView, debouncedSearch, fetchData, schema],
  )

  const handleSortColumn = useCallback(
    (propertyId: string) => {
      if (!activeView) return
      const prop = schema?.properties.find(p => p.id === propertyId)
      if (prop?.type === 'formula' || prop?.type === 'rollup') return
      const existing = activeView.config.sorts ?? []
      const first = existing[0]
      if (!first || first.propertyId !== propertyId) {
        void handleUpdateViewConfig({ sorts: [{ propertyId, direction: 'asc' }] })
      } else if (first.direction === 'asc') {
        void handleUpdateViewConfig({ sorts: [{ propertyId, direction: 'desc' }] })
      } else {
        void handleUpdateViewConfig({ sorts: [] })
      }
    },
    [activeView, handleUpdateViewConfig, schema?.properties],
  )

  const handleResizeColumn = useCallback(
    (propertyId: string, width: number) => {
      if (!activeView) return
      const nextWidths = { ...(activeView.config.columnWidths ?? {}), [propertyId]: width }
      void handleUpdateViewConfig({ columnWidths: nextWidths })
    },
    [activeView, handleUpdateViewConfig],
  )

  const handleChangeAggregation = useCallback(
    (propertyId: string, aggregation: ColumnAggregation) => {
      if (!activeView) return
      const nextAggregations = { ...(activeView.config.columnAggregations ?? {}) }
      if (aggregation === 'none') delete nextAggregations[propertyId]
      else nextAggregations[propertyId] = aggregation
      void handleUpdateViewConfig({ columnAggregations: nextAggregations })
    },
    [activeView, handleUpdateViewConfig],
  )

  // ---- Schema updates & quick option creation -----------------------------
  const handleUpdateProperties = useCallback(
    async (nextProperties: PropertyDefinition[]) => {
      if (!schema) return
      const seq = ++propsUpdateSeqRef.current
      const prevSchema = schema
      const nextSchema = { ...schema, properties: nextProperties }
      setSchema(nextSchema)
      onSchemaChange?.(nextSchema)
      try {
        const updated = await dbApi.update({ databaseId, properties: nextProperties })
        if (seq !== propsUpdateSeqRef.current) return
        setSchema(updated)
        onSchemaChange?.(updated)
        const hasComputedOrCountChanged =
          prevSchema.properties.length !== updated.properties.length ||
          prevSchema.properties.some(p => p.type === 'formula' || p.type === 'rollup') ||
          updated.properties.some(p => p.type === 'formula' || p.type === 'rollup')
        if (hasComputedOrCountChanged) {
          void fetchData({
            viewId: activeView?.id ?? activeViewId,
            offset: 0,
            append: false,
            search: debouncedSearch,
          })
        }
      } catch (err) {
        if (seq !== propsUpdateSeqRef.current) return
        setSchema(prevSchema)
        onSchemaChange?.(prevSchema)
        setError(err instanceof Error ? err.message : String(err))
      }
    },
    [activeView?.id, activeViewId, databaseId, debouncedSearch, fetchData, onSchemaChange, schema],
  )

  const handleCreateOption = useCallback(
    async (propertyId: string, label: string, color: OptionColor): Promise<PropertyOption | null> => {
      if (!schema) return null
      const prop = schema.properties.find(p => p.id === propertyId)
      if (!prop) return null
      const opt: PropertyOption = { id: generateId('opt'), label, color }
      const nextProps = schema.properties.map(p => {
        if (p.id !== propertyId) return p
        const next: PropertyDefinition = {
          ...p,
          options: [...(p.options ?? []), opt],
        }
        if (p.type === 'status' && p.statusGroups && p.statusGroups.length > 0) {
          next.statusGroups = p.statusGroups.map((g, i) =>
            i === 0 ? { ...g, optionIds: [...g.optionIds, opt.id] } : g,
          )
        }
        return next
      })
      const prevSchema = schema
      setSchema({ ...schema, properties: nextProps })
      try {
        const updated = await dbApi.update({ databaseId, properties: nextProps })
        setSchema(updated)
        onSchemaChange?.(updated)
        return opt
      } catch (err) {
        setSchema(prevSchema)
        setError(err instanceof Error ? err.message : String(err))
        return null
      }
    },
    [databaseId, onSchemaChange, schema],
  )

  const handleAddStatusProperty = useCallback(async () => {
    if (!schema) return
    const optTodo: PropertyOption = { id: generateId('opt'), label: t('db.toolbar.statusNotStarted'), color: 'gray' }
    const optProg: PropertyOption = { id: generateId('opt'), label: t('db.toolbar.statusInProgress'), color: 'blue' }
    const optDone: PropertyOption = { id: generateId('opt'), label: t('db.toolbar.statusDone'), color: 'green' }
    const statusProp: PropertyDefinition = {
      id: generateId('prop'),
      name: t('db.board.statusPropName'),
      type: 'status',
      sortOrder: schema.properties.length,
      options: [optTodo, optProg, optDone],
      statusGroups: [
        { id: 'todo', label: t('db.toolbar.statusGroupTodo'), optionIds: [optTodo.id] },
        { id: 'in_progress', label: t('db.toolbar.statusGroupInProgress'), optionIds: [optProg.id] },
        { id: 'complete', label: t('db.toolbar.statusGroupComplete'), optionIds: [optDone.id] },
      ],
      width: 148,
    }
    await handleUpdateProperties([...schema.properties, statusProp])
    void handleUpdateViewConfig({ groupByPropertyId: statusProp.id })
  }, [handleUpdateProperties, handleUpdateViewConfig, schema, t])

  // ---- Row CRUD & optimistic edits ----------------------------------------
  const handleUpdateCell = useCallback(
    async (row: DatabaseRow, property: PropertyDefinition, nextValue: unknown) => {
      const prevRows = rowsRef.current
      const prevGroupCounts = groupCounts

      // Optimistically apply update
      setRows(prev =>
        prev.map(r => {
          if (r.pageId !== row.pageId) return r
          const updatedProps = { ...r.properties, [property.id]: nextValue }
          return {
            ...r,
            title: property.type === 'title' ? String(nextValue ?? '') : r.title,
            properties: updatedProps,
            updatedAt: Date.now(),
          }
        }),
      )

      try {
        const updatedRow = await dbApi.updateRowProps({
          pageId: row.pageId,
          properties: { [property.id]: nextValue },
        })
        if (updatedRow) {
          setRows(prev => prev.map(r => (r.pageId === row.pageId ? { ...r, ...updatedRow } : r)))
        }
        if (property.type === 'relation') {
          void fetchData({
            viewId: activeView?.id ?? activeViewId,
            offset: 0,
            append: false,
            search: debouncedSearch,
          })
        }
      } catch (err) {
        // Rollback on failure
        setRows(prevRows)
        setGroupCounts(prevGroupCounts)
        setError(err instanceof Error ? err.message : String(err))
      }
    },
    [activeView?.id, activeViewId, debouncedSearch, fetchData, groupCounts],
  )

  const handleCreateRow = useCallback(
    async (initialProps?: Record<string, unknown>) => {
      if (!schema) return
      try {
        const created = await dbApi.createRow({
          databaseId,
          title: '',
          properties: initialProps,
        })
        setRows(prev => [...prev, created])
        setTotalCount(prev => prev + 1)

        // Update optimistic groupCounts if created in a group
        if (initialProps && activeView?.config?.groupByPropertyId) {
          const rawGroup = initialProps[activeView.config.groupByPropertyId]
          const gKey = rawGroup ? String(rawGroup) : ''
          setGroupCounts(prev => ({ ...prev, [gKey]: (prev[gKey] ?? 0) + 1 }))
        }

        // In full-page mode open side peek for quick entry if created empty via toolbar
        if (!initialProps) {
          onOpenRow(created.pageId, 'peek')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
      }
    },
    [activeView?.config?.groupByPropertyId, databaseId, onOpenRow, schema],
  )

  const handleCreateRowInGroup = useCallback(
    (groupPropertyId: string, groupValue: string | null) => {
      void handleCreateRow({ [groupPropertyId]: groupValue })
    },
    [handleCreateRow],
  )

  // ---- Calendar view callbacks --------------------------------------------
  const handleCalendarCreateRow = useCallback(
    async (initialProps: Record<string, unknown>) => {
      try {
        await dbApi.createRow({ databaseId, title: '', properties: initialProps })
        await fetchData({
          viewId: activeView?.id ?? activeViewId,
          offset: 0,
          append: false,
          search: debouncedSearch,
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
      }
    },
    [activeView?.id, activeViewId, databaseId, debouncedSearch, fetchData],
  )

  const handleCalendarUpdateRowProps = useCallback(
    async (pageId: string, props: Record<string, unknown>) => {
      const prevRows = rowsRef.current
      setRows(prev =>
        prev.map(r =>
          r.pageId === pageId
            ? {
                ...r,
                properties: { ...r.properties, ...props },
                updatedAt: Date.now(),
              }
            : r,
        ),
      )
      try {
        await dbApi.updateRowProps({ pageId, properties: props })
        const hasComputed = schema?.properties.some(
          p => p.type === 'formula' || p.type === 'rollup',
        )
        if (hasComputed) {
          void fetchData({
            viewId: activeView?.id ?? activeViewId,
            offset: 0,
            append: false,
            search: debouncedSearch,
          })
        }
      } catch (err) {
        setRows(prevRows)
        setError(err instanceof Error ? err.message : String(err))
      }
    },
    [activeView?.id, activeViewId, debouncedSearch, fetchData, schema],
  )

  const handleMoveCard = useCallback(
    async (
      pageId: string,
      payload: {
        beforePageId?: string | null
        afterPageId?: string | null
        groupPropertyId?: string | null
        groupValue?: unknown
      },
    ) => {
      const prevRows = rowsRef.current
      const prevCounts = groupCounts
      const moving = prevRows.find(r => r.pageId === pageId)
      if (!moving) return

      const grpPropId = payload.groupPropertyId
      const oldGroupVal = grpPropId ? (moving.properties[grpPropId] ?? null) : null
      const newGroupVal = grpPropId ? (payload.groupValue ?? null) : null

      // Optimistically update group property + local order
      const updatedMoving: DatabaseRow = {
        ...moving,
        properties: grpPropId
          ? { ...moving.properties, [grpPropId]: payload.groupValue ?? null }
          : moving.properties,
      }
      const without = prevRows.filter(r => r.pageId !== pageId)
      let insertIdx = without.length
      if (payload.beforePageId) {
        const idx = without.findIndex(r => r.pageId === payload.beforePageId)
        if (idx >= 0) insertIdx = idx
      } else if (payload.afterPageId) {
        const idx = without.findIndex(r => r.pageId === payload.afterPageId)
        if (idx >= 0) insertIdx = idx + 1
      }
      const nextRows = [...without]
      nextRows.splice(insertIdx, 0, updatedMoving)
      setRows(nextRows)

      if (grpPropId && oldGroupVal !== newGroupVal) {
        const oldKey = oldGroupVal ? String(oldGroupVal) : ''
        const newKey = newGroupVal ? String(newGroupVal) : ''
        setGroupCounts(prev => ({
          ...prev,
          [oldKey]: Math.max(0, (prev[oldKey] ?? 1) - 1),
          [newKey]: (prev[newKey] ?? 0) + 1,
        }))
      }

      try {
        const updatedRow = await dbApi.reorderRow({
          databaseId,
          pageId,
          beforePageId: payload.beforePageId ?? null,
          afterPageId: payload.afterPageId ?? null,
          groupPropertyId: payload.groupPropertyId ?? null,
          groupValue: payload.groupValue,
        })
        if (updatedRow) {
          setRows(prev => prev.map(r => (r.pageId === pageId ? { ...r, ...updatedRow } : r)))
        }
      } catch (err) {
        setRows(prevRows)
        setGroupCounts(prevCounts)
        setError(err instanceof Error ? err.message : String(err))
      }
    },
    [databaseId, groupCounts],
  )

  const rootClass = [
    'mn-db-root',
    embedded ? 'embedded' : 'fullpage',
    className || '',
  ]
    .filter(Boolean)
    .join(' ')

  if (loading && !schema) {
    return (
      <div className={rootClass}>
        <div className="mn-db-loading">{t('db.loading')}</div>
      </div>
    )
  }

  if (!schema) {
    return (
      <div className={rootClass}>
        <div className="mn-db-empty">
          <div>{error || t('db.loadError')}</div>
          <button
            type="button"
            className="mn-db-btn outline sm"
            onClick={() => void fetchData({ viewId: activeViewId, offset: 0, append: false })}
          >
            {t('shell.retry')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={rootClass}>
      {/* Header */}
      {embedded ? (
        <div className="mn-db-embed-head">
          <div className="mn-db-embed-title-group">
            <span>{schema.icon || '🗂️'}</span>
            <span className="mn-db-embed-title">{schema.title || t('db.untitled')}</span>
            {isLinked && <span className="mn-db-linked-badge">{t('db.linked')}</span>}
          </div>
          <div className="mn-db-embed-actions">
            {onAskDshAi && (
              <button
                type="button"
                className="mn-db-btn sm"
                title={t('ai.askDshTooltip')}
                onClick={() => onAskDshAi(schema, rows, totalCount)}
              >
                ✦ {t('ai.askDsh')}
              </button>
            )}
            {onOpenDatabasePage && (
              <button
                type="button"
                className="mn-db-btn sm"
                title={t('db.openAsFullPage')}
                onClick={() => onOpenDatabasePage(schema.pageId)}
              >
                ⤢ {t('db.open')}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mn-db-header">
          <div className="mn-db-header-row">
            <button
              ref={iconBtnRef}
              type="button"
              className="mn-db-icon-btn"
              title={t('page.changeIcon')}
              onClick={() => setIconPickerOpen(v => !v)}
            >
              {schema.icon || '🗂️'}
            </button>
            <input
              type="text"
              className="mn-db-title-input"
              placeholder={t('db.untitled')}
              value={titleDraft}
              onChange={(e) => handleTitleEdit(e.target.value)}
            />
            {onAskDshAi && (
              <button
                type="button"
                className="mn-db-btn sm outline"
                style={{ marginLeft: 'auto', flexShrink: 0 }}
                title={t('ai.askDshTooltip')}
                onClick={() => onAskDshAi(schema, rows, totalCount)}
              >
                ✦ {t('ai.askDsh')}
              </button>
            )}
          </div>
          <input
            type="text"
            className="mn-db-desc-input"
            placeholder={t('db.descPlaceholder')}
            value={descDraft}
            onChange={(e) => handleDescEdit(e.target.value)}
          />
          {iconPickerOpen && (
            <FloatingPopover
              anchorEl={iconBtnRef.current}
              minWidth={260}
              maxWidth={290}
              onClose={() => setIconPickerOpen(false)}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 2 }}>
                {CURATED_EMOJIS.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    className="mn-db-btn icon"
                    style={{ fontSize: 18, width: 30, height: 30 }}
                    onClick={() => void handleIconPick(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              {schema.icon && (
                <>
                  <div className="mn-db-menu-sep" />
                  <button
                    type="button"
                    className="mn-db-menu-item"
                    onClick={() => void handleIconPick(null)}
                  >
                    {t('page.removeIcon')}
                  </button>
                </>
              )}
            </FloatingPopover>
          )}
        </div>
      )}

      {/* Error banner */}
      {error && (
        <div className="mn-db-error-banner">
          <span>{error}</span>
          <button
            type="button"
            className="mn-db-btn sm icon"
            style={{ color: 'inherit' }}
            onClick={() => setError(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* Toolbar */}
      <DatabaseToolbar
        schema={schema}
        activeView={activeView}
        search={searchInput}
        availableDatabases={availableDatabases}
        onSearchChange={setSearchInput}
        onSelectView={setActiveViewId}
        onCreateView={handleCreateView}
        onRenameView={handleRenameView}
        onDeleteView={handleDeleteView}
        onUpdateViewConfig={handleUpdateViewConfig}
        onUpdateProperties={handleUpdateProperties}
        onCreateRow={() => void handleCreateRow()}
        onOpenDatabasesPicker={() => void loadDatabasesList()}
        aiBusyColumnId={aiBusyColumnId}
        onRunAiAutofill={(propId, opts) => void handleRunAiAutofillBatch(propId, opts)}
        t={t}
      />

      {/* Active View Body */}
      <div className="mn-db-content">
        {activeView?.type === 'board' ? (
          <DatabaseBoard
            schema={schema}
            view={activeView}
            rows={rows}
            totalCount={totalCount}
            hasMore={hasMore}
            loadingMore={loadingMore}
            groupCounts={groupCounts}
            relationTargets={relationTargets}
            onLoadMore={handleLoadMore}
            onMoveCard={handleMoveCard}
            onCreateRowInGroup={handleCreateRowInGroup}
            onUpdateCell={handleUpdateCell}
            onCreateOption={handleCreateOption}
            onOpenRow={onOpenRow}
            onAddStatusProperty={() => void handleAddStatusProperty()}
            t={t}
          />
        ) : activeView?.type === 'gallery' ? (
          <DatabaseGallery
            schema={schema}
            view={activeView}
            rows={rows}
            totalCount={totalCount}
            hasMore={hasMore}
            loadingMore={loadingMore}
            relationTargets={relationTargets}
            onLoadMore={handleLoadMore}
            onUpdateCell={handleUpdateCell}
            onCreateOption={handleCreateOption}
            onOpenRow={onOpenRow}
            onCreateRow={() => void handleCreateRow()}
            t={t}
          />
        ) : activeView?.type === 'list' ? (
          <DatabaseList
            schema={schema}
            view={activeView}
            rows={rows}
            totalCount={totalCount}
            hasMore={hasMore}
            loadingMore={loadingMore}
            relationTargets={relationTargets}
            onLoadMore={handleLoadMore}
            onUpdateCell={handleUpdateCell}
            onCreateOption={handleCreateOption}
            onOpenRow={onOpenRow}
            onCreateRow={() => void handleCreateRow()}
            t={t}
          />
        ) : activeView?.type === 'calendar' ? (
          <DatabaseCalendar
            database={schema}
            view={activeView}
            rows={rows}
            t={t}
            onOpenRow={(pageId) => onOpenRow(pageId, 'peek')}
            onCreateRow={handleCalendarCreateRow}
            onUpdateRowProps={handleCalendarUpdateRowProps}
            onUpdateViewConfig={handleUpdateViewConfig}
          />
        ) : activeView?.type === 'chart' ? (
          <DatabaseChart
            schema={schema}
            rows={rows}
            config={activeView.config}
            t={t}
            onUpdateConfig={handleUpdateViewConfig}
            onOpenRow={onOpenRow}
          />
        ) : (
          <DatabaseTable
            schema={schema}
            view={activeView}
            rows={rows}
            totalCount={totalCount}
            hasMore={hasMore}
            loadingMore={loadingMore}
            relationTargets={relationTargets}
            onLoadMore={handleLoadMore}
            onUpdateCell={handleUpdateCell}
            onCreateOption={handleCreateOption}
            onOpenRow={onOpenRow}
            onCreateRow={() => void handleCreateRow()}
            onSortColumn={handleSortColumn}
            onResizeColumn={handleResizeColumn}
            onChangeAggregation={handleChangeAggregation}
            onTriggerAiAutofill={(row, prop) => void handleTriggerAiAutofillCell(row, prop)}
            onRunAiAutofillBatch={(propId, opts) => void handleRunAiAutofillBatch(propId, opts)}
            aiBusyKeys={aiBusyKeys}
            aiBusyColumnId={aiBusyColumnId}
            t={t}
          />
        )}
      </div>
    </div>
  )
})
