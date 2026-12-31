/**
 * `dsh-my-notion` client boot shell (zero TipTap/ProseMirror, target ~15-20 KB).
 *
 * Registers only the 4 official DSH slots plus an optional workspace `...`
 * context menu contribution. The full Notion workspace & TipTap editor load
 * lazily inside `lib/editor-chunk.js`.
 */
import { extractPageIdFromRef, matchMyNotionRef } from '../shared/mention-utils.js'
import { createSidebarModeStore } from '../shared/sidebar-mode.js'
import { Component, useCallback, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from 'react'

import {
  bindShellRequire,
  cleanupChunkScripts,
  getLoadedEditorChunk,
  loadEditorChunk,
} from './chunk-loader'
import { PanelIcon } from './Icon'
import { MiniCard } from './MiniCard'
import {
  CLIENT_INJECT,
  EDITOR_LOCALE_NS,
  LOCALE_NS,
  PACKAGE_NAME,
  PANEL_ORDER,
  isPanelActive,
  readActivePanelId,
  type LayoutLike,
} from './nav'
import { SHELL_DICTS } from './shell-locales'
import { SHELL_STYLES } from './shell-styles'
import type {
  EditorChunkModule,
  FooterTreeSnapshot,
  LocaleRegistryLike,
  SidebarModeStore,
  SwitcherController,
  TFn,
  WorkspaceIntent,
} from './types'

interface ClientContext {
  slots: {
    inject(name: string, factory: () => () => void): unknown
    register(options: Record<string, unknown>, component: (props: any) => unknown): () => void
  }
  locale: LocaleRegistryLike
  layout: LayoutLike
  get?(name: string): any
  inject?(services: string[], callback: (scoped: any) => void): unknown
  effect(effect: () => () => void, label?: string): unknown
}

interface ClientModule {
  name: string
  inject: string[]
  apply(ctx: ClientContext): void
  __bindRequire(req: (specifier: string) => unknown): void
}

function installStyles(): () => void {
  const tag = document.createElement('style')
  tag.dataset.plugin = PACKAGE_NAME
  tag.textContent = SHELL_STYLES
  document.head.appendChild(tag)
  return () => {
    tag.remove()
  }
}

function createSwitcherController(): SwitcherController {
  let open = false
  const stateListeners = new Set<() => void>()
  const selectListeners = new Set<(pageId: string) => void>()

  const notify = () => {
    for (const fn of stateListeners) fn()
  }

  return {
    open() {
      if (!open) { open = true; notify() }
    },
    close() {
      if (open) { open = false; notify() }
    },
    toggle() {
      open = !open
      notify()
    },
    isOpen() { return open },
    subscribe(listener) {
      stateListeners.add(listener)
      return () => { stateListeners.delete(listener) }
    },
    onSelectPage(listener) {
      selectListeners.add(listener)
      return () => { selectListeners.delete(listener) }
    },
    selectPage(pageId) {
      for (const fn of selectListeners) fn(pageId)
    },
  }
}

function PageSkeleton(): JSX.Element {
  return (
    <div className="mn-shell-wrap" aria-busy="true">
      <div className="mn-skeleton-layout">
        <div className="mn-skeleton-main">
          <div className="mn-skel" style={{ height: 14, width: '24%' }} />
          <div className="mn-skel" style={{ height: 34, width: '54%', marginTop: 18 }} />
          <div className="mn-skel" style={{ height: 14, width: '86%', marginTop: 8 }} />
          <div className="mn-skel" style={{ height: 14, width: '70%' }} />
          <div className="mn-skel" style={{ height: 68, width: '92%', marginTop: 8 }} />
        </div>
      </div>
    </div>
  )
}

interface PanelErrorBoundaryProps {
  shellT: TFn
  onRetry: () => void
  children: ReactNode
}

interface PanelErrorBoundaryState {
  error: Error | null
}

class PanelErrorBoundary extends Component<PanelErrorBoundaryProps, PanelErrorBoundaryState> {
  state: PanelErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: unknown): PanelErrorBoundaryState {
    return { error: error instanceof Error ? error : new Error(String(error)) }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[dsh-my-notion] panel error:', error, info)
  }

  private handleRetry = (): void => {
    this.setState({ error: null })
    this.props.onRetry()
  }

  render(): ReactNode {
    const { error } = this.state
    if (!error) return this.props.children
    const { shellT } = this.props
    const stackPreview = typeof error.stack === 'string'
      ? error.stack.split('\n').slice(0, 6).join('\n')
      : ''
    return (
      <div className="mn-shell-wrap" role="alert">
        <div className="mn-shell-status">
          <h3>{shellT('shell.errorTitle')}</h3>
          <p>{error.message || shellT('shell.errorBody')}</p>
          {stackPreview && <pre className="mn-error-stack">{stackPreview}</pre>}
          <button type="button" className="mn-shell-btn primary" onClick={this.handleRetry}>
            {shellT('shell.retry')}
          </button>
        </div>
      </div>
    )
  }
}

