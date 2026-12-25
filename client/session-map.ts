/**
 * Reactive store caching `sessionId -> SessionPageMapping` + known DSH workspaces.
 *
 * Fetches `/api/dsh-my-notion/sessions/map` once on boot and updates locally on
 * create / rename / trash / restore so sidebar row icons stay instant with zero polling.
 */
import type { SessionPageMapping, WorkspaceEntry } from './types'

export interface SessionMapStore {
  fetchOnce(): Promise<void>
  refresh(): Promise<void>
  get(sessionId: string): SessionPageMapping | undefined
  getAll(): Readonly<Record<string, SessionPageMapping>>
  getWorkspaces(): readonly WorkspaceEntry[]
  setMapping(mapping: SessionPageMapping): void
  updateByPageId(pageId: string, patch: Partial<Pick<SessionPageMapping, 'title' | 'icon'>>): void
  removeByPageIds(pageIds: readonly string[]): void
  subscribe(listener: () => void): () => void
  getVersion(): number
}

export function createSessionMapStore(): SessionMapStore {
  let bySessionId: Record<string, SessionPageMapping> = {}
  let workspaces: WorkspaceEntry[] = []
  let version = 0
  let loaded = false
  let inFlight: Promise<void> | null = null
  const listeners = new Set<() => void>()

  const notify = () => {
    version += 1
    for (const fn of listeners) fn()
  }

  const refresh = (): Promise<void> => {
    if (inFlight) return inFlight
    inFlight = fetch('/api/dsh-my-notion/sessions/map', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}',
    })
      .then(res => res.json())
      .then((envelope: any) => {
        if (envelope?.ok && envelope.value) {
          bySessionId = envelope.value.bySessionId || {}
          workspaces = Array.isArray(envelope.value.workspaces) ? envelope.value.workspaces : []
          loaded = true
          notify()
        }
      })
      .catch(() => {
        // Non-fatal during early boot or offline tests.
      })
      .finally(() => {
        inFlight = null
      })
    return inFlight
  }

  return {
    fetchOnce() {
      if (loaded) return Promise.resolve()
      return refresh()
    },
    refresh,
    get(sessionId) {
      return bySessionId[sessionId]
    },
    getAll() {
      return bySessionId
    },
    getWorkspaces() {
      return workspaces
    },
    setMapping(mapping) {
      if (!mapping?.sessionId) return
      bySessionId = { ...bySessionId, [mapping.sessionId]: mapping }
      notify()
    },
    updateByPageId(pageId, patch) {
      let changed = false
      const next: Record<string, SessionPageMapping> = { ...bySessionId }
      for (const [sid, entry] of Object.entries(next)) {
        if (entry.pageId === pageId) {
          next[sid] = {
            ...entry,
            ...(patch.title !== undefined ? { title: patch.title } : {}),
            ...(patch.icon !== undefined ? { icon: patch.icon } : {}),
          }
          changed = true
        }
      }
      if (changed) {
        bySessionId = next
        notify()
      }
    },
    removeByPageIds(pageIds) {
      if (!pageIds || pageIds.length === 0) return
      const removed = new Set(pageIds)
      let changed = false
      const next: Record<string, SessionPageMapping> = {}
      for (const [sid, entry] of Object.entries(bySessionId)) {
        if (removed.has(entry.pageId)) {
          changed = true
        } else {
          next[sid] = entry
        }
      }
      if (changed) {
        bySessionId = next
        notify()
      }
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    getVersion() {
      return version
    },
  }
}
