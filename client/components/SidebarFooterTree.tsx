/**
 * Collapsible `My Notion` space & nested page tree mounted in DSH's left
 * sidebar footer (`sidebar.footer.action` slot, directly above Settings).
 *
 * Pure React with zero TipTap/ProseMirror or `@deepseek-ai/dsh-client-*`
 * imports so it stays tiny inside `lib/client.js`.
 * Makes zero network requests until expanded for the first time.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import type { FooterTreeSnapshot, PageMeta, SpaceItem, TFn } from '../types'

function TriangleIcon({ open }: { open: boolean }): JSX.Element {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" className={`mn-dsh-footer-arrow${open ? ' open' : ''}`} aria-hidden="true">
      <path d="M2 1.2L6.6 4 2 6.8z" fill="currentColor" />
    </svg>
  )
}

function FolderIcon({ open }: { open: boolean }): JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      {open
        ? <path d="M2 4.5V12a1 1 0 0 0 1 1h10l1.2-5H4.2L3 12M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1V8" />
        : <path d="M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />}
    </svg>
  )
}

function TrashIcon({ size = 14 }: { size?: number }): JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2" />
    </svg>
  )
}

function DataIcon(): JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="8" cy="4" rx="5" ry="2" />
      <path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" />
    </svg>
  )
}

function PageGlyph({ page }: { page: PageMeta }): JSX.Element {
  if (page.icon) return <span>{page.icon}</span>
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {page.kind === 'database'
        ? <path d="M2.5 3.5h11v9h-11zM2.5 6.8h11M6.3 6.8v5.7" />
        : <path d="M4 2.5h5.5L12.5 5.5v8h-8.5zM6 8h4.5M6 10.5h3" />}
    </svg>
  )
}

interface FooterTreeState {
  loaded: boolean
  loading: boolean
  error: string | null
  spaces: SpaceItem[]
  pages: PageMeta[]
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
}

export function createFooterTreeStore(): FooterTreeStore {
  let state: FooterTreeState = {
    loaded: false,
    loading: false,
    error: null,
    spaces: [],
    pages: [],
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
        const res = await fetch('/api/dsh-my-notion/bootstrap', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: '{}',
        })
        const json = await res.json().catch(() => null)
        if (!res.ok || !json?.ok) {
          throw new Error(json?.error?.message || `HTTP ${res.status}`)
        }
        emit({
          loaded: true,
          loading: false,
          error: null,
          spaces: Array.isArray(json.value?.spaces) ? json.value.spaces : [],
          pages: Array.isArray(json.value?.pages) ? json.value.pages : [],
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
        const res = await fetch('/api/dsh-my-notion/pages/create', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ spaceId, parentId, title: '' }),
        })
        const json = await res.json().catch(() => null)
        if (!res.ok || !json?.ok) {
          throw new Error(json?.error?.message || `HTTP ${res.status}`)
        }
        const page = json.value?.page as PageMeta | undefined
        if (!page) return null
        const exists = state.pages.some(p => p.id === page.id)
        emit({
          loaded: true,
          pages: exists ? state.pages : [...state.pages, page],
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
        const res = await fetch('/api/dsh-my-notion/databases/create', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ spaceId, parentId, template }),
        })
        const json = await res.json().catch(() => null)
        if (!res.ok || !json?.ok) {
          throw new Error(json?.error?.message || `HTTP ${res.status}`)
        }
        const page = json.value?.page as PageMeta | undefined
        if (!page) return null
        const exists = state.pages.some(p => p.id === page.id)
        emit({
          loaded: true,
          pages: exists ? state.pages.map(p => (p.id === page.id ? page : p)) : [...state.pages, page],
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
        const res = await fetch('/api/dsh-my-notion/pages/trash', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: pageId }),
        })
        const json = await res.json().catch(() => null)
        if (!res.ok || !json?.ok) {
          throw new Error(json?.error?.message || `HTTP ${res.status}`)
        }
        const trashedIds = Array.isArray(json.value?.trashedIds) ? json.value.trashedIds as string[] : [pageId]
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
  }
}

interface SidebarFooterTreeProps {
  wide?: boolean
  t: TFn
  store: FooterTreeStore
  onSelectPage: (pageId: string) => void
  onOpenSearch: () => void
  onOpenPanel: () => void
  onOpenPortability: () => void
  onOpenTrash: () => void
  onPagesTrashed?: (trashedIds: readonly string[]) => void
}

export function SidebarFooterTree(props: SidebarFooterTreeProps): JSX.Element | null {
  const { wide = true, t, store, onSelectPage, onOpenSearch, onOpenPanel, onOpenPortability, onOpenTrash, onPagesTrashed } = props
  const [expanded, setExpanded] = useState(false)
  const [snap, setSnap] = useState<FooterTreeState>(() => store.getSnapshot())
  const [expandedSpaces, setExpandedSpaces] = useState<Set<string>>(() => new Set())
  const [expandedPages, setExpandedPages] = useState<Set<string>>(() => new Set())
  const [creating, setCreating] = useState(false)
  const [createMenu, setCreateMenu] = useState<{ spaceId?: string; top: number; left: number } | null>(null)
  const bodyRef = useRef<HTMLDivElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!createMenu) return
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setCreateMenu(null)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCreateMenu(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [createMenu])

  useEffect(() => store.subscribe(() => setSnap(store.getSnapshot())), [store])

  // Lazy-fetch bootstrap only on first expand.
  useEffect(() => {
    if (expanded && !snap.loaded && !snap.loading && !snap.error) {
      void store.refresh()
    }
  }, [expanded, snap.loaded, snap.loading, snap.error, store])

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
    if (!expanded || !snap.selectedPageId || !bodyRef.current) return
    const raf = window.requestAnimationFrame(() => {
      const activeEl = bodyRef.current?.querySelector<HTMLElement>('.mn-dsh-footer-row.active')
      activeEl?.scrollIntoView({ block: 'nearest' })
    })
    return () => { window.cancelAnimationFrame(raf) }
  }, [expanded, snap.selectedPageId, snap.pages.length])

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

  const handleQuickCreate = useCallback(async (spaceId?: string, parentId: string | null = null) => {
    if (creating) return
    setCreateMenu(null)
    setCreating(true)
    try {
      const targetSpaceId = await resolveTargetSpaceId(spaceId)
      if (!targetSpaceId) return
      setExpanded(true)
      setExpandedSpaces(prev => new Set(prev).add(targetSpaceId))
      if (parentId) {
        setExpandedPages(prev => new Set(prev).add(parentId))
      }
      const pageId = await store.createPage(targetSpaceId, parentId)
      if (pageId) {
        onSelectPage(pageId)
        onOpenPanel()
      }
    } finally {
      setCreating(false)
    }
  }, [creating, resolveTargetSpaceId, store, onSelectPage, onOpenPanel])

  const handleQuickCreateDatabase = useCallback(async (template: 'blank' | 'tasks' | 'notes', spaceId?: string) => {
    if (creating) return
    setCreateMenu(null)
    setCreating(true)
    try {
      const targetSpaceId = await resolveTargetSpaceId(spaceId)
      if (!targetSpaceId) return
      setExpanded(true)
      setExpandedSpaces(prev => new Set(prev).add(targetSpaceId))
      const pageId = await store.createDatabase(targetSpaceId, null, template)
      if (pageId) {
        onSelectPage(pageId)
        onOpenPanel()
      }
    } finally {
      setCreating(false)
    }
  }, [creating, resolveTargetSpaceId, store, onSelectPage, onOpenPanel])

  const handleTrash = useCallback(async (pageId: string) => {
    const trashedIds = await store.trashPage(pageId)
    if (trashedIds.length > 0) {
      onPagesTrashed?.(trashedIds)
    }
  }, [store, onPagesTrashed])

  // Collapsed 56px rail already shows the My Notion icon in sidebar.panellist.
  if (!wide) return null

  const renderPageRows = (page: PageMeta, depth: number, visited: Set<string>): JSX.Element | null => {
    if (visited.has(page.id)) return null
    const nextVisited = new Set(visited)
    nextVisited.add(page.id)
    const kids = childrenByKey.get(`${page.spaceId}::${page.id}`) ?? []
    const hasKids = kids.length > 0
    const isExpanded = expandedPages.has(page.id)
    const isActive = snap.selectedPageId === page.id

    return (
      <div key={page.id}>
        <div
          className={`mn-dsh-footer-row${hasKids ? ' expandable' : ''}${isActive ? ' active' : ''}`}
          style={{ paddingInlineStart: `calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + ${depth * 16}px)` }}
          onClick={() => onSelectPage(page.id)}
          title={page.title || t('footerTree.untitled')}
        >
          {hasKids ? (
            <button
              type="button"
              className="mn-dsh-footer-slot mn-dsh-footer-slot-btn"
              aria-label={t('footerTree.toggle')}
              aria-expanded={isExpanded}
              onClick={(e) => {
                e.stopPropagation()
                togglePage(page.id)
              }}
            >
              <span className={`mn-dsh-footer-glyph-idle${isActive ? ' active' : ''}`} aria-hidden="true"><PageGlyph page={page} /></span>
              <span className="mn-dsh-footer-glyph-hover" aria-hidden="true"><TriangleIcon open={isExpanded} /></span>
            </button>
          ) : (
            <span className={`mn-dsh-footer-slot${isActive ? ' active' : ''}`} aria-hidden="true"><PageGlyph page={page} /></span>
          )}
          <span className="mn-dsh-footer-label">{page.title || t('footerTree.untitled')}</span>
          <span className="mn-dsh-footer-row-actions">
            <button
              type="button"
              className="mn-dsh-footer-add"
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
              className="mn-dsh-footer-add danger"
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
        {isExpanded && kids.map(child => renderPageRows(child, depth + 1, nextVisited))}
      </div>
    )
  }

  return (
    <div className={`mn-dsh-footer${expanded ? ' expanded' : ''}`}>
      <div className="mn-dsh-footer-head">
        <button
          type="button"
          className="mn-dsh-footer-toggle"
          aria-expanded={expanded}
          aria-label={t('footerTree.toggle')}
          onClick={() => setExpanded(v => !v)}
        >
          <span className="mn-dsh-footer-title">{t('panel.title')}</span>
          <span className="mn-dsh-footer-head-chev" aria-hidden="true"><TriangleIcon open={expanded} /></span>
        </button>
        <div className="mn-dsh-footer-actions">
          <button
            type="button"
            className="mn-dsh-footer-act"
            title={t('footerTree.search')}
            aria-label={t('footerTree.search')}
            onClick={(e) => {
              e.stopPropagation()
              onOpenSearch()
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L13.5 13.5" />
            </svg>
          </button>
          <button
            type="button"
            className="mn-dsh-footer-act"
            title={t('footerTree.newPage')}
            aria-label={t('footerTree.newPage')}
            disabled={creating}
            onClick={(e) => {
              e.stopPropagation()
              openCreateMenu(e.currentTarget, undefined)
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d="M8 3.2v9.6M3.2 8h9.6" />
            </svg>
          </button>
        </div>
      </div>

      {expanded && (
        <div ref={bodyRef} className="mn-dsh-footer-body">
          {snap.loading && !snap.loaded && (
            <div className="mn-dsh-footer-note">{t('footerTree.loading')}</div>
          )}
          {snap.error && (
            <div className="mn-dsh-footer-note error">
              <span>{snap.error}</span>
              <button
                type="button"
                className="mn-dsh-footer-retry"
                onClick={() => void store.refresh()}
              >
                {t('footerTree.retry')}
              </button>
            </div>
          )}
          {!snap.loading && !snap.error && snap.loaded && snap.spaces.length === 0 && (
            <div className="mn-dsh-footer-note">{t('footerTree.empty')}</div>
          )}

          {favorites.length > 0 && (
            <>
              <div className="mn-dsh-footer-section">
                <div className="mn-dsh-footer-section-label">{t('footerTree.favorites')}</div>
                {favorites.map(page => (
                  <div
                    key={`fav:${page.id}`}
                    className={`mn-dsh-footer-row${snap.selectedPageId === page.id ? ' active' : ''}`}
                    onClick={() => onSelectPage(page.id)}
                    title={page.title || t('footerTree.untitled')}
                  >
                    <span className={`mn-dsh-footer-slot${snap.selectedPageId === page.id ? ' active' : ''}`} aria-hidden="true"><PageGlyph page={page} /></span>
                    <span className="mn-dsh-footer-label">{page.title || t('footerTree.untitled')}</span>
                  </div>
                ))}
              </div>
              <div className="mn-dsh-footer-divider" />
            </>
          )}

          {snap.spaces.length > 0 && (
            <div className="mn-dsh-footer-section">
              <div className="mn-dsh-footer-section-label">{t('footerTree.spaces')}</div>
              {snap.spaces.map((space) => {
                const isOpen = expandedSpaces.has(space.id)
                const roots = childrenByKey.get(`${space.id}::__root__`) ?? []
                const spaceHasActive = Boolean(snap.selectedPageId && pageById.get(snap.selectedPageId)?.spaceId === space.id)
                return (
                  <div key={space.id}>
                    <div
                      className="mn-dsh-footer-row space expandable"
                      onClick={() => toggleSpace(space.id)}
                      title={space.name}
                    >
                      <span className="mn-dsh-footer-slot" aria-hidden="true">
                        <span className={`mn-dsh-footer-glyph-idle${spaceHasActive ? ' active' : ''}`}>
                          {!space.icon || space.icon === '📁' ? <FolderIcon open={isOpen} /> : space.icon}
                        </span>
                        <span className="mn-dsh-footer-glyph-hover"><TriangleIcon open={isOpen} /></span>
                      </span>
                      <span className="mn-dsh-footer-label">{space.name}</span>
                      <span className="mn-dsh-footer-row-actions">
                        <button
                          type="button"
                          className="mn-dsh-footer-add"
                          title={t('footerTree.newPage')}
                          aria-label={t('footerTree.newPage')}
                          disabled={creating}
                          onClick={(e) => {
                            e.stopPropagation()
                            openCreateMenu(e.currentTarget, space.id)
                          }}
                        >
                          +
                        </button>
                      </span>
                    </div>
                    {isOpen && (
                      roots.length > 0
                        ? roots.map(p => renderPageRows(p, 1, new Set()))
                        : <div className="mn-dsh-footer-note indent">{t('footerTree.empty')}</div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          <div className="mn-dsh-footer-divider" />
          <div
            className="mn-dsh-footer-row"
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
            <span className="mn-dsh-footer-slot" aria-hidden="true"><DataIcon /></span>
            <span className="mn-dsh-footer-label">{t('footerTree.portability')}</span>
          </div>
          <div
            className="mn-dsh-footer-row"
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
            <span className="mn-dsh-footer-slot" aria-hidden="true"><TrashIcon size={14} /></span>
            <span className="mn-dsh-footer-label">{t('footerTree.trashBin')}</span>
          </div>
        </div>
      )}

      {createMenu && (
        <div
          ref={menuRef}
          className="mn-dsh-footer-create-menu"
          style={{ top: createMenu.top, left: createMenu.left }}
          role="menu"
        >
          <button type="button" className="mn-dsh-footer-create-item" role="menuitem" onClick={() => void handleQuickCreate(createMenu.spaceId, null)}>
            <span aria-hidden="true">📄</span>
            <span>{t('footerTree.newPage')}</span>
          </button>
          <div className="mn-dsh-footer-create-sep" />
          <button type="button" className="mn-dsh-footer-create-item" role="menuitem" onClick={() => void handleQuickCreateDatabase('blank', createMenu.spaceId)}>
            <span aria-hidden="true">🗃️</span>
            <span>{t('footerTree.newBlankDb')}</span>
          </button>
          <button type="button" className="mn-dsh-footer-create-item" role="menuitem" onClick={() => void handleQuickCreateDatabase('tasks', createMenu.spaceId)}>
            <span aria-hidden="true">✅</span>
            <span>{t('footerTree.newTasksDb')}</span>
          </button>
          <button type="button" className="mn-dsh-footer-create-item" role="menuitem" onClick={() => void handleQuickCreateDatabase('notes', createMenu.spaceId)}>
            <span aria-hidden="true">📚</span>
            <span>{t('footerTree.newNotesDb')}</span>
          </button>
        </div>
      )}
    </div>
  )
}
