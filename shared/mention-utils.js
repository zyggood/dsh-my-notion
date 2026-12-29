/**
 * Pure, browser- and Node-safe helpers for My Notion `@` mention references.
 *
 * Shared between the thin boot shell (`client/index.tsx`), the lazy editor
 * chunk (`client/ai-bridge.ts`), and Node unit tests.
 */

const MY_NOTION_REF_RE = /@\[(?:My Notion(?: DB)?:\s*)?([^\]]+)\]\(my-notion:\/\/(page|database)\/([^)?\s]+)(?:\?page=([^)\s]+))?\)/g

/**
 * Clean a page or database title so it fits safely inside Markdown mention links.
 * @param {string | null | undefined} title
 * @returns {string}
 */
export function sanitizeMentionLabel(title) {
  const cleaned = String(title ?? '')
    .replace(/[\[\]()\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return cleaned || 'Untitled'
}

/**
 * Parse a My Notion mention `ref` token (`page:<id>` or `database:<dbId>:<pageId>`).
 * @param {string} ref
 * @returns {{ kind: 'page' | 'database', id: string, pageId: string } | null}
 */
export function parseMentionRef(ref) {
  if (typeof ref !== 'string') return null
  if (ref.startsWith('page:')) {
    const id = ref.slice(5)
    return id ? { kind: 'page', id, pageId: id } : null
  }
  if (ref.startsWith('database:')) {
    const rest = ref.slice(9)
    const sep = rest.lastIndexOf(':')
    if (sep <= 0) return rest ? { kind: 'database', id: rest, pageId: '' } : null
    const id = rest.slice(0, sep)
    const pageId = rest.slice(sep + 1)
    return id ? { kind: 'database', id, pageId } : null
  }
  return null
}

/**
 * Extract the target page ID to open when a mention chip is clicked.
 * @param {string} ref
 * @returns {string | null}
 */
export function extractPageIdFromRef(ref) {
  const parsed = parseMentionRef(ref)
  return parsed?.pageId || null
}

/**
 * Build a DSH `ReferenceInsert` payload for a My Notion page.
 * @param {{ id: string, title: string | null | undefined }} input
 */
export function makePageReferenceInsert(input) {
  const label = sanitizeMentionLabel(input.title)
  return {
    source: /** @type {const} */ ('my-notion'),
    ref: `page:${input.id}`,
    label,
    appearance: /** @type {const} */ ('file'),
    clipboardText: `@[My Notion: ${label}](my-notion://page/${input.id})`,
  }
}

/**
 * Build a DSH `ReferenceInsert` payload for a My Notion database.
 * @param {{ id: string, pageId?: string | null, title: string | null | undefined }} input
 */
export function makeDatabaseReferenceInsert(input) {
  const label = sanitizeMentionLabel(input.title)
  const pageId = input.pageId ?? ''
  const suffix = pageId ? `?page=${pageId}` : ''
  return {
    source: /** @type {const} */ ('my-notion'),
    ref: `database:${input.id}:${pageId}`,
    label,
    appearance: /** @type {const} */ ('folder'),
    clipboardText: `@[My Notion DB: ${label}](my-notion://database/${input.id}${suffix})`,
  }
}

/**
 * Find the nearest serialized My Notion mention link at or after `from`.
 * Matches DSH's `UserTextRule.match` contract.
 * @param {string} text
 * @param {number} from
 */
export function matchMyNotionRef(text, from) {
  MY_NOTION_REF_RE.lastIndex = from
  const m = MY_NOTION_REF_RE.exec(text)
  if (!m) return undefined
  const kind = m[2] === 'database' ? 'database' : 'page'
  return {
    id: /** @type {const} */ ('my-notion-ref'),
    start: m.index,
    end: m.index + m[0].length,
    data: {
      kind,
      id: m[3],
      pageId: m[4] || (kind === 'page' ? m[3] : ''),
      label: m[1],
    },
  }
}
