/**
 * Conversation View tab (`conversation.view` id `'my-notion'`).
 *
 * Renders a full-width Notion Page or Database canvas inside a DSH Session
 * with NO duplicate left sidebar, using a compact topbar `<SubpageTreePopover />`
 * for nested child pages and `<SidePeekDrawer />` for database rows.
 *
 * Hides DSH's chat composer seat ONLY while viewing a Page-backed session by
 * setting `data-mn-page-view="true"` on the closest `[data-conversation-content]`
 * element (and always cleaning it up on unmount!).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { notionApi } from '../api'
import { dbApi } from '../db-api'
import { ensureDatabaseStyles } from '../db-styles'
import type {
  DatabaseListItem,
  DatabaseRow,
  DatabaseSchema,
  DatabaseTemplate,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from '../db-types'
import { EDITOR_STYLES } from '../styles'
import type {
  BacklinkItem,
  PageBundle,
  PageMeta,
  SessionPageViewProps,
} from '../types'
import { DatabaseView } from './DatabaseView'
import { NotionEditor } from './NotionEditor'
import { generateId } from './PropertyCell'
import { SidePeekDrawer } from './SidePeekDrawer'
import { SubpageTreePopover } from './SubpageTreePopover'

const STYLE_ATTR = 'dsh-my-notion-editor'

function ensureEditorStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[data-plugin="${STYLE_ATTR}"]`)) return
  const tag = document.createElement('style')
  tag.dataset.plugin = STYLE_ATTR
  tag.textContent = EDITOR_STYLES
  document.head.appendChild(tag)
}

export function SessionPageView(props: SessionPageViewProps): JSX.Element {
  const {
    t, sessionId, switcher, pendingPageId, onClearPendingPage,
    onMappingChange, onPageUpdated, onPagesTrashed,
  } = props

  ensureEditorStyles()
  ensureDatabaseStyles()

  const hostRef = useRef<HTMLDivElement | null>(null)
  const [loading, setLoading] = useState(true)
  const [attaching, setAttaching] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rootPage, setRootPage] = useState<PageMeta | null>(null)
  const [currentBundle, setCurrentBundle] = useState<PageBundle | null>(null)
  const [allPages, setAllPages] = useState<PageMeta[]>([])
  const [availableDatabases, setAvailableDatabases] = useState<DatabaseListItem[]>([])
  const [dbRefreshKey, setDbRefreshKey] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  const [peekState, setPeekState] = useState<{ pageId: string; databaseId?: string } | null>(null)
  const [peekBundle, setPeekBundle] = useState<PageBundle | null>(null)
  const [peekDatabase, setPeekDatabase] = useState<DatabaseSchema | null>(null)
  const [peekRow, setPeekRow] = useState<DatabaseRow | null>(null)
  const [peekRelationTargets, setPeekRelationTargets] = useState<Record<string, RelationTargetItem[]>>({})

  const isPageBacked = Boolean(currentBundle)

  // Toggle `data-mn-page-view="true"` on closest `[data-conversation-content]`
  // so DSH's composer seat hides ONLY in document view and restores cleanly on unmount.
  useEffect(() => {
    const container = hostRef.current?.closest?.('[data-conversation-content]') as HTMLElement | null
    if (!container) return
    if (isPageBacked) {
      container.setAttribute('data-mn-page-view', 'true')
    } else {
      container.removeAttribute('data-mn-page-view')
    }
    return () => {
      container.removeAttribute('data-mn-page-view')
    }
  }, [isPageBacked, sessionId])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast(prev => (prev === msg ? null : prev))
    }, 2200)
  }, [])

  const refreshMetadata = useCallback(async () => {
    try {
      const [boot, dbs] = await Promise.all([
        notionApi.bootstrap(),
        dbApi.list().catch(() => [] as DatabaseListItem[]),
      ])
      setAllPages(boot.pages)
      setAvailableDatabases(dbs)
    } catch {
      // Non-fatal.
    }
  }, [])

  const loadSessionPage = useCallback(async () => {
    if (!sessionId) {
      setLoading(false)
      setCurrentBundle(null)
      setRootPage(null)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const [res, boot, dbs] = await Promise.all([
        notionApi.getPageBySession(sessionId),
        notionApi.bootstrap(),
        dbApi.list().catch(() => [] as DatabaseListItem[]),
      ])
      setAllPages(boot.pages)
      setAvailableDatabases(dbs)
      if (res && res.page) {
        const bundle = res as PageBundle
        setRootPage(bundle.page)
        setCurrentBundle(bundle)
      } else {
        setRootPage(null)
        setCurrentBundle(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [sessionId])

  useEffect(() => {
    void loadSessionPage()
  }, [loadSessionPage])

  const openPage = useCallback(async (pageId: string) => {
    try {
      const bundle = await notionApi.getPage(pageId)
      setCurrentBundle(bundle)
      if (bundle.page.sessionId === sessionId) {
        setRootPage(bundle.page)
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [sessionId, showToast, t])

  // Navigate via Quick Switcher when active.
  useEffect(() => switcher.onSelectPage((pageId) => {
    void openPage(pageId)
  }), [switcher, openPage])

  useEffect(() => {
    if (pendingPageId && !loading) {
      void openPage(pendingPageId)
      onClearPendingPage?.()
    }
  }, [pendingPageId, loading, openPage, onClearPendingPage])

  const handleAttach = async (kind: 'page' | 'database', template: DatabaseTemplate = 'blank') => {
    if (!sessionId || attaching) return
    setAttaching(true)
    setError(null)
    try {
      const created = await notionApi.createSessionPage({
        attachSessionId: sessionId,
        kind,
        template,
      })
      onMappingChange?.(created.mapping)
      const bundle = await notionApi.getPage(created.page.id)
      setRootPage(bundle.page)
      setCurrentBundle(bundle)
      void refreshMetadata()
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setAttaching(false)
    }
  }

  const handleCreateChildPage = async (spaceId: string, parentId: string | null) => {
    try {
      const bundle = await notionApi.createPage({ spaceId, parentId, title: '' })
      setAllPages(prev => [...prev, bundle.page])
      setCurrentBundle(bundle)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handleCreateChildDatabase = async (spaceId: string, parentId: string | null, template: DatabaseTemplate) => {
    const titles: Record<DatabaseTemplate, string> = {
      blank: t('db.template.blankTitle'),
      tasks: t('db.template.tasksTitle'),
      notes: t('db.template.notesTitle'),
    }
    try {
      const created = await dbApi.create({ spaceId, parentId, title: titles[template], template, isInline: false })
      setAllPages(prev => [...prev, created.page])
      void refreshMetadata()
      await openPage(created.page.id)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handleMovePage = async (id: string, targetSpaceId: string, targetParentId: string | null) => {
    try {
      await notionApi.movePage({ id, targetSpaceId, targetParentId })
      await refreshMetadata()
      if (currentBundle?.page.id === id) {
        await openPage(id)
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }

  const handleToggleFavorite = async (page: PageMeta) => {
    try {
      const saved = await notionApi.savePage({ id: page.id, isFavorite: !page.isFavorite })
      setAllPages(prev => prev.map(p => (p.id === page.id ? saved.page : p)))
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
      onPagesTrashed?.(res.trashedIds)
      const removed = new Set(res.trashedIds)
      setAllPages(prev => prev.filter(p => !removed.has(p.id)))
      if (peekState && removed.has(peekState.pageId)) {
        setPeekState(null)
      }
      if (rootPage && removed.has(rootPage.id)) {
        setRootPage(null)
        setCurrentBundle(null)
      } else if (currentBundle && removed.has(currentBundle.page.id) && rootPage) {
        await openPage(rootPage.id)
      }
      showToast(t('trash.title'))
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
    setAllPages(prev => prev.map(p => (p.id === savedPage.id ? { ...savedPage } : p)))
    setCurrentBundle(prev => (prev && prev.page.id === savedPage.id ? { ...prev, page: savedPage, backlinks } : prev))
    setPeekBundle(prev => (prev && prev.page.id === savedPage.id ? { ...prev, page: savedPage, backlinks } : prev))
    if (rootPage && rootPage.id === savedPage.id) {
      setRootPage(savedPage)
    }
    onPageUpdated?.(savedPage.id, { title: savedPage.title, icon: savedPage.icon })
    if (savedPage.databaseId) {
      setPeekRow(prev => (prev && prev.pageId === savedPage.id
        ? { ...prev, title: savedPage.title, icon: savedPage.icon, cover: savedPage.cover }
        : prev))
      setDbRefreshKey(k => k + 1)
    }
  }, [rootPage, onPageUpdated])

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
        const dbRes = await dbApi.get({ databaseId: dbId, limit: 1 })
        setPeekDatabase(dbRes.database)
        setPeekRelationTargets(dbRes.relationTargets ?? {})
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
      void openPage(pageId)
      return
    }
    setPeekState({ pageId })
    setPeekBundle(null)
    setPeekDatabase(null)
    setPeekRow(null)
    void loadPeek(pageId)
  }, [openPage, loadPeek])

  const handlePeekUpdateProperty = useCallback(async (pageId: string, property: PropertyDefinition, value: unknown) => {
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
      const updated = await dbApi.updateRowProps({ pageId, properties: { [property.id]: value } })
      setPeekRow(prev => (prev && prev.pageId === pageId ? { ...prev, ...updated } : prev))
      setDbRefreshKey(k => k + 1)
    } catch (err) {
      if (prevRow) setPeekRow(prevRow)
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [peekRow, showToast, t])

  const handlePeekCreateOption = useCallback(async (propertyId: string, label: string, color: OptionColor): Promise<PropertyOption | null> => {
    if (!peekDatabase) return null
    const opt: PropertyOption = { id: generateId('opt'), label, color }
    const nextProps = peekDatabase.properties.map(p => (p.id === propertyId ? { ...p, options: [...(p.options ?? []), opt] } : p))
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

  const subpagesPopover = useMemo(() => {
    if (!rootPage || !currentBundle) return null
    return (
      <SubpageTreePopover
        t={t}
        rootPage={rootPage}
        currentPageId={currentBundle.page.id}
        allPages={allPages}
        onSelectPage={id => void openPage(id)}
        onCreateChildPage={(sp, pid) => void handleCreateChildPage(sp, pid)}
        onCreateChildDatabase={(sp, pid, tpl) => void handleCreateChildDatabase(sp, pid, tpl)}
        onMovePage={(id, sp, pid) => void handleMovePage(id, sp, pid)}
      />
    )
  }, [t, rootPage, currentBundle, allPages, openPage])

  if (loading) {
    return (
      <div ref={hostRef} className="mn-conv-shell" style={{ alignItems: 'center', justifyContent: 'center', padding: 48 }}>
        <span style={{ color: 'var(--dsw-alias-label-secondary, #646a73)', fontSize: 13 }}>{t('common.loading')}</span>
      </div>
    )
  }

  if (error) {
    return (
      <div ref={hostRef} className="mn-conv-shell">
        <div className="mn-conv-attach">
          <h2>{t('shell.errorTitle')}</h2>
          <p>{error}</p>
          <button type="button" className="mn-shell-btn primary" onClick={() => void loadSessionPage()}>
            {t('shell.retry')}
          </button>
        </div>
      </div>
    )
  }

  if (!currentBundle) {
    return (
      <div ref={hostRef} className="mn-conv-shell">
        <div className="mn-conv-attach">
          <div style={{ fontSize: 28 }}>📄</div>
          <h2>{t('conv.attachTitle')}</h2>
          <p>{t('conv.attachBody')}</p>
          <div className="mn-conv-attach-actions">
            <button
              type="button"
              className="mn-shell-btn primary"
              disabled={attaching}
              onClick={() => void handleAttach('page')}
            >
              {attaching ? t('newDoc.creating') : t('conv.attachPage')}
            </button>
            <button
              type="button"
              className="mn-shell-btn"
              disabled={attaching}
              onClick={() => void handleAttach('database', 'blank')}
            >
              {t('conv.attachDb')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div ref={hostRef} className="mn-conv-shell">
      {currentBundle.page.kind === 'database' && currentBundle.page.ownedDatabaseId ? (
        <div className="mn-main">
          <header className="mn-topbar">
            <div className="mn-topbar-left">
              <nav className="mn-breadcrumbs" aria-label="Breadcrumb">
                {currentBundle.breadcrumbs.map((crumb, idx) => (
                  <span key={crumb.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
                    {idx > 0 && <span className="mn-crumb-sep">/</span>}
                    <button
                      type="button"
                      className={`mn-crumb-btn${idx === currentBundle.breadcrumbs.length - 1 ? ' current' : ''}`}
                      onClick={() => { if (crumb.id !== currentBundle.page.id) void openPage(crumb.id) }}
                    >
                      {crumb.icon && <span>{crumb.icon}</span>}
                      <span>{crumb.id === currentBundle.page.id ? (currentBundle.page.title || t('db.untitled')) : (crumb.title || t('page.untitled'))}</span>
                    </button>
                  </span>
                ))}
              </nav>
              {subpagesPopover}
            </div>
            <div className="mn-topbar-right">
              <button
                type="button"
                className="mn-icon-btn"
                title={t('sidebar.search')}
                onClick={() => switcher.open()}
              >
                🔍
              </button>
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
                setAllPages(prev => prev.map(p => (p.id === currentBundle.page.id ? { ...p, title: nextTitle } : p)))
                setCurrentBundle(prev => (prev ? { ...prev, page: { ...prev.page, title: nextTitle } } : prev))
                onPageUpdated?.(currentBundle.page.id, { title: nextTitle })
              }}
              onSchemaChange={(nextSchema) => {
                setAllPages(prev => prev.map(p => (p.id === nextSchema.pageId ? { ...p, title: nextSchema.title, icon: nextSchema.icon } : p)))
                setCurrentBundle(prev => (prev && prev.page.id === nextSchema.pageId
                  ? { ...prev, page: { ...prev.page, title: nextSchema.title, icon: nextSchema.icon } }
                  : prev))
                onPageUpdated?.(nextSchema.pageId, { title: nextSchema.title, icon: nextSchema.icon })
              }}
            />
          </div>
        </div>
      ) : (
        <NotionEditor
          t={t}
          bundle={currentBundle}
          allPages={allPages}
          sidebarCollapsed={false}
          topbarExtra={subpagesPopover}
          availableDatabases={availableDatabases}
          dbRefreshKey={dbRefreshKey}
          onExpandSidebar={() => {}}
          onNavigatePage={id => void openPage(id)}
          onCreateChildPage={(spaceId, parentId) => void handleCreateChildPage(spaceId, parentId)}
          onTrashPage={page => void handleTrashPage(page)}
          onCopyLink={handleCopyLink}
          onPageSaved={handlePageSaved}
          onOpenRow={handleOpenRow}
          onOpenDatabasePage={id => void openPage(id)}
          onDatabasesChanged={() => void refreshMetadata()}
          onRowPropsUpdated={() => setDbRefreshKey(k => k + 1)}
          onToast={showToast}
        />
      )}

      {peekState && (
        <SidePeekDrawer
          pageId={peekState.pageId}
          database={peekDatabase}
          row={peekRow}
          relationTargets={peekRelationTargets}
          onClose={() => { setPeekState(null); setPeekBundle(null); setPeekDatabase(null); setPeekRow(null) }}
          onOpenFullPage={pid => handleOpenRow(pid, 'full')}
          onUpdateProperty={peekDatabase ? (pid, prop, val) => void handlePeekUpdateProperty(pid, prop, val) : undefined}
          onCreateOption={peekDatabase ? handlePeekCreateOption : undefined}
          renderPageEditor={(pid) => (
            peekBundle && peekBundle.page.id === pid ? (
              <NotionEditor
                t={t}
                bundle={peekBundle}
                allPages={allPages}
                sidebarCollapsed={false}
                hideTopbar
                availableDatabases={availableDatabases}
                dbRefreshKey={dbRefreshKey}
                onExpandSidebar={() => {}}
                onNavigatePage={targetId => handleOpenRow(targetId, 'full')}
                onCreateChildPage={(spaceId, parentId) => void handleCreateChildPage(spaceId, parentId)}
                onTrashPage={page => void handleTrashPage(page)}
                onCopyLink={handleCopyLink}
                onPageSaved={handlePageSaved}
                onOpenRow={handleOpenRow}
                onOpenDatabasePage={dbPageId => handleOpenRow(dbPageId, 'full')}
                onDatabasesChanged={() => void refreshMetadata()}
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
