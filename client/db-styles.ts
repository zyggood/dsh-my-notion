/**
 * Phase 2/2.5 multi-view database styles (scoped with `mn-db-` prefix).
 */
import { STYLE_TOKENS } from './style-tokens'
import { DB_CORE_STYLES } from './styles/db-core'
import { DB_VIEWS_STYLES } from './styles/db-views'

const DB_STYLE_ATTR = 'dsh-my-notion-database'

export const DATABASE_STYLES = `
${STYLE_TOKENS}
${DB_CORE_STYLES}
${DB_VIEWS_STYLES}
`

let dbStyleTag: HTMLStyleElement | null = null

export function ensureDatabaseStyles(): void {
  if (typeof document === 'undefined') return
  if (dbStyleTag && dbStyleTag.isConnected) return
  const existing = document.querySelector<HTMLStyleElement>(`style[data-plugin="${DB_STYLE_ATTR}"]`)
  if (existing) {
    dbStyleTag = existing
    if (existing.textContent !== DATABASE_STYLES) existing.textContent = DATABASE_STYLES
    return
  }
  const tag = document.createElement('style')
  tag.dataset.plugin = DB_STYLE_ATTR
  tag.textContent = DATABASE_STYLES
  document.head.appendChild(tag)
  dbStyleTag = tag
}
