/**
 * Client-side bridge for DSH Chat integration and `@My Notion` mention chips
 * (bundled ONLY inside `lib/editor-chunk.js`).
 *
 * Uses dynamic `ctx.get(...)` access — zero forbidden imports.
 */
import {
  makeDatabaseReferenceInsert as buildDbRef,
  makePageReferenceInsert as buildPageRef,
  parseMentionRef,
  sanitizeMentionLabel,
} from '../shared/mention-utils.js'
import { notionApi } from './api'
import { dbApi } from './db-api'
import type { DatabaseListItem, DatabaseRow, DatabaseSchema } from './db-types'
import type {
  MentionCandidate,
  MentionPickOutcome,
  MentionReferenceInsert,
  MentionSourceImpl,
  PageMeta,
  SpaceItem,
} from './types'

export { parseMentionRef, sanitizeMentionLabel }

const MAX_CONTEXT_CHARS = 12000
const MAX_DB_ROWS = 25
const MAX_MENTION_CANDIDATES = 8
const CANDIDATE_CACHE_TTL_MS = 15000

const refTitleCache = new Map<string, string>()

let candidateCache: {
  at: number
  spaces: SpaceItem[]
  pages: PageMeta[]
  databases: DatabaseListItem[]
} | null = null

export function makePageReferenceInsert(input: { id: string; title: string | null | undefined }): MentionReferenceInsert {
  const ref = buildPageRef(input)
  refTitleCache.set(ref.ref, ref.label)
  return ref
}

export function makeDatabaseReferenceInsert(input: {
  id: string
  pageId?: string | null
  title: string | null | undefined
}): MentionReferenceInsert {
  const ref = buildDbRef(input)
  refTitleCache.set(ref.ref, ref.label)
  return ref
}

function formatMentionClipboardText(ref: string, label?: string): string {
  const parsed = parseMentionRef(ref)
  if (!parsed) return `@[My Notion](my-notion://page/${ref})`
  if (parsed.kind === 'database') {
    const clean = sanitizeMentionLabel(label ?? refTitleCache.get(ref) ?? 'Database')
    const suffix = parsed.pageId ? `?page=${parsed.pageId}` : ''
    return `@[My Notion DB: ${clean}](my-notion://database/${parsed.id}${suffix})`
  }
  const clean = sanitizeMentionLabel(label ?? refTitleCache.get(ref) ?? 'My Notion')
  return `@[My Notion: ${clean}](my-notion://page/${parsed.id})`
}

async function getCandidateCatalog(signal?: AbortSignal): Promise<{
  spaces: SpaceItem[]
  pages: PageMeta[]
  databases: DatabaseListItem[]
}> {
  if (candidateCache && Date.now() - candidateCache.at < CANDIDATE_CACHE_TTL_MS) {
    return candidateCache
  }
  const [boot, databases] = await Promise.all([
    notionApi.bootstrap(signal),
    dbApi.list({}, signal).catch(() => [] as DatabaseListItem[]),
  ])
  candidateCache = {
    at: Date.now(),
    spaces: boot.spaces ?? [],
    pages: (boot.pages ?? []).filter(p => !p.isTrashed),
    databases,
  }
  return candidateCache
}

interface MentionPayload {
  kind: 'page' | 'database'
  id: string
  pageId: string
  title: string
}

