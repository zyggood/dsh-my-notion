/**
 * `dsh-my-notion` client boot shell (zero TipTap/ProseMirror, target < 32 KB).
 *
 * Full 280+ key `locale/en.json` + `locale/zh.json` dictionaries load lazily
 * inside `lib/editor-chunk.js` under `EDITOR_LOCALE_NS`.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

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
  CONV_VIEW_ID,
  EDITOR_LOCALE_NS,
  LOCALE_NS,
  PACKAGE_NAME,
  PANEL_ORDER,
  readActivePanelId,
  type LayoutLike,
} from './nav'
import { createSessionMapStore, type SessionMapStore } from './session-map'
import { SHELL_DICTS } from './shell-locales'
import { SHELL_STYLES } from './shell-styles'
import type {
  CreateSessionPageInput,
  CreateSessionPageResult,
  EditorChunkModule,
  LocaleRegistryLike,
  SwitcherController,
  TFn,
  WorkspaceEntry,
} from './types'

interface ClientContext {
  slots: {
    inject(name: string, factory: () => () => void): unknown
    register(options: Record<string, unknown>, component: (props: any) => unknown): () => void
  }
  locale: LocaleRegistryLike
  layout: LayoutLike
  get?(name: string): any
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

function getOptional<T = any>(ctx: ClientContext, name: string): T | undefined {
  try {
    return typeof ctx.get === 'function' ? ctx.get(name) : (ctx as any)[name]
  } catch {
    return undefined
  }
}

function setConversationPreferredView(sessionId: string, view = CONV_VIEW_ID): void {
  try {
    localStorage.setItem(
      `dsh.conversation.${sessionId}`,
      JSON.stringify({ draft: '', view, viewRequest: null }),
    )
  } catch {
    // Ignore storage unavailability.
  }
}

function resolveActiveWorkspaceTarget(
  ctx: ClientContext,
  sessionMap: SessionMapStore,
): { workspaceId?: string | null; cwd?: string | null; workspaceName?: string | null } {
  const known = sessionMap.getWorkspaces()
  const wsService = getOptional(ctx, 'workspaces')
  const sessService = getOptional(ctx, 'sessions')

  // 1. Check live workspaces service if exposed.
  try {
    const snap = wsService?.getSnapshot?.() ?? wsService?.snapshot
    const items: any[] = Array.isArray(snap?.items) ? snap.items : []
    if (items.length > 0) {
      const currentSid = sessService?.getSnapshot?.()?.currentId ?? sessService?.currentId
      const owned = currentSid ? items.find(w => Array.isArray(w?.sessionIds) && w.sessionIds.includes(currentSid)) : null
      const pick = owned || items[0]
      if (pick) {
        return {
          workspaceId: pick.workspaceId ?? pick.id ?? null,
          cwd: pick.path ?? pick.cwd ?? null,
          workspaceName: pick.title ?? pick.name ?? null,
        }
      }
    }
  } catch {
    // Fall back to cached workspace list.
  }

  // 2. Match current session cwd against cached workspaces.
  try {
    const sSnap = sessService?.getSnapshot?.()
    const currentSid = sSnap?.currentId
    const cwd = currentSid ? sSnap?.byId?.[currentSid]?.cwd : undefined
    if (typeof cwd === 'string' && cwd) {
      const match = known.find((w: WorkspaceEntry) => w.path.toLowerCase() === cwd.toLowerCase())
      return { workspaceId: match?.id ?? null, cwd, workspaceName: match?.name ?? null }
    }
  } catch {
    // Ignore.
  }

  // 3. First workspace from Host sessions/map.
  const first = known[0]
  return first ? { workspaceId: first.id ?? null, cwd: first.path, workspaceName: first.name } : {}
}

function openDshSession(ctx: ClientContext, sessionId: string): void {
  setConversationPreferredView(sessionId, CONV_VIEW_ID)
  try {
    ctx.layout.selectPanel(null)
  } catch {
    // Ignore.
  }
  const uiWorkspace = getOptional(ctx, 'uiWorkspace')
  if (typeof uiWorkspace?.openSession === 'function') {
    try {
      uiWorkspace.openSession(sessionId)
    } catch {
      // Ignore navigation error.
    }
  }
}

async function createSessionPageRequest(input: CreateSessionPageInput): Promise<CreateSessionPageResult> {
  const res = await fetch('/api/dsh-my-notion/pages/create-session-page', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  })
  const envelope = await res.json().catch(() => null)
  if (!envelope?.ok) {
    throw new Error(envelope?.error?.message || `HTTP ${res.status}`)
  }
  return envelope.value as CreateSessionPageResult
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

function SessionRowIcon(props: { sessionId?: string; sessionMap: SessionMapStore }): JSX.Element | null {
  const { sessionId, sessionMap } = props
  const [, setTick] = useState(() => sessionMap.getVersion())

  useEffect(() => sessionMap.subscribe(() => setTick(sessionMap.getVersion())), [sessionMap])

  if (!sessionId) return null
  const entry = sessionMap.get(sessionId)
  if (!entry) return null
  const glyph = entry.icon || (entry.kind === 'database' ? '📊' : '📄')
  return <span className="mn-row-icon" aria-hidden="true">{glyph}</span>
}

function NewDocActionWrapper(props: {
  wide?: boolean
  children?: unknown
  t: TFn
  ctx: ClientContext
  sessionMap: SessionMapStore
}): JSX.Element {
  const { wide = true, children, t, ctx, sessionMap } = props
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 })
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const popRef = useRef<HTMLDivElement | null>(null)

  const toggle = useCallback(() => {
    if (busy) return
    setErr(null)
    setOpen((prev) => {
      if (!prev && btnRef.current) {
        const rect = btnRef.current.getBoundingClientRect()
        const left = wide ? Math.min(rect.left, window.innerWidth - 210) : Math.min(rect.right + 8, window.innerWidth - 210)
        const top = wide ? rect.bottom + 6 : Math.max(8, rect.top)
        setPos({ top, left: Math.max(8, left) })
      }
      return !prev
    })
  }, [busy, wide])

  useEffect(() => {
    if (!open) return
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (btnRef.current?.contains(target) || popRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('mousedown', onDocDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [open])

  const handleCreate = async (kind: 'page' | 'database', template?: 'blank' | 'tasks' | 'notes') => {
    setBusy(true)
    setErr(null)
    try {
      const ws = resolveActiveWorkspaceTarget(ctx, sessionMap)
      const created = await createSessionPageRequest({
        ...ws,
        kind,
        ...(template ? { template } : {}),
      })
      sessionMap.setMapping(created.mapping)
      setOpen(false)
      openDshSession(ctx, created.sessionId)
    } catch (error) {
      setErr(error instanceof Error ? error.message : t('newDoc.error'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`mn-new-session-hoc${wide ? '' : ' rail'}`}>
      <div className="mn-new-session-native">{children as any}</div>
      <button
        ref={btnRef}
        type="button"
        className="mn-new-doc-btn"
        title={t('newDoc.tooltip')}
        aria-label={t('newDoc.tooltip')}
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={busy}
        onClick={toggle}
      >
        {busy ? '…' : '📄'}
      </button>
      {open && typeof document !== 'undefined' && createPortal(
        <div
          ref={popRef}
          className="mn-doc-popover"
          role="menu"
          style={{ top: pos.top, left: pos.left }}
        >
          <button
            type="button"
            role="menuitem"
            className="mn-doc-popover-item"
            disabled={busy}
            onClick={() => void handleCreate('page')}
          >
            <span>📄</span>
            <span>{busy ? t('newDoc.creating') : t('newDoc.newPage')}</span>
          </button>
          <div className="mn-doc-popover-sep" />
          <button
            type="button"
            role="menuitem"
            className="mn-doc-popover-item"
            disabled={busy}
            onClick={() => void handleCreate('database', 'blank')}
          >
            <span>📊</span>
            <span>{t('newDoc.blankDb')}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="mn-doc-popover-item"
            disabled={busy}
            onClick={() => void handleCreate('database', 'tasks')}
          >
            <span>✅</span>
            <span>{t('newDoc.tasksDb')}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="mn-doc-popover-item"
            disabled={busy}
            onClick={() => void handleCreate('database', 'notes')}
          >
            <span>📝</span>
            <span>{t('newDoc.notesDb')}</span>
          </button>
          {err && <div className="mn-doc-popover-err">{err}</div>}
        </div>,
        document.body,
      )}
    </div>
  )
}

function useEditorChunk(ensureLocales: (mod: EditorChunkModule) => TFn, enabled = true) {
  const [chunk, setChunk] = useState<EditorChunkModule | null>(() => getLoadedEditorChunk())
  const [error, setError] = useState<string | null>(null)
  const [editorT, setEditorT] = useState<TFn | null>(() => {
    const loaded = getLoadedEditorChunk()
    return loaded ? ensureLocales(loaded) : null
  })

  const load = useCallback((forceRetry = false) => {
    setError(null)
    loadEditorChunk(forceRetry)
      .then((mod) => {
        setEditorT(() => ensureLocales(mod))
        setChunk(mod)
      })
      .catch(err => setError(err instanceof Error ? err.message : String(err)))
  }, [ensureLocales])

  useEffect(() => {
    if (enabled && !chunk) load(false)
  }, [enabled, chunk, load])

  return { chunk, editorT, error, load }
}

function LazyOverviewHost(props: {
  shellT: TFn
  ensureLocales: (mod: EditorChunkModule) => TFn
  switcher: SwitcherController
  sessionMap: SessionMapStore
  ctx: ClientContext
  onMountChange: (delta: number) => void
  pendingPageId: string | null
  onClearPendingPage: () => void
}): JSX.Element {
  const { shellT, ensureLocales, switcher, sessionMap, ctx, onMountChange, pendingPageId, onClearPendingPage } = props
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
  const OverviewPanel = chunk.OverviewPanel
  return (
    <OverviewPanel
      t={editorT}
      switcher={switcher}
      pendingPageId={pendingPageId}
      onClearPendingPage={onClearPendingPage}
      onOpenSession={(sessionId) => openDshSession(ctx, sessionId)}
      onMappingChange={(mapping) => sessionMap.setMapping(mapping)}
      onPagesTrashed={(ids) => sessionMap.removeByPageIds(ids)}
      onRefreshSessionMap={() => void sessionMap.refresh()}
    />
  )
}

function LazySessionPageHost(props: {
  sessionId: string
  shellT: TFn
  ensureLocales: (mod: EditorChunkModule) => TFn
  switcher: SwitcherController
  sessionMap: SessionMapStore
  ctx: ClientContext
  onConvMountChange: (delta: number) => void
  pendingPageId: string | null
  onClearPendingPage: () => void
}): JSX.Element {
  const { sessionId, shellT, ensureLocales, switcher, sessionMap, ctx, onConvMountChange, pendingPageId, onClearPendingPage } = props
  const { chunk, editorT, error, load } = useEditorChunk(ensureLocales, true)

  useEffect(() => {
    onConvMountChange(1)
    return () => onConvMountChange(-1)
  }, [onConvMountChange])

  if (error) {
    return (
      <div className="mn-shell-wrap">
        <div className="mn-shell-status">
          <h3>{shellT('shell.errorTitle')}</h3>
          <p>{error}</p>
          <button type="button" className="mn-shell-btn primary" onClick={() => load(true)}>
            {shellT('shell.retry')}
          </button>
        </div>
      </div>
    )
  }

  if (!chunk || !editorT) return <PageSkeleton />
  const SessionPageView = chunk.SessionPageView
  return (
    <SessionPageView
      t={editorT}
      sessionId={sessionId}
      switcher={switcher}
      pendingPageId={pendingPageId}
      onClearPendingPage={onClearPendingPage}
      onOpenSession={(sid) => openDshSession(ctx, sid)}
      onMappingChange={(mapping) => sessionMap.setMapping(mapping)}
      onPageUpdated={(pageId, patch) => sessionMap.updateByPageId(pageId, patch)}
      onPagesTrashed={(ids) => sessionMap.removeByPageIds(ids)}
    />
  )
}

function QuickSwitcherOverlay(props: {
  shellT: TFn
  ensureLocales: (mod: EditorChunkModule) => TFn
  switcher: SwitcherController
  openPanel: () => void
  setPendingPage: (pageId: string) => void
}): JSX.Element | null {
  const { shellT, ensureLocales, switcher, openPanel, setPendingPage } = props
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
        setPendingPage(pageId)
        openPanel()
        switcher.selectPage(pageId)
      }}
    />
  )
}

function apply(ctx: ClientContext): void {
  ctx.effect(installStyles, 'my-notion: shell stylesheet')
  ctx.effect(() => ctx.locale.register(LOCALE_NS, SHELL_DICTS), 'my-notion: shell dictionaries')

  const t = ctx.locale.bind(LOCALE_NS)
  const switcher = createSwitcherController()
  const sessionMap = createSessionMapStore()
  void sessionMap.fetchOnce()

  let fullLocaleHandle: { t: TFn; dispose: () => void } | null = null
  const ensureLocales = (mod: EditorChunkModule): TFn => {
    if (!fullLocaleHandle) {
      fullLocaleHandle = mod.registerFullLocales(ctx.locale, EDITOR_LOCALE_NS)
    }
    return fullLocaleHandle.t
  }

  let panelMountedCount = 0
  let convViewMountedCount = 0
  let pendingPageId: string | null = null
  const pendingListeners = new Set<() => void>()

  const setPendingPage = (pageId: string) => {
    pendingPageId = pageId
    for (const fn of pendingListeners) fn()
  }
  const clearPendingPage = () => {
    pendingPageId = null
    for (const fn of pendingListeners) fn()
  }
  const onMountChange = (delta: number) => {
    panelMountedCount = Math.max(0, panelMountedCount + delta)
  }
  const onConvMountChange = (delta: number) => {
    convViewMountedCount = Math.max(0, convViewMountedCount + delta)
  }

  const openPanel = (): void => {
    try {
      ctx.layout.selectPanel(PACKAGE_NAME)
    } catch {
      // Layout may not be ready during early boot.
    }
  }

  // Global Cmd/Ctrl+Shift+K hotkey: works in Overview AND in any My Notion conversation view.
  ctx.effect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && !event.altKey && event.key.toLowerCase() === 'k') {
        const activePanel = readActivePanelId(ctx.layout)
        const isOurPanel = activePanel !== undefined ? activePanel === PACKAGE_NAME : panelMountedCount > 0
        if (isOurPanel || convViewMountedCount > 0 || switcher.isOpen()) {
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
    useEffect(() => {
      const handler = () => setPending(pendingPageId)
      pendingListeners.add(handler)
      return () => { pendingListeners.delete(handler) }
    }, [])
    return (
      <LazyOverviewHost
        shellT={t}
        ensureLocales={ensureLocales}
        switcher={switcher}
        sessionMap={sessionMap}
        ctx={ctx}
        onMountChange={onMountChange}
        pendingPageId={pending}
        onClearPendingPage={clearPendingPage}
      />
    )
  }

  const ConvView = (props: { sessionId?: string }): JSX.Element => {
    const [pending, setPending] = useState<string | null>(pendingPageId)
    useEffect(() => {
      const handler = () => setPending(pendingPageId)
      pendingListeners.add(handler)
      return () => { pendingListeners.delete(handler) }
    }, [])
    return (
      <LazySessionPageHost
        sessionId={props?.sessionId || ''}
        shellT={t}
        ensureLocales={ensureLocales}
        switcher={switcher}
        sessionMap={sessionMap}
        ctx={ctx}
        onConvMountChange={onConvMountChange}
        pendingPageId={pending}
        onClearPendingPage={clearPendingPage}
      />
    )
  }

  // 1. Overview & Trash panel entry
  ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
    { name: 'sidebar.panellist', id: PACKAGE_NAME, order: PANEL_ORDER, label: () => t('panel.title'), locale: LOCALE_NS },
    (props: { size?: number; active?: boolean }) => <PanelIcon size={props?.size} active={props?.active} />,
  )) as () => void, 'my-notion: sidebar entry')

  // 2. Main panel -> Lightweight Overview & Trash
  ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register(
    { name: 'main', key: PACKAGE_NAME, locale: LOCALE_NS },
    () => <MainPanel />,
  )) as () => void, 'my-notion: main overview')

  // 3. Plugins page summary card
  ctx.effect(() => ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register(
    { name: 'plugins.bundle.config', key: PACKAGE_NAME, locale: LOCALE_NS },
    (props: { view?: 'summary' | 'page' }) => <MiniCard t={t} view={props?.view} open={openPanel} />,
  )) as () => void, 'my-notion: plugins-page card')

  // 4. Quick Switcher overlay
  ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: PACKAGE_NAME, locale: LOCALE_NS },
    () => <QuickSwitcherOverlay shellT={t} ensureLocales={ensureLocales} switcher={switcher} openPanel={openPanel} setPendingPage={setPendingPage} />,
  )) as () => void, 'my-notion: quick switcher overlay')

  // 5. Sidebar New Session HOC -> adds compact 📄 menu button beside native New Session button
  ctx.effect(() => ctx.slots.inject('sidebar.session.action', () => ctx.slots.register(
    { name: 'sidebar.session.action', id: PACKAGE_NAME, locale: LOCALE_NS },
    (props: { wide?: boolean; children?: unknown }) => (
      <NewDocActionWrapper wide={props?.wide} t={t} ctx={ctx} sessionMap={sessionMap}>
        {props?.children}
      </NewDocActionWrapper>
    ),
  )) as () => void, 'my-notion: sidebar new page action')

  // 6. Sidebar session row leading 14px icon for Page-backed sessions
  ctx.effect(() => ctx.slots.inject('sidebar.session.row.leading', () => ctx.slots.register(
    { name: 'sidebar.session.row.leading', id: PACKAGE_NAME, order: 10 },
    (props: { sessionId?: string }) => <SessionRowIcon sessionId={props?.sessionId} sessionMap={sessionMap} />,
  )) as () => void, 'my-notion: sidebar session row icon')

  // 7. Conversation View tab ("My Notion")
  ctx.effect(() => ctx.slots.inject('conversation.view', () => ctx.slots.register(
    { name: 'conversation.view', scope: 'session', id: CONV_VIEW_ID, order: -10, label: () => t('conv.viewLabel'), locale: LOCALE_NS },
    (props: { sessionId?: string }) => <ConvView sessionId={props?.sessionId} />,
  )) as () => void, 'my-notion: conversation view')
}

declare const module: { exports: ClientModule }

const clientModule: ClientModule = {
  name: PACKAGE_NAME,
  inject: [...CLIENT_INJECT],
  apply,
  __bindRequire: bindShellRequire,
}

module.exports = clientModule
