/**
 * Optional Host bridge between `dsh-my-notion` pages and real DSH Sessions.
 *
 * Gracefully degrades when DSH runtime services (`agents`, `sessions`,
 * `workspaceRegistry`, `sessionTitle`, `sessionQuery`) are absent (e.g., in
 * standalone unit tests).
 *
 * Choice #1 (Archive decoupled): this bridge intentionally does NOT listen to
 * or sync DSH left-sidebar Archive events into My Notion Trash.
 *
 * @module dsh-my-notion/lib/dsh-sessions
 */

import { randomUUID } from 'node:crypto'
import { mkdirSync, realpathSync } from 'node:fs'
import path from 'node:path'

/**
 * Normalize a workspace path for cross-platform equality checks.
 * @param {unknown} p
 * @returns {string}
 */
export function normalizeWorkspacePath(p) {
  if (typeof p !== 'string') return ''
  const trimmed = p.trim()
  if (!trimmed) return ''
  const resolved = path.resolve(trimmed).replace(/[\\/]+$/, '')
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved
}

/**
 * Safely read an optional Cordis service without throwing if absent.
 * @param {any} ctx
 * @param {string} name
 * @returns {any}
 */
function getOptionalService(ctx, name) {
  if (!ctx || typeof ctx !== 'object') return undefined
  try {
    if (typeof ctx.get === 'function') {
      const value = ctx.get(name)
      if (value !== undefined) return value
    }
  } catch {
    // Ignore missing service lookup error.
  }
  try {
    return ctx[name]
  } catch {
    return undefined
  }
}

/**
 * Build the Host DSH Session bridge.
 *
 * @param {object} deps
 * @param {any} [deps.ctx]
 * @param {ReturnType<import('./store.js').createNotionStore>} deps.store
 * @param {() => { id?: string | null, path: string, name: string }[]} [deps.fallbackReadWorkspaces]
 */
