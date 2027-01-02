/**
 * DSH Agent tools exposing My Notion knowledge base read/write operations.
 *
 * Uses raw DSH 0.4.0-rc.1 `ToolDefinition` objects (zero `@deepseek-ai/*` imports),
 * reuses `service` directly ("One operation, two callers"), and marks every tool
 * `host: 'independent'` so it remains callable under remote execution hosts.
 *
 * @module dsh-my-notion/lib/agent-tools
 */

import { markdownToDoc } from '../shared/markdown-doc.js'

const DEFAULT_TIMEOUT_MS = 15000
const DEFAULT_MAX_CHARS = 24000

const ANY_JSON_SCHEMA = Object.freeze({})
const NULLABLE_STRING_SCHEMA = Object.freeze({ oneOf: [{ type: 'string' }, { type: 'null' }] })

function toolError(code, message) {
  const err = new Error(message)
  err.name = 'HarnessError'
  Object.defineProperty(err, 'code', { value: code, enumerable: true, configurable: true, writable: true })
  return /** @type {Error & { code: string }} */ (err)
}

function unwrapResult(result) {
  if (result && result.ok) return result.value
  const code = result?.error?.code || 'MY_NOTION_ERROR'
  const message = result?.error?.message || 'My Notion operation failed'
  throw toolError(code, message)
}

function asArgsObject(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw toolError('INVALID_ARGS', 'arguments must be a JSON object')
  }
  return raw
}

function requireString(args, key) {
  const value = typeof args[key] === 'string' ? args[key].trim() : ''
  if (!value) throw toolError('INVALID_ARGS', `"${key}" must be a non-empty string`)
  return value
}

function optionalString(args, key) {
  if (args[key] === undefined || args[key] === null) return undefined
  if (typeof args[key] !== 'string') throw toolError('INVALID_ARGS', `"${key}" must be a string`)
  const trimmed = args[key].trim()
  return trimmed || undefined
}

function optionalInt(args, key, fallback, max) {
  if (args[key] === undefined || args[key] === null) return fallback
  const n = Number(args[key])
  if (!Number.isInteger(n) || n < 0) throw toolError('INVALID_ARGS', `"${key}" must be a non-negative integer`)
  return Math.min(n, max)
}

function jsonText(value) {
  return [{ type: 'text', text: JSON.stringify(value, null, 2) }]
}

/**
 * Strip empty trailing placeholder paragraphs so appending feels natural.
 * @param {any[]} blocks
 * @returns {any[]}
 */
function stripTrailingEmptyParagraphs(blocks) {
  const copy = [...blocks]
  while (copy.length > 0) {
    const last = copy[copy.length - 1]
    const isBlankPara = last?.type === 'paragraph'
      && (!Array.isArray(last.content) || last.content.length === 0)
    if (!isBlankPara) break
    copy.pop()
  }
  return copy
}

/**
 * Create the 8 raw DSH `ToolDefinition` objects backed by `service`.
 *
 * @param {ReturnType<import('./service.js').createNotionService>} service
 */
