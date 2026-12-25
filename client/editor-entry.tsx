/**
 * Lazy-loaded editor chunk entry (`lib/editor-chunk.js`).
 *
 * Injects full editor and Phase 2 database styles once when loaded, and exports
 * `{ Workspace, QuickSwitcher }` sharing the boot shell's single React instance.
 */
import { useCallback, useEffect, useState } from 'react'

import en from '../locale/en.json'
import zh from '../locale/zh.json'

import { notionApi } from './api'
import { DatabaseView } from './components/DatabaseView'
import { NotionEditor } from './components/NotionEditor'
import { OverviewPanel } from './components/OverviewPanel'
import { generateId } from './components/PropertyCell'
import { QuickSwitcher } from './components/QuickSwitcher'
import { SessionPageView } from './components/SessionPageView'
import { SidePeekDrawer } from './components/SidePeekDrawer'
import { Sidebar } from './components/Sidebar'
import { SpaceModal } from './components/SpaceModal'
import { TrashModal } from './components/TrashModal'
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

function ensureEditorStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[data-plugin="${STYLE_ATTR}"]`)) return
  const tag = document.createElement('style')
  tag.dataset.plugin = STYLE_ATTR
  tag.textContent = EDITOR_STYLES
  document.head.appendChild(tag)
}

function Workspace(props: EditorWorkspaceProps): JSX.Element {
  const { t, switcher, pendingPageId, onClearPendingPage } = props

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

  const [selectedPageId, setSelectedPageId] = useState<string | null>(null)
  const [currentBundle, setCurrentBundle] = useState<PageBundle | null>(null)

  // Side Peek drawer state for opening database rows without losing view context
  const [peekState, setPeekState] = useState<{ pageId: string; databaseId?: string } | null>(null)
  const [peekBundle, setPeekBundle] = useState<PageBundle | null>(null)
  const [peekDatabase, setPeekDatabase] = useState<DatabaseSchema | null>(null)
  const [peekRow, setPeekRow] = useState<DatabaseRow | null>(null)
  const [peekRelationTargets, setPeekRelationTargets] = useState<Record<string, RelationTargetItem[]>>({})

  const [sidebarWidth, setSidebarWidth] = useState(258)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const [spaceModal, setSpaceModal] = useState<{ mode: 'create' | 'edit'; space?: SpaceItem } | null>(null)
  const [trashOpen, setTrashOpen] = useState(false)
  const [trashItems, setTrashItems] = useState<PageMeta[]>([])
  const [trashLoading, setTrashLoading] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast(prev => (prev === msg ? null : prev))
    }, 2200)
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
    setSelectedPageId(pageId)
    try {
      const bundle = await notionApi.getPage(pageId)
      setCurrentBundle(bundle)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [showToast, t])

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
          setPeekRelationTargets(dbRes.relationTargets ?? {})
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
      const [data, dbList] = await Promise.all([
        notionApi.bootstrap(),
        dbApi.list().catch(() => [] as DatabaseListItem[]),
      ])
      setSpaces(data.spaces)
      setPages(data.pages)
      setWorkspaces(data.workspaces)
      setActiveHints(data.activeWorkspaceHints)
      setAvailableDatabases(dbList)

      const initialId = preferredPageId && data.pages.some(p => p.id === preferredPageId)
        ? preferredPageId
        : (data.pages[0]?.id ?? null)

      if (initialId) {
        await openPage(initialId)
      } else {
        setSelectedPageId(null)
        setCurrentBundle(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [openPage])

  useEffect(() => {
    void loadBootstrap(pendingPageId)
    if (pendingPageId && onClearPendingPage) onClearPendingPage()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Listen to Quick Switcher page selection events.
  useEffect(() => switcher.onSelectPage((pageId) => {
    void openPage(pageId)
  }), [switcher, openPage])

  useEffect(() => {
    if (pendingPageId && !loading) {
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

  const handleOpenTrash = () => {
    setTrashOpen(true)
    void refreshTrash()
  }

  const handleCreatePage = async (spaceId: string, parentId: string | null) => {
    try {
      const bundle = await notionApi.createPage({ spaceId, parentId, title: '' })
      setPages(prev => [...prev, bundle.page])
      setSelectedPageId(bundle.page.id)
      setCurrentBundle(bundle)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handleCreateDatabase = async (spaceId: string, parentId: string | null, template: DatabaseTemplate) => {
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
      void refreshDatabases()
      await openPage(created.page.id)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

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
        const fallback = remaining[0]?.id ?? null
        if (fallback) await openPage(fallback)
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

  const handleCopyLink = (page: PageMeta) => {
    const token = `[[${page.title || t('page.untitled')}]]`
    void navigator.clipboard?.writeText(token).then(
      () => showToast(t('page.copiedLink')),
      () => showToast(t('common.error')),
    )
  }

  const handlePageSaved = useCallback((savedPage: PageBundle['page'], backlinks: BacklinkItem[]) => {
    setPages(prev => prev.map(p => (p.id === savedPage.id ? { ...savedPage } : p)))
    setCurrentBundle((prev) => {
      if (!prev || prev.page.id !== savedPage.id) return prev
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

  const handleSpaceSubmit = async (data: { name: string; icon: string; boundWorkspacePath: string | null }) => {
    const modal = spaceModal
    setSpaceModal(null)
    if (!modal) return
    try {
      if (modal.mode === 'create') {
        const created = await notionApi.createSpace(data)
        setSpaces(prev => [...prev, created])
      } else if (modal.space) {
        const updated = await notionApi.updateSpace({ id: modal.space.id, ...data })
        setSpaces(prev => prev.map(s => (s.id === updated.id ? updated : s)))
      }
      const boot = await notionApi.bootstrap()
      setActiveHints(boot.activeWorkspaceHints)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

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
          setSelectedPageId(null)
          setCurrentBundle(null)
        }
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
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
      {!sidebarCollapsed && (
        <Sidebar
          t={t}
          width={sidebarWidth}
          onWidthChange={setSidebarWidth}
          onCollapse={() => setSidebarCollapsed(true)}
          spaces={spaces}
          pages={pages}
          activeWorkspaceHints={activeHints}
          selectedPageId={selectedPageId}
          onSelectPage={id => void openPage(id)}
          onOpenSearch={() => switcher.open()}
          onOpenTrash={handleOpenTrash}
          onCreateSpace={() => setSpaceModal({ mode: 'create' })}
          onEditSpace={space => setSpaceModal({ mode: 'edit', space })}
          onDeleteSpace={space => void handleDeleteSpace(space)}
          onCreatePage={(spaceId, parentId) => void handleCreatePage(spaceId, parentId)}
          onCreateDatabase={(spaceId, parentId, template) => void handleCreateDatabase(spaceId, parentId, template)}
          onMovePage={(id, targetSpaceId, targetParentId, sortOrder) => void handleMovePage(id, targetSpaceId, targetParentId, sortOrder)}
          onToggleFavorite={page => void handleToggleFavorite(page)}
          onCopyLink={handleCopyLink}
          onDuplicatePage={page => void handleDuplicatePage(page)}
          onTrashPage={page => void handleTrashPage(page)}
        />
      )}

      {currentBundle ? (
        currentBundle.page.kind === 'database' && currentBundle.page.ownedDatabaseId ? (
          <div className="mn-main">
            <header className="mn-topbar">
              <div className="mn-topbar-left">
                {sidebarCollapsed && (
                  <button
                    type="button"
                    className="mn-icon-btn"
                    title={t('sidebar.expand')}
                    onClick={() => setSidebarCollapsed(false)}
                  >
                    »
                  </button>
                )}
                <nav className="mn-breadcrumbs" aria-label="Breadcrumb">
                  {currentBundle.breadcrumbs.map((crumb, idx) => (
                    <span key={crumb.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
                      {idx > 0 && <span className="mn-crumb-sep">/</span>}
                      <button
                        type="button"
                        className={`mn-crumb-btn${idx === currentBundle.breadcrumbs.length - 1 ? ' current' : ''}`}
                        onClick={() => {
                          if (crumb.id !== currentBundle.page.id) void openPage(crumb.id)
                        }}
                      >
                        {crumb.icon && <span>{crumb.icon}</span>}
                        <span>{crumb.id === currentBundle.page.id ? (currentBundle.page.title || t('db.untitled')) : (crumb.title || t('page.untitled'))}</span>
                      </button>
                    </span>
                  ))}
                </nav>
              </div>
              <div className="mn-topbar-right">
                <button
                  type="button"
                  className={`mn-icon-btn${currentBundle.page.isFavorite ? ' active' : ''}`}
                  title={currentBundle.page.isFavorite ? t('page.unfavorite') : t('page.favorite')}
                  onClick={() => void handleToggleFavorite(currentBundle.page)}
                >
                  {currentBundle.page.isFavorite ? '★' : '☆'}
                </button>
                <button
                  type="button"
                  className="mn-icon-btn"
                  title={t('page.moveToTrash')}
                  onClick={() => void handleTrashPage(currentBundle.page)}
                >
                  🗑️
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
                onTitleChange={(nextTitle) => {
                  setPages(prev => prev.map(p => (p.id === currentBundle.page.id ? { ...p, title: nextTitle } : p)))
                  setCurrentBundle(prev => (prev ? { ...prev, page: { ...prev.page, title: nextTitle } } : prev))
                  setAvailableDatabases(prev => prev.map(d => (d.id === currentBundle.page.ownedDatabaseId ? { ...d, title: nextTitle } : d)))
                }}
                onSchemaChange={(nextSchema) => {
                  setPages(prev => prev.map(p => (p.id === nextSchema.pageId ? { ...p, title: nextSchema.title, icon: nextSchema.icon } : p)))
                  setCurrentBundle(prev => (prev && prev.page.id === nextSchema.pageId
                    ? { ...prev, page: { ...prev.page, title: nextSchema.title, icon: nextSchema.icon } }
                    : prev))
                  setAvailableDatabases(prev => prev.map(d => (d.id === nextSchema.id
                    ? { ...d, title: nextSchema.title, icon: nextSchema.icon }
                    : d)))
                }}
              />
            </div>
          </div>
        ) : (
          <NotionEditor
            t={t}
            bundle={currentBundle}
            allPages={pages}
            sidebarCollapsed={sidebarCollapsed}
            availableDatabases={availableDatabases}
            dbRefreshKey={dbRefreshKey}
            onExpandSidebar={() => setSidebarCollapsed(false)}
            onNavigatePage={id => void openPage(id)}
            onCreateChildPage={(spaceId, parentId) => void handleCreatePage(spaceId, parentId)}
            onTrashPage={page => void handleTrashPage(page)}
            onCopyLink={handleCopyLink}
            onPageSaved={handlePageSaved}
            onOpenRow={handleOpenRow}
            onOpenDatabasePage={id => void openPage(id)}
            onDatabasesChanged={() => void refreshDatabases()}
            onRowPropsUpdated={() => setDbRefreshKey(k => k + 1)}
            onToast={showToast}
          />
        )
      ) : (
        <div className="mn-main">
          <header className="mn-topbar">
            <div className="mn-topbar-left">
              {sidebarCollapsed && (
                <button type="button" className="mn-icon-btn" onClick={() => setSidebarCollapsed(false)}>»</button>
              )}
            </div>
          </header>
          <div className="mn-empty-state">
            <h2>{t('page.empty.title')}</h2>
            <p>{t('page.empty.body')}</p>
            {spaces[0] && (
              <button
                type="button"
                className="mn-shell-btn primary"
                onClick={() => void handleCreatePage(spaces[0].id, null)}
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
          workspaces={workspaces}
          onClose={() => setSpaceModal(null)}
          onSubmit={data => void handleSpaceSubmit(data)}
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
                onCopyLink={handleCopyLink}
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

      {trashOpen && (
        <TrashModal
          t={t}
          items={trashItems}
          loading={trashLoading}
          onClose={() => setTrashOpen(false)}
          onRestore={async (id) => {
            await notionApi.restorePage(id)
            const boot = await notionApi.bootstrap()
            setPages(boot.pages)
            void refreshDatabases()
            void refreshTrash()
          }}
          onPurge={async (id) => {
            await notionApi.purgePage(id)
            void refreshDatabases()
            void refreshTrash()
          }}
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

export {
  Workspace,
  OverviewPanel,
  SessionPageView,
  QuickSwitcherStyled as QuickSwitcher,
  registerFullLocales,
}