function useEditorChunk(ensureLocales: (mod: EditorChunkModule) => TFn, enabled = true) {
  const [chunk, setChunk] = useState<EditorChunkModule | null>(() => getLoadedEditorChunk())
  const [error, setError] = useState<string | null>(null)
  const [editorT, setEditorT] = useState<TFn | null>(null)

  const load = useCallback((forceRetry = false) => {
    setError(null)
    loadEditorChunk(forceRetry)
      .then((mod) => {
        const boundT = ensureLocales(mod)
        setEditorT(() => boundT)
        setChunk(mod)
      })
      .catch(err => setError(err instanceof Error ? err.message : String(err)))
  }, [ensureLocales])

  useEffect(() => {
    if (!enabled) return
    if (chunk && !editorT) {
      const boundT = ensureLocales(chunk)
      setEditorT(() => boundT)
      return
    }
    if (!chunk) load(false)
  }, [enabled, chunk, editorT, ensureLocales, load])

  return { chunk, editorT, error, load }
}

function LazyWorkspaceHost(props: {
  shellT: TFn
  ensureLocales: (mod: EditorChunkModule) => TFn
  switcher: SwitcherController
  onMountChange: (delta: number) => void
  pendingPageId: string | null
  onClearPendingPage: () => void
  pendingWorkspaceIntent: WorkspaceIntent | null
  onClearPendingWorkspaceIntent: () => void
  pendingAction: 'trash' | 'portability' | null
  onClearPendingAction: () => void
  onTreeSync: (snapshot: FooterTreeSnapshot) => void
  subscribeExternalTrash: (listener: (trashedIds: readonly string[]) => void) => () => void
  subscribeExternalMutate: (listener: () => void) => () => void
  hostCtx: ClientContext
}): JSX.Element {
  const {
    shellT,
    ensureLocales,
    switcher,
    onMountChange,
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
  const { chunk, editorT, error, load } = useEditorChunk(ensureLocales, true)

  useEffect(() => {
    onMountChange(1)
    return () => onMountChange(-1)
  }, [onMountChange])

  if (error) {
    return (
      <div className="mn-shell-wrap">
        <div className="mn-shell-status">
          <h3>{shellT('shell.errorTitle')}</h3>
          <p>{shellT('shell.errorBody')}</p>
          <p style={{ opacity: 0.7, fontSize: 12 }}>{error}</p>
          <button type="button" className="mn-shell-btn primary" onClick={() => load(true)}>
            {shellT('shell.retry')}
          </button>
        </div>
      </div>
    )
  }

  if (!chunk || !editorT) return <PageSkeleton />
  const Workspace = chunk.Workspace
  return (
    <Workspace
      t={editorT}
      switcher={switcher}
      pendingPageId={pendingPageId}
      onClearPendingPage={onClearPendingPage}
      pendingWorkspaceIntent={pendingWorkspaceIntent}
      onClearPendingWorkspaceIntent={onClearPendingWorkspaceIntent}
      pendingAction={pendingAction}
      onClearPendingAction={onClearPendingAction}
      onTreeSync={onTreeSync}
      subscribeExternalTrash={subscribeExternalTrash}
      subscribeExternalMutate={subscribeExternalMutate}
      hostCtx={hostCtx}
    />
  )
}

function QuickSwitcherOverlay(props: {
  shellT: TFn
  ensureLocales: (mod: EditorChunkModule) => TFn
  switcher: SwitcherController
  openPage: (pageId: string) => void
}): JSX.Element | null {
  const { shellT, ensureLocales, switcher, openPage } = props
  const [open, setOpen] = useState(() => switcher.isOpen())
  const { chunk, editorT, error } = useEditorChunk(ensureLocales, open)

  useEffect(() => switcher.subscribe(() => setOpen(switcher.isOpen())), [switcher])

  if (!open) return null

  if (error) {
    return (
      <div className="mn-overlay-loading" onClick={() => switcher.close()}>
        <div className="mn-overlay-card" onClick={e => e.stopPropagation()}>
          <span>{shellT('shell.errorTitle')}</span>
          <button type="button" className="mn-shell-btn" onClick={() => switcher.close()}>
            {shellT('common.close')}
          </button>
        </div>
      </div>
    )
  }

  if (!chunk || !editorT) {
    return (
      <div className="mn-overlay-loading" onClick={() => switcher.close()}>
        <div className="mn-overlay-card" onClick={e => e.stopPropagation()}>
          <span>{shellT('shell.loading')}</span>
        </div>
      </div>
    )
  }

  const QuickSwitcher = chunk.QuickSwitcher
  return (
    <QuickSwitcher
      t={editorT}
      onClose={() => switcher.close()}
      onSelect={(pageId) => {
        switcher.close()
        openPage(pageId)
      }}
    />
  )
}

function LazySettings(p: { ensureLocales: (m: EditorChunkModule) => TFn; mode: SidebarModeStore }): JSX.Element | null {
  const { chunk, editorT } = useEditorChunk(p.ensureLocales, true)
  if (!chunk || !editorT) return null
  const C = chunk.PluginSettings
  return <C t={editorT} sidebarMode={p.mode} />
}

function LazyFooterTree(p: {
  wide?: boolean
  t: TFn
  ensureLocales: (m: EditorChunkModule) => TFn
  sidebarMode: SidebarModeStore
  getPanelActive: () => boolean
  subscribePanelActive: (l: () => void) => () => void
  getTreeSync: () => FooterTreeSnapshot | null
  subscribeTreeSync: (l: () => void) => () => void
  onSelectPage: (id: string) => void
  onOpenSearch: () => void
  onOpenPanel: () => void
  onOpenPortability: () => void
  onOpenTrash: () => void
  onPagesTrashed: (ids: readonly string[]) => void
  onTreeMutated: () => void
}): JSX.Element | null {
  const {
    wide = true, t, ensureLocales, sidebarMode, getPanelActive, subscribePanelActive,
    getTreeSync, subscribeTreeSync, onSelectPage, onOpenSearch, onOpenPanel,
    onOpenPortability, onOpenTrash, onPagesTrashed, onTreeMutated,
  } = p
  const [expanded, setExpanded] = useState(false)
  const [activated, setActivated] = useState(() => Boolean(getLoadedEditorChunk()))
  const [mode, setMode] = useState(() => sidebarMode.get())
  const [panelActive, setPanelActive] = useState(() => getPanelActive())
  const [pendingCreatePos, setPendingCreatePos] = useState<{ top: number; left: number } | null>(null)

  useEffect(() => sidebarMode.subscribe(() => setMode(sidebarMode.get())), [sidebarMode])
  useEffect(() => subscribePanelActive(() => setPanelActive(getPanelActive())), [subscribePanelActive, getPanelActive])

  const isReplace = mode === 'replace'
  const hiddenInReplace = isReplace && !panelActive
  const replacing = panelActive && isReplace
  const effectiveExpanded = replacing || expanded
  const needChunk = !hiddenInReplace && (activated || effectiveExpanded || Boolean(pendingCreatePos))

  useEffect(() => {
    if (needChunk && !activated) setActivated(true)
  }, [needChunk, activated])

  const { chunk, editorT } = useEditorChunk(ensureLocales, needChunk)

  if (!wide || hiddenInReplace) return null
  if (chunk && editorT) {
    const Tree = chunk.SidebarFooterTree
    return (
      <Tree
        wide={wide}
        t={t}
        editorT={editorT}
        sidebarMode={sidebarMode}
        expanded={expanded}
        onExpandedChange={setExpanded}
        getPanelActive={getPanelActive}
        subscribePanelActive={subscribePanelActive}
        getTreeSync={getTreeSync}
        subscribeTreeSync={subscribeTreeSync}
        initialCreatePos={pendingCreatePos}
        onConsumeInitialCreatePos={() => setPendingCreatePos(null)}
        onSelectPage={onSelectPage}
        onOpenSearch={onOpenSearch}
        onOpenPanel={onOpenPanel}
        onOpenPortability={onOpenPortability}
        onOpenTrash={onOpenTrash}
        onPagesTrashed={onPagesTrashed}
        onTreeMutated={onTreeMutated}
      />
    )
  }

  const openCreate = (anchor: HTMLElement) => {
    const rect = anchor.getBoundingClientRect()
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - 200))
    const top = rect.top - 154 >= 8 ? rect.top - 154 : Math.max(8, Math.min(rect.bottom + 4, window.innerHeight - 156))
    setPendingCreatePos({ top, left })
    setActivated(true)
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
          onClick={() => {
            if (replacing) return
            setExpanded(v => !v)
            setActivated(true)
          }}
        >
          <span className="mn-ft-title">{t('panel.title')}</span>
          {!replacing && <span className="mn-ft-head-chev" aria-hidden="true"><svg width="8" height="8" viewBox="0 0 8 8" className={`mn-ft-arrow${expanded ? ' open' : ''}`}><path d="M2 1.2L6.6 4 2 6.8z" fill="currentColor" /></svg></span>}
        </button>
        <div className="mn-ft-actions">
          <button
            type="button"
            className={`mn-ft-act${isReplace ? ' active' : ''}`}
            title={t(isReplace ? 'footerTree.replaceOff' : 'footerTree.replaceOn')}
            aria-label={t(isReplace ? 'footerTree.replaceOff' : 'footerTree.replaceOn')}
            aria-pressed={isReplace}
            onClick={(e) => { e.stopPropagation(); sidebarMode.toggle() }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 3.5h11v9h-11zM6.2 3.5v9M8.5 8h2.6M9.8 6.7l1.3 1.3-1.3 1.3" /></svg>
          </button>
          <button type="button" className="mn-ft-act" title={t('footerTree.search')} aria-label={t('footerTree.search')} onClick={(e) => { e.stopPropagation(); onOpenSearch() }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L13.5 13.5" /></svg>
          </button>
          <button type="button" className="mn-ft-act" title={t('footerTree.newPage')} aria-label={t('footerTree.newPage')} onClick={(e) => { e.stopPropagation(); openCreate(e.currentTarget) }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" /></svg>
          </button>
        </div>
      </div>
      {effectiveExpanded && <div className="mn-ft-body"><div className="mn-ft-note">{t('footerTree.loading')}</div></div>}
    </div>
  )
}

function SidebarPanelLauncherIcon(props: {
  size?: number
  active?: boolean
  isCurrentlyActive: (fallbackActive: boolean) => boolean
  onClosePanel: () => void
}): JSX.Element {
  const { size, active, isCurrentlyActive, onClosePanel } = props
  const hostRef = useRef<HTMLSpanElement | null>(null)
  const activeRef = useRef(Boolean(active))
  activeRef.current = Boolean(active)

  useEffect(() => {
    const btn = hostRef.current?.closest('button')
    if (!btn || btn.getAttribute('role') === 'menuitem' || btn.closest('[role="menu"]') !== null) return
    const onClickCapture = (event: MouseEvent) => {
      if (!isCurrentlyActive(activeRef.current)) return
      event.preventDefault()
      event.stopPropagation()
      onClosePanel()
    }
    btn.addEventListener('click', onClickCapture, true)
    return () => { btn.removeEventListener('click', onClickCapture, true) }
  }, [isCurrentlyActive, onClosePanel])

  return (
    <span ref={hostRef} className="mn-panel-icon-anchor">
      <PanelIcon size={size} active={active} />
    </span>
  )
}

function apply(ctx: ClientContext): void {
  ctx.effect(installStyles, 'mn:css')
  ctx.effect(() => ctx.locale.register(LOCALE_NS, SHELL_DICTS), 'mn:i18n')

  const t = ctx.locale.bind(LOCALE_NS)
  const switcher = createSwitcherController()
  const sidebarMode = createSidebarModeStore()
  let latestTreeSnap: FooterTreeSnapshot | null = null
  const treeSyncListeners = new Set<() => void>()
  const getTreeSync = () => latestTreeSnap
  const subscribeTreeSync = (listener: () => void) => {
    treeSyncListeners.add(listener)
    return () => { treeSyncListeners.delete(listener) }
  }
  const publishTreeSync = (snap: FooterTreeSnapshot) => {
    latestTreeSnap = snap
    for (const fn of treeSyncListeners) fn()
  }

  let fullLocaleHandle: { t: TFn; dispose: () => void } | null = null
  const ensureLocales = (mod: EditorChunkModule): TFn => {
    if (!fullLocaleHandle) {
      fullLocaleHandle = mod.registerFullLocales(ctx.locale, EDITOR_LOCALE_NS)
    }
    return fullLocaleHandle.t
  }

  let panelMountedCount = 0
  let pendingPageId: string | null = null
  let pendingAction: 'trash' | 'portability' | null = null
  let pendingWorkspaceIntent: WorkspaceIntent | null = null
  const pendingListeners = new Set<() => void>()
  const workspaceIntentListeners = new Set<() => void>()
  const externalTrashListeners = new Set<(trashedIds: readonly string[]) => void>()
  const externalMutateListeners = new Set<() => void>()
  const panelActiveListeners = new Set<() => void>()

  const getPanelActive = () => isPanelActive(ctx.layout, panelMountedCount > 0)
  const setRootReplaceAttr = (on: boolean) => {
    const rootEl = typeof document !== 'undefined' ? document.documentElement : null
    if (!rootEl?.dataset) return
    if (on) rootEl.dataset.mnR = '1'
    else delete rootEl.dataset.mnR
  }
  const syncReplaceWs = () => {
    setRootReplaceAttr(getPanelActive() && sidebarMode.get() === 'replace')
    for (const fn of panelActiveListeners) fn()
  }
  const subscribePanelActive = (listener: () => void) => {
    panelActiveListeners.add(listener)
    return () => { panelActiveListeners.delete(listener) }
  }

  const subscribeExternalTrash = (listener: (trashedIds: readonly string[]) => void) => {
    externalTrashListeners.add(listener)
    return () => { externalTrashListeners.delete(listener) }
  }
  const notifyExternalTrash = (trashedIds: readonly string[]) => {
    for (const fn of externalTrashListeners) fn(trashedIds)
  }
  const subscribeExternalMutate = (listener: () => void) => {
    externalMutateListeners.add(listener)
    return () => { externalMutateListeners.delete(listener) }
  }
  const notifyExternalMutate = () => {
    for (const fn of externalMutateListeners) fn()
  }

  const setPendingPage = (pageId: string) => {
    pendingPageId = pageId
    for (const fn of pendingListeners) fn()
  }
  const clearPendingPage = () => {
    pendingPageId = null
    for (const fn of pendingListeners) fn()
  }
  const requestAction = (action: 'trash' | 'portability') => {
    pendingAction = action
    for (const fn of pendingListeners) fn()
    openPanel()
  }
  const clearPendingAction = () => {
    pendingAction = null
    for (const fn of pendingListeners) fn()
  }
  const setPendingWorkspaceIntent = (intent: WorkspaceIntent) => {
    pendingWorkspaceIntent = intent
    for (const fn of workspaceIntentListeners) fn()
  }
  const clearPendingWorkspaceIntent = () => {
    pendingWorkspaceIntent = null
    for (const fn of workspaceIntentListeners) fn()
  }
  const onMountChange = (delta: number) => {
    panelMountedCount = Math.max(0, panelMountedCount + delta)
    syncReplaceWs()
  }

  const openPanel = (): void => {
    try {
      ctx.layout.selectPanel(PACKAGE_NAME)
    } catch {
      // Layout may not be ready during early boot.
    }
  }

  const closePanel = (): void => {
    if (switcher.isOpen()) switcher.close()
    try {
      ctx.layout.selectPanel(null)
    } catch {
      // Layout may not be ready during teardown/boot.
    }
  }

  const openNotionPage = (pageId: string) => {
    setPendingPage(pageId)
    openPanel()
    switcher.selectPage(pageId)
  }

  const isCurrentlyActive = (fallbackActive: boolean): boolean =>
    isPanelActive(ctx.layout, fallbackActive || panelMountedCount > 0)

  // Global Cmd/Ctrl+Shift+K hotkey: active while My Notion panel or switcher is open.
  ctx.effect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && !event.altKey && event.key.toLowerCase() === 'k') {
        const activePanel = readActivePanelId(ctx.layout)
        const isOurPanel = activePanel !== undefined ? activePanel === PACKAGE_NAME : panelMountedCount > 0
        if (isOurPanel || switcher.isOpen()) {
          event.preventDefault()
          event.stopPropagation()
          switcher.toggle()
        }
      } else if (event.key === 'Escape' && switcher.isOpen()) {
        event.preventDefault()
        switcher.close()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => { window.removeEventListener('keydown', onKeyDown, true) }
  }, 'mn:keys')

  ctx.effect(() => {
    syncReplaceWs()
    const offMode = sidebarMode.subscribe(syncReplaceWs)
    const offPanel = ctx.layout.panelInfo?.subscribe?.(syncReplaceWs)
    return () => {
      offMode()
      offPanel?.()
      setRootReplaceAttr(false)
    }
  }, 'mn:ws')

  ctx.effect(() => () => {
    cleanupChunkScripts()
    if (fullLocaleHandle) {
      try { fullLocaleHandle.dispose() } catch { /* ignore */ }
      fullLocaleHandle = null
    }
    try {
      const activePanel = readActivePanelId(ctx.layout)
      const isOurs = activePanel !== undefined ? activePanel === PACKAGE_NAME : panelMountedCount > 0
      if (isOurs) ctx.layout.selectPanel(null)
    } catch {
      // Ignore layout teardown errors.
    }
  }, 'mn:end')

  const MainPanel = (): JSX.Element => {
    const [pending, setPending] = useState<string | null>(pendingPageId)
    const [action, setAction] = useState<'trash' | 'portability' | null>(pendingAction)
    const [intent, setIntent] = useState<WorkspaceIntent | null>(pendingWorkspaceIntent)
    const [retryKey, setRetryKey] = useState(0)
    useEffect(() => {
      const onPage = () => {
        setPending(pendingPageId)
        setAction(pendingAction)
      }
      const onIntent = () => setIntent(pendingWorkspaceIntent)
      pendingListeners.add(onPage)
      workspaceIntentListeners.add(onIntent)
      return () => {
        pendingListeners.delete(onPage)
        workspaceIntentListeners.delete(onIntent)
      }
    }, [])
    const handleRetry = useCallback(() => {
      cleanupChunkScripts()
      setRetryKey(k => k + 1)
    }, [])
    return (
      <PanelErrorBoundary shellT={t} onRetry={handleRetry}>
        <LazyWorkspaceHost
          key={retryKey}
          shellT={t}
          ensureLocales={ensureLocales}
          switcher={switcher}
          onMountChange={onMountChange}
          pendingPageId={pending}
          onClearPendingPage={clearPendingPage}
          pendingWorkspaceIntent={intent}
          onClearPendingWorkspaceIntent={clearPendingWorkspaceIntent}
          pendingAction={action}
          onClearPendingAction={clearPendingAction}
          onTreeSync={publishTreeSync}
          subscribeExternalTrash={subscribeExternalTrash}
          subscribeExternalMutate={subscribeExternalMutate}
          hostCtx={ctx}
        />
      </PanelErrorBoundary>
    )
  }

  // 1. Sidebar panel list entry (toggles back to AI conversation when active)
  ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
    { name: 'sidebar.panellist', id: PACKAGE_NAME, order: PANEL_ORDER, label: () => t('panel.title'), locale: LOCALE_NS },
    (props: { size?: number; active?: boolean }) => (
      <SidebarPanelLauncherIcon
        size={props?.size}
        active={props?.active}
        isCurrentlyActive={isCurrentlyActive}
        onClosePanel={closePanel}
      />
    ),
  )) as () => void, 'mn:sb')

  // 1b. Non-interactive trailing hint inside the active expanded sidebar button
  ctx.effect(() => ctx.slots.inject('sidebar.panellist.trailing', () => ctx.slots.register(
    { name: 'sidebar.panellist.trailing', id: PACKAGE_NAME, locale: LOCALE_NS },
    (props: { wide?: boolean; active?: boolean }) => {
      if (!props?.wide || !props?.active) return null
      return (
        <span className="mn-panel-toggle-hint">
          <span aria-hidden="true">⇄ </span>
          {t('panel.backToChat')}
        </span>
      )
    },
  )) as () => void, 'mn:sbt')

  // 2. Main panel -> Immersive single-column Notion workspace
  ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register(
    { name: 'main', key: PACKAGE_NAME, locale: LOCALE_NS },
    () => <MainPanel />,
  )) as () => void, 'mn:main')

  // 3. Plugins page summary card
  ctx.effect(() => ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register(
    { name: 'plugins.bundle.config', key: PACKAGE_NAME, locale: LOCALE_NS },
    (props: { view?: 'summary' | 'page' }) => (
      <MiniCard
        t={t}
        view={props?.view}
        open={openPanel}
        renderSettings={() => <LazySettings ensureLocales={ensureLocales} mode={sidebarMode} />}
      />
    ),
  )) as () => void, 'mn:card')

  // 4. Quick Switcher overlay
  ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: PACKAGE_NAME, locale: LOCALE_NS },
    () => <QuickSwitcherOverlay shellT={t} ensureLocales={ensureLocales} switcher={switcher} openPage={openNotionPage} />,
  )) as () => void, 'mn:qs')

  // 5. Collapsible My Notion tree in DSH left sidebar footer (above Settings)
  ctx.effect(() => ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register(
    { name: 'sidebar.footer.action', id: PACKAGE_NAME, order: -10, locale: LOCALE_NS },
    (props: { wide?: boolean }) => (
      <LazyFooterTree
        wide={props?.wide}
        t={t}
        ensureLocales={ensureLocales}
        sidebarMode={sidebarMode}
        getPanelActive={getPanelActive}
        subscribePanelActive={subscribePanelActive}
        getTreeSync={getTreeSync}
        subscribeTreeSync={subscribeTreeSync}
        onSelectPage={openNotionPage}
        onOpenSearch={() => switcher.open()}
        onOpenPanel={openPanel}
        onOpenPortability={() => requestAction('portability')}
        onOpenTrash={() => requestAction('trash')}
        onPagesTrashed={notifyExternalTrash}
        onTreeMutated={notifyExternalMutate}
      />
    ),
  )) as () => void, 'mn:ft')

  // 5. Optional DSH Workspace `...` context menu contribution
  const registerContextMenu = (targetCtx: any) => {
    const contextMenus = targetCtx?.contextMenus
    if (!contextMenus || typeof contextMenus.register !== 'function') return
    const dispose = contextMenus.register({
      id: `${PACKAGE_NAME}:workspace`,
      target: 'workspace',
      order: 250,
      resolve(target: { path?: string | null; displayTitle?: string | null } | null | undefined) {
        if (!target?.path) return []
        const workspacePath = target.path
        const workspaceName = target.displayTitle ?? null
        return [
          {
            id: `${PACKAGE_NAME}:open-workspace`,
            label: t('contextMenu.openWorkspace'),
            separatorBefore: true,
            run() {
              setPendingWorkspaceIntent({ workspacePath, workspaceName, action: 'open' })
              openPanel()
            },
          },
          {
            id: `${PACKAGE_NAME}:new-workspace-page`,
            label: t('contextMenu.newPage'),
            run() {
              setPendingWorkspaceIntent({ workspacePath, workspaceName, action: 'create-page' })
              openPanel()
            },
          },
        ]
      },
    })
    if (typeof dispose === 'function') {
      const owner = typeof targetCtx?.effect === 'function' ? targetCtx : ctx
      owner.effect(() => dispose, 'my-notion: workspace context menu')
    }
  }

  const onSvc = (name: string, fn: (target: any) => void) => {
    if (typeof ctx.inject === 'function') ctx.inject([name], fn)
    else fn(ctx)
  }

  onSvc('contextMenus', registerContextMenu)

  // 6. Native @My Notion mention source & clickable sent-bubble reference chip
  onSvc('inputTriggers', (target) => {
    const it = target?.inputTriggers
    if (!it?.registerSource) return
    const dispose = it.registerSource({
      trigger: '@',
      name: 'my-notion',
      order: 20,
      showGroupTitle: false,
      async candidates(session: unknown, req: { query: string; signal?: AbortSignal }) {
        return (await loadEditorChunk()).mentionSource.candidates(session, req)
      },
      onPick(pick: { candidate: any }) {
        return getLoadedEditorChunk()?.mentionSource.onPick(pick)
      },
      openReference(_session: unknown, r: { ref: string }) {
        const pid = extractPageIdFromRef(r.ref)
        if (!pid) return false
        openNotionPage(pid)
        return true
      },
      codec: {
        clipboardText(ref: string) {
          return getLoadedEditorChunk()?.mentionSource.clipboardText(ref) ?? `@[My Notion](my-notion://page/${ref})`
        },
        async serialize(ref: string, signal: AbortSignal) {
          return (await loadEditorChunk()).mentionSource.serialize(ref, signal)
        },
      },
    })
    if (typeof dispose === 'function') (target?.effect ? target : ctx).effect(() => dispose, 'mn:@')
  })

  onSvc('uiConversation', (target) => {
    const ut = target?.uiConversation?.userText
    if (!ut?.register) return
    const dispose = ut.register({ id: 'my-notion-ref', order: 10, match: matchMyNotionRef })
    if (typeof dispose === 'function') (target?.effect ? target : ctx).effect(() => dispose, 'mn:ut')
  })

  ctx.effect(() => ctx.slots.inject('conversation.user.text.node', () => ctx.slots.register(
    { name: 'conversation.user.text.node', key: 'my-notion-ref', priority: 100 },
    (p: { node?: { data?: { kind?: string; pageId?: string; id?: string; label?: string } }; interactive?: boolean }) => {
      const d = p?.node?.data
      if (!d) return null
      const pid = d.pageId || (d.kind === 'page' ? d.id : '')
      const label = `${d.kind === 'database' ? '🗂️' : '📄'} ${d.label || ''}`
      return p.interactive && pid
        ? <button type="button" className="mn-ref" onClick={() => openNotionPage(pid)}>{label}</button>
        : <span className="mn-ref">{label}</span>
    },
  )) as () => void, 'mn:chip')
}

declare const module: { exports: ClientModule }

const clientModule: ClientModule = {
  name: PACKAGE_NAME,
  inject: [...CLIENT_INJECT],
  apply,
  __bindRequire: bindShellRequire,
}

module.exports = clientModule