export function createAgentToolDefs(service) {
  return [
    // 1. my_notion_list_spaces
    {
      name: 'my_notion_list_spaces',
      description: 'List all spaces and databases in the user\'s local My Notion knowledge base.',
      parameters: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            spaces: { type: 'array', items: ANY_JSON_SCHEMA },
            databases: { type: 'array', items: ANY_JSON_SCHEMA },
          },
          required: ['spaces', 'databases'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => true,
      async execute(_args, exec) {
        exec?.signal?.throwIfAborted?.()
        const boot = unwrapResult(service.bootstrap())
        const pageCounts = new Map()
        for (const p of boot.pages ?? []) {
          pageCounts.set(p.spaceId, (pageCounts.get(p.spaceId) ?? 0) + 1)
        }
        const spaces = (boot.spaces ?? []).map(s => ({
          id: s.id,
          name: s.name,
          icon: s.icon,
          boundWorkspacePath: s.boundWorkspacePath ?? null,
          storageKind: s.storageKind ?? 'sqlite',
          localRootPath: s.localRootPath ?? null,
          pageCount: pageCounts.get(s.id) ?? 0,
        }))
        const dbRes = unwrapResult(service.listDatabases({}))
        const databases = (dbRes.databases ?? []).map(d => ({
          id: d.id,
          spaceId: d.spaceId,
          pageId: d.pageId,
          title: d.title,
          icon: d.icon ?? null,
          rowCount: d.rowCount ?? 0,
        }))
        return { spaces, databases }
      },
    },

    // 2. my_notion_search
    {
      name: 'my_notion_search',
      description: 'Full-text search (including Chinese substring search) across pages in My Notion.',
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Search keywords or phrase.' },
          spaceId: { type: 'string', description: 'Optional space ID to restrict search.' },
          limit: { type: 'integer', description: 'Maximum results to return (default 20, max 50).' },
        },
        required: ['query'],
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            query: { type: 'string' },
            count: { type: 'integer' },
            results: { type: 'array', items: ANY_JSON_SCHEMA },
          },
          required: ['query', 'count', 'results'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => true,
      async execute(rawArgs, exec) {
        exec?.signal?.throwIfAborted?.()
        const args = asArgsObject(rawArgs)
        const query = requireString(args, 'query')
        const spaceId = optionalString(args, 'spaceId')
        const limit = Math.max(1, optionalInt(args, 'limit', 20, 50))
        const results = unwrapResult(service.search(query, { spaceId, limit }))
        return {
          query,
          count: Array.isArray(results) ? results.length : 0,
          results: Array.isArray(results) ? results : [],
        }
      },
    },

    // 3. my_notion_get_page
    {
      name: 'my_notion_get_page',
      description: 'Read a My Notion page as Markdown together with breadcrumbs, child pages, backlinks, and database row properties (if it is a database row). When a user message references `my-notion://page/<pageId>`, call this tool with that `pageId` to fetch the latest full Markdown content.',
      parameters: {
        type: 'object',
        properties: {
          pageId: { type: 'string', description: 'ID of the page to read.' },
          maxChars: { type: 'integer', description: 'Maximum Markdown characters to return (default 24000, max 60000).' },
        },
        required: ['pageId'],
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            spaceId: { type: 'string' },
            title: { type: 'string' },
            icon: NULLABLE_STRING_SCHEMA,
            kind: { type: 'string' },
            databaseId: NULLABLE_STRING_SCHEMA,
            breadcrumbs: { type: 'array', items: ANY_JSON_SCHEMA },
            children: { type: 'array', items: ANY_JSON_SCHEMA },
            backlinks: { type: 'array', items: ANY_JSON_SCHEMA },
            rowProperties: ANY_JSON_SCHEMA,
            markdown: { type: 'string' },
            truncated: { type: 'boolean' },
          },
          required: ['id', 'spaceId', 'title', 'icon', 'kind', 'databaseId', 'breadcrumbs', 'children', 'backlinks', 'rowProperties', 'markdown', 'truncated'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => true,
      async execute(rawArgs, exec) {
        exec?.signal?.throwIfAborted?.()
        const args = asArgsObject(rawArgs)
        const pageId = requireString(args, 'pageId')
        const maxChars = Math.max(200, optionalInt(args, 'maxChars', DEFAULT_MAX_CHARS, 60000))
        const bundle = unwrapResult(service.getPage({ id: pageId }))
        let fullMd = typeof bundle.page?.rawMarkdown === 'string' ? bundle.page.rawMarkdown : null
        if (fullMd === null) {
          const exported = unwrapResult(service.exportPageMarkdown({ id: pageId }))
          fullMd = typeof exported?.markdown === 'string' ? exported.markdown : ''
        }
        const truncated = fullMd.length > maxChars
        const markdown = truncated ? fullMd.slice(0, maxChars) : fullMd
        const p = bundle.page
        return {
          id: p.id,
          spaceId: p.spaceId,
          title: p.title,
          icon: p.icon ?? null,
          kind: p.kind || 'page',
          databaseId: bundle.databaseId ?? p.databaseId ?? p.ownedDatabaseId ?? null,
          breadcrumbs: (bundle.breadcrumbs ?? []).map(b => ({ id: b.id, title: b.title })),
          children: (bundle.children ?? []).map(c => ({
            id: c.id,
            title: c.title,
            kind: c.kind || 'page',
            ...(c.ownedDatabaseId ? { ownedDatabaseId: c.ownedDatabaseId } : {}),
          })),
          backlinks: (bundle.backlinks ?? []).map(b => ({ id: b.id, title: b.title })),
          rowProperties: bundle.rowProperties ?? null,
          markdown,
          truncated,
        }
      },
    },

    // 4. my_notion_create_page
    {
      name: 'my_notion_create_page',
      description: 'Create a new page in My Notion from a title and optional Markdown body.',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Title of the new page.' },
          markdown: { type: 'string', description: 'Optional Markdown body content.' },
          spaceId: { type: 'string', description: 'Target space ID (defaults to the first space).' },
          parentId: { type: 'string', description: 'Optional parent page ID to nest under.' },
          icon: { type: 'string', description: 'Optional emoji icon.' },
        },
        required: ['title'],
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            spaceId: { type: 'string' },
            parentId: NULLABLE_STRING_SCHEMA,
            title: { type: 'string' },
          },
          required: ['id', 'spaceId', 'parentId', 'title'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => false,
      async execute(rawArgs, exec) {
        exec?.signal?.throwIfAborted?.()
        const args = asArgsObject(rawArgs)
        const title = requireString(args, 'title')
        let spaceId = optionalString(args, 'spaceId')
        const spaces = unwrapResult(service.listSpaces())
        if (!spaceId) {
          if (!Array.isArray(spaces) || spaces.length === 0) {
            throw toolError('not-found', 'no spaces exist in My Notion')
          }
          spaceId = spaces[0].id
        }
        const targetSpace = Array.isArray(spaces) ? spaces.find(s => s.id === spaceId) : null
        const parentId = optionalString(args, 'parentId') ?? null
        const icon = optionalString(args, 'icon') ?? null
        const markdown = optionalString(args, 'markdown') ?? ''
        const isLocal = targetSpace?.storageKind === 'local_markdown'
        const created = unwrapResult(service.createPage({
          spaceId,
          parentId,
          title,
          icon,
          ...(isLocal
            ? { rawMarkdown: markdown }
            : { contentJson: markdown ? markdownToDoc(markdown) : undefined }),
        }))
        return {
          id: created.page.id,
          spaceId: created.page.spaceId,
          parentId: created.page.parentId ?? null,
          title: created.page.title,
        }
      },
    },

    // 5. my_notion_append_page
    {
      name: 'my_notion_append_page',
      description: 'Append Markdown content to an existing My Notion page (or explicitly replace its body with mode="replace").',
      parameters: {
        type: 'object',
        properties: {
          pageId: { type: 'string', description: 'Target page ID.' },
          markdown: { type: 'string', description: 'Markdown content to append or replace with.' },
          mode: { type: 'string', enum: ['append', 'replace'], description: 'Defaults to "append".' },
          title: { type: 'string', description: 'Optional new page title.' },
        },
        required: ['pageId', 'markdown'],
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            title: { type: 'string' },
            mode: { type: 'string' },
            blockCount: { type: 'integer' },
          },
          required: ['id', 'title', 'mode', 'blockCount'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => false,
      async execute(rawArgs, exec) {
        exec?.signal?.throwIfAborted?.()
        const args = asArgsObject(rawArgs)
        const pageId = requireString(args, 'pageId')
        const markdown = requireString(args, 'markdown')
        const mode = args.mode === 'replace' ? 'replace' : 'append'
        const title = optionalString(args, 'title')

        const bundle = unwrapResult(service.getPage({ id: pageId }))
        if (bundle.page?.storageKind === 'local_markdown' && typeof bundle.page?.rawMarkdown === 'string') {
          let nextRaw
          if (mode === 'replace') {
            const fm = bundle.page.frontmatterRaw || ''
            const hasIncomingFm = /^---[ \t]*\r?\n/.test(markdown)
            nextRaw = (fm && !hasIncomingFm) ? `${fm}${markdown}` : markdown
          } else {
            const existing = bundle.page.rawMarkdown
            const sep = !existing ? '' : (existing.endsWith('\n\n') ? '' : (existing.endsWith('\n') ? '\n' : '\n\n'))
            nextRaw = `${existing}${sep}${markdown}\n`
          }
          const saved = unwrapResult(service.savePage({
            id: pageId,
            ...(title !== undefined ? { title } : {}),
            rawMarkdown: nextRaw,
            force: true,
          }))
          return {
            id: saved.page.id,
            title: saved.page.title,
            mode,
            blockCount: Array.isArray(saved.page.contentJson?.content) ? saved.page.contentJson.content.length : 1,
          }
        }
        const incomingDoc = markdownToDoc(markdown)
        const incomingBlocks = Array.isArray(incomingDoc.content) ? incomingDoc.content : []

        let nextBlocks
        if (mode === 'replace') {
          nextBlocks = incomingBlocks.length > 0 ? incomingBlocks : [{ type: 'paragraph' }]
        } else {
          const existingBlocks = Array.isArray(bundle.page?.contentJson?.content)
            ? bundle.page.contentJson.content
            : []
          const cleaned = stripTrailingEmptyParagraphs(existingBlocks)
          nextBlocks = [...cleaned, ...incomingBlocks]
          if (nextBlocks.length === 0) nextBlocks = [{ type: 'paragraph' }]
        }

        const saved = unwrapResult(service.savePage({
          id: pageId,
          ...(title !== undefined ? { title } : {}),
          contentJson: { type: 'doc', content: nextBlocks },
          revisionReason: 'agent_before_edit',
        }))
        return {
          id: saved.page.id,
          title: saved.page.title,
          mode,
          blockCount: nextBlocks.length,
        }
      },
    },

    // 6. my_notion_trash_page (recoverable soft-delete only)
    {
      name: 'my_notion_trash_page',
      description: 'Move a My Notion page (and its nested descendants) to the recoverable Trash. Never permanently deletes.',
      parameters: {
        type: 'object',
        properties: {
          pageId: { type: 'string', description: 'ID of the page to move to Trash.' },
        },
        required: ['pageId'],
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            trashedIds: { type: 'array', items: { type: 'string' } },
            trashedAt: { type: 'number' },
            recoverable: { type: 'boolean' },
          },
          required: ['id', 'trashedIds', 'trashedAt', 'recoverable'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => false,
      async execute(rawArgs, exec) {
        exec?.signal?.throwIfAborted?.()
        const args = asArgsObject(rawArgs)
        const pageId = requireString(args, 'pageId')
        const res = unwrapResult(service.trashPage({ id: pageId }))
        return {
          id: res.id,
          trashedIds: Array.isArray(res.trashedIds) ? res.trashedIds : [pageId],
          trashedAt: typeof res.trashedAt === 'number' ? res.trashedAt : Date.now(),
          recoverable: true,
        }
      },
    },

    // 7. my_notion_query_database
    {
      name: 'my_notion_query_database',
      description: 'List databases when databaseId is omitted, or query a database\'s schema, views, and paginated rows when databaseId is provided. When a user message references `my-notion://database/<databaseId>`, call this tool with that `databaseId` to fetch its schema and rows.',
      parameters: {
        type: 'object',
        properties: {
          databaseId: { type: 'string', description: 'Optional database ID to query.' },
          spaceId: { type: 'string', description: 'Optional space ID filter when listing databases.' },
          search: { type: 'string', description: 'Optional row search query.' },
          limit: { type: 'integer', description: 'Max rows to return (default 50, max 100).' },
          offset: { type: 'integer', description: 'Pagination offset (default 0).' },
        },
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            mode: { type: 'string', enum: ['list', 'query'] },
            databases: { type: 'array', items: ANY_JSON_SCHEMA },
            database: ANY_JSON_SCHEMA,
            totalCount: { type: 'integer' },
            hasMore: { type: 'boolean' },
            rows: { type: 'array', items: ANY_JSON_SCHEMA },
          },
          required: ['mode'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => true,
      async execute(rawArgs, exec) {
        exec?.signal?.throwIfAborted?.()
        const args = asArgsObject(rawArgs)
        const databaseId = optionalString(args, 'databaseId')
        if (!databaseId) {
          const spaceId = optionalString(args, 'spaceId')
          const listRes = unwrapResult(service.listDatabases({ spaceId }))
          return {
            mode: 'list',
            databases: listRes.databases ?? [],
          }
        }
        const search = optionalString(args, 'search') ?? ''
        const limit = Math.max(1, optionalInt(args, 'limit', 50, 100))
        const offset = optionalInt(args, 'offset', 0, 100000)
        const res = unwrapResult(service.getDatabase({ databaseId, search, limit, offset }))
        return {
          mode: 'query',
          database: {
            id: res.database.id,
            title: res.database.title,
            spaceId: res.database.spaceId,
            properties: res.database.properties,
            views: res.database.views,
          },
          totalCount: Number(res.totalCount ?? 0),
          hasMore: Boolean(res.hasMore),
          rows: (res.rows ?? []).map(r => ({
            pageId: r.pageId,
            title: r.title,
            properties: r.properties ?? {},
            updatedAt: r.updatedAt,
          })),
        }
      },
    },

    // 8. my_notion_upsert_database_row
    {
      name: 'my_notion_upsert_database_row',
      description: 'Create a new row in a My Notion database (provide databaseId), or update an existing row\'s properties/title/body (provide pageId).',
      parameters: {
        type: 'object',
        properties: {
          databaseId: { type: 'string', description: 'Database ID when creating a new row.' },
          pageId: { type: 'string', description: 'Existing row page ID when updating.' },
          title: { type: 'string', description: 'Row title.' },
          properties: { type: 'object', description: 'Property map keyed by property ID.' },
          markdown: { type: 'string', description: 'Optional Markdown body for the row page.' },
        },
        additionalProperties: false,
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            action: { type: 'string', enum: ['created', 'updated'] },
            row: ANY_JSON_SCHEMA,
          },
          required: ['action', 'row'],
          additionalProperties: false,
        },
        render: (_args, value) => jsonText(value),
      },
      host: 'independent',
      timeoutMs: DEFAULT_TIMEOUT_MS,
      isConcurrencySafe: () => false,
      async execute(rawArgs, exec) {
        exec?.signal?.throwIfAborted?.()
        const args = asArgsObject(rawArgs)
        const pageId = optionalString(args, 'pageId')
        const databaseId = optionalString(args, 'databaseId')
        const title = optionalString(args, 'title')
        const markdown = optionalString(args, 'markdown')
        const properties = (args.properties && typeof args.properties === 'object' && !Array.isArray(args.properties))
          ? args.properties
          : undefined

        if (pageId) {
          let row = null
          if (properties && Object.keys(properties).length > 0) {
            const propRes = unwrapResult(service.updateDatabaseRowProps({ pageId, properties }))
            row = propRes.row ?? propRes
          }
          if (title !== undefined || markdown !== undefined) {
            const patch = {
              id: pageId,
              ...(title !== undefined ? { title } : {}),
              ...(markdown !== undefined ? { contentJson: markdownToDoc(markdown) } : {}),
            }
            const saved = unwrapResult(service.savePage(patch))
            if (!row) {
              row = {
                pageId: saved.page.id,
                title: saved.page.title,
                updatedAt: saved.page.updatedAt,
              }
            } else {
              row = { ...row, title: saved.page.title, updatedAt: saved.page.updatedAt }
            }
          }
          if (!row) {
            throw toolError('INVALID_ARGS', 'Provide at least one of properties, title, or markdown when updating a row')
          }
          return { action: 'updated', row }
        }

        if (!databaseId) {
          throw toolError('INVALID_ARGS', 'Either pageId (update) or databaseId (create) is required')
        }
        const created = unwrapResult(service.createDatabaseRow({
          databaseId,
          ...(title !== undefined ? { title } : {}),
          ...(properties ? { properties } : {}),
          ...(markdown !== undefined ? { contentJson: markdownToDoc(markdown) } : {}),
        }))
        return { action: 'created', row: created.row ?? created }
      },
    },
  ]
}

/**
 * Register all 8 My Notion tools on DSH's `ctx.tools` service inside `ctx.effect`
 * so plugin disposal unregisters them cleanly. No-op when `tools` is unavailable.
 *
 * @param {any} ctx
 * @param {ReturnType<import('./service.js').createNotionService>} service
 */
export function registerAgentTools(ctx, service) {
  if (!ctx) return
  const registerInto = (target) => {
    const tools = target?.tools
    if (!tools || typeof tools.register !== 'function') return
    const owner = typeof target.effect === 'function' ? target : ctx
    for (const def of createAgentToolDefs(service)) {
      owner.effect(() => tools.register(def), `my-notion: tool ${def.name}`)
    }
  }

  if (typeof ctx.inject === 'function') {
    ctx.inject(['tools'], (scoped) => {
      registerInto(scoped)
    })
  } else {
    registerInto(ctx)
  }
}