export function createDshSessionBridge({ ctx = null, store, fallbackReadWorkspaces = () => [] }) {
  /** Guard against echo loops between `pages.title` and `session/title`. */
  const lastSyncedTitle = new Map()

  const getAgents = () => getOptionalService(ctx, 'agents')
  const getSessions = () => getOptionalService(ctx, 'sessions')
  const getWorkspaceRegistry = () => getOptionalService(ctx, 'workspaceRegistry')
  const getSessionTitle = () => getOptionalService(ctx, 'sessionTitle')
  const getAgentDefaultModel = () => getOptionalService(ctx, 'agentDefaultModel')
  const getAgentPresets = () => getOptionalService(ctx, 'agentPresets')
  const getFs = () => getOptionalService(ctx, 'fs')

  const safeFallbackWorkspaces = () => {
    try {
      const list = fallbackReadWorkspaces()
      return Array.isArray(list) ? list : []
    } catch {
      return []
    }
  }

  /**
   * List DSH workspaces, preferring live `workspaceRegistry.list()` and falling
   * back to `~/.dsh/storages/workspace.json`.
   * @returns {{ id: string | null, path: string, name: string }[]}
   */
  function listDshWorkspaces() {
    const registry = getWorkspaceRegistry()
    if (registry && typeof registry.list === 'function') {
      try {
        const items = registry.list()
        if (Array.isArray(items) && items.length > 0) {
          return items
            .filter(w => w && typeof w.path === 'string' && w.path.trim() !== '')
            .map(w => ({
              id: typeof w.id === 'string' ? w.id : null,
              path: w.path,
              name: (typeof w.title === 'string' && w.title.trim())
                ? w.title.trim()
                : (typeof w.name === 'string' && w.name.trim() ? w.name.trim() : (path.basename(w.path) || w.path)),
            }))
        }
      } catch {
        // Fall through to workspace.json fallback.
      }
    }
    return safeFallbackWorkspaces()
      .filter(w => w && typeof w.path === 'string' && w.path.trim() !== '')
      .map(w => ({
        id: typeof w.id === 'string' ? w.id : null,
        path: w.path,
        name: (typeof w.name === 'string' && w.name.trim()) ? w.name.trim() : (path.basename(w.path) || w.path),
      }))
  }

  /**
   * Resolve a target workspace entity + normalized path/name.
   * @param {{ workspaceId?: string | null, cwd?: string | null, workspaceName?: string | null }} input
   */
  function resolveWorkspace({ workspaceId, cwd, workspaceName } = {}) {
    const registry = getWorkspaceRegistry()
    let entity = null

    if (registry && typeof registry.get === 'function' && typeof workspaceId === 'string' && workspaceId.trim()) {
      try {
        entity = registry.get(workspaceId.trim()) ?? null
      } catch {
        entity = null
      }
    }

    if (!entity && registry && typeof registry.list === 'function' && typeof cwd === 'string' && cwd.trim()) {
      const targetKey = normalizeWorkspacePath(cwd)
      try {
        const list = registry.list()
        if (Array.isArray(list)) {
          entity = list.find(w => w && normalizeWorkspacePath(w.path) === targetKey) ?? null
        }
      } catch {
        entity = null
      }
    }

    if (!entity && registry && typeof registry.list === 'function') {
      try {
        const list = registry.list()
        if (Array.isArray(list) && list.length > 0) {
          entity = list[0]
        }
      } catch {
        entity = null
      }
    }

    if (entity) {
      return {
        entity,
        workspaceId: typeof entity.id === 'string' ? entity.id : (workspaceId || null),
        cwd: entity.path || (typeof cwd === 'string' ? cwd.trim() : ''),
        workspaceName: (typeof entity.title === 'string' && entity.title.trim())
          ? entity.title.trim()
          : (workspaceName || path.basename(entity.path || cwd || '') || ''),
      }
    }

    // Fallback when registry is unavailable or empty.
    const fallbackList = listDshWorkspaces()
    const matchByPath = cwd ? fallbackList.find(w => normalizeWorkspacePath(w.path) === normalizeWorkspacePath(cwd)) : null
    const matchById = workspaceId ? fallbackList.find(w => w.id === workspaceId) : null
    const chosen = matchById || matchByPath || fallbackList[0] || null
    const resolvedCwd = (typeof cwd === 'string' && cwd.trim()) ? cwd.trim() : (chosen?.path || '')
    const resolvedName = (typeof workspaceName === 'string' && workspaceName.trim())
      ? workspaceName.trim()
      : (chosen?.name || (resolvedCwd ? path.basename(resolvedCwd) || resolvedCwd : 'Personal'))
    return {
      entity: null,
      workspaceId: chosen?.id ?? (typeof workspaceId === 'string' && workspaceId.trim() ? workspaceId.trim() : null),
      cwd: resolvedCwd,
      workspaceName: resolvedName,
    }
  }

  /**
   * Canonicalize a directory path using `ctx.fs` when present, otherwise Node realpath.
   * @param {string} cwd
   * @returns {Promise<string>}
   */
  async function canonicalizeCwd(cwd) {
    if (!cwd) return ''
    try {
      mkdirSync(cwd, { recursive: true })
    } catch {
      // Directory may already exist or not be creatable in mock tests.
    }
    const fsService = getFs()
    if (fsService && typeof fsService.resolve === 'function' && typeof fsService.processPath === 'function') {
      try {
        return fsService.processPath(await fsService.resolve(cwd))
      } catch {
        // Fallback below.
      }
    }
    try {
      return realpathSync(cwd)
    } catch {
      return path.resolve(cwd)
    }
  }

  /**
   * Resolve a live `Session` instance by id without throwing.
   * @param {string} sessionId
   * @returns {any | null}
   */
  function getLiveSession(sessionId) {
    if (typeof sessionId !== 'string' || !sessionId.trim()) return null
    const sid = sessionId.trim()
    const sessions = getSessions()
    if (sessions && typeof sessions.get === 'function') {
      const live = sessions.get(sid)
      if (live) return live
    }
    const agents = getAgents()
    if (agents && typeof agents.get === 'function') {
      const agent = agents.get(sid)
      if (agent?.session) return agent.session
    }
    return null
  }

  /**
   * Inspect a live session's header `cwd` if available.
   * @param {string} sessionId
   * @returns {string | null}
   */
  function getSessionCwd(sessionId) {
    const live = getLiveSession(sessionId)
    const cwd = live?.header?.cwd
    return (typeof cwd === 'string' && cwd.trim()) ? cwd.trim() : null
  }

  /**
   * Build lazy `agentOptions` mirroring `ApiSessionAgentController`.
   * @returns {object}
   */
  function buildAgentOptions() {
    const defaults = getAgentDefaultModel()
    if (defaults && typeof defaults.currentSelection === 'function') {
      return {
        get provider() { return defaults.currentSelection()?.provider },
        get model() { return defaults.currentSelection()?.model },
        get reasoningEffort() { return defaults.currentSelection()?.reasoningEffort },
      }
    }
    return {}
  }

  /**
   * Rename a DSH session via `ctx.sessionTitle.rename(session, title)` with echo-loop protection.
   * Best-effort: never throws if DSH services are missing or the session is cold.
   *
   * @param {string} sessionId
   * @param {string} title
   * @returns {{ ok: boolean, skipped?: boolean, error?: string }}
   */
  function renameSession(sessionId, title) {
    const sid = typeof sessionId === 'string' ? sessionId.trim() : ''
    const cleanTitle = typeof title === 'string' ? title.trim() : ''
    if (!sid || !cleanTitle) return { ok: false, skipped: true }

    if (lastSyncedTitle.get(sid) === cleanTitle) {
      return { ok: true, skipped: true }
    }

    const sessionTitle = getSessionTitle()
    const session = getLiveSession(sid)
    if (!session || !sessionTitle || typeof sessionTitle.rename !== 'function') {
      return { ok: false, skipped: true }
    }

    lastSyncedTitle.set(sid, cleanTitle)
    try {
      sessionTitle.rename(session, cleanTitle)
      return { ok: true }
    } catch (error) {
      // Allow retry later if rename threw.
      if (lastSyncedTitle.get(sid) === cleanTitle) {
        lastSyncedTitle.delete(sid)
      }
      return { ok: false, error: error instanceof Error ? error.message : String(error) }
    }
  }

  /**
   * Create a real DSH Session and append a minimal valid `turn/start` + `turn/end`
   * marker (0 LLM calls, 0 tokens) so `sessionListMetadata.blank === false` and it
   * persists visibly in DSH's left sidebar.
   *
   * @param {{ workspaceId?: string | null, cwd?: string | null, workspaceName?: string | null, title?: string }} input
   * @returns {Promise<{ ok: true, value: { sessionId: string, workspaceId: string | null, cwd: string, workspaceName: string } } | { ok: false, error: { code: string, message: string } }>}
   */
  async function createNonBlankPageSession({ workspaceId, cwd, workspaceName, title } = {}) {
    const agents = getAgents()
    if (!agents || typeof agents.create !== 'function') {
      return {
        ok: false,
        error: {
          code: 'dsh-unavailable',
          message: 'DSH agents service is not available to create a session-backed page',
        },
      }
    }

    const resolved = resolveWorkspace({ workspaceId, cwd, workspaceName })
    const rawCwd = resolved.cwd || process.cwd()
    const canonicalCwd = await canonicalizeCwd(rawCwd)

    const sessionId = `session-${randomUUID()}`
    const presets = getAgentPresets()
    let agentPreset
    let setup
    if (presets && typeof presets.resolve === 'function' && typeof presets.mount === 'function') {
      try {
        agentPreset = (await presets.resolve(undefined))?.id
        if (agentPreset) {
          setup = async (agentCtx) => {
            await presets.mount(agentCtx, agentPreset)
          }
        }
      } catch {
        // Proceed without preset if deployment has no default preset.
        agentPreset = undefined
        setup = undefined
      }
    }

    let handle
    try {
      handle = await agents.create({
        sessionId,
        agentOptions: buildAgentOptions(),
        meta: {
          cwd: canonicalCwd,
          ...(agentPreset ? { agentPreset } : {}),
        },
        ...(setup ? { setup } : {}),
      })
    } catch (error) {
      return {
        ok: false,
        error: {
          code: 'session-create-failed',
          message: `failed to create DSH session: ${error instanceof Error ? error.message : String(error)}`,
        },
      }
    }

    const session = handle?.agent?.session ?? getLiveSession(sessionId)
    if (!session || typeof session.append !== 'function') {
      return {
        ok: false,
        error: {
          code: 'session-create-failed',
          message: 'created DSH session does not expose append()',
        },
      }
    }

    // Append minimal schema-valid turn bracket (0 steps, 0 LLM calls, 0 tokens).
    // Verified against dsh-session-format-v0-to-v1/payload-validation.ts and
    // dsh-session-format-v3-to-v4/relationships.ts.
    try {
      session.append('turn/start', { turn: 1 })
      session.append('turn/end', { turn: 1, reason: { kind: 'completed' } })
    } catch (error) {
      return {
        ok: false,
        error: {
          code: 'session-marker-failed',
          message: `DSH rejected non-blank turn marker: ${error instanceof Error ? error.message : String(error)}`,
        },
      }
    }

    // Attach to workspace entity if available (best-effort; cwd already matches).
    if (resolved.entity && typeof resolved.entity.attachSession === 'function') {
      try {
        await resolved.entity.attachSession(session.id ?? sessionId)
      } catch {
        // Some mock or non-persisted workspaces reject attachSession; session remains valid.
      }
    }

    const finalSessionId = session.id ?? sessionId
    const displayTitle = (typeof title === 'string' && title.trim()) ? title.trim() : 'Untitled'
    renameSession(finalSessionId, displayTitle)

    return {
      ok: true,
      value: {
        sessionId: finalSessionId,
        workspaceId: resolved.workspaceId,
        cwd: canonicalCwd,
        workspaceName: resolved.workspaceName,
      },
    }
  }

  /**
   * Subscribe to DSH `session/event` solely for bidirectional title sync
   * (`event.type === 'session/title'`).
   *
   * Choice #1 (Archive decoupled): intentionally ignores archive/unarchive events.
   *
   * @returns {() => void}
   */
  function attachListeners() {
    if (!ctx || typeof ctx.on !== 'function') {
      return () => {}
    }

    const dispose = ctx.on('session/event', (session, event) => {
      if (!event || event.type !== 'session/title') return
      const sessionId = typeof session?.id === 'string' ? session.id.trim() : ''
      const nextTitle = typeof event?.data?.title === 'string' ? event.data.title.trim() : ''
      if (!sessionId || !nextTitle) return

      // Prevent echo loops when we initiated the rename.
      if (lastSyncedTitle.get(sessionId) === nextTitle) return

      const page = store.getPageBySessionId(sessionId)
      if (!page || page.isTrashed) return
      if (page.title === nextTitle) {
        lastSyncedTitle.set(sessionId, nextTitle)
        return
      }

      lastSyncedTitle.set(sessionId, nextTitle)
      try {
        store.savePage(page.id, { title: nextTitle })
        if (page.kind === 'database' && page.ownedDatabaseId) {
          store.updateDatabase(page.ownedDatabaseId, { title: nextTitle })
        }
      } catch {
        // Non-fatal sync error.
      }
    })

    return typeof dispose === 'function' ? dispose : () => {}
  }

  return {
    listDshWorkspaces,
    resolveWorkspace,
    getSessionCwd,
    createNonBlankPageSession,
    renameSession,
    attachListeners,
    /** Expose sync guard cache read for tests/diagnostics. */
    getLastSyncedTitle: (sessionId) => lastSyncedTitle.get(sessionId),
  }
}