export const mentionSourceImpl: MentionSourceImpl = {
  async candidates(_session, req): Promise<MentionCandidate[]> {
    const query = (req?.query ?? '').trim()
    const queryLower = query.toLowerCase()
    const catalog = await getCandidateCatalog(req?.signal)
    const spaceNameById = new Map<string, string>()
    for (const s of catalog.spaces) spaceNameById.set(s.id, s.name)

    const out: MentionCandidate[] = []
    const seenDbPageIds = new Set<string>()
    for (const db of catalog.databases) {
      if (db.pageId) seenDbPageIds.add(db.pageId)
    }

    const pushDatabase = (db: DatabaseListItem) => {
      if (out.length >= MAX_MENTION_CANDIDATES) return
      const title = sanitizeMentionLabel(db.title || 'Untitled database')
      const spaceName = spaceNameById.get(db.spaceId)
      const desc = spaceName ? `Database · ${spaceName}` : 'Database'
      const payload: MentionPayload = { kind: 'database', id: db.id, pageId: db.pageId, title }
      out.push({
        name: title,
        description: desc,
        icon: 'folder',
        section: 'My Notion',
        value: JSON.stringify(payload),
      })
    }

    if (!query) {
      for (const db of catalog.databases) {
        if (out.length >= MAX_MENTION_CANDIDATES) break
        pushDatabase(db)
      }
      const sortedPages = [...catalog.pages]
        .filter(p => p.kind !== 'database' && !seenDbPageIds.has(p.id))
        .sort((a, b) => {
          if (Boolean(a.isFavorite) !== Boolean(b.isFavorite)) return a.isFavorite ? -1 : 1
          return (b.updatedAt ?? 0) - (a.updatedAt ?? 0)
        })
      for (const page of sortedPages) {
        if (out.length >= MAX_MENTION_CANDIDATES) break
        const title = sanitizeMentionLabel(page.title)
        const spaceName = spaceNameById.get(page.spaceId)
        const payload: MentionPayload = { kind: 'page', id: page.id, pageId: page.id, title }
        out.push({
          name: title,
          description: spaceName || undefined,
          icon: 'file',
          section: 'My Notion',
          value: JSON.stringify(payload),
        })
      }
      return out
    }

    for (const db of catalog.databases) {
      if (out.length >= MAX_MENTION_CANDIDATES) break
      if ((db.title || '').toLowerCase().includes(queryLower)) {
        pushDatabase(db)
      }
    }

    if (out.length < MAX_MENTION_CANDIDATES) {
      const results = await notionApi.search(query, { limit: MAX_MENTION_CANDIDATES }, req?.signal)
      const dbByPageId = new Map<string, DatabaseListItem>()
      for (const db of catalog.databases) {
        if (db.pageId) dbByPageId.set(db.pageId, db)
      }
      const addedDbIds = new Set(
        out.map((item) => {
          try {
            const p = JSON.parse(item.value || '{}') as Partial<MentionPayload>
            return p.kind === 'database' ? p.id : ''
          } catch {
            return ''
          }
        }).filter(Boolean),
      )

      for (const hit of results) {
        if (out.length >= MAX_MENTION_CANDIDATES) break
        const hitDb = dbByPageId.get(hit.id)
        if (hitDb) {
          if (!addedDbIds.has(hitDb.id)) {
            addedDbIds.add(hitDb.id)
            pushDatabase(hitDb)
          }
          continue
        }
        const title = sanitizeMentionLabel(hit.title)
        const payload: MentionPayload = { kind: 'page', id: hit.id, pageId: hit.id, title }
        out.push({
          name: title,
          description: hit.snippet || hit.spaceName || undefined,
          icon: 'file',
          section: 'My Notion',
          value: JSON.stringify(payload),
        })
      }
    }

    return out
  },

  onPick(pick): MentionPickOutcome {
    const raw = pick?.candidate?.value
    if (!raw) return undefined
    let payload: Partial<MentionPayload>
    try {
      payload = JSON.parse(raw) as Partial<MentionPayload>
    } catch {
      return undefined
    }
    if (!payload.id) return undefined
    if (payload.kind === 'database') {
      return {
        insert: makeDatabaseReferenceInsert({
          id: payload.id,
          pageId: payload.pageId ?? '',
          title: payload.title || pick.candidate.name,
        }),
      }
    }
    return {
      insert: makePageReferenceInsert({
        id: payload.id,
        title: payload.title || pick.candidate.name,
      }),
    }
  },

  clipboardText(ref: string): string {
    return formatMentionClipboardText(ref)
  },

  async serialize(ref: string, signal: AbortSignal): Promise<string> {
    if (refTitleCache.has(ref)) {
      return formatMentionClipboardText(ref, refTitleCache.get(ref))
    }
    const parsed = parseMentionRef(ref)
    if (parsed?.pageId) {
      try {
        const bundle = await notionApi.getPage(parsed.pageId, signal)
        const title = sanitizeMentionLabel(bundle.page?.title)
        refTitleCache.set(ref, title)
        return formatMentionClipboardText(ref, title)
      } catch (err) {
        if (signal?.aborted) throw err
      }
    }
    return formatMentionClipboardText(ref)
  },
}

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
  mode: 'chip' | 'session' | 'clipboard'
}

function nextFrame(): Promise<void> {
  if (typeof requestAnimationFrame === 'function') {
    return new Promise(resolve => requestAnimationFrame(() => resolve()))
  }
  return Promise.resolve()
}

function resolveTargetWorkspaceId(hostCtx: unknown, explicit?: string | null): string | undefined {
  if (explicit) return explicit
  const workspaces = getService(hostCtx, 'workspaces')
  try {
    const items = workspaces?.list?.getSnapshot?.()?.items
    if (Array.isArray(items) && items.length > 0 && typeof items[0]?.workspaceId === 'string') {
      return items[0].workspaceId
    }
  } catch {
    // Ignore snapshot errors.
  }
  return undefined
}

/**
 * Open DSH Chat and insert a native `@My Notion` reference chip instead of
 * dumping the full Markdown body into the composer.
 */
export async function startDshChatWithReference(
  hostCtx: unknown,
  options: { workspaceId?: string | null; reference: MentionReferenceInsert },
): Promise<StartChatResult> {
  const { workspaceId, reference } = options
  const uiWorkspace = getService(hostCtx, 'uiWorkspace')
  const sessions = getService(hostCtx, 'sessions')
  const conversation = getService(hostCtx, 'conversation')
  const layout = getService(hostCtx, 'layout')

  const targetWorkspaceId = resolveTargetWorkspaceId(hostCtx, workspaceId)

  if (targetWorkspaceId && typeof uiWorkspace?.openWorkspace === 'function') {
    let targetSessionId: string | null = null
    let inserted = false
    const tryInsert = (sessionId: string): boolean => {
      try {
        const actx = sessions?.scope?.(sessionId)
        const input = actx ? conversation?.input?.for?.(actx) : undefined
        if (input && typeof input.addReferences === 'function') {
          const ok = Boolean(input.addReferences([reference]))
          if (ok) {
            requestAnimationFrame(() => {
              try { input.focus?.() } catch { /* ignore */ }
            })
          }
          return ok
        }
      } catch {
        // Never abort openWorkspace by throwing out of beforeOpen.
      }
      return false
    }

    try {
      await uiWorkspace.openWorkspace(targetWorkspaceId, (sessionId: string) => {
        targetSessionId = sessionId
        inserted = tryInsert(sessionId)
      })
      if (!inserted && targetSessionId) {
        await nextFrame()
        inserted = tryInsert(targetSessionId)
      }
      if (inserted) {
        return { ok: true, mode: 'chip' }
      }
    } catch {
      // Fall through to startSession fallback.
    }
  }

  if (typeof uiWorkspace?.startSession === 'function') {
    uiWorkspace.startSession(targetWorkspaceId || undefined, {
      prompt: `${reference.clipboardText} `,
      whenDraftExists: 'append',
    })
    return { ok: true, mode: 'session' }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(reference.clipboardText)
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
