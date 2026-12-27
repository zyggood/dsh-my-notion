/**
 * Services declared by the client shell module.
 */
export const CLIENT_INJECT = Object.freeze(['slots', 'locale', 'layout'])

export const PACKAGE_NAME = 'dsh-my-notion'
export const LOCALE_NS = 'dsh-my-notion'
export const EDITOR_LOCALE_NS = 'dsh-my-notion.editor'
export const PANEL_ORDER = 85

export const CHUNK_VERSION = '0.2.0'
export const EDITOR_CHUNK_URL = '/api/dsh-my-notion/chunk/editor.js'
export const BOOTSTRAP_URL = '/api/dsh-my-notion/bootstrap'

export interface LayoutLike {
  selectPanel(id: string | null): void
  panelInfo?: {
    getSnapshot?: () => { activePanelId?: string | null } | null
    subscribe?: (listener: () => void) => () => void
  }
  activePanel?: string | null
  activePanelId?: string | null
  selectedPanel?: string | null
  currentPanel?: string | null
  getActivePanel?: () => string | null
}

/**
 * Safely read the currently active panel ID if `ctx.layout` exposes it.
 * Returns `undefined` when the runtime does not expose a readable getter.
 */
export function readActivePanelId(layout: LayoutLike | null | undefined): string | null | undefined {
  if (!layout || typeof layout !== 'object') return undefined
  if (typeof layout.panelInfo?.getSnapshot === 'function') {
    try {
      const snap = layout.panelInfo.getSnapshot()
      if (snap && (typeof snap.activePanelId === 'string' || snap.activePanelId === null)) {
        return snap.activePanelId
      }
    } catch {
      // Ignore snapshot failure.
    }
  }
  if (typeof layout.getActivePanel === 'function') {
    try {
      const value = layout.getActivePanel()
      if (typeof value === 'string' || value === null) return value
    } catch {
      // Ignore getter failure.
    }
  }
  for (const key of ['activePanelId', 'activePanel', 'selectedPanel', 'currentPanel'] as const) {
    if (key in layout) {
      const value = layout[key]
      if (typeof value === 'string' || value === null) return value
    }
  }
  return undefined
}

/**
 * Determine whether the My Notion main panel is currently active.
 */
export function isPanelActive(layout: LayoutLike | null | undefined, fallbackActive = false): boolean {
  const active = readActivePanelId(layout)
  return active !== undefined ? active === PACKAGE_NAME : fallbackActive
}

/**
 * Resolve the target panel ID when clicking the sidebar My Notion launcher:
 * `null` returns to the AI conversation when active; otherwise opens My Notion.
 */
export function resolvePanelToggleTarget(layout: LayoutLike | null | undefined, fallbackActive = false): string | null {
  return isPanelActive(layout, fallbackActive) ? null : PACKAGE_NAME
}
