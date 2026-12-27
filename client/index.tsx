/**
 * `dsh-my-notion` client boot shell (zero TipTap/ProseMirror, target ~15-20 KB).
 *
 * Registers only the 4 official DSH slots plus an optional workspace `...`
 * context menu contribution. The full Notion workspace & TipTap editor load
 * lazily inside `lib/editor-chunk.js`.
 */
import { extractPageIdFromRef, matchMyNotionRef } from '../lib/mention-utils.js'
import { Component, useCallback, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from 'react'

import {
  bindShellRequire,
  cleanupChunkScripts,
  getLoadedEditorChunk,
  loadEditorChunk,
} from './chunk-loader'
import { PanelIcon } from './Icon'
import { MiniCard } from './MiniCard'
import { SidebarFooterTree, createFooterTreeStore } from './components/SidebarFooterTree'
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
  ctx.effect(installStyles, 'my-notion: shell stylesheet')
  ctx.effect(() => ctx.locale.register(LOCALE_NS, SHELL_DICTS), 'my-notion: shell dictionaries')

  const t = ctx.locale.bind(LOCALE_NS)
  const switcher = createSwitcherController()
  const footerTreeStore = createFooterTreeStore()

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

  const subscribeExternalTrash = (listener: (trashedIds: readonly string[]) => void) => {
    externalTrashListeners.add(listener)
    return () => { externalTrashListeners.delete(listener) }
  }
  const notifyExternalTrash = (trashedIds: readonly string[]) => {
    for (const fn of externalTrashListeners) fn(trashedIds)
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
  }, 'my-notion: cmd-shift-k hotkey')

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
  }, 'my-notion: teardown')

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
          onTreeSync={snap => footerTreeStore.applySync(snap)}
          subscribeExternalTrash={subscribeExternalTrash}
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
  )) as () => void, 'my-notion: sidebar entry')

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
  )) as () => void, 'my-notion: sidebar trailing hint')

  // 2. Main panel -> Immersive single-column Notion workspace
  ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register(
    { name: 'main', key: PACKAGE_NAME, locale: LOCALE_NS },
    () => <MainPanel />,
  )) as () => void, 'my-notion: main workspace')

  // 3. Plugins page summary card
  ctx.effect(() => ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register(
    { name: 'plugins.bundle.config', key: PACKAGE_NAME, locale: LOCALE_NS },
    (props: { view?: 'summary' | 'page' }) => <MiniCard t={t} view={props?.view} open={openPanel} />,
  )) as () => void, 'my-notion: plugins-page card')

  // 4. Quick Switcher overlay
  ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: PACKAGE_NAME, locale: LOCALE_NS },
    () => <QuickSwitcherOverlay shellT={t} ensureLocales={ensureLocales} switcher={switcher} openPage={openNotionPage} />,
  )) as () => void, 'my-notion: quick switcher overlay')

  // 5. Collapsible My Notion tree in DSH left sidebar footer (above Settings)
  ctx.effect(() => ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register(
    { name: 'sidebar.footer.action', id: PACKAGE_NAME, order: -10, locale: LOCALE_NS },
    (props: { wide?: boolean }) => (
      <SidebarFooterTree
        wide={props?.wide}
        t={t}
        store={footerTreeStore}
        onSelectPage={openNotionPage}
        onOpenSearch={() => switcher.open()}
        onOpenPanel={openPanel}
        onOpenPortability={() => requestAction('portability')}
        onOpenTrash={() => requestAction('trash')}
        onPagesTrashed={notifyExternalTrash}
      />
    ),
  )) as () => void, 'my-notion: sidebar footer tree')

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
