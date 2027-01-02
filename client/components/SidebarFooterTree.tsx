/**
 * Collapsible `My Notion` space & nested page tree mounted in DSH's left
 * sidebar footer (`sidebar.footer.action` slot, directly above Settings).
 *
 * Lives inside `lib/editor-chunk.js` (lazy-loaded on first expand or when
 * `replace` mode is active with My Notion open). Mirrors the internal Sidebar
 * drawer's capabilities: space CRUD (`SpaceModal`), right-click & `⋯` context
 * menus on spaces, pages, and favorites, drag-and-drop reorder/reparent/
 * cross-space moves, and bidirectional sync with `Workspace`.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import type { FooterTreeProps, FooterTreeSnapshot, PageMeta, SidebarMode, SpaceItem, WorkspaceEntry } from '../types'
import { SpaceModal, type SpaceModalSubmitData } from './SpaceModal'

type DropZone = 'before' | 'into' | 'after'
type ContextMenuState =
  | { kind: 'page'; page: PageMeta; x: number; y: number }
  | { kind: 'space'; space: SpaceItem; x: number; y: number }
type TemplateMenuState = { spaceId: string; parentId: string | null; x: number; y: number }

function Ico({ size = 14, d, w = 1.45, children }: { size?: number; d?: string; w?: number; children?: JSX.Element }): JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d ? <path d={d} /> : children}
    </svg>
  )
}

function TriangleIcon({ open }: { open: boolean }): JSX.Element {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" className={`mn-ft-arrow${open ? ' open' : ''}`} aria-hidden="true">
      <path d="M2 1.2L6.6 4 2 6.8z" fill="currentColor" />
    </svg>
  )
}

const FolderIcon = ({ open }: { open: boolean }) => (
  <Ico d={open ? 'M2 4.5V12a1 1 0 0 0 1 1h10l1.2-5H4.2L3 12M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1V8' : 'M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z'} w={1.4} />
)

const TrashIcon = ({ size = 14 }: { size?: number }) => (
  <Ico size={size} d="M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2" />
)

const DataIcon = () => (
  <Ico w={1.4}><>
    <ellipse cx="8" cy="4" rx="5" ry="2" />
    <path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" />
  </></Ico>
)

const PageGlyph = ({ page }: { page: PageMeta }) => page.icon
  ? <span>{page.icon}</span>
  : page.kind === 'folder'
    ? <FolderIcon open={false} />
    : <Ico w={1.35} d={page.kind === 'database' ? 'M2.5 3.5h11v9h-11zM2.5 6.8h11M6.3 6.8v5.7' : 'M4 2.5h5.5L12.5 5.5v8h-8.5zM6 8h4.5M6 10.5h3'} />

async function postJson(path: string, body: unknown): Promise<any> {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
  const json = await res.json().catch(() => null)
  if (!res.ok || !json?.ok) throw new Error(json?.error?.message || `HTTP ${res.status}`)
  return json.value
}

interface FooterTreeState {
  loaded: boolean
  loading: boolean
  error: string | null
  spaces: SpaceItem[]
  pages: PageMeta[]
  workspaces: WorkspaceEntry[]
  selectedPageId: string | null
  activeSpaceId: string | null
}

export interface FooterTreeStore {
  getSnapshot(): FooterTreeState
  subscribe(listener: () => void): () => void
  refresh(): Promise<void>
  applySync(snapshot: FooterTreeSnapshot): void
  createPage(spaceId: string, parentId: string | null): Promise<string | null>
  createDatabase(spaceId: string, parentId: string | null, template: 'blank' | 'tasks' | 'notes'): Promise<string | null>
  trashPage(pageId: string): Promise<string[]>
  createSpace(data: SpaceModalSubmitData): Promise<SpaceItem | null>
  updateSpace(id: string, data: SpaceModalSubmitData): Promise<SpaceItem | null>
  rescanLocalSpace(spaceId: string): Promise<boolean>
  deleteSpace(id: string): Promise<boolean>
  toggleFavorite(page: PageMeta): Promise<boolean>
  duplicatePage(source: PageMeta, untitledLabel: string): Promise<string | null>
  movePage(id: string, targetSpaceId: string, targetParentId: string | null, sortOrder?: number): Promise<boolean>
}

export function createFooterTreeStore(): FooterTreeStore {
  let state: FooterTreeState = {
    loaded: false,
    loading: false,
    error: null,
    spaces: [],
    pages: [],
    workspaces: [],
    selectedPageId: null,
    activeSpaceId: null,
  }
  const listeners = new Set<() => void>()

  const emit = (next: Partial<FooterTreeState>) => {
    state = { ...state, ...next }
    for (const fn of listeners) fn()
  }

  return {
    getSnapshot() {
      return state
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    async refresh() {
      if (state.loading) return
      emit({ loading: true, error: null })
      try {
        const val = await postJson('/api/dsh-my-notion/bootstrap', {})
        emit({
          loaded: true,
          loading: false,
          error: null,
          spaces: Array.isArray(val?.spaces) ? val.spaces : [],
          pages: Array.isArray(val?.pages) ? val.pages : [],
          workspaces: Array.isArray(val?.workspaces) ? val.workspaces : [],
        })
      } catch (err) {
        emit({
          loading: false,
          error: err instanceof Error ? err.message : String(err),
        })
      }
    },
    applySync(snapshot) {
      emit({
        loaded: true,
        loading: false,
        error: null,
        spaces: snapshot.spaces,
        pages: snapshot.pages,
        selectedPageId: snapshot.selectedPageId,
        activeSpaceId: snapshot.activeSpaceId,
      })
    },
    async createPage(spaceId, parentId) {
      try {
        const page = (await postJson('/api/dsh-my-notion/pages/create', { spaceId, parentId, title: '' }))?.page as PageMeta | undefined
        if (!page) return null
        emit({
          loaded: true,
          pages: state.pages.some(p => p.id === page.id) ? state.pages : [...state.pages, page],
          selectedPageId: page.id,
          activeSpaceId: page.spaceId,
        })
        return page.id
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return null
      }
    },
    async createDatabase(spaceId, parentId, template) {
      try {
        const page = (await postJson('/api/dsh-my-notion/databases/create', { spaceId, parentId, template }))?.page as PageMeta | undefined
        if (!page) return null
        emit({
          loaded: true,
          pages: state.pages.some(p => p.id === page.id) ? state.pages.map(p => (p.id === page.id ? page : p)) : [...state.pages, page],
          selectedPageId: page.id,
          activeSpaceId: page.spaceId,
        })
        return page.id
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return null
      }
    },
    async trashPage(pageId) {
      try {
        const val = await postJson('/api/dsh-my-notion/pages/trash', { id: pageId })
        const trashedIds = Array.isArray(val?.trashedIds) ? val.trashedIds as string[] : [pageId]
        const removed = new Set(trashedIds)
        emit({
          pages: state.pages.filter(p => !removed.has(p.id)),
          selectedPageId: state.selectedPageId && removed.has(state.selectedPageId) ? null : state.selectedPageId,
        })
        return trashedIds
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return []
      }
    },
    async createSpace(data) {
      try {
        const created = await postJson('/api/dsh-my-notion/spaces/create', data) as SpaceItem | null
        if (!created?.id) return null
        emit({
          loaded: true,
          error: null,
          spaces: state.spaces.some(s => s.id === created.id) ? state.spaces : [...state.spaces, created],
          activeSpaceId: created.id,
        })
        if (created.storageKind === 'local_markdown') {
          try {
            const scanned = await postJson('/api/dsh-my-notion/local/rescan', { spaceId: created.id })
            if (Array.isArray(scanned?.pages)) {
              emit({
                pages: [...state.pages.filter(p => p.spaceId !== created.id), ...scanned.pages],
              })
            }
          } catch {
            // Non-fatal; bootstrap/focus will rescan.
          }
        }
        return created
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return null
      }
    },
    async updateSpace(id, data) {
      try {
        const updated = await postJson('/api/dsh-my-notion/spaces/update', { id, ...data }) as SpaceItem | null
        if (!updated?.id) return null
        emit({
          error: null,
          spaces: state.spaces.map(s => (s.id === updated.id ? updated : s)),
        })
        return updated
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return null
      }
    },
    async rescanLocalSpace(spaceId) {
      try {
        const val = await postJson('/api/dsh-my-notion/local/rescan', { spaceId })
        if (val?.space) {
          emit({
            spaces: state.spaces.map(s => (s.id === spaceId ? { ...s, ...val.space } : s)),
            pages: [...state.pages.filter(p => p.spaceId !== spaceId), ...(Array.isArray(val.pages) ? val.pages : [])],
          })
        }
        return true
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return false
      }
    },
    async deleteSpace(id) {
      try {
        await postJson('/api/dsh-my-notion/spaces/delete', { id })
        const nextSpaces = state.spaces.filter(s => s.id !== id)
        const nextPages = state.pages.filter(p => p.spaceId !== id)
        const selectedGone = state.selectedPageId ? !nextPages.some(p => p.id === state.selectedPageId) : false
        emit({
          error: null,
          spaces: nextSpaces,
          pages: nextPages,
          selectedPageId: selectedGone ? null : state.selectedPageId,
          activeSpaceId: state.activeSpaceId === id ? (nextSpaces[0]?.id ?? null) : state.activeSpaceId,
        })
        return true
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return false
      }
    },
    async toggleFavorite(page) {
      try {
        const val = await postJson('/api/dsh-my-notion/pages/save', { id: page.id, isFavorite: !page.isFavorite })
        const savedPage = val?.page as PageMeta | undefined
        if (!savedPage) return false
        emit({
          error: null,
          pages: state.pages.map(p => (p.id === savedPage.id ? savedPage : p)),
        })
        return true
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return false
      }
    },
    async duplicatePage(source, untitledLabel) {
      try {
        const orig = await postJson('/api/dsh-my-notion/pages/get', { id: source.id })
        const createdVal = await postJson('/api/dsh-my-notion/pages/create', {
          spaceId: source.spaceId,
          parentId: source.parentId,
          title: `${source.title || untitledLabel} (copy)`,
          icon: source.icon,
          cover: source.cover,
          contentJson: orig?.page?.contentJson,
        })
        const created = createdVal?.page as PageMeta | undefined
        if (!created) return null
        emit({
          loaded: true,
          error: null,
          pages: [...state.pages, created],
          selectedPageId: created.id,
          activeSpaceId: created.spaceId,
        })
        return created.id
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return null
      }
    },
    async movePage(id, targetSpaceId, targetParentId, sortOrder) {
      try {
        await postJson('/api/dsh-my-notion/pages/move', { id, targetSpaceId, targetParentId, sortOrder })
        const val = await postJson('/api/dsh-my-notion/bootstrap', {})
        emit({
          loaded: true,
          error: null,
          spaces: Array.isArray(val?.spaces) ? val.spaces : state.spaces,
          pages: Array.isArray(val?.pages) ? val.pages : state.pages,
          workspaces: Array.isArray(val?.workspaces) ? val.workspaces : state.workspaces,
        })
        return true
      } catch (err) {
        emit({ error: err instanceof Error ? err.message : String(err) })
        return false
      }
    },
  }
}

const sharedFooterTreeStore = createFooterTreeStore()

export function SidebarFooterTree(props: FooterTreeProps): JSX.Element | null {
  const {
    wide = true, t, editorT, sidebarMode, expanded, onExpandedChange,
    getPanelActive, subscribePanelActive, getTreeSync, subscribeTreeSync,
    initialCreatePos, onConsumeInitialCreatePos,
    onSelectPage, onOpenSearch, onOpenPanel, onOpenPortability, onOpenTrash,
    onPagesTrashed, onTreeMutated,
  } = props
  const store = sharedFooterTreeStore
  const [mode, setMode] = useState<SidebarMode>(() => sidebarMode.get())
  const [panelActive, setPanelActive] = useState<boolean>(() => getPanelActive())
  const [snap, setSnap] = useState<FooterTreeState>(() => store.getSnapshot())
  const [expandedSpaces, setExpandedSpaces] = useState<Set<string>>(() => new Set())
  const [expandedPages, setExpandedPages] = useState<Set<string>>(() => new Set())
  const [creating, setCreating] = useState(false)
  const [createMenu, setCreateMenu] = useState<{ spaceId?: string; top: number; left: number } | null>(() => (
    initialCreatePos ? { ...initialCreatePos } : null
  ))
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null)
  const [templateMenu, setTemplateMenu] = useState<TemplateMenuState | null>(null)
  const [spaceModal, setSpaceModal] = useState<{ mode: 'create' | 'edit'; space?: SpaceItem } | null>(null)
  const [draggedPageId, setDraggedPageId] = useState<string | null>(null)
  const [dropTarget, setDropTarget] = useState<{ kind: 'page'; id: string; zone: DropZone } | { kind: 'space'; id: string } | null>(null)

  const bodyRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const ctxMenuRef = useRef<HTMLDivElement | null>(null)
  const tplMenuRef = useRef<HTMLDivElement | null>(null)

  const isReplaceSetting = mode === 'replace'
  const replacing = panelActive && isReplaceSetting
  const effectiveExpanded = replacing || expanded

  useEffect(() => sidebarMode.subscribe(() => setMode(sidebarMode.get())), [sidebarMode])
  useEffect(() => subscribePanelActive(() => setPanelActive(getPanelActive())), [subscribePanelActive, getPanelActive])
  useEffect(() => {
    const initial = getTreeSync()
    if (initial) store.applySync(initial)
    return subscribeTreeSync(() => {
      const next = getTreeSync()
      if (next) store.applySync(next)
    })
  }, [getTreeSync, subscribeTreeSync, store])
  useEffect(() => {
    if (initialCreatePos) {
      setCreateMenu({ ...initialCreatePos })
      onConsumeInitialCreatePos?.()
    }
  }, [initialCreatePos, onConsumeInitialCreatePos])

  useEffect(() => {
    if (!createMenu && !contextMenu && !templateMenu) return
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null
      if (createMenu && menuRef.current?.contains(target)) return
      if (contextMenu && ctxMenuRef.current?.contains(target)) return
      if (templateMenu && tplMenuRef.current?.contains(target)) return
      setCreateMenu(null)
      setContextMenu(null)
      setTemplateMenu(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCreateMenu(null)
        setContextMenu(null)
        setTemplateMenu(null)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [createMenu, contextMenu, templateMenu])

  useEffect(() => store.subscribe(() => setSnap(store.getSnapshot())), [store])

  // Lazy-fetch bootstrap only on first expand.
  useEffect(() => {
    if (effectiveExpanded && !snap.loaded && !snap.loading && !snap.error) {
      void store.refresh()
    }
  }, [effectiveExpanded, snap.loaded, snap.loading, snap.error, store])

  const livePages = useMemo(() => snap.pages.filter(p => !p.isTrashed && !p.databaseId), [snap.pages])

  const pageById = useMemo(() => {
    const map = new Map<string, PageMeta>()
    for (const p of livePages) map.set(p.id, p)
    return map
  }, [livePages])

  // Auto-expand first space, active space, and ancestors of selected page.
  useEffect(() => {
    if (snap.spaces.length === 0) return
    const selectedPage = snap.selectedPageId ? pageById.get(snap.selectedPageId) : undefined
    const targetSpaceId = selectedPage?.spaceId ?? snap.activeSpaceId ?? undefined
    setExpandedSpaces((prev) => {
      let changed = false
      const next = new Set(prev)
      if (next.size === 0) {
        next.add(snap.spaces[0].id)
        changed = true
      }
      if (targetSpaceId && !next.has(targetSpaceId)) {
        next.add(targetSpaceId)
        changed = true
      }
      return changed ? next : prev
    })
    if (selectedPage?.parentId) {
      const ancestors: string[] = []
      const seen = new Set<string>()
      let curParent: string | null = selectedPage.parentId
      while (curParent && !seen.has(curParent)) {
        seen.add(curParent)
        const node = pageById.get(curParent)
        if (!node) break
        ancestors.push(node.id)
        curParent = node.parentId
      }
      if (ancestors.length > 0) {
        setExpandedPages((prev) => {
          let changed = false
          const next = new Set(prev)
          for (const id of ancestors) {
            if (!next.has(id)) {
              next.add(id)
              changed = true
            }
          }
          return changed ? next : prev
        })
      }
    }
  }, [snap.spaces, snap.selectedPageId, snap.activeSpaceId, pageById])

  // Keep active page visible inside the scrollable footer tree.
  useEffect(() => {
    if (!effectiveExpanded || !snap.selectedPageId || !bodyRef.current) return
    const raf = window.requestAnimationFrame(() => {
      const activeEl = bodyRef.current?.querySelector<HTMLElement>('.mn-ft-row.active')
      activeEl?.scrollIntoView({ block: 'nearest' })
    })
    return () => { window.cancelAnimationFrame(raf) }
  }, [effectiveExpanded, snap.selectedPageId, snap.pages.length])

  const childrenByKey = useMemo(() => {
    const map = new Map<string, PageMeta[]>()
    for (const p of livePages) {
      const parentKey = p.parentId && pageById.has(p.parentId) ? p.parentId : '__root__'
      const key = `${p.spaceId}::${parentKey}`
      const list = map.get(key)
      if (list) list.push(p)
      else map.set(key, [p])
    }
    for (const list of map.values()) {
      list.sort((a, b) => a.sortOrder - b.sortOrder || a.createdAt - b.createdAt)
    }
    return map
  }, [livePages, pageById])

  const favorites = useMemo(() => livePages.filter(p => p.isFavorite), [livePages])

  const isDescendant = useCallback((ancestorId: string, candidateId: string): boolean => {
    const visited = new Set<string>()
    let cur: PageMeta | undefined = pageById.get(candidateId)
    while (cur && cur.parentId && !visited.has(cur.id)) {
      visited.add(cur.id)
      if (cur.parentId === ancestorId) return true
      cur = pageById.get(cur.parentId)
    }
    return false
  }, [pageById])

  const toggleSpace = useCallback((spaceId: string) => {
    setExpandedSpaces((prev) => {
      const next = new Set(prev)
      if (next.has(spaceId)) next.delete(spaceId)
      else next.add(spaceId)
      return next
    })
  }, [])

  const togglePage = useCallback((pageId: string) => {
    setExpandedPages((prev) => {
      const next = new Set(prev)
      if (next.has(pageId)) next.delete(pageId)
      else next.add(pageId)
      return next
    })
  }, [])

  const resolveTargetSpaceId = useCallback(async (spaceId?: string): Promise<string | undefined> => {
    if (!snap.loaded && !snap.loading) {
      await store.refresh()
    }
    const curSnap = store.getSnapshot()
    const curSpaces = curSnap.spaces
    const selectedSpaceId = curSnap.selectedPageId ? pageById.get(curSnap.selectedPageId)?.spaceId : undefined
    return spaceId
      ?? curSnap.activeSpaceId
      ?? selectedSpaceId
      ?? curSpaces.find(s => expandedSpaces.has(s.id))?.id
      ?? curSpaces[0]?.id
  }, [snap.loaded, snap.loading, store, pageById, expandedSpaces])

  const openCreateMenu = useCallback((anchor: HTMLElement, spaceId?: string) => {
    const rect = anchor.getBoundingClientRect()
    const menuW = 192
    const menuH = 148
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - menuW - 8))
    const top = rect.top - menuH - 6 >= 8
      ? rect.top - menuH - 6
      : Math.max(8, Math.min(rect.bottom + 4, window.innerHeight - menuH - 8))
    setCreateMenu(prev => (prev && prev.spaceId === spaceId ? null : { spaceId, top, left }))
  }, [])

  const openSpaceModal = useCallback((modal: { mode: 'create' | 'edit'; space?: SpaceItem }) => {
    if (store.getSnapshot().workspaces.length === 0) {
      void store.refresh()
    }
    setSpaceModal(modal)
  }, [store])

  const handleQuickCreate = useCallback(async (spaceId?: string, parentId: string | null = null) => {
    if (creating) return
    setCreateMenu(null)
    setCreating(true)
    try {
      const targetSpaceId = await resolveTargetSpaceId(spaceId)
      if (!targetSpaceId) return
      setExpandedSpaces(prev => new Set(prev).add(targetSpaceId))
      onExpandedChange(true)
      if (parentId) {
        setExpandedPages(prev => new Set(prev).add(parentId))
      }
      const pageId = await store.createPage(targetSpaceId, parentId)
      if (pageId) {
        onTreeMutated?.()
        onSelectPage(pageId)
        onOpenPanel()
      }
    } finally {
      setCreating(false)
    }
  }, [creating, resolveTargetSpaceId, onExpandedChange, store, onTreeMutated, onSelectPage, onOpenPanel])

  const handleQuickCreateDatabase = useCallback(async (
    template: 'blank' | 'tasks' | 'notes',
    spaceId?: string,
    parentId: string | null = null,
  ) => {
    if (creating) return
    setCreateMenu(null)
    setTemplateMenu(null)
    setCreating(true)
    try {
      const targetSpaceId = await resolveTargetSpaceId(spaceId)
      if (!targetSpaceId) return
      onExpandedChange(true)
      setExpandedSpaces(prev => new Set(prev).add(targetSpaceId))
      if (parentId) {
        setExpandedPages(prev => new Set(prev).add(parentId))
      }
      const pageId = await store.createDatabase(targetSpaceId, parentId, template)
      if (pageId) {
        onTreeMutated?.()
        onSelectPage(pageId)
        onOpenPanel()
      }
    } finally {
      setCreating(false)
    }
  }, [creating, resolveTargetSpaceId, onExpandedChange, store, onTreeMutated, onSelectPage, onOpenPanel])

  const handleTrash = useCallback(async (pageId: string) => {
    const trashedIds = await store.trashPage(pageId)
    if (trashedIds.length > 0) {
      onPagesTrashed?.(trashedIds)
    }
  }, [store, onPagesTrashed])

  const handleSpaceSubmit = useCallback(async (data: SpaceModalSubmitData) => {
    const modal = spaceModal
    setSpaceModal(null)
    if (!modal) return
    if (modal.mode === 'create') {
      const created = await store.createSpace(data)
      if (created) {
        setExpandedSpaces(prev => new Set(prev).add(created.id))
        onTreeMutated?.()
      }
    } else if (modal.space) {
      const updated = await store.updateSpace(modal.space.id, data)
      if (updated) {
        if (updated.storageKind === 'local_markdown') await store.rescanLocalSpace(updated.id)
        onTreeMutated?.()
      }
    }
  }, [spaceModal, store, onTreeMutated])

  const handleDeleteSpace = useCallback(async (space: SpaceItem) => {
    const ok = await store.deleteSpace(space.id)
    if (ok) {
      onTreeMutated?.()
    }
  }, [store, onTreeMutated])

  const handleToggleFavorite = useCallback(async (page: PageMeta) => {
    const ok = await store.toggleFavorite(page)
    if (ok) {
      onTreeMutated?.()
    }
  }, [store, onTreeMutated])

  const handleDuplicatePage = useCallback(async (page: PageMeta) => {
    const newId = await store.duplicatePage(page, editorT('page.untitled'))
    if (newId) {
      onTreeMutated?.()
      onSelectPage(newId)
      onOpenPanel()
    }
  }, [store, editorT, onTreeMutated, onSelectPage, onOpenPanel])

  const handleMovePage = useCallback(async (
    id: string,
    targetSpaceId: string,
    targetParentId: string | null,
    sortOrder?: number,
  ) => {
    const ok = await store.movePage(id, targetSpaceId, targetParentId, sortOrder)
    if (ok) {
      onTreeMutated?.()
    }
  }, [store, onTreeMutated])

  const handleDropOnPage = useCallback((target: PageMeta, zone: DropZone) => {
    const sourceId = draggedPageId
    setDraggedPageId(null)
    setDropTarget(null)
    if (!sourceId || sourceId === target.id) return
    if (isDescendant(sourceId, target.id)) return

    if (zone === 'into') {
      setExpandedPages(prev => new Set(prev).add(target.id))
      void handleMovePage(sourceId, target.spaceId, target.id)
      return
    }

    const siblings = (childrenByKey.get(`${target.spaceId}::${target.parentId ?? '__root__'}`) ?? [])
      .filter(p => p.id !== sourceId)
    const idx = siblings.findIndex(p => p.id === target.id)
    let sortOrder: number
    if (zone === 'before') {
      const prev = idx > 0 ? siblings[idx - 1].sortOrder : target.sortOrder - 1000
      sortOrder = (prev + target.sortOrder) / 2
    } else {
      const next = idx < siblings.length - 1 ? siblings[idx + 1].sortOrder : target.sortOrder + 1000
      sortOrder = (target.sortOrder + next) / 2
    }
    void handleMovePage(sourceId, target.spaceId, target.parentId, sortOrder)
  }, [draggedPageId, isDescendant, handleMovePage, childrenByKey])

  // Collapsed 56px rail already shows the My Notion icon in sidebar.panellist.
  // In `replace` mode, hide the footer tree completely while viewing Chat/Workspaces.
  if (!wide || (isReplaceSetting && !panelActive)) return null

  const renderPageRows = (page: PageMeta, depth: number, visited: Set<string>): JSX.Element | null => {
    if (visited.has(page.id)) return null
    visited.add(page.id)
    const kids = childrenByKey.get(`${page.spaceId}::${page.id}`) ?? []
    const hasKids = kids.length > 0
    const isExpanded = expandedPages.has(page.id)
    const isActive = snap.selectedPageId === page.id
    const dropClass = dropTarget?.kind === 'page' && dropTarget.id === page.id
      ? ` drop-${dropTarget.zone}`
      : ''
    const renderedKids = isExpanded ? kids.map(child => renderPageRows(child, depth + 1, visited)) : null
    visited.delete(page.id)

    return (
      <div key={page.id}>
        <div
          className={`mn-ft-row${hasKids ? ' expandable' : ''}${isActive ? ' active' : ''}${dropClass}`}
          style={{ paddingInlineStart: `calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + ${depth * 16}px)` }}
          draggable
          onDragStart={(e) => {
            setDraggedPageId(page.id)
            e.dataTransfer.effectAllowed = 'move'
            e.dataTransfer.setData('text/plain', page.id)
          }}
          onDragEnd={() => {
            setDraggedPageId(null)
            setDropTarget(null)
          }}
          onDragOver={(e) => {
            if (!draggedPageId || draggedPageId === page.id) return
            e.preventDefault()
            const rect = e.currentTarget.getBoundingClientRect()
            const relY = (e.clientY - rect.top) / rect.height
            const zone: DropZone = relY < 0.25 ? 'before' : (relY > 0.75 ? 'after' : 'into')
            setDropTarget(prev => (prev?.kind === 'page' && prev.id === page.id && prev.zone === zone ? prev : { kind: 'page', id: page.id, zone }))
          }}
          onDragLeave={() => {
            setDropTarget(prev => (prev?.kind === 'page' && prev.id === page.id ? null : prev))
          }}
          onDrop={(e) => {
            e.preventDefault()
            const zone = dropTarget?.kind === 'page' && dropTarget.id === page.id ? dropTarget.zone : 'into'
            handleDropOnPage(page, zone)
          }}
          onClick={() => onSelectPage(page.id)}
          onContextMenu={(e) => {
            e.preventDefault()
            setCreateMenu(null)
            setTemplateMenu(null)
            setContextMenu({ kind: 'page', page, x: e.clientX, y: e.clientY })
          }}
          title={page.title || t('footerTree.untitled')}
        >
          {hasKids ? (
            <button
              type="button"
              className="mn-ft-slot mn-ft-slot-btn"
              aria-label={t('footerTree.toggle')}
              aria-expanded={isExpanded}
              onClick={(e) => {
                e.stopPropagation()
                togglePage(page.id)
              }}
            >
              <span className={`mn-ft-glyph-idle${isActive ? ' active' : ''}`} aria-hidden="true"><PageGlyph page={page} /></span>
              <span className="mn-ft-glyph-hover" aria-hidden="true"><TriangleIcon open={isExpanded} /></span>
            </button>
          ) : (
            <span className={`mn-ft-slot${isActive ? ' active' : ''}`} aria-hidden="true"><PageGlyph page={page} /></span>
          )}
          <span className="mn-ft-label">{page.title || t('footerTree.untitled')}</span>
          <span className="mn-ft-row-actions">
            <button
              type="button"
              className="mn-ft-add"
              title={t('footerTree.addChild')}
              aria-label={t('footerTree.addChild')}
              disabled={creating}
              onClick={(e) => {
                e.stopPropagation()
                void handleQuickCreate(page.spaceId, page.id)
              }}
            >
              +
            </button>
            <button
              type="button"
              className="mn-ft-add"
              title={editorT('sidebar.more')}
              aria-label={editorT('sidebar.more')}
              onClick={(e) => {
                e.stopPropagation()
                const rect = e.currentTarget.getBoundingClientRect()
                setCreateMenu(null)
                setTemplateMenu(null)
                setContextMenu({ kind: 'page', page, x: rect.left, y: rect.bottom + 4 })
              }}
            >
              ⋯
            </button>
            <button
              type="button"
              className="mn-ft-add danger"
              title={t('footerTree.trash')}
              aria-label={t('footerTree.trash')}
              onClick={(e) => {
                e.stopPropagation()
                void handleTrash(page.id)
              }}
            >
              <TrashIcon size={12} />
            </button>
          </span>
        </div>
        {renderedKids}
      </div>
    )
  }

  return (
    <div className={`mn-ft${effectiveExpanded ? ' expanded' : ''}${replacing ? ' replaced' : ''}`}>
      <div className="mn-ft-head">
        <button
          type="button"
          className="mn-ft-toggle"
          aria-expanded={effectiveExpanded}
          aria-label={t('footerTree.toggle')}
          disabled={replacing}
          onClick={() => { if (!replacing) onExpandedChange(!expanded) }}
        >
          <span className="mn-ft-title">{t('panel.title')}</span>
          {!replacing && <span className="mn-ft-head-chev" aria-hidden="true"><TriangleIcon open={expanded} /></span>}
        </button>
        <div className="mn-ft-actions">
          <button
            type="button"
            className={`mn-ft-act${isReplaceSetting ? ' active' : ''}`}
            title={t(isReplaceSetting ? 'footerTree.replaceOff' : 'footerTree.replaceOn')}
            aria-label={t(isReplaceSetting ? 'footerTree.replaceOff' : 'footerTree.replaceOn')}
            aria-pressed={isReplaceSetting}
            onClick={(e) => {
              e.stopPropagation()
              sidebarMode.toggle()
            }}
          >
            <Ico d="M2.5 3.5h11v9h-11zM6.2 3.5v9M8.5 8h2.6M9.8 6.7l1.3 1.3-1.3 1.3" w={1.45} />
          </button>
          <button
            type="button"
            className="mn-ft-act"
            title={t('footerTree.search')}
            aria-label={t('footerTree.search')}
            onClick={(e) => {
              e.stopPropagation()
              onOpenSearch()
            }}
          >
            <Ico w={1.6}><>
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L13.5 13.5" />
            </></Ico>
          </button>
          <button
            type="button"
            className="mn-ft-act"
            title={t('footerTree.newPage')}
            aria-label={t('footerTree.newPage')}
            disabled={creating}
            onClick={(e) => {
              e.stopPropagation()
              openCreateMenu(e.currentTarget, undefined)
            }}
          >
            <Ico w={1.7} d="M8 3.2v9.6M3.2 8h9.6" />
          </button>
        </div>
      </div>

      {effectiveExpanded && (
        <>
          <div ref={bodyRef} className="mn-ft-body">
            {snap.loading && !snap.loaded && (
              <div className="mn-ft-note">{t('footerTree.loading')}</div>
            )}
            {snap.error && (
              <div className="mn-ft-note error">
                <span>{snap.error}</span>
                <button
                  type="button"
                  className="mn-ft-retry"
                  onClick={() => void store.refresh()}
                >
                  {t('footerTree.retry')}
                </button>
              </div>
            )}
            {!snap.loading && !snap.error && snap.loaded && snap.spaces.length === 0 && (
              <div className="mn-ft-note">{t('footerTree.empty')}</div>
            )}

            {favorites.length > 0 && (
              <>
                <div className="mn-ft-section">
                  <div className="mn-ft-section-label">{t('footerTree.favorites')}</div>
                  {favorites.map(page => (
                    <div
                      key={`fav:${page.id}`}
                      className={`mn-ft-row${snap.selectedPageId === page.id ? ' active' : ''}`}
                      onClick={() => onSelectPage(page.id)}
                      onContextMenu={(e) => {
                        e.preventDefault()
                        setCreateMenu(null)
                        setTemplateMenu(null)
                        setContextMenu({ kind: 'page', page, x: e.clientX, y: e.clientY })
                      }}
                      title={page.title || t('footerTree.untitled')}
                    >
                      <span className={`mn-ft-slot${snap.selectedPageId === page.id ? ' active' : ''}`} aria-hidden="true"><PageGlyph page={page} /></span>
                      <span className="mn-ft-label">{page.title || t('footerTree.untitled')}</span>
                      <span className="mn-ft-row-actions">
                        <button
                          type="button"
                          className="mn-ft-add"
                          title={editorT('sidebar.more')}
                          aria-label={editorT('sidebar.more')}
                          onClick={(e) => {
                            e.stopPropagation()
                            const rect = e.currentTarget.getBoundingClientRect()
                            setCreateMenu(null)
                            setTemplateMenu(null)
                            setContextMenu({ kind: 'page', page, x: rect.left, y: rect.bottom + 4 })
                          }}
                        >
                          ⋯
                        </button>
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mn-ft-divider" />
              </>
            )}

            <div className="mn-ft-section">
              <div className="mn-ft-section-head">
                <div className="mn-ft-section-label">{t('footerTree.spaces')}</div>
                <button
                  type="button"
                  className="mn-ft-add"
                  title={editorT('sidebar.newSpace')}
                  aria-label={editorT('sidebar.newSpace')}
                  onClick={() => openSpaceModal({ mode: 'create' })}
                >
                  +
                </button>
              </div>
              {snap.spaces.map((space) => {
                const isOpen = expandedSpaces.has(space.id)
                const roots = childrenByKey.get(`${space.id}::__root__`) ?? []
                const spaceHasActive = Boolean(snap.selectedPageId && pageById.get(snap.selectedPageId)?.spaceId === space.id)
                const dropInto = dropTarget?.kind === 'space' && dropTarget.id === space.id
                return (
                  <div key={space.id}>
                    <div
                      className={`mn-ft-row space expandable${dropInto ? ' drop-into' : ''}`}
                      onClick={() => toggleSpace(space.id)}
                      onContextMenu={(e) => {
                        e.preventDefault()
                        setCreateMenu(null)
                        setTemplateMenu(null)
                        setContextMenu({ kind: 'space', space, x: e.clientX, y: e.clientY })
                      }}
                      onDragOver={(e) => {
                        if (!draggedPageId) return
                        e.preventDefault()
                        setDropTarget({ kind: 'space', id: space.id })
                      }}
                      onDragLeave={() => {
                        setDropTarget(prev => (prev?.kind === 'space' && prev.id === space.id ? null : prev))
                      }}
                      onDrop={(e) => {
                        e.preventDefault()
                        const sourceId = draggedPageId
                        setDraggedPageId(null)
                        setDropTarget(null)
                        if (sourceId) {
                          setExpandedSpaces(prev => new Set(prev).add(space.id))
                          void handleMovePage(sourceId, space.id, null)
                        }
                      }}
                      title={space.name}
                    >
                      <span className="mn-ft-slot" aria-hidden="true">
                        <span className={`mn-ft-glyph-idle${spaceHasActive ? ' active' : ''}`}>
                          {!space.icon || space.icon === '📁' ? <FolderIcon open={isOpen} /> : space.icon}
                        </span>
                        <span className="mn-ft-glyph-hover"><TriangleIcon open={isOpen} /></span>
                      </span>
                      <span className="mn-ft-label">{space.name}</span>
                      {space.storageKind === 'local_markdown' && (
                        <span className="mn-space-badge md" title={space.localRootPath || undefined} style={{ marginInlineEnd: 4 }}>
                          MD
                        </span>
                      )}
                      <span className="mn-ft-row-actions">
                        <button
                          type="button"
                          className="mn-ft-add"
                          title={t('footerTree.newPage')}
                          aria-label={t('footerTree.newPage')}
                          disabled={creating}
                          onClick={(e) => {
                            e.stopPropagation()
                            if (space.storageKind === 'local_markdown') {
                              void handleQuickCreate(space.id, null)
                            } else {
                              openCreateMenu(e.currentTarget, space.id)
                            }
                          }}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="mn-ft-add"
                          title={editorT('sidebar.more')}
                          aria-label={editorT('sidebar.more')}
                          onClick={(e) => {
                            e.stopPropagation()
                            const rect = e.currentTarget.getBoundingClientRect()
                            setCreateMenu(null)
                            setTemplateMenu(null)
                            setContextMenu({ kind: 'space', space, x: rect.left, y: rect.bottom + 4 })
                          }}
                        >
                          ⋯
                        </button>
                      </span>
                    </div>
                    {isOpen && (
                      roots.length > 0
                        ? roots.map(p => renderPageRows(p, 1, new Set()))
                        : <div className="mn-ft-note indent">{t('footerTree.empty')}</div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
          <div className="mn-ft-util">
            <div className="mn-ft-divider" />
            <div
              className="mn-ft-row"
              role="button"
              tabIndex={0}
              onClick={onOpenPortability}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpenPortability()
                }
              }}
              title={t('footerTree.portability')}
            >
              <span className="mn-ft-slot" aria-hidden="true"><DataIcon /></span>
              <span className="mn-ft-label">{t('footerTree.portability')}</span>
            </div>
            <div
              className="mn-ft-row"
              role="button"
              tabIndex={0}
              onClick={onOpenTrash}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpenTrash()
                }
              }}
              title={t('footerTree.trashBin')}
            >
              <span className="mn-ft-slot" aria-hidden="true"><TrashIcon size={14} /></span>
              <span className="mn-ft-label">{t('footerTree.trashBin')}</span>
            </div>
          </div>
        </>
      )}

      {createMenu && typeof document !== 'undefined' && createPortal(
        <div
          ref={menuRef}
          className="mn-ft-create-menu"
          style={{ top: createMenu.top, left: createMenu.left }}
          role="menu"
        >
          <button type="button" className="mn-ft-create-item" role="menuitem" onClick={() => void handleQuickCreate(createMenu.spaceId, null)}>
            <span aria-hidden="true">📄</span>
            <span>{t('footerTree.newPage')}</span>
          </button>
          <div className="mn-ft-create-sep" />
          <button type="button" className="mn-ft-create-item" role="menuitem" onClick={() => void handleQuickCreateDatabase('blank', createMenu.spaceId)}>
            <span aria-hidden="true">🗃️</span>
            <span>{t('footerTree.newBlankDb')}</span>
          </button>
          <button type="button" className="mn-ft-create-item" role="menuitem" onClick={() => void handleQuickCreateDatabase('tasks', createMenu.spaceId)}>
            <span aria-hidden="true">✅</span>
            <span>{t('footerTree.newTasksDb')}</span>
          </button>
          <button type="button" className="mn-ft-create-item" role="menuitem" onClick={() => void handleQuickCreateDatabase('notes', createMenu.spaceId)}>
            <span aria-hidden="true">📚</span>
            <span>{t('footerTree.newNotesDb')}</span>
          </button>
        </div>,
        document.body,
      )}

      {contextMenu && typeof document !== 'undefined' && createPortal(
        <div
          ref={ctxMenuRef}
          className="mn-popover"
          style={{
            left: Math.max(8, Math.min(contextMenu.x, window.innerWidth - 220)),
            top: Math.max(8, Math.min(contextMenu.y, window.innerHeight - 240)),
          }}
          onClick={e => e.stopPropagation()}
        >
          {contextMenu.kind === 'page' ? (
            <>
              <button
                type="button"
                className="mn-menu-item"
                onClick={() => {
                  const p = contextMenu.page
                  setContextMenu(null)
                  setExpandedPages(prev => new Set(prev).add(p.id))
                  void handleQuickCreate(p.spaceId, p.id)
                }}
              >
                <span className="mn-menu-icon">+</span>
                <span>{contextMenu.page.storageKind === 'local_markdown' ? editorT('local.newFile') : editorT('sidebar.addChild')}</span>
              </button>
              {contextMenu.page.storageKind !== 'local_markdown' && (
                <>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      const p = contextMenu.page
                      const { x, y } = contextMenu
                      setContextMenu(null)
                      setExpandedPages(prev => new Set(prev).add(p.id))
                      setTemplateMenu({ spaceId: p.spaceId, parentId: p.id, x, y })
                    }}
                  >
                    <span className="mn-menu-icon">📊</span>
                    <span>{editorT('sidebar.addChildDatabase')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      const p = contextMenu.page
                      setContextMenu(null)
                      void handleToggleFavorite(p)
                    }}
                  >
                    <span className="mn-menu-icon">{contextMenu.page.isFavorite ? '★' : '☆'}</span>
                    <span>{editorT(contextMenu.page.isFavorite ? 'page.unfavorite' : 'page.favorite')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      const p = contextMenu.page
                      setContextMenu(null)
                      void handleDuplicatePage(p)
                    }}
                  >
                    <span className="mn-menu-icon">⧉</span>
                    <span>{editorT('page.duplicate')}</span>
                  </button>
                </>
              )}
              <div className="mn-menu-sep" />
              <button
                type="button"
                className="mn-menu-item danger"
                onClick={() => {
                  const p = contextMenu.page
                  setContextMenu(null)
                  void handleTrash(p.id)
                }}
              >
                <span className="mn-menu-icon">🗑️</span>
                <span>{editorT('page.moveToTrash')}</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="mn-menu-item"
                onClick={() => {
                  const s = contextMenu.space
                  setContextMenu(null)
                  void handleQuickCreate(s.id, null)
                }}
              >
                <span className="mn-menu-icon">+</span>
                <span>{contextMenu.space.storageKind === 'local_markdown' ? editorT('local.newFile') : editorT('sidebar.newPage')}</span>
              </button>
              {contextMenu.space.storageKind === 'local_markdown' && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const s = contextMenu.space
                    setContextMenu(null)
                    void store.rescanLocalSpace(s.id).then((ok) => { if (ok) onTreeMutated?.() })
                  }}
                >
                  <span className="mn-menu-icon">↻</span>
                  <span>{editorT('local.refreshFolder')}</span>
                </button>
              )}
              {contextMenu.space.storageKind !== 'local_markdown' && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const s = contextMenu.space
                    const { x, y } = contextMenu
                    setContextMenu(null)
                    setExpandedSpaces(prev => new Set(prev).add(s.id))
                    setTemplateMenu({ spaceId: s.id, parentId: null, x, y })
                  }}
                >
                  <span className="mn-menu-icon">📊</span>
                  <span>{editorT('sidebar.newDatabase')}</span>
                </button>
              )}
              <button
                type="button"
                className="mn-menu-item"
                onClick={() => {
                  const s = contextMenu.space
                  setContextMenu(null)
                  openSpaceModal({ mode: 'edit', space: s })
                }}
              >
                <span className="mn-menu-icon">✎</span>
                <span>{editorT('sidebar.renameSpace')}</span>
              </button>
              <div className="mn-menu-sep" />
              <button
                type="button"
                className="mn-menu-item danger"
                onClick={() => {
                  const s = contextMenu.space
                  setContextMenu(null)
                  const msg = s.storageKind === 'local_markdown'
                    ? editorT('local.unmountConfirm')
                    : editorT('sidebar.deleteSpaceConfirm')
                  if (window.confirm(msg)) {
                    void handleDeleteSpace(s)
                  }
                }}
              >
                <span className="mn-menu-icon">🗑️</span>
                <span>{contextMenu.space.storageKind === 'local_markdown' ? editorT('local.unmountSpace') : editorT('sidebar.deleteSpace')}</span>
              </button>
            </>
          )}
        </div>,
        document.body,
      )}

      {templateMenu && typeof document !== 'undefined' && createPortal(
        <div
          ref={tplMenuRef}
          className="mn-popover"
          style={{
            left: Math.max(8, Math.min(templateMenu.x, window.innerWidth - 220)),
            top: Math.max(8, Math.min(templateMenu.y, window.innerHeight - 200)),
            width: 205,
          }}
          onClick={e => e.stopPropagation()}
        >
          <div className="mn-menu-label">{editorT('db.template.title')}</div>
          {([
            ['blank', '⊞', 'db.template.blank'],
            ['tasks', '◫', 'db.template.tasks'],
            ['notes', '▦', 'db.template.notes'],
          ] as const).map(([tpl, icon, key]) => (
            <button
              key={tpl}
              type="button"
              className="mn-menu-item"
              onClick={() => void handleQuickCreateDatabase(tpl, templateMenu.spaceId, templateMenu.parentId)}
            >
              <span className="mn-menu-icon">{icon}</span>
              <span>{editorT(key)}</span>
            </button>
          ))}
        </div>,
        document.body,
      )}

      {spaceModal && typeof document !== 'undefined' && createPortal(
        <SpaceModal
          t={editorT}
          mode={spaceModal.mode}
          initial={spaceModal.space}
          workspaces={snap.workspaces}
          onClose={() => setSpaceModal(null)}
          onSubmit={(data) => void handleSpaceSubmit(data)}
        />,
        document.body,
      )}
    </div>
  )
}
