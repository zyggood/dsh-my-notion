/**
 * Tiny pure store managing how the DSH left sidebar behaves while the
 * My Notion main panel is active (`keep` DSH Workspaces vs `replace` them
 * with a full-height My Notion page tree).
 *
 * Zero Node or browser-only module imports so it can be shared between the
 * thin boot shell, lazy editor chunk, and Node unit tests.
 */

export const SIDEBAR_MODE_KEY = 'dsh-my-notion.sidebar-mode'

/**
 * @param {unknown} raw
 * @returns {'keep' | 'replace'}
 */
export function normalizeSidebarMode(raw) {
  return raw === 'replace' ? 'replace' : 'keep'
}

/**
 * @param {{ getItem(key: string): string | null } | null | undefined} [storage]
 * @returns {'keep' | 'replace'}
 */
export function readSidebarMode(storage) {
  try {
    const s = storage !== undefined
      ? storage
      : (typeof localStorage !== 'undefined' ? localStorage : null)
    return normalizeSidebarMode(s?.getItem(SIDEBAR_MODE_KEY))
  } catch {
    return 'keep'
  }
}

/**
 * @param {{ getItem(key: string): string | null, setItem(key: string, value: string): void } | null | undefined} [storage]
 */
export function createSidebarModeStore(storage) {
  const resolveStorage = () => (storage !== undefined
    ? storage
    : (typeof localStorage !== 'undefined' ? localStorage : null))

  /** @type {'keep' | 'replace'} */
  let mode = readSidebarMode(storage)
  /** @type {Set<() => void>} */
  const listeners = new Set()

  const notify = () => {
    for (const fn of listeners) fn()
  }

  return {
    get() {
      return mode
    },
    /**
     * @param {'keep' | 'replace'} next
     */
    set(next) {
      const normalized = normalizeSidebarMode(next)
      if (normalized === mode) return
      mode = normalized
      try {
        resolveStorage()?.setItem(SIDEBAR_MODE_KEY, normalized)
      } catch {
        // Ignore storage unavailability.
      }
      notify()
    },
    toggle() {
      const next = mode === 'replace' ? 'keep' : 'replace'
      this.set(next)
      return next
    },
    /**
     * @param {() => void} listener
     * @returns {() => void}
     */
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
  }
}
