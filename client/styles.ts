/**
 * Complete Notion-grade workspace & editor CSS (scoped with `mn-` prefix).
 * Styled strictly through DSH `--dsw-alias-*` / `--dsw-*` tokens with fallbacks
 * so light, dark, and community themes follow automatically.
 */
import { STYLE_TOKENS } from './style-tokens'
import { EDITOR_BODY_STYLES } from './styles/editor'
import { LAYOUT_STYLES } from './styles/layout'
import { MENUS_STYLES } from './styles/menus'
import { OVERLAYS_STYLES } from './styles/overlays'

export const EDITOR_STYLES = `
${STYLE_TOKENS}
${LAYOUT_STYLES}
${EDITOR_BODY_STYLES}
${MENUS_STYLES}
${OVERLAYS_STYLES}
`
