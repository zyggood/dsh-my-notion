/**
 * Lightweight Overview & Trash panel rendered inside `main` slot (id `dsh-my-notion`).
 *
 * Replaces the redundant second permanent left sidebar:
 * - Top bar: Search trigger (Ctrl+Shift+K), + New page / database dropdown, Overview | Trash tabs
 * - Workspace filter pills (`All workspaces` + each workspace/space)
 * - Overview tab: Favorites row, Databases grid, Recent pages list (badged by workspace)
 * - Clicking an entry with `sessionId` (or `rootSessionId`) opens its DSH Session!
 * - Clicking a legacy/orphan page opens a focused single-page viewer with "Back to overview".
 * - Trash tab: Restore & Delete forever actions.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { notionApi } from '../api'
import { dbApi } from '../db-api'
import { ensureDatabaseStyles } from '../db-styles'
import type { DatabaseListItem, DatabaseTemplate } from '../db-types'
import { EDITOR_STYLES } from '../styles'
import type {
  BacklinkItem,
  OverviewDatabaseItem,
  OverviewPanelProps,
  OverviewPayload,
  PageBundle,
  PageMeta,
} from '../types'
import { DatabaseView } from './DatabaseView'
import { NotionEditor } from './NotionEditor'

const STYLE_ATTR = 'dsh-my-notion-editor'

function ensureEditorStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[data-plugin="${STYLE_ATTR}"]`)) return
  const tag = document.createElement('style')
  tag.dataset.plugin = STYLE_ATTR
  tag.textContent = EDITOR_STYLES
  document.head.appendChild(tag)
}

function formatShortTime(ts: number): string {
  if (!ts) return ''
  try {
    const d = new Date(ts)
    const now = Date.now()
    const diff = now - ts
    if (diff < 60_000) return 'now'
    if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m`
    if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h`
    return `${d.getMonth() + 1}/${d.getDate()}`
  } catch {
    return ''
  }
}

export function OverviewPanel(props: OverviewPanelProps): JSX.Element {
  const {
    t, switcher, pendingPageId, onClearPendingPage,
    onOpenSession, onMappingChange, onPagesTrashed, onRefreshSessionMap,
  } = props

  ensureEditorStyles()
  ensureDatabaseStyles()

  const [tab, setTab] = useState<'overview' | 'trash'>('overview')
  const [spaceFilter, setSpaceFilter] = useState<string | null>(null)
  const [overview, setOverview] = useState<OverviewPayload | null>(null)
  const [trashItems, setTrashItems] = useState<PageMeta[]>([])
  const [loading, setLoading] = useState(true)
  const [trashLoading, setTrashLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  // Focused single-page viewer for legacy/orphan pages without a bound DSH Session
  const [focusedBundle, setFocusedBundle] = useState<PageBundle | null>(null)
  const [allPages, setAllPages] = useState<PageMeta[]>([])
  const [availableDbs, setAvailableDbs] = useState<DatabaseListItem[]>([])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast(prev => (prev === msg ? null : prev))
    }, 2200)
  }, [])

  const loadOverview = useCallback(async (targetSpaceId: string | null = spaceFilter) => {
    setLoading(true)
    setError(null)
    try {
      const data = await notionApi.getOverview(targetSpaceId ? { spaceId: targetSpaceId } : {})
      setOverview(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [spaceFilter])

  const loadTrash = useCallback(async () => {
    setTrashLoading(true)
    try {
      setTrashItems(await notionApi.listTrash())
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    } finally {
      setTrashLoading(false)
    }
  }, [showToast, t])

  useEffect(() => {
    void loadOverview(spaceFilter)
  }, [spaceFilter, loadOverview])

  useEffect(() => {
    if (tab === 'trash') void loadTrash()
  }, [tab, loadTrash])

  useEffect(() => {
    if (!menuOpen) return
    const onDocDown = (e: MouseEvent) => {
      if (menuRef.current?.contains(e.target as Node | null)) return
      setMenuOpen(false)
    }
    document.addEventListener('mousedown', onDocDown, true)
    return () => { document.removeEventListener('mousedown', onDocDown, true) }
  }, [menuOpen])

  const spaceById = useMemo(() => {
    const map = new Map<string, { name: string; icon: string; boundWorkspacePath: string | null }>()
    for (const s of overview?.spaces ?? []) {
      map.set(s.id, { name: s.name, icon: s.icon, boundWorkspacePath: s.boundWorkspacePath })
    }
    return map
  }, [overview])

  const openFocusedPage = useCallback(async (pageId: string) => {
    try {
      const [bundle, boot, dbs] = await Promise.all([
        notionApi.getPage(pageId),
        notionApi.bootstrap(),
        dbApi.list().catch(() => [] as DatabaseListItem[]),
      ])
      setAllPages(boot.pages)
      setAvailableDbs(dbs)
      setFocusedBundle(bundle)
    } catch (err) {
      showToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [showToast, t])

  const handleOpenEntry = useCallback((entry: { id?: string; pageId?: string; sessionId?: string | null; rootSessionId?: string | null }) => {
    const targetSession = entry.sessionId || entry.rootSessionId
    const pid = entry.pageId || entry.id || ''
    if (targetSession && onOpenSession) {
      onOpenSession(targetSession, pid)
      return
    }
    if (pid) void openFocusedPage(pid)
  }, [onOpenSession, openFocusedPage])

  // Handle Quick Switcher selection
  useEffect(() => switcher.onSelectPage((pageId) => {
    void notionApi.getPage(pageId).then((bundle) => {
      if (bundle.page.sessionId && onOpenSession) {
        onOpenSession(bundle.page.sessionId, pageId)
      } else {
        void openFocusedPage(pageId)
      }
    }).catch(() => {})
  }), [switcher, onOpenSession, openFocusedPage])

  useEffect(() => {
    if (pendingPageId) {
      void notionApi.getPage(pendingPageId).then((bundle) => {
        if (bundle.page.sessionId && onOpenSession) {
          onOpenSession(bundle.page.sessionId, pendingPageId)
        } else {
          void openFocusedPage(pendingPageId)
        }
      }).catch(() => {})
      onClearPendingPage?.()
    }
  }, [pendingPageId, onOpenSession, openFocusedPage, onClearPendingPage])

  const handleCreate = async (kind: 'page' | 'database', template?: DatabaseTemplate) => {
    setMenuOpen(false)
    const activeSpace = spaceFilter ? overview?.spaces.find(s => s.id === spaceFilter) : null
    const targetCwd = activeSpace?.boundWorkspacePath || overview?.workspaces[0]?.path || null
    const targetName = activeSpace?.name || overview?.workspaces[0]?.name || null
    try {
      const created = await notionApi.createSessionPage({
        cwd: targetCwd,
        workspaceName: targetName,
        kind,
        ...(template ? { template } : {}),
      })
      onMappingChange?.(created.mapping)
      if (onOpenSession) {
        onOpenSession(created.sessionId, created.page.id)
      } else {
        void openFocusedPage(created.page.id)
      }
    } catch {
      // Fallback: create standalone page in SQLite if DSH agents service isn't available
      try {
        const spId = spaceFilter || overview?.spaces[0]?.id
        if (!spId) return
        if (kind === 'database') {
          const res = await dbApi.create({ spaceId: spId, title: t(`db.template.${template || 'blank'}Title`), template: template || 'blank', isInline: false })
          void openFocusedPage(res.page.id)
        } else {
          const b = await notionApi.createPage({ spaceId: spId, title: '' })
          void openFocusedPage(b.page.id)
        }
        void loadOverview(spaceFilter)
      } catch (err) {
        showToast(err instanceof Error ? err.message : t('newDoc.error'))
      }
    }
  }

  const handleFocusedSaved = useCallback((savedPage: PageBundle['page'], backlinks: BacklinkItem[]) => {
    setFocusedBundle(prev => (prev && prev.page.id === savedPage.id ? { ...prev, page: savedPage, backlinks } : prev))
    setAllPages(prev => prev.map(p => (p.id === savedPage.id ? { ...savedPage } : p)))
  }, [])

  // Focused single-page viewer (no second sidebar) for orphan/legacy pages
  if (focusedBundle) {
    return (
      <div className="mn-overview">
        <header className="mn-overview-topbar" style={{ padding: '8px 16px' }}>
          <div className="mn-overview-topbar-left">
            <button
              type="button"
              className="mn-shell-btn"
              onClick={() => {
                setFocusedBundle(null)
                void loadOverview(spaceFilter)
              }}
            >
              ← {t('overview.back')}
            </button>
          </div>
          <div className="mn-overview-topbar-right">
            <button type="button" className="mn-overview-search" onClick={() => switcher.open()}>
              <span>🔍 {t('sidebar.search')}</span>
              <span className="mn-overview-kbd">{t('sidebar.searchShortcut')}</span>
            </button>
          </div>
        </header>
        <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex' }}>
          {focusedBundle.page.kind === 'database' && focusedBundle.page.ownedDatabaseId ? (
            <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
              <DatabaseView
                databaseId={focusedBundle.page.ownedDatabaseId}
                t={t}
                availableDatabases={availableDbs}
                onOpenRow={(pid) => void openFocusedPage(pid)}
                onOpenDatabasePage={(pid) => void openFocusedPage(pid)}
              />
            </div>
          ) : (
            <NotionEditor
              t={t}
              bundle={focusedBundle}
              allPages={allPages}
              sidebarCollapsed={false}
              availableDatabases={availableDbs}
              onExpandSidebar={() => {}}
              onNavigatePage={pid => void openFocusedPage(pid)}
              onCreateChildPage={async (spId, pid) => {
                const b = await notionApi.createPage({ spaceId: spId, parentId: pid, title: '' })
                setAllPages(prev => [...prev, b.page])
                setFocusedBundle(b)
              }}
              onTrashPage={async (page) => {
                const res = await notionApi.trashPage(page.id)
                onPagesTrashed?.(res.trashedIds)
                setFocusedBundle(null)
                void loadOverview(spaceFilter)
              }}
              onCopyLink={(page) => {
                void navigator.clipboard?.writeText(`[[${page.title || t('page.untitled')}]]`)
                showToast(t('page.copiedLink'))
              }}
              onPageSaved={handleFocusedSaved}
              onToast={showToast}
            />
          )}
        </div>
        {toast && <div className="mn-toast" role="status">{toast}</div>}
      </div>
    )
  }

  return (
    <div className="mn-overview">
      {/* Top Bar */}
      <header className="mn-overview-topbar">
        <div className="mn-overview-topbar-left">
          <h1 className="mn-overview-title">📚 {t('overview.title')}</h1>
          <div className="mn-overview-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'overview'}
              className={`mn-overview-tab${tab === 'overview' ? ' active' : ''}`}
              onClick={() => setTab('overview')}
            >
              {t('overview.tabOverview')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'trash'}
              className={`mn-overview-tab${tab === 'trash' ? ' active' : ''}`}
              onClick={() => setTab('trash')}
            >
              <span>{t('overview.tabTrash')}</span>
              {(overview?.trashCount ?? 0) > 0 && (
                <span className="mn-overview-badge">{overview?.trashCount}</span>
              )}
            </button>
          </div>
        </div>

        <div className="mn-overview-topbar-right">
          <button type="button" className="mn-overview-search" onClick={() => switcher.open()}>
            <span>🔍 {t('sidebar.search')}</span>
            <span className="mn-overview-kbd">{t('sidebar.searchShortcut')}</span>
          </button>

          <div ref={menuRef} style={{ position: 'relative' }}>
            <button
              type="button"
              className="mn-shell-btn primary"
              onClick={() => setMenuOpen(v => !v)}
            >
              + {t('overview.new')} ▾
            </button>
            {menuOpen && (
              <div className="mn-doc-popover" style={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0 }}>
                <button type="button" className="mn-doc-popover-item" onClick={() => void handleCreate('page')}>
                  <span>📄</span>
                  <span>{t('newDoc.newPage')}</span>
                </button>
                <div className="mn-doc-popover-sep" />
                <button type="button" className="mn-doc-popover-item" onClick={() => void handleCreate('database', 'blank')}>
                  <span>📊</span>
                  <span>{t('newDoc.blankDb')}</span>
                </button>
                <button type="button" className="mn-doc-popover-item" onClick={() => void handleCreate('database', 'tasks')}>
                  <span>✅</span>
                  <span>{t('newDoc.tasksDb')}</span>
                </button>
                <button type="button" className="mn-doc-popover-item" onClick={() => void handleCreate('database', 'notes')}>
                  <span>📝</span>
                  <span>{t('newDoc.notesDb')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Workspace Filter Pills */}
      {(overview?.spaces?.length ?? 0) > 1 && (
        <div className="mn-overview-filters">
          <button
            type="button"
            className={`mn-overview-pill${spaceFilter === null ? ' active' : ''}`}
            onClick={() => setSpaceFilter(null)}
          >
            {t('overview.allWorkspaces')}
          </button>
          {overview?.spaces.map(sp => (
            <button
              key={sp.id}
              type="button"
              className={`mn-overview-pill${spaceFilter === sp.id ? ' active' : ''}`}
              onClick={() => setSpaceFilter(sp.id)}
            >
              <span>{sp.icon}</span>
              <span>{sp.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Body */}
      <div className="mn-overview-body">
        {tab === 'trash' ? (
          <section>
            <h2 className="mn-overview-section-title">🗑️ {t('trash.title')}</h2>
            {trashLoading && <div style={{ color: 'var(--dsw-alias-label-secondary, #646a73)', fontSize: 13 }}>{t('common.loading')}</div>}
            {!trashLoading && trashItems.length === 0 && (
              <div style={{ color: 'var(--dsw-alias-label-tertiary, #8f959e)', fontSize: 13 }}>{t('trash.empty')}</div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {trashItems.map(item => (
                <div key={item.id} className="mn-trash-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <span>{item.icon || (item.kind === 'database' ? '📊' : '📄')}</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13.5 }}>
                      {item.title || t('page.untitled')}
                    </span>
                  </div>
                  <div className="mn-trash-row-actions">
                    <button
                      type="button"
                      className="mn-shell-btn"
                      onClick={async () => {
                        await notionApi.restorePage(item.id)
                        onRefreshSessionMap?.()
                        void loadTrash()
                        void loadOverview(spaceFilter)
                      }}
                    >
                      {t('trash.restore')}
                    </button>
                    <button
                      type="button"
                      className="mn-shell-btn"
                      style={{ color: '#dc2626' }}
                      onClick={async () => {
                        if (!window.confirm(t('trash.purgeConfirm'))) return
                        await notionApi.purgePage(item.id)
                        void loadTrash()
                        void loadOverview(spaceFilter)
                      }}
                    >
                      {t('trash.purge')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : loading && !overview ? (
          <div style={{ color: 'var(--dsw-alias-label-secondary, #646a73)', fontSize: 13 }}>{t('common.loading')}</div>
        ) : error ? (
          <div className="mn-shell-status" style={{ height: 'auto', padding: 24 }}>
            <h3>{t('shell.errorTitle')}</h3>
            <p>{error}</p>
            <button type="button" className="mn-shell-btn primary" onClick={() => void loadOverview(spaceFilter)}>
              {t('shell.retry')}
            </button>
          </div>
        ) : (
          <>
            {/* Favorites */}
            {(overview?.favorites.length ?? 0) > 0 && (
              <section>
                <h2 className="mn-overview-section-title">★ {t('overview.favorites')}</h2>
                <div className="mn-overview-grid">
                  {overview!.favorites.map(page => {
                    const sp = spaceById.get(page.spaceId)
                    return (
                      <button
                        key={page.id}
                        type="button"
                        className="mn-overview-card"
                        onClick={() => handleOpenEntry(page)}
                      >
                        <div className="mn-overview-card-head">
                          <span>{page.icon || (page.kind === 'database' ? '📊' : '📄')}</span>
                          <span className="mn-overview-card-title">{page.title || t('page.untitled')}</span>
                        </div>
                        <div className="mn-overview-card-meta">
                          <span>{sp ? `${sp.icon} ${sp.name}` : ''}</span>
                          <span>{formatShortTime(page.updatedAt)}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Databases */}
            {(overview?.databases.length ?? 0) > 0 && (
              <section>
                <h2 className="mn-overview-section-title">📊 {t('overview.databases')}</h2>
                <div className="mn-overview-grid">
                  {overview!.databases.map((db: OverviewDatabaseItem) => {
                    const sp = spaceById.get(db.spaceId)
                    return (
                      <button
                        key={db.id}
                        type="button"
                        className="mn-overview-card"
                        onClick={() => handleOpenEntry(db)}
                      >
                        <div className="mn-overview-card-head">
                          <span>{db.icon || '📊'}</span>
                          <span className="mn-overview-card-title">{db.title || t('db.untitled')}</span>
                        </div>
                        <div className="mn-overview-card-meta">
                          <span>{t('overview.rowCount', { count: db.rowCount })}</span>
                          <span>{sp ? sp.name : ''}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Recent */}
            <section>
              <h2 className="mn-overview-section-title">🕒 {t('overview.recent')}</h2>
              {(overview?.recent.length ?? 0) === 0 ? (
                <div style={{ color: 'var(--dsw-alias-label-tertiary, #8f959e)', fontSize: 13 }}>
                  {t('overview.empty')}
                </div>
              ) : (
                <div className="mn-overview-list">
                  {overview!.recent.map(page => {
                    const sp = spaceById.get(page.spaceId)
                    return (
                      <button
                        key={page.id}
                        type="button"
                        className="mn-overview-list-row"
                        onClick={() => handleOpenEntry(page)}
                      >
                        <span className="mn-overview-list-main">
                          <span>{page.icon || (page.kind === 'database' ? '📊' : '📄')}</span>
                          <span className="mn-overview-list-title">
                            {page.title || (page.kind === 'database' ? t('db.untitled') : t('page.untitled'))}
                          </span>
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                          {sp && <span className="mn-overview-ws-badge">{sp.icon} {sp.name}</span>}
                          <span className="mn-overview-time">{formatShortTime(page.updatedAt)}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </div>

      {toast && <div className="mn-toast" role="status">{toast}</div>}
    </div>
  )
}
