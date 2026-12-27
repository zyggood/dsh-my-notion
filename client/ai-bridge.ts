/**
 * Client-side bridge for launching a DSH Chat session pre-filled with
 * My Notion page or database context (bundled ONLY inside `lib/editor-chunk.js`).
 *
 * Uses dynamic `ctx.get('uiWorkspace')` access — zero forbidden imports.
 */
import type { DatabaseRow, DatabaseSchema } from './db-types'
import type { PageMeta, SpaceItem } from './types'

const MAX_CONTEXT_CHARS = 12000
const MAX_DB_ROWS = 25

function getService(hostCtx: unknown, name: string): any {
  if (!hostCtx || typeof hostCtx !== 'object') return undefined
  const ctx = hostCtx as { get?: (key: string) => any; [key: string]: any }
  try {
    if (typeof ctx.get === 'function') {
      const value = ctx.get(name)
      if (value !== undefined) return value
    }
  } catch {
    // Fall through to direct property access.
  }
  try {
    return ctx[name]
  } catch {
    return undefined
  }
}

export interface StartChatResult {
  ok: boolean
  mode: 'session' | 'clipboard'
}

/**
 * Open a DSH Chat session with pre-filled prompt context.
 * Falls back to copying the prompt to clipboard and switching back to Chat
 * when `uiWorkspace.startSession` is unavailable.
 */
export async function startDshChatWithContext(
  hostCtx: unknown,
  options: { workspaceId?: string | null; prompt: string },
): Promise<StartChatResult> {
  const { workspaceId, prompt } = options
  const uiWorkspace = getService(hostCtx, 'uiWorkspace')
  const layout = getService(hostCtx, 'layout')

  if (typeof uiWorkspace?.startSession === 'function') {
    uiWorkspace.startSession(workspaceId || undefined, {
      prompt,
      whenDraftExists: 'replace',
    })
    return { ok: true, mode: 'session' }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(prompt)
    }
  } catch {
    // Ignore clipboard unavailability.
  }
  try {
    layout?.selectPanel?.(null)
  } catch {
    // Ignore layout error.
  }
  return { ok: true, mode: 'clipboard' }
}

function escapeCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim()
}

function formatDbValue(raw: unknown, options?: { id: string; label: string }[]): string {
  if (raw === null || raw === undefined || raw === '') return ''
  if (typeof raw === 'boolean') return raw ? 'true' : 'false'
  if (Array.isArray(raw)) {
    return raw.map((item) => {
      if (options) {
        const hit = options.find(o => o.id === item)
        if (hit) return hit.label
      }
      return String(item)
    }).join(', ')
  }
  if (typeof raw === 'object') {
    if ('start' in (raw as Record<string, unknown>)) {
      const d = raw as { start?: string; end?: string }
      return d.end ? `${d.start ?? ''} → ${d.end}` : String(d.start ?? '')
    }
    return JSON.stringify(raw)
  }
  if (options) {
    const hit = options.find(o => o.id === raw)
    if (hit) return hit.label
  }
  return String(raw)
}

/**
 * Build a structured DSH Chat prompt carrying a My Notion page's metadata and Markdown.
 */
export function buildPageChatPrompt(input: {
  page: Pick<PageMeta, 'id' | 'title'>
  space?: Pick<SpaceItem, 'id' | 'name'> | null
  markdown: string
}): string {
  const { page, space, markdown } = input
  const title = page.title || 'Untitled'
  const rawMd = (markdown || '').trim()
  const truncated = rawMd.length > MAX_CONTEXT_CHARS
  const body = truncated
    ? `${rawMd.slice(0, MAX_CONTEXT_CHARS)}\n\n... [truncated — call my_notion_get_page("${page.id}") to read the full page]`
    : rawMd

  const headerLines = [
    'Context from **My Notion** (you can also call `my_notion_*` tools to read the latest version or save edits back):',
    `- **Page**: ${title}`,
    `- **Page ID**: \`${page.id}\``,
  ]
  if (space?.name) {
    headerLines.push(`- **Space**: ${space.name}`)
  }

  return [
    headerLines.join('\n'),
    '',
    '```markdown',
    body || '(empty page)',
    '```',
    '',
    'My question: ',
  ].join('\n')
}

/**
 * Build a structured DSH Chat prompt carrying a My Notion database schema and sample rows.
 */
export function buildDatabaseChatPrompt(input: {
  schema: DatabaseSchema
  rows: DatabaseRow[]
  totalCount: number
}): string {
  const { schema, rows, totalCount } = input
  const props = [...schema.properties].sort((a, b) => a.sortOrder - b.sortOrder)
  const propSummary = props.map(p => `- ${p.name} (\`${p.id}\`, type: \`${p.type}\`)`).join('\n')

  const sampleRows = rows.slice(0, MAX_DB_ROWS)
  const headerRow = `| ${props.map(p => escapeCell(p.name)).join(' | ')} |`
  const sepRow = `| ${props.map(() => '---').join(' | ')} |`
  const bodyRows = sampleRows.map(row => {
    const cells = props.map((p) => {
      if (p.type === 'title') return escapeCell(row.title || 'Untitled')
      return escapeCell(formatDbValue(row.properties?.[p.id], p.options))
    })
    return `| ${cells.join(' | ')} |`
  })

  let table = [headerRow, sepRow, ...bodyRows].join('\n')
  if (table.length > MAX_CONTEXT_CHARS) {
    table = `${table.slice(0, MAX_CONTEXT_CHARS)}\n... [truncated]`
  }

  const countNote = totalCount > sampleRows.length
    ? `Showing ${sampleRows.length} of ${totalCount} rows (call \`my_notion_query_database\` for the rest).`
    : `Total rows: ${totalCount}.`

  return [
    'Context from **My Notion Database** (you can call `my_notion_query_database` / `my_notion_upsert_database_row` to query or update rows):',
    `- **Database**: ${schema.title || 'Untitled database'}`,
    `- **Database ID**: \`${schema.id}\``,
    `- ${countNote}`,
    '',
    '**Schema:**',
    propSummary,
    '',
    table,
    '',
    'My question: ',
  ].join('\n')
}
