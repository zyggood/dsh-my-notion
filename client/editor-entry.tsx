/**
 * Lazy-loaded editor chunk entry (`lib/editor-chunk.js`).
 *
 * Injects full editor and Phase 2 database styles once when loaded, and exports
 * `{ Workspace, QuickSwitcher, registerFullLocales }` sharing the boot shell's
 * single React instance.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import en from '../locale/en.json'
import zh from '../locale/zh.json'

import { notionApi } from './api'
import {
  makeDatabaseReferenceInsert,
  makePageReferenceInsert,
  mentionSourceImpl,
  startDshChatWithReference,
} from './ai-bridge'
import { BreadcrumbTrail } from './components/BreadcrumbTrail'
import { DatabaseView } from './components/DatabaseView'
import { DataPortabilityModal } from './components/DataPortabilityModal'
import { GraphView } from './components/GraphView'
import { LocalFolderView } from './components/LocalFolderView'
import { NotionEditor } from './components/NotionEditor'
import { PluginSettings } from './components/PluginSettings'
import { generateId } from './components/PropertyCell'
import { QuickSwitcher } from './components/QuickSwitcher'
import { SidePeekDrawer } from './components/SidePeekDrawer'
import { SidebarFooterTree } from './components/SidebarFooterTree'
import { Sidebar } from './components/Sidebar'
import { SpaceModal, type SpaceModalSubmitData } from './components/SpaceModal'
import { TrashView } from './components/TrashView'
import { dbApi } from './db-api'
import { ensureDatabaseStyles } from './db-styles'
import type {
  DatabaseListItem,
  DatabaseRow,
  DatabaseSchema,
  DatabaseTemplate,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from './db-types'
import { EDITOR_STYLES } from './styles'
import type {
  ActiveWorkspaceHint,
  BacklinkItem,
  EditorWorkspaceProps,
  LocaleRegistryLike,
  PageBundle,
  PageMeta,
  SpaceItem,
  TFn,
  WorkspaceEntry,
} from './types'

const FULL_DICTS: Record<string, Record<string, string>> = {
  en: en.client,
  zh: zh.client,
}

const DRAWER_PINNED_KEY = 'dsh-my-notion.drawer-pinned'
const LAST_PAGE_KEY = 'dsh-my-notion.last-page-id'
const LAST_SPACE_KEY = 'dsh-my-notion.last-space-id'

let lastPageIdMemory: string | null = null
let lastSpaceIdMemory: string | null = null

function readLastPageId(): string | null {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(LAST_PAGE_KEY) || lastPageIdMemory
    }
  } catch {
    // Ignore storage unavailability.
  }
  return lastPageIdMemory
}

function writeLastPageId(id: string | null): void {
  lastPageIdMemory = id
  try {
    if (typeof localStorage !== 'undefined') {
      if (id) localStorage.setItem(LAST_PAGE_KEY, id)
      else localStorage.removeItem(LAST_PAGE_KEY)
    }
  } catch {
    // Ignore storage unavailability.
  }
}

function readLastSpaceId(): string | null {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(LAST_SPACE_KEY) || lastSpaceIdMemory
    }
  } catch {
    // Ignore storage unavailability.
  }
  return lastSpaceIdMemory
}

function writeLastSpaceId(id: string | null): void {
  lastSpaceIdMemory = id
  try {
    if (typeof localStorage !== 'undefined') {
      if (id) localStorage.setItem(LAST_SPACE_KEY, id)
      else localStorage.removeItem(LAST_SPACE_KEY)
    }
  } catch {
    // Ignore storage unavailability.
  }
}

function readInitialDrawerPinned(): boolean {
  try {
    return typeof localStorage !== 'undefined' && localStorage.getItem(DRAWER_PINNED_KEY) === '1'
  } catch {
    return false
  }
}

function writeDrawerPinned(pinned: boolean): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(DRAWER_PINNED_KEY, pinned ? '1' : '0')
    }
  } catch {
    // Ignore storage unavailability.
  }
}

function normalizeWsPath(p: string | null | undefined): string {
  if (!p) return ''
  const trimmed = p.trim().replace(/[\\/]+$/, '')
  return trimmed.toLowerCase()
}

function registerFullLocales(locale: LocaleRegistryLike, namespace = 'dsh-my-notion.editor'): { t: TFn; dispose: () => void } {
  let dispose = () => {}
  try {
    dispose = locale.register(namespace, FULL_DICTS)
  } catch {
    // Already registered in this context; safe to bind directly.
  }
  return { t: locale.bind(namespace), dispose }
}

const STYLE_ATTR = 'dsh-my-notion-editor'
let editorStyleTag: HTMLStyleElement | null = null

function ensureEditorStyles(): void {
  if (typeof document === 'undefined') return
  if (editorStyleTag && editorStyleTag.isConnected) return
  const existing = document.querySelector<HTMLStyleElement>(`style[data-plugin="${STYLE_ATTR}"]`)
  if (existing) {
    editorStyleTag = existing
    if (existing.textContent !== EDITOR_STYLES) existing.textContent = EDITOR_STYLES
    return
  }
  const tag = document.createElement('style')
  tag.dataset.plugin = STYLE_ATTR
  tag.textContent = EDITOR_STYLES
  document.head.appendChild(tag)
  editorStyleTag = tag
}

interface WorkspaceTopbarLeadingProps {
  t: TFn
  drawerPinned: boolean
  drawerOpen: boolean
  onToggleDrawer: () => void
  spaces: SpaceItem[]
  activeSpace: SpaceItem | null
  unboundWorkspaces: WorkspaceEntry[]
  showCrumbSep?: boolean
  onSelectSpace: (space: SpaceItem) => void
  onBindWorkspace: (ws: WorkspaceEntry) => void
  onCreateSpace: () => void
  onOpenLocalFolder: () => void
}

function WorkspaceTopbarLeading(props: WorkspaceTopbarLeadingProps): JSX.Element {
  const {
    t, drawerPinned, onToggleDrawer,
    spaces, activeSpace, unboundWorkspaces, showCrumbSep = false,
    onSelectSpace, onBindWorkspace, onCreateSpace, onOpenLocalFolder,
  } = props

  const [menuOpen, setMenuOpen] = useState(false)
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 44, left: 14 })
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const popRef = useRef<HTMLDivElement | null>(null)

  const toggleMenu = () => {
    setMenuOpen((prev) => {
      if (!prev && btnRef.current) {
        const rect = btnRef.current.getBoundingClientRect()
        const left = Math.max(8, Math.min(rect.left, window.innerWidth - 280))
        const top = Math.min(rect.bottom + 6, window.innerHeight - 160)
        setPos({ top, left })
      }
      return !prev
    })
  }

  useEffect(() => {
    if (!menuOpen) return
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (btnRef.current?.contains(target) || popRef.current?.contains(target)) return
      setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('mousedown', onDocDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [menuOpen])

  return (
    <div className="mn-topbar-leading">
      <button
        ref={btnRef}
        type="button"
        className={`mn-space-switcher-btn mn-no-drag${menuOpen ? ' open' : ''}`}
        title={t('spaceSwitcher.title')}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        <span aria-hidden="true">{activeSpace?.icon || '🏠'}</span>
        <span className="mn-space-switcher-name">{activeSpace?.name || t('panel.title')}</span>
        <span className="mn-space-switcher-caret" aria-hidden="true">▾</span>
      </button>
      {showCrumbSep && <span className="mn-crumb-sep">/</span>}

      {menuOpen && typeof document !== 'undefined' && createPortal(
        <div
          ref={popRef}
          className="mn-portal-menu"
          role="menu"
          style={{ top: pos.top, left: pos.left, minWidth: 256, maxWidth: 320 }}
        >
          <div className="mn-menu-label">{t('spaceSwitcher.title')}</div>
          {spaces.map((space) => {
            const isActive = activeSpace?.id === space.id
            return (
              <button
                key={space.id}
                type="button"
                role="menuitem"
                className={`mn-menu-item${isActive ? ' active' : ''}`}
                onClick={() => {
                  setMenuOpen(false)
                  onSelectSpace(space)
                }}
              >
                <span className="mn-menu-icon">{space.icon}</span>
                <span className="mn-menu-item-label">{space.name}</span>
                {space.storageKind === 'local_markdown' && (
                  <span className="mn-space-badge md" title={space.localRootPath || undefined}>
                    MD
                  </span>
                )}
                {space.storageKind !== 'local_markdown' && space.boundWorkspacePath && (
                  <span className="mn-space-badge" title={space.boundWorkspacePath}>
                    {t('sidebar.workspaceBound')}
                  </span>
                )}
                {isActive && <span className="mn-menu-check" aria-hidden="true">✓</span>}
              </button>
            )
          })}

          {unboundWorkspaces.length > 0 && (
            <>
              <div className="mn-menu-sep" />
              <div className="mn-menu-label">{t('spaceSwitcher.unboundWorkspaces')}</div>
              <div className="mn-portal-scroll-group">
                {unboundWorkspaces.map((ws) => (
                  <button
                    key={ws.path}
                    type="button"
                    role="menuitem"
                    className="mn-menu-item"
                    title={ws.path}
                    onClick={() => {
                      setMenuOpen(false)
                      onBindWorkspace(ws)
                    }}
                  >
                    <span className="mn-menu-icon">📁</span>
                    <span className="mn-menu-item-label">{ws.name}</span>
                    <span className="mn-menu-hint">{t('spaceSwitcher.bindAndOpen')}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="mn-menu-sep" />
          {!drawerPinned && (
            <button
              type="button"
              role="menuitem"
              className="mn-menu-item"
              onClick={() => {
                setMenuOpen(false)
                onToggleDrawer()
              }}
            >
              <span className="mn-menu-icon">☰</span>
              <span className="mn-menu-item-label">{t('spaceSwitcher.manageTree')}</span>
            </button>
          )}
          <button
            type="button"
            role="menuitem"
            className="mn-menu-item"
            onClick={() => {
              setMenuOpen(false)
              onOpenLocalFolder()
            }}
          >
            <span className="mn-menu-icon">📂</span>
            <span className="mn-menu-item-label">{t('local.openFolderAction')}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="mn-menu-item"
            onClick={() => {
              setMenuOpen(false)
              onCreateSpace()
            }}
          >
            <span className="mn-menu-icon">+</span>
            <span className="mn-menu-item-label">{t('sidebar.newSpace')}</span>
          </button>
        </div>,
        document.body,
      )}
    </div>
  )
}

interface WorkspaceTopbarActionsProps {
  t: TFn
  disabled?: boolean
  isLocalMarkdown?: boolean
  onOpenSearch: () => void
  onOpenGraph: () => void
  onCreatePage: () => void
  onCreateFolder?: () => void
  onCreateDatabase: (template: DatabaseTemplate) => void
  onApplyTemplate: (templateId: string) => void
  spaceId: string | null
}

function WorkspaceTopbarActions(props: WorkspaceTopbarActionsProps): JSX.Element {
  const {
    t, disabled = false, isLocalMarkdown = false,
    onOpenSearch, onOpenGraph, onCreatePage, onCreateFolder,
    onCreateDatabase, onApplyTemplate, spaceId,
  } = props
  const [menuOpen, setMenuOpen] = useState(false)
  const [pageTemplates, setPageTemplates] = useState<Array<{ id: string; title: string; icon: string | null }>>([])
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 44, left: 0 })
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const popRef = useRef<HTMLDivElement | null>(null)

  const toggleMenu = () => {
    if (disabled) return
    setMenuOpen((prev) => {
      if (!prev && btnRef.current) {
        const rect = btnRef.current.getBoundingClientRect()
        const menuWidth = 204
        const left = Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8))
        const top = Math.min(rect.bottom + 6, window.innerHeight - 160)
        setPos({ top, left })
        if (!isLocalMarkdown) {
          notionApi.listTemplates({ spaceId: spaceId || undefined, kind: 'page' })
            .then(res => setPageTemplates(res.templates))
            .catch(() => setPageTemplates([]))
        } else {
          setPageTemplates([])
        }
      }
      return !prev
    })
  }

  useEffect(() => {
    if (!menuOpen) return
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (btnRef.current?.contains(target) || popRef.current?.contains(target)) return
      setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('mousedown', onDocDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [menuOpen])

  return (
    <div className="mn-topbar-actions">
      <button
        ref={btnRef}
        type="button"
        className={`mn-topbar-new-btn mn-no-drag${menuOpen ? ' active' : ''}`}
        title={t('topbar.newDoc')}
        aria-label={t('topbar.newDoc')}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        disabled={disabled}
        onClick={toggleMenu}
      >
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M8 3.2v9.6M3.2 8h9.6" />
        </svg>
        <span>{t('topbar.newBtn')}</span>
      </button>
      <button
        type="button"
        className="mn-icon-btn mn-no-drag"
        title={t('graph.title')}
        aria-label={t('graph.title')}
        onClick={onOpenGraph}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <circle cx="4" cy="4" r="2" />
          <circle cx="12" cy="5" r="2" />
          <circle cx="7" cy="12.5" r="2" />
          <path d="M5.8 4.4L10.1 4.8M4.8 5.8L6.3 10.6M11 6.7L8.2 10.9" />
        </svg>
      </button>
      <button
        type="button"
        className="mn-icon-btn mn-no-drag"
        title={`${t('sidebar.search')} (Ctrl+Shift+K)`}
        aria-label={t('sidebar.search')}
        onClick={onOpenSearch}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L13.5 13.5" />
        </svg>
      </button>

      {menuOpen && typeof document !== 'undefined' && createPortal(
        <div
          ref={popRef}
          className="mn-portal-menu"
          role="menu"
          style={{ top: pos.top, left: pos.left, width: 204 }}
        >
          <button
            type="button"
            role="menuitem"
            className="mn-menu-item"
            onClick={() => {
              setMenuOpen(false)
              onCreatePage()
            }}
          >
            <span className="mn-menu-icon">{isLocalMarkdown ? '📝' : '📄'}</span>
            <span className="mn-menu-item-label">{isLocalMarkdown ? t('local.newFile') : t('topbar.newPage')}</span>
          </button>
          {isLocalMarkdown && onCreateFolder && (
            <button
              type="button"
              role="menuitem"
              className="mn-menu-item"
              onClick={() => {
                setMenuOpen(false)
                onCreateFolder()
              }}
            >
              <span className="mn-menu-icon">📁</span>
              <span className="mn-menu-item-label">{t('local.newSubfolder')}</span>
            </button>
          )}
          {!isLocalMarkdown && (
            <>
              <div className="mn-menu-sep" />
              <button
                type="button"
                role="menuitem"
                className="mn-menu-item"
                onClick={() => {
                  setMenuOpen(false)
                  onCreateDatabase('blank')
                }}
              >
                <span className="mn-menu-icon">⊞</span>
                <span className="mn-menu-item-label">{t('topbar.newBlankDb')}</span>
              </button>
              <button
                type="button"
                role="menuitem"
                className="mn-menu-item"
                onClick={() => {
                  setMenuOpen(false)
                  onCreateDatabase('tasks')
                }}
              >
                <span className="mn-menu-icon">◫</span>
                <span className="mn-menu-item-label">{t('topbar.newTasksDb')}</span>
              </button>
              <button
                type="button"
                role="menuitem"
                className="mn-menu-item"
                onClick={() => {
                  setMenuOpen(false)
                  onCreateDatabase('notes')
                }}
              >
                <span className="mn-menu-icon">▦</span>
                <span className="mn-menu-item-label">{t('topbar.newNotesDb')}</span>
              </button>
            </>
          )}
          {pageTemplates.length > 0 && (
            <>
              <div className="mn-menu-sep" />
              <div style={{ padding: '4px 10px', fontSize: 11, opacity: 0.6 }}>{t('tpl.pageTemplates')}</div>
              {pageTemplates.slice(0, 8).map(tpl => (
                <div key={tpl.id} style={{ display: 'flex', alignItems: 'center' }}>
                  <button
                    type="button"
                    role="menuitem"
                    className="mn-menu-item"
                    style={{ flex: 1, minWidth: 0 }}
                    onClick={() => {
                      setMenuOpen(false)
                      onApplyTemplate(tpl.id)
                    }}
                  >
                    <span className="mn-menu-icon">{tpl.icon || '📑'}</span>
                    <span className="mn-menu-item-label">{tpl.title}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-icon-btn"
                    style={{ width: 22, height: 22, fontSize: 11, marginRight: 4 }}
                    title={t('common.delete')}
                    onClick={(e) => {
                      e.stopPropagation()
                      void notionApi.deleteTemplate(tpl.id).then(() => {
                        setPageTemplates(prev => prev.filter(item => item.id !== tpl.id))
                      })
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
            </>
          )}
        </div>,
        document.body,
      )}
    </div>
  )
}

function Workspace(props: EditorWorkspaceProps): JSX.Element {
  const {
    t,
    switcher,
    pendingPageId,
    onClearPendingPage,
    pendingWorkspaceIntent,
    onClearPendingWorkspaceIntent,
    pendingAction,
    onClearPendingAction,
    onTreeSync,
    subscribeExternalTrash,
    subscribeExternalMutate,
    hostCtx,
  } = props

  ensureEditorStyles()
  ensureDatabaseStyles()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [spaces, setSpaces] = useState<SpaceItem[]>([])
  const [pages, setPages] = useState<PageMeta[]>([])
  const [workspaces, setWorkspaces] = useState<WorkspaceEntry[]>([])
  const [activeHints, setActiveHints] = useState<ActiveWorkspaceHint[]>([])
  const [availableDatabases, setAvailableDatabases] = useState<DatabaseListItem[]>([])
  const [dbRefreshKey, setDbRefreshKey] = useState(0)

  const [activeSpaceId, setActiveSpaceId] = useState<string | null>(null)
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null)
  const [currentBundle, setCurrentBundle] = useState<PageBundle | null>(null)

  // Side Peek drawer state for opening database rows without losing view context
  const [peekState, setPeekState] = useState<{ pageId: string; databaseId?: string } | null>(null)
  const [peekBundle, setPeekBundle] = useState<PageBundle | null>(null)
  const [peekDatabase, setPeekDatabase] = useState<DatabaseSchema | null>(null)
  const [peekRow, setPeekRow] = useState<DatabaseRow | null>(null)
  const [peekRelationTargets, setPeekRelationTargets] = useState<Record<string, RelationTargetItem[]>>({})
  const [peekAiBusyKeys, setPeekAiBusyKeys] = useState<Set<string>>(() => new Set())

  const [sidebarWidth, setSidebarWidth] = useState(258)
  const [drawerPinned, setDrawerPinned] = useState<boolean>(() => readInitialDrawerPinned())
  const [drawerOpen, setDrawerOpen] = useState(false)

  const [spaceModal, setSpaceModal] = useState<{
    mode: 'create' | 'edit'
    space?: SpaceItem
    initialStorageKind?: 'sqlite' | 'local_markdown'
  } | null>(null)
  const [newFolderModal, setNewFolderModal] = useState<{ spaceId: string; parentId: string | null } | null>(null)
  const [newFolderName, setNewFolderName] = useState('')
  const lastLocalRescanRef = useRef(0)
  const [trashOpen, setTrashOpen] = useState(false)
  const [portabilityOpen, setPortabilityOpen] = useState(false)
  const [graphOpen, setGraphOpen] = useState(false)
  const [trashItems, setTrashItems] = useState<PageMeta[]>([])
  const [trashLoading, setTrashLoading] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const intentBusyRef = useRef(false)
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null
      setToast(prev => (prev === msg ? null : prev))
    }, 2200)
  }, [])

  useEffect(() => () => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
      toastTimerRef.current = null
    }
  }, [])

  const toggleDrawerPin = useCallback(() => {
    setDrawerPinned((prev) => {
      const next = !prev
      writeDrawerPinned(next)
      if (next) setDrawerOpen(false)
      return next
    })
  }, [])

  const refreshDatabases = useCallback(async () => {
    try {
      const list = await dbApi.list()
      setAvailableDatabases(list)
    } catch {
      // Non-fatal fallback
    }
  }, [])

  const openPage = useCallback(async (pageId: string) => {
    setTrashOpen(false)
    setSelectedPageId(pageId)
    try {
      const bundle = await notionApi.getPage(pageId)
      setPages((prev) => {
        const exists = prev.some(p => p.id === bundle.page.id)
        return exists
          ? prev.map(p => (p.id === bundle.page.id ? { ...p, ...bundle.page } : p))
          : [...prev, { ...bundle.page }]
      })
      setCurrentBundle(bundle)
      setActiveSpaceId(bundle.page.spaceId)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [showToast, t])

  const findLatestPageInSpace = useCallback((pageList: PageMeta[], spaceId: string): PageMeta | null => {
    let best: PageMeta | null = null
    for (const p of pageList) {
      if (p.spaceId !== spaceId || p.isTrashed) continue
      if (!best || p.updatedAt > best.updatedAt) best = p
    }
    return best
  }, [])

  const mergeSpace = useCallback((incoming: SpaceItem) => {
    setSpaces((prev) => {
      const exists = prev.some(s => s.id === incoming.id)
      return exists ? prev.map(s => (s.id === incoming.id ? incoming : s)) : [...prev, incoming]
    })
    if (incoming.boundWorkspacePath) {
      setActiveHints((prev) => {
        if (prev.some(h => h.spaceId === incoming.id)) return prev
        return [...prev, { spaceId: incoming.id, workspacePath: incoming.boundWorkspacePath! }]
      })
    }
  }, [])

  const loadPeek = useCallback(async (pageId: string) => {
    try {
      const bundle = await notionApi.getPage(pageId)
      setPeekBundle(bundle)
      if (bundle.databaseId) {
        const dbId = bundle.databaseId
        setPeekState(prev => (prev && prev.pageId === pageId ? { pageId, databaseId: dbId } : prev))
        setPeekRow({
          pageId: bundle.page.id,
          databaseId: dbId,
          spaceId: bundle.page.spaceId,
          title: bundle.page.title,
          icon: bundle.page.icon,
          cover: bundle.page.cover,
          firstImageUrl: null,
          sortOrder: bundle.page.sortOrder,
          createdAt: bundle.page.createdAt,
          updatedAt: bundle.page.updatedAt,
          properties: bundle.rowProperties ?? {},
        })
        try {
          const dbRes = await dbApi.get({ databaseId: dbId, limit: 1 })
          setPeekDatabase(dbRes.database)

          const mergedTargets: Record<string, RelationTargetItem[]> = { ...(dbRes.relationTargets ?? {}) }
          const relProps = dbRes.database.properties.filter(p => p.type === 'relation' && p.relationDatabaseId)
          const uniqueTargetDbIds = [...new Set(relProps.map(p => p.relationDatabaseId!))]
          if (uniqueTargetDbIds.length > 0) {
            const targetResponses = await Promise.allSettled(
              uniqueTargetDbIds.map(tid => dbApi.get({ databaseId: tid, limit: 200 })),
            )
            const itemsByDbId = new Map<string, RelationTargetItem[]>()
            for (let i = 0; i < uniqueTargetDbIds.length; i++) {
              const res = targetResponses[i]
              if (res.status === 'fulfilled') {
                itemsByDbId.set(
                  uniqueTargetDbIds[i],
                  res.value.rows.map(r => ({
                    pageId: r.pageId,
                    title: r.title || t('page.untitled'),
                    icon: r.icon,
                    databaseId: r.databaseId,
                  })),
                )
              }
            }
            for (const rp of relProps) {
              const fetched = itemsByDbId.get(rp.relationDatabaseId!)
              if (fetched) mergedTargets[rp.id] = fetched
            }
          }
          setPeekRelationTargets(mergedTargets)
        } catch {
          setPeekDatabase(null)
          setPeekRelationTargets({})
        }
      } else {
        setPeekDatabase(null)
        setPeekRow({
          pageId: bundle.page.id,
          databaseId: '',
          spaceId: bundle.page.spaceId,
          title: bundle.page.title,
          icon: bundle.page.icon,
          cover: bundle.page.cover,
          firstImageUrl: null,
          sortOrder: bundle.page.sortOrder,
          createdAt: bundle.page.createdAt,
          updatedAt: bundle.page.updatedAt,
          properties: {},
        })
        setPeekRelationTargets({})
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
      setPeekState(null)
    }
  }, [showToast, t])

  const handleOpenRow = useCallback((pageId: string, mode: 'peek' | 'full') => {
    if (mode === 'full') {
      setPeekState(null)
      setPeekBundle(null)
      setPeekDatabase(null)
      setPeekRow(null)
      setPeekRelationTargets({})
      void openPage(pageId)
      return
    }
    setPeekState({ pageId })
    setPeekBundle(null)
    setPeekDatabase(null)
    setPeekRow(null)
    setPeekRelationTargets({})
    void loadPeek(pageId)
  }, [openPage, loadPeek])

  const closePeek = useCallback(() => {
    setPeekState(null)
    setPeekBundle(null)
    setPeekDatabase(null)
    setPeekRow(null)
    setPeekRelationTargets({})
  }, [])

  const handlePeekUpdateProperty = useCallback(async (
    pageId: string,
    property: PropertyDefinition,
    value: unknown,
  ) => {
    const prevRow = peekRow
    if (peekRow && peekRow.pageId === pageId) {
      setPeekRow({
        ...peekRow,
        title: property.type === 'title' ? String(value ?? '') : peekRow.title,
        properties: { ...peekRow.properties, [property.id]: value },
        updatedAt: Date.now(),
      })
    }
    try {
      const updated = await dbApi.updateRowProps({
        pageId,
        properties: { [property.id]: value },
      })
      setPeekRow(prev => (prev && prev.pageId === pageId ? { ...prev, ...updated } : prev))
      if (property.type === 'title') {
        setPeekBundle(prev => (prev && prev.page.id === pageId
          ? { ...prev, page: { ...prev.page, title: updated.title } }
          : prev))
      }
      setDbRefreshKey(k => k + 1)
    } catch (err) {
      if (prevRow) setPeekRow(prevRow)
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [peekRow, showToast, t])

  const handlePeekCreateOption = useCallback(async (
    propertyId: string,
    label: string,
    color: OptionColor,
  ): Promise<PropertyOption | null> => {
    if (!peekDatabase) return null
    const prop = peekDatabase.properties.find(p => p.id === propertyId)
    if (!prop) return null
    const opt: PropertyOption = { id: generateId('opt'), label, color }
    const nextProps = peekDatabase.properties.map(p => {
      if (p.id !== propertyId) return p
      const next: PropertyDefinition = { ...p, options: [...(p.options ?? []), opt] }
      if (p.type === 'status' && p.statusGroups && p.statusGroups.length > 0) {
        next.statusGroups = p.statusGroups.map((g, i) =>
          i === 0 ? { ...g, optionIds: [...g.optionIds, opt.id] } : g,
        )
      }
      return next
    })
    const prevDb = peekDatabase
    setPeekDatabase({ ...peekDatabase, properties: nextProps })
    try {
      const updated = await dbApi.update({ databaseId: peekDatabase.id, properties: nextProps })
      setPeekDatabase(updated)
      setDbRefreshKey(k => k + 1)
      return opt
    } catch (err) {
      setPeekDatabase(prevDb)
      showToast(err instanceof Error ? err.message : t('common.error'))
      return null
    }
  }, [peekDatabase, showToast, t])

  const loadBootstrap = useCallback(async (preferredPageId?: string | null) => {
    setLoading(true)
    setError(null)
    try {
      let cachedBoot: import('./types').BootstrapPayload | null = null
      if (typeof window !== 'undefined') {
        const entry = window.__DSH_MY_NOTION_BOOT_CACHE__
        if (entry && Date.now() - entry.at < 15_000 && entry.data) {
          cachedBoot = entry.data as unknown as import('./types').BootstrapPayload
          delete window.__DSH_MY_NOTION_BOOT_CACHE__
        }
      }
      const [data, dbList] = await Promise.all([
        cachedBoot ? Promise.resolve(cachedBoot) : notionApi.bootstrap(),
        dbApi.list().catch(() => [] as DatabaseListItem[]),
      ])
      setSpaces(data.spaces)
      setPages(data.pages)
      setWorkspaces(data.workspaces)
      setActiveHints(data.activeWorkspaceHints)
      setAvailableDatabases(dbList)

      const savedPageId = readLastPageId()
      const savedSpaceId = readLastSpaceId()
      const initialId = preferredPageId && data.pages.some(p => p.id === preferredPageId)
        ? preferredPageId
        : savedPageId && data.pages.some(p => p.id === savedPageId)
          ? savedPageId
          : (savedSpaceId ? findLatestPageInSpace(data.pages, savedSpaceId)?.id : null)
            ?? (data.pages[0]?.id ?? null)

      if (initialId) {
        await openPage(initialId)
      } else {
        setActiveSpaceId(
          savedSpaceId && data.spaces.some(s => s.id === savedSpaceId)
            ? savedSpaceId
            : (data.spaces[0]?.id ?? null),
        )
        setSelectedPageId(null)
        setCurrentBundle(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [openPage, findLatestPageInSpace])

  useEffect(() => {
    void loadBootstrap(pendingPageId)
    if (pendingPageId && onClearPendingPage) onClearPendingPage()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Close floating drawer on Escape when open.
  useEffect(() => {
    if (drawerPinned || !drawerOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !switcher.isOpen() && !spaceModal && !trashOpen && !peekState) {
        setDrawerOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey) }
  }, [drawerPinned, drawerOpen, switcher, spaceModal, trashOpen, peekState])

  useEffect(() => {
    if (loading) return
    writeLastPageId(selectedPageId)
    writeLastSpaceId(activeSpaceId)
  }, [loading, selectedPageId, activeSpaceId])

  useEffect(() => {
    if (loading || !onTreeSync) return
    onTreeSync({ spaces, pages, selectedPageId, activeSpaceId })
  }, [loading, spaces, pages, selectedPageId, activeSpaceId, onTreeSync])

  // Listen to Quick Switcher page selection events.
  useEffect(() => switcher.onSelectPage((pageId) => {
    setDrawerOpen(false)
    void openPage(pageId)
  }), [switcher, openPage])

  useEffect(() => {
    if (pendingPageId && !loading) {
      setDrawerOpen(false)
      void openPage(pendingPageId)
      onClearPendingPage?.()
    }
  }, [pendingPageId, loading, openPage, onClearPendingPage])

  const refreshTrash = useCallback(async () => {
    setTrashLoading(true)
    try {
      setTrashItems(await notionApi.listTrash())
    } finally {
      setTrashLoading(false)
    }
  }, [])

  // Keep Workspace synced when a page is trashed from the left sidebar footer tree.
  useEffect(() => {
    if (!subscribeExternalTrash) return
    return subscribeExternalTrash((trashedIds) => {
      const removed = new Set(trashedIds)
      setPages((prev) => {
        const remaining = prev.filter(p => !removed.has(p.id))
        if (selectedPageId && removed.has(selectedPageId)) {
          const fallback = (activeSpaceId ? findLatestPageInSpace(remaining, activeSpaceId) : null) ?? remaining[0] ?? null
          if (fallback) {
            void openPage(fallback.id)
          } else {
            setSelectedPageId(null)
            setCurrentBundle(null)
          }
        }
        return remaining
      })
      if (peekState && removed.has(peekState.pageId)) {
        closePeek()
      }
      void refreshDatabases()
      if (trashOpen) void refreshTrash()
    })
  }, [subscribeExternalTrash, selectedPageId, activeSpaceId, findLatestPageInSpace, openPage, peekState, closePeek, refreshDatabases, trashOpen, refreshTrash])

  // Keep Workspace synced when spaces or pages are created/edited/moved/deleted from the left sidebar footer tree.
  useEffect(() => {
    if (!subscribeExternalMutate) return
    return subscribeExternalMutate(() => {
      void (async () => {
        try {
          const data = await notionApi.bootstrap()
          setSpaces(data.spaces)
          setPages(data.pages)
          setWorkspaces(data.workspaces)
          setActiveHints(data.activeWorkspaceHints)
          void refreshDatabases()

          const currentId = selectedPageId
          if (currentId) {
            const freshMeta = data.pages.find(p => p.id === currentId && !p.isTrashed)
            if (!freshMeta) {
              const fallback = (activeSpaceId ? findLatestPageInSpace(data.pages, activeSpaceId) : null)
                ?? data.pages.find(p => !p.isTrashed)
                ?? null
              if (fallback) {
                await openPage(fallback.id)
              } else {
                setSelectedPageId(null)
                setCurrentBundle(null)
                setActiveSpaceId(data.spaces[0]?.id ?? null)
              }
            } else {
              setCurrentBundle(prev => (prev && prev.page.id === freshMeta.id ? { ...prev, page: { ...prev.page, ...freshMeta } } : prev))
              setActiveSpaceId(prev => (prev === freshMeta.spaceId ? prev : freshMeta.spaceId))
            }
          } else if (activeSpaceId && !data.spaces.some(s => s.id === activeSpaceId)) {
            setActiveSpaceId(data.spaces[0]?.id ?? null)
          }
        } catch {
          // Ignore background sync errors.
        }
      })()
    })
  }, [subscribeExternalMutate, selectedPageId, activeSpaceId, findLatestPageInSpace, openPage, refreshDatabases])

  const handleOpenTrash = useCallback(() => {
    setDrawerOpen(false)
    setTrashOpen(true)
    void refreshTrash()
  }, [refreshTrash])

  useEffect(() => {
    if (pendingAction && !loading) {
      if (pendingAction === 'trash') handleOpenTrash()
      else if (pendingAction === 'portability') setPortabilityOpen(true)
      onClearPendingAction?.()
    }
  }, [pendingAction, loading, handleOpenTrash, onClearPendingAction])

  const handleCreatePage = useCallback(async (spaceId: string, parentId: string | null) => {
    try {
      const bundle = await notionApi.createPage({ spaceId, parentId, title: '' })
      setPages(prev => [...prev, bundle.page])
      setActiveSpaceId(spaceId)
      setTrashOpen(false)
      setSelectedPageId(bundle.page.id)
      setCurrentBundle(bundle)
      if (!drawerPinned) setDrawerOpen(false)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [drawerPinned, showToast, t])

  const handleCreateDatabase = useCallback(async (spaceId: string, parentId: string | null, template: DatabaseTemplate) => {
    const defaultTitles: Record<DatabaseTemplate, string> = {
      blank: t('db.template.blankTitle'),
      tasks: t('db.template.tasksTitle'),
      notes: t('db.template.notesTitle'),
    }
    try {
      const created = await dbApi.create({
        spaceId,
        parentId,
        title: defaultTitles[template],
        template,
        isInline: false,
      })
      setPages(prev => [...prev, created.page])
      setActiveSpaceId(spaceId)
      void refreshDatabases()
      if (!drawerPinned) setDrawerOpen(false)
      await openPage(created.page.id)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [drawerPinned, openPage, refreshDatabases, showToast, t])

  // Consume Route A workspace context menu intents (open or create-page).
  useEffect(() => {
    if (!pendingWorkspaceIntent || loading || intentBusyRef.current) return
    intentBusyRef.current = true
    const intent = pendingWorkspaceIntent
    onClearPendingWorkspaceIntent?.()

    void (async () => {
      try {
        const res = await notionApi.ensureWorkspaceSpace({
          workspacePath: intent.workspacePath,
          workspaceName: intent.workspaceName ?? undefined,
        })
        mergeSpace(res.space)
        setActiveSpaceId(res.space.id)
        setTrashOpen(false)
        if (!drawerPinned) setDrawerOpen(false)

        if (intent.action === 'create-page') {
          await handleCreatePage(res.space.id, null)
        } else {
          const latest = findLatestPageInSpace(pages, res.space.id)
          if (latest) {
            await openPage(latest.id)
          } else {
            setSelectedPageId(null)
            setCurrentBundle(null)
          }
        }
      } catch (err) {
        showToast(err instanceof Error ? err.message : t('common.error'))
      } finally {
        intentBusyRef.current = false
      }
    })()
  }, [
    pendingWorkspaceIntent,
    loading,
    onClearPendingWorkspaceIntent,
    mergeSpace,
    drawerPinned,
    handleCreatePage,
    findLatestPageInSpace,
    pages,
    openPage,
    showToast,
    t,
  ])

  const handleSelectSpace = useCallback((space: SpaceItem) => {
    setTrashOpen(false)
    setActiveSpaceId(space.id)
    const latest = findLatestPageInSpace(pages, space.id)
    if (latest) {
      void openPage(latest.id)
    } else {
      setSelectedPageId(null)
      setCurrentBundle(null)
    }
  }, [findLatestPageInSpace, openPage, pages])

  const handleBindAndOpenWorkspace = useCallback(async (ws: WorkspaceEntry) => {
    try {
      const res = await notionApi.ensureWorkspaceSpace({
        workspacePath: ws.path,
        workspaceName: ws.name,
      })
      mergeSpace(res.space)
      setActiveSpaceId(res.space.id)
      const latest = findLatestPageInSpace(pages, res.space.id)
      if (latest) {
        await openPage(latest.id)
      } else {
        setSelectedPageId(null)
        setCurrentBundle(null)
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [findLatestPageInSpace, mergeSpace, openPage, pages, showToast, t])

  const handleDuplicatePage = async (source: PageMeta) => {
    try {
      const orig = await notionApi.getPage(source.id)
      const created = await notionApi.createPage({
        spaceId: source.spaceId,
        parentId: source.parentId,
        title: `${source.title || t('page.untitled')} (copy)`,
        icon: source.icon,
        cover: source.cover,
        contentJson: orig.page.contentJson,
      })
      setPages(prev => [...prev, created.page])
      setActiveSpaceId(source.spaceId)
      setSelectedPageId(created.page.id)
      setCurrentBundle(created)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handleMovePage = async (id: string, targetSpaceId: string, targetParentId: string | null, sortOrder?: number) => {
    try {
      await notionApi.movePage({ id, targetSpaceId, targetParentId, sortOrder })
      const data = await notionApi.bootstrap()
      setPages(data.pages)
      if (selectedPageId === id) {
        const refreshed = await notionApi.getPage(id)
        setCurrentBundle(refreshed)
        setActiveSpaceId(refreshed.page.spaceId)
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handleToggleFavorite = async (page: PageMeta) => {
    const next = !page.isFavorite
    try {
      const saved = await notionApi.savePage({ id: page.id, isFavorite: next })
      setPages(prev => prev.map(p => (p.id === page.id ? saved.page : p)))
      if (currentBundle?.page.id === page.id) {
        setCurrentBundle({ ...currentBundle, page: saved.page, backlinks: saved.backlinks })
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handleTrashPage = async (page: PageMeta) => {
    try {
      const res = await notionApi.trashPage(page.id)
      const removed = new Set(res.trashedIds)
      const remaining = pages.filter(p => !removed.has(p.id))
      setPages(remaining)
      if (peekState && removed.has(peekState.pageId)) {
        closePeek()
      }
      if (selectedPageId && removed.has(selectedPageId)) {
        const fallback = findLatestPageInSpace(remaining, page.spaceId) ?? remaining[0] ?? null
        if (fallback) await openPage(fallback.id)
        else {
          setSelectedPageId(null)
          setCurrentBundle(null)
        }
      }
      void refreshDatabases()
      if (trashOpen) void refreshTrash()
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handlePageSaved = useCallback((savedPage: PageBundle['page'], backlinks: BacklinkItem[]) => {
    const oldId = savedPage.renamedFromId
    if (!savedPage.databaseId) {
      setPages((prev) => {
        if (oldId && oldId !== savedPage.id) {
          const withoutOld = prev.filter(p => p.id !== oldId)
          const exists = withoutOld.some(p => p.id === savedPage.id)
          return exists
            ? withoutOld.map(p => (p.id === savedPage.id ? { ...p, ...savedPage } : p))
            : [...withoutOld, { ...savedPage }]
        }
        const exists = prev.some(p => p.id === savedPage.id)
        return exists
          ? prev.map(p => (p.id === savedPage.id ? { ...p, ...savedPage } : p))
          : [...prev, { ...savedPage }]
      })
    }
    if (oldId && oldId !== savedPage.id) {
      setSelectedPageId(prev => (prev === oldId ? savedPage.id : prev))
    }
    setCurrentBundle((prev) => {
      if (!prev) return prev
      if (prev.page.id !== savedPage.id && (!oldId || prev.page.id !== oldId)) return prev
      return { ...prev, page: savedPage, backlinks }
    })
    setPeekBundle((prev) => {
      if (!prev || prev.page.id !== savedPage.id) return prev
      return { ...prev, page: savedPage, backlinks }
    })
    if (savedPage.databaseId) {
      setPeekRow(prev => (prev && prev.pageId === savedPage.id
        ? { ...prev, title: savedPage.title, icon: savedPage.icon, cover: savedPage.cover }
        : prev))
      setDbRefreshKey(k => k + 1)
    }
  }, [])

  const handleRescanLocalSpace = useCallback(async (spaceId: string, silent = false) => {
    try {
      const res = await notionApi.localRescan(spaceId)
      setSpaces(prev => prev.map(s => (s.id === spaceId ? { ...s, ...res.space } : s)))
      setPages(prev => [
        ...prev.filter(p => p.spaceId !== spaceId),
        ...res.pages,
      ])
      if (!silent) showToast(t('local.folderRefreshed'))
    } catch (err) {
      if (!silent) showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [showToast, t])

  const handleCreateLocalFolder = useCallback(async (spaceId: string, parentId: string | null, name: string) => {
    try {
      const bundle = await notionApi.localCreateFolder({ spaceId, parentId, name })
      await handleRescanLocalSpace(spaceId, true)
      setActiveSpaceId(spaceId)
      setTrashOpen(false)
      setSelectedPageId(bundle.page.id)
      setCurrentBundle(bundle)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [handleRescanLocalSpace, showToast, t])

  const handleSpaceSubmit = async (data: SpaceModalSubmitData) => {
    const modal = spaceModal
    setSpaceModal(null)
    if (!modal) return
    try {
      if (modal.mode === 'create') {
        const created = await notionApi.createSpace(data)
        setSpaces(prev => [...prev, created])
        setActiveSpaceId(created.id)
        if (created.storageKind === 'local_markdown') {
          const scanned = await notionApi.localRescan(created.id)
          setSpaces(prev => prev.map(s => (s.id === created.id ? { ...s, ...scanned.space } : s)))
          setPages(prev => [...prev.filter(p => p.spaceId !== created.id), ...scanned.pages])
          const firstFile = scanned.pages.find(p => p.kind !== 'folder')
          if (firstFile) {
            await openPage(firstFile.id)
          } else {
            setSelectedPageId(null)
            setCurrentBundle(null)
          }
        }
      } else if (modal.space) {
        const updated = await notionApi.updateSpace({ id: modal.space.id, ...data })
        setSpaces(prev => prev.map(s => (s.id === updated.id ? updated : s)))
        if (updated.storageKind === 'local_markdown') {
          await handleRescanLocalSpace(updated.id, true)
        }
      }
      const boot = await notionApi.bootstrap()
      setActiveHints(boot.activeWorkspaceHints)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const refreshAfterImport = useCallback(async () => {
    try {
      // Refresh the shell lists so imported pages show up immediately; the
      // existing onTreeSync effect then republishes them to FooterTreeStore.
      const [data, dbList] = await Promise.all([
        notionApi.bootstrap(),
        dbApi.list().catch(() => [] as DatabaseListItem[]),
      ])
      setSpaces(data.spaces)
      setPages(data.pages)
      setWorkspaces(data.workspaces)
      setActiveHints(data.activeWorkspaceHints)
      setAvailableDatabases(dbList)
    } catch {
      // The import already succeeded; a refresh hiccup must not report failure.
    }
  }, [])

  const handleImportMarkdown = useCallback(async (opts: any) => {
    const res = await notionApi.importMarkdown(opts)
    if (res.ok) await refreshAfterImport()
    return res
  }, [refreshAfterImport])

  const handleImportUpload = useCallback(async (opts: {
    spaceId: string
    parentId?: string | null
    filename: string
    kind: 'zip' | 'file' | 'folder'
    bytes: Uint8Array
  }) => {
    const res = await notionApi.importMarkdownUpload(opts)
    if (res.ok) await refreshAfterImport()
    return res
  }, [refreshAfterImport])

  const handleDeleteSpace = async (space: SpaceItem) => {
    try {
      await notionApi.deleteSpace(space.id)
      const nextSpaces = spaces.filter(s => s.id !== space.id)
      const nextPages = pages.filter(p => p.spaceId !== space.id)
      setSpaces(nextSpaces)
      setPages(nextPages)
      void refreshDatabases()
      if (currentBundle?.page.spaceId === space.id) {
        if (nextPages[0]) await openPage(nextPages[0].id)
        else {
          setActiveSpaceId(nextSpaces[0]?.id ?? null)
          setSelectedPageId(null)
          setCurrentBundle(null)
        }
      } else if (activeSpaceId === space.id) {
        setActiveSpaceId(nextSpaces[0]?.id ?? null)
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handlePeekTriggerAiAutofill = useCallback(async (row: DatabaseRow, property: PropertyDefinition) => {
    if (!peekDatabase) return
    const key = `${row.pageId}:${property.id}`
    setPeekAiBusyKeys((prev) => {
      const next = new Set(prev)
      next.add(key)
      return next
    })
    try {
      const res = await notionApi.runAiAutofill({
        databaseId: peekDatabase.id,
        propertyId: property.id,
        pageIds: [row.pageId],
        onlyEmpty: false,
        overwrite: true,
      })
      if (!res.ok) {
        showToast(res.error?.message || t('db.aiAutofill.failed'))
        return
      }
      const item = res.value.results.find(r => r.pageId === row.pageId)
      if (item?.status === 'updated' && item.value !== undefined) {
        setPeekRow(prev => (prev && prev.pageId === row.pageId
          ? { ...prev, properties: { ...prev.properties, [property.id]: item.value } }
          : prev))
        setDbRefreshKey(k => k + 1)
      } else if (item?.status === 'failed') {
        showToast(item.error || t('db.aiAutofill.failed'))
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('db.aiAutofill.failed'))
    } finally {
      setPeekAiBusyKeys((prev) => {
        const next = new Set(prev)
        next.delete(key)
        return next
      })
    }
  }, [peekDatabase, showToast, t])

  const activeSpace = useMemo(
    () => spaces.find(s => s.id === activeSpaceId) ?? spaces[0] ?? null,
    [spaces, activeSpaceId],
  )

  const isActiveLocalMarkdown = activeSpace?.storageKind === 'local_markdown'

  // Auto-rescan active local_markdown space on window focus (throttled >= 3s).
  useEffect(() => {
    if (!activeSpace || activeSpace.storageKind !== 'local_markdown') return
    const targetId = activeSpace.id
    const onFocus = () => {
      const now = Date.now()
      if (now - lastLocalRescanRef.current < 3000) return
      lastLocalRescanRef.current = now
      void handleRescanLocalSpace(targetId, true)
    }
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [activeSpace, handleRescanLocalSpace])

  const boundWorkspaceId = useMemo(() => {
    const boundPath = normalizeWsPath(activeSpace?.boundWorkspacePath)
    if (!boundPath) return null
    const match = workspaces.find(w => normalizeWsPath(w.path) === boundPath)
    return match?.id ?? null
  }, [activeSpace?.boundWorkspacePath, workspaces])

  const handleAskDshAiForPage = useCallback(async (page: PageMeta) => {
    try {
      const reference = makePageReferenceInsert({
        id: page.id,
        title: page.title || t('page.untitled'),
      })
      const res = await startDshChatWithReference(hostCtx, { workspaceId: boundWorkspaceId, reference })
      showToast(res.mode === 'clipboard' ? t('ai.askDshCopied') : t('ai.askDshOpened'))
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [boundWorkspaceId, hostCtx, showToast, t])

  const handleAskDshAiForDatabase = useCallback(async (schema: DatabaseSchema, _rows?: DatabaseRow[], _totalCount?: number) => {
    try {
      const reference = makeDatabaseReferenceInsert({
        id: schema.id,
        pageId: schema.pageId,
        title: schema.title || t('db.untitled'),
      })
      const res = await startDshChatWithReference(hostCtx, { workspaceId: boundWorkspaceId, reference })
      showToast(res.mode === 'clipboard' ? t('ai.askDshCopied') : t('ai.askDshOpened'))
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [boundWorkspaceId, hostCtx, showToast, t])

  const unboundWorkspaces = useMemo(() => {
    const boundKeys = new Set(spaces.map(s => normalizeWsPath(s.boundWorkspacePath)).filter(Boolean))
    return workspaces.filter(w => w.path && !boundKeys.has(normalizeWsPath(w.path)))
  }, [spaces, workspaces])

  const targetSpaceId = activeSpace?.id ?? spaces[0]?.id ?? null

  const renderTopbarLeading = (showCrumbSep: boolean) => (
    <WorkspaceTopbarLeading
      t={t}
      drawerPinned={drawerPinned}
      drawerOpen={drawerOpen}
      onToggleDrawer={() => setDrawerOpen(v => !v)}
      spaces={spaces}
      activeSpace={activeSpace}
      unboundWorkspaces={unboundWorkspaces}
      showCrumbSep={showCrumbSep}
      onSelectSpace={handleSelectSpace}
      onBindWorkspace={ws => void handleBindAndOpenWorkspace(ws)}
      onCreateSpace={() => setSpaceModal({ mode: 'create' })}
      onOpenLocalFolder={() => setSpaceModal({ mode: 'create', initialStorageKind: 'local_markdown' })}
    />
  )

  const topbarActions = (
    <WorkspaceTopbarActions
      t={t}
      disabled={!targetSpaceId}
      isLocalMarkdown={isActiveLocalMarkdown}
      onOpenSearch={() => switcher.open()}
      onOpenGraph={() => setGraphOpen(true)}
      spaceId={targetSpaceId}
      onApplyTemplate={(tplId) => {
        if (!targetSpaceId) return
        void notionApi.applyTemplate({ id: tplId, spaceId: targetSpaceId })
          .then((bundle) => {
            if (bundle?.page?.id) {
              setPages(prev => [...prev, bundle.page])
              setActiveSpaceId(bundle.page.spaceId)
              setTrashOpen(false)
              setSelectedPageId(bundle.page.id)
              setCurrentBundle(bundle)
              showToast(t('tpl.applied'))
            }
          })
          .catch((err) => showToast(err instanceof Error ? err.message : t('common.error')))
      }}
      onCreatePage={() => {
        if (targetSpaceId) void handleCreatePage(targetSpaceId, null)
      }}
      onCreateFolder={() => {
        if (targetSpaceId) {
          const parentId = currentBundle?.page.kind === 'folder' && currentBundle.page.spaceId === targetSpaceId
            ? currentBundle.page.id
            : null
          setNewFolderName('')
          setNewFolderModal({ spaceId: targetSpaceId, parentId })
        }
      }}
      onCreateDatabase={(tpl) => {
        if (targetSpaceId) void handleCreateDatabase(targetSpaceId, null, tpl)
      }}
    />
  )

  const sidebarProps = {
    t,
    width: sidebarWidth,
    onWidthChange: setSidebarWidth,
    pinned: drawerPinned,
    onTogglePin: toggleDrawerPin,
    onCollapse: () => {
      if (drawerPinned) {
        writeDrawerPinned(false)
        setDrawerPinned(false)
        setDrawerOpen(false)
      } else {
        setDrawerOpen(false)
      }
    },
    spaces,
    pages,
    activeWorkspaceHints: activeHints,
    selectedPageId,
    onSelectPage: (id: string) => {
      if (!drawerPinned) setDrawerOpen(false)
      void openPage(id)
    },
    onOpenSearch: () => {
      if (!drawerPinned) setDrawerOpen(false)
      switcher.open()
    },
    onOpenTrash: handleOpenTrash,
    onCreateSpace: () => setSpaceModal({ mode: 'create' }),
    onEditSpace: (space: SpaceItem) => setSpaceModal({ mode: 'edit', space }),
    onDeleteSpace: (space: SpaceItem) => void handleDeleteSpace(space),
    onCreatePage: (spaceId: string, parentId: string | null) => void handleCreatePage(spaceId, parentId),
    onCreateFolder: (spaceId: string, parentId: string | null) => {
      setNewFolderName('')
      setNewFolderModal({ spaceId, parentId })
    },
    onRefreshLocalSpace: (spaceId: string) => void handleRescanLocalSpace(spaceId),
    onCreateDatabase: (spaceId: string, parentId: string | null, template: DatabaseTemplate) =>
      void handleCreateDatabase(spaceId, parentId, template),
    onMovePage: (id: string, targetSpaceId: string, targetParentId: string | null, sortOrder?: number) =>
      void handleMovePage(id, targetSpaceId, targetParentId, sortOrder),
    onToggleFavorite: (page: PageMeta) => void handleToggleFavorite(page),
    onDuplicatePage: (page: PageMeta) => void handleDuplicatePage(page),
    onTrashPage: (page: PageMeta) => void handleTrashPage(page),
  }

  if (loading) {
    return (
      <div className="mn-workspace" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ color: 'var(--dsw-alias-label-secondary, #646a73)' }}>{t('common.loading')}</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mn-workspace">
        <div className="mn-empty-state" style={{ width: '100%' }}>
          <h2>{t('shell.errorTitle')}</h2>
          <p>{error}</p>
          <button type="button" className="mn-shell-btn primary" onClick={() => void loadBootstrap(selectedPageId)}>
            {t('shell.retry')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mn-workspace">
      {drawerPinned && <Sidebar mode="pinned" {...sidebarProps} />}

      {!drawerPinned && drawerOpen && (
        <>
          <div className="mn-drawer-backdrop" onClick={() => setDrawerOpen(false)} />
          <Sidebar mode="drawer" {...sidebarProps} />
        </>
      )}

      {trashOpen ? (
        <TrashView
          t={t}
          items={trashItems}
          spaces={spaces}
          loading={trashLoading}
          canGoBack={Boolean(currentBundle)}
          topbarLeading={renderTopbarLeading(true)}
          topbarActions={topbarActions}
          onBack={() => setTrashOpen(false)}
          onRestore={async (id) => {
            try {
              await notionApi.restorePage(id)
              const boot = await notionApi.bootstrap()
              setPages(boot.pages)
              void refreshDatabases()
              await refreshTrash()
              showToast(t('trash.restored'))
            } catch (err) {
              showToast(err instanceof Error ? err.message : t('common.error'))
            }
          }}
          onPurge={async (id) => {
            try {
              await notionApi.purgePage(id)
              void refreshDatabases()
              await refreshTrash()
              showToast(t('trash.purged'))
            } catch (err) {
              showToast(err instanceof Error ? err.message : t('common.error'))
            }
          }}
          onEmptyTrash={async () => {
            try {
              try {
                await notionApi.emptyTrash()
              } catch {
                // Fallback when running DSH Host hasn't been restarted to register `/pages/trash-empty` yet.
                const current = await notionApi.listTrash().catch(() => trashItems)
                for (const item of current) {
                  await notionApi.purgePage(item.id)
                }
              }
              void refreshDatabases()
              await refreshTrash()
              showToast(t('trash.emptied'))
            } catch (err) {
              showToast(err instanceof Error ? err.message : t('common.error'))
            }
          }}
        />
      ) : currentBundle ? (
        currentBundle.page.kind === 'folder' && activeSpace ? (
          <LocalFolderView
            t={t}
            space={spaces.find(s => s.id === currentBundle.page.spaceId) ?? activeSpace}
            folder={currentBundle.page}
            childrenItems={currentBundle.children}
            topbarLeading={renderTopbarLeading(false)}
            topbarExtra={topbarActions}
            onOpenEntry={id => void openPage(id)}
            onCreateFile={(spaceId, parentId) => void handleCreatePage(spaceId, parentId)}
            onCreateFolder={handleCreateLocalFolder}
            onRefresh={spaceId => void handleRescanLocalSpace(spaceId)}
          />
        ) : currentBundle.page.kind === 'database' && currentBundle.page.ownedDatabaseId ? (
          <div className="mn-main">
            <header className="mn-topbar">
              <div className="mn-topbar-left">
                {renderTopbarLeading(true)}
                <BreadcrumbTrail
                  t={t}
                  breadcrumbs={currentBundle.breadcrumbs}
                  allPages={pages}
                  currentPageId={currentBundle.page.id}
                  currentTitle={currentBundle.page.title || t('db.untitled')}
                  onNavigatePage={id => void openPage(id)}
                  onCreateSibling={(spaceId, parentId) => void handleCreatePage(spaceId, parentId)}
                />
              </div>
              <div className="mn-topbar-right">
                {topbarActions}
                <button
                  type="button"
                  className={`mn-icon-btn${currentBundle.page.isFavorite ? ' fav-active' : ''}`}
                  title={currentBundle.page.isFavorite ? t('page.unfavorite') : t('page.favorite')}
                  aria-label={currentBundle.page.isFavorite ? t('page.unfavorite') : t('page.favorite')}
                  onClick={() => void handleToggleFavorite(currentBundle.page)}
                >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill={currentBundle.page.isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 2.1l1.78 3.6 3.98.58-2.88 2.8.68 3.96L8 11.17l-3.56 1.87.68-3.96-2.88-2.8 3.98-.58L8 2.1z" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="mn-icon-btn"
                  title={t('page.moveToTrash')}
                  aria-label={t('page.moveToTrash')}
                  onClick={() => void handleTrashPage(currentBundle.page)}
                >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.8 4.2h10.4M6 4.2V3a.8.8 0 0 1 .8-.8h2.4a.8.8 0 0 1 .8.8v1.2M4.4 4.2l.6 8.2a1 1 0 0 0 1 .9h4a1 1 0 0 0 1-.9l.6-8.2" />
                  </svg>
                </button>
              </div>
            </header>
            <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
              <DatabaseView
                databaseId={currentBundle.page.ownedDatabaseId}
                t={t}
                availableDatabases={availableDatabases}
                refreshKey={dbRefreshKey}
                onOpenRow={handleOpenRow}
                onOpenDatabasePage={id => void openPage(id)}
                onAskDshAi={(schema, rows, totalCount) => void handleAskDshAiForDatabase(schema, rows, totalCount)}
                onTitleChange={(nextTitle) => {
                  setPages(prev => prev.map(p => (p.id === currentBundle.page.id ? { ...p, title: nextTitle } : p)))
                  setCurrentBundle(prev => (prev ? { ...prev, page: { ...prev.page, title: nextTitle } } : prev))
                  setAvailableDatabases(prev => prev.map(d => (d.id === currentBundle.page.ownedDatabaseId ? { ...d, title: nextTitle } : d)))
                }}
                onSchemaChange={(nextSchema) => {
                  setPages((prev) => {
                    const target = prev.find(p => p.id === nextSchema.pageId)
                    if (!target || (target.title === nextSchema.title && target.icon === nextSchema.icon)) return prev
                    return prev.map(p => (p.id === nextSchema.pageId ? { ...p, title: nextSchema.title, icon: nextSchema.icon } : p))
                  })
                  setCurrentBundle((prev) => {
                    if (!prev || prev.page.id !== nextSchema.pageId) return prev
                    if (prev.page.title === nextSchema.title && prev.page.icon === nextSchema.icon) return prev
                    return { ...prev, page: { ...prev.page, title: nextSchema.title, icon: nextSchema.icon } }
                  })
                  setAvailableDatabases((prev) => {
                    const target = prev.find(d => d.id === nextSchema.id)
                    if (!target || (target.title === nextSchema.title && target.icon === nextSchema.icon)) return prev
                    return prev.map(d => (d.id === nextSchema.id
                      ? { ...d, title: nextSchema.title, icon: nextSchema.icon }
                      : d))
                  })
                }}
              />
            </div>
          </div>
        ) : (
          <NotionEditor
            t={t}
            bundle={currentBundle}
            allPages={pages}
            sidebarCollapsed={!drawerPinned}
            topbarLeading={renderTopbarLeading(true)}
            topbarExtra={topbarActions}
            availableDatabases={availableDatabases}
            dbRefreshKey={dbRefreshKey}
            onExpandSidebar={() => setDrawerOpen(true)}
            onNavigatePage={id => void openPage(id)}
            onCreateChildPage={(spaceId, parentId) => void handleCreatePage(spaceId, parentId)}
            onTrashPage={page => void handleTrashPage(page)}
            onPageSaved={handlePageSaved}
            onOpenRow={handleOpenRow}
            onOpenDatabasePage={id => void openPage(id)}
            onDatabasesChanged={() => void refreshDatabases()}
            onRowPropsUpdated={() => setDbRefreshKey(k => k + 1)}
            onAskDshAi={() => void handleAskDshAiForPage(currentBundle.page)}
            onToast={showToast}
          />
        )
      ) : isActiveLocalMarkdown && activeSpace ? (
        <LocalFolderView
          t={t}
          space={activeSpace}
          folder={null}
          childrenItems={pages.filter(p => p.spaceId === activeSpace.id && !p.parentId && !p.isTrashed)}
          topbarLeading={renderTopbarLeading(false)}
          topbarExtra={topbarActions}
          onOpenEntry={id => void openPage(id)}
          onCreateFile={(spaceId, parentId) => void handleCreatePage(spaceId, parentId)}
          onCreateFolder={handleCreateLocalFolder}
          onRefresh={spaceId => void handleRescanLocalSpace(spaceId)}
        />
      ) : (
        <div className="mn-main">
          <header className="mn-topbar">
            <div className="mn-topbar-left">
              {renderTopbarLeading(false)}
            </div>
            <div className="mn-topbar-right">
              {topbarActions}
            </div>
          </header>
          <div className="mn-empty-state">
            <h2>{activeSpace ? `${activeSpace.icon} ${activeSpace.name}` : t('page.empty.title')}</h2>
            <p>{t('page.empty.body')}</p>
            {targetSpaceId && (
              <button
                type="button"
                className="mn-shell-btn primary"
                onClick={() => void handleCreatePage(targetSpaceId, null)}
              >
                {t('sidebar.newPage')}
              </button>
            )}
          </div>
        </div>
      )}

      {spaceModal && (
        <SpaceModal
          t={t}
          mode={spaceModal.mode}
          initial={spaceModal.space}
          initialStorageKind={spaceModal.initialStorageKind}
          workspaces={workspaces}
          onClose={() => setSpaceModal(null)}
          onSubmit={data => void handleSpaceSubmit(data)}
        />
      )}

      {newFolderModal && (
        <div className="mn-modal-backdrop" onClick={() => setNewFolderModal(null)}>
          <form
            className="mn-modal"
            style={{ maxWidth: 380 }}
            onClick={e => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault()
              const trimmed = newFolderName.trim()
              if (!trimmed) return
              const target = newFolderModal
              setNewFolderModal(null)
              setNewFolderName('')
              void handleCreateLocalFolder(target.spaceId, target.parentId, trimmed)
            }}
          >
            <div className="mn-modal-head">
              <h3>{t('local.newSubfolder')}</h3>
              <button type="button" className="mn-icon-btn" onClick={() => setNewFolderModal(null)} aria-label={t('common.close')}>✕</button>
            </div>
            <div className="mn-modal-body">
              <input
                className="mn-input"
                type="text"
                autoFocus
                placeholder={t('local.folderNamePlaceholder')}
                value={newFolderName}
                onChange={e => setNewFolderName(e.target.value)}
              />
            </div>
            <div className="mn-modal-foot">
              <button type="button" className="mn-shell-btn" onClick={() => setNewFolderModal(null)}>{t('common.cancel')}</button>
              <button type="submit" className="mn-shell-btn primary" disabled={!newFolderName.trim()}>{t('common.create')}</button>
            </div>
          </form>
        </div>
      )}

      {portabilityOpen && (
        <DataPortabilityModal
          spaces={spaces}
          activeSpaceId={activeSpaceId}
          activePageId={selectedPageId}
          activePageTitle={currentBundle?.page.title ?? pages.find(p => p.id === selectedPageId)?.title ?? null}
          t={t}
          onClose={() => setPortabilityOpen(false)}
          onExport={opts => notionApi.exportFolder(opts)}
          onImportMarkdown={handleImportMarkdown}
          onImportUpload={handleImportUpload}
          onCreateBackup={opts => notionApi.createBackup(opts)}
          onRestored={() => { void loadBootstrap(selectedPageId) }}
        />
      )}

      {graphOpen && (
        <GraphView
          spaces={spaces}
          initialSpaceId={activeSpaceId}
          t={t}
          onSelectPage={(pid) => { void openPage(pid) }}
          onClose={() => setGraphOpen(false)}
        />
      )}

      {peekState && (
        <SidePeekDrawer
          pageId={peekState.pageId}
          database={peekDatabase}
          row={peekRow}
          relationTargets={peekRelationTargets}
          onClose={closePeek}
          onOpenFullPage={(pid) => handleOpenRow(pid, 'full')}
          onUpdateProperty={peekDatabase ? (pid, prop, val) => void handlePeekUpdateProperty(pid, prop, val) : undefined}
          onTriggerAiAutofill={peekDatabase ? (row, prop) => void handlePeekTriggerAiAutofill(row, prop) : undefined}
          aiBusyKeys={peekAiBusyKeys}
          onCreateOption={peekDatabase ? handlePeekCreateOption : undefined}
          renderPageEditor={(pid) => (
            peekBundle && peekBundle.page.id === pid ? (
              <NotionEditor
                t={t}
                bundle={peekBundle}
                allPages={pages}
                sidebarCollapsed={false}
                hideTopbar
                availableDatabases={availableDatabases}
                dbRefreshKey={dbRefreshKey}
                onExpandSidebar={() => {}}
                onNavigatePage={(targetId) => handleOpenRow(targetId, 'full')}
                onCreateChildPage={(spaceId, parentId) => void handleCreatePage(spaceId, parentId)}
                onTrashPage={(page) => void handleTrashPage(page)}
                onPageSaved={handlePageSaved}
                onOpenRow={handleOpenRow}
                onOpenDatabasePage={(dbPageId) => handleOpenRow(dbPageId, 'full')}
                onDatabasesChanged={() => void refreshDatabases()}
                onRowPropsUpdated={() => setDbRefreshKey(k => k + 1)}
                onToast={showToast}
              />
            ) : (
              <div className="mn-db-loading">{t('common.loading')}</div>
            )
          )}
          t={t}
        />
      )}

      {toast && <div className="mn-toast" role="status">{toast}</div>}
    </div>
  )
}

function QuickSwitcherStyled(props: Parameters<typeof QuickSwitcher>[0]): JSX.Element {
  ensureEditorStyles()
  return <QuickSwitcher {...props} />
}

function PluginSettingsStyled(props: Parameters<typeof PluginSettings>[0]): JSX.Element {
  ensureEditorStyles()
  return <PluginSettings {...props} />
}

function SidebarFooterTreeStyled(props: Parameters<typeof SidebarFooterTree>[0]): JSX.Element | null {
  ensureEditorStyles()
  return <SidebarFooterTree {...props} />
}

export {
  Workspace,
  QuickSwitcherStyled as QuickSwitcher,
  PluginSettingsStyled as PluginSettings,
  SidebarFooterTreeStyled as SidebarFooterTree,
  registerFullLocales,
  mentionSourceImpl as mentionSource,
}
