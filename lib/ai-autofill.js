/**
 * Database `ai_autofill` column execution engine.
 *
 * Generates concise cell values from row properties and optional page body
 * markdown via `aiRuntime.completeText`, persisting each result back to SQLite.
 *
 * @module dsh-my-notion/lib/ai-autofill
 */

import { docToMarkdown } from './content.js'

export const AI_AUTOFILL_MODES = Object.freeze([
  'summary',
  'extract',
  'translate',
  'action_items',
  'custom',
])

const MODE_INSTRUCTIONS = Object.freeze({
  summary: 'Write a concise 1-2 sentence summary capturing the core meaning of the record.',
  extract: 'Extract the most important keywords, tags, or key facts as a short comma-separated list.',
  translate: 'Translate the key text cleanly: if it is mainly Chinese translate to English; if mainly English translate to Chinese.',
  action_items: 'Extract concrete action items or next steps as a brief semicolon-separated list. If none exist, output "None".',
  custom: 'Follow the user instruction precisely and return only the final cell value.',
})

const MAX_BODY_CHARS = 6000
const MAX_CONCURRENCY = 3

function fail(code, message) {
  return { ok: false, error: { code, message } }
}

/**
 * Format a property value concisely for prompt context.
 * @param {any} prop
 * @param {unknown} value
 * @returns {string}
 */
function buildOptionLabelMap(prop) {
  const map = new Map()
  if (Array.isArray(prop?.options)) {
    for (const o of prop.options) {
      if (o && o.id !== undefined) map.set(o.id, o.label || String(o.id))
    }
  }
  return map
}

function formatPropValue(prop, value, optionMap) {
  if (value === null || value === undefined || value === '') return ''
  if (prop.type === 'checkbox') return value ? 'true' : 'false'
  if (prop.type === 'select' || prop.type === 'status') {
    const map = optionMap ?? buildOptionLabelMap(prop)
    return map.has(value) ? map.get(value) : String(value)
  }
  if (prop.type === 'multi_select' && Array.isArray(value)) {
    const map = optionMap ?? buildOptionLabelMap(prop)
    const labels = value.map(id => (map.has(id) ? map.get(id) : String(id))).filter(Boolean)
    return labels.join(', ')
  }
  if (prop.type === 'date') {
    if (typeof value === 'object' && value !== null && 'start' in value) {
      const d = /** @type {{ start?: string, end?: string }} */ (value)
      return d.end ? `${d.start ?? ''} -> ${d.end}` : String(d.start ?? '')
    }
    return String(value)
  }
  if (Array.isArray(value)) return value.map(String).filter(Boolean).join(', ')
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value).trim()
}

/**
 * Build `{ system, prompt }` for one database row's `ai_autofill` cell.
 *
 * @param {{ title: string, properties: Array<any>, values: Record<string, unknown>, bodyMarkdown?: string }} rowContext
 * @param {{ mode?: string, prompt?: string, sourcePropertyIds?: string[], includePageBody?: boolean }} [propConfig]
 * @returns {{ system: string, prompt: string }}
 */
export function buildAutofillPrompt(rowContext, propConfig = {}, optionMaps) {
  const mode = AI_AUTOFILL_MODES.includes(propConfig.mode) ? propConfig.mode : 'summary'
  const userInstruction = typeof propConfig.prompt === 'string' ? propConfig.prompt.trim() : ''
  const selectedIds = Array.isArray(propConfig.sourcePropertyIds)
    ? new Set(propConfig.sourcePropertyIds.filter(id => typeof id === 'string' && id.trim()))
    : new Set()

  const systemParts = [
    'You fill a single cell of a structured Notion-style database.',
    MODE_INSTRUCTIONS[mode],
  ]
  if (userInstruction) {
    systemParts.push(`Additional instruction: ${userInstruction}`)
  }
  systemParts.push('Output ONLY the final plain cell text with no quotes, markdown fences, labels, or preamble. Match the primary language of the source content unless asked to translate.')

  const lines = [`Title: ${rowContext.title || 'Untitled'}`]
  const props = Array.isArray(rowContext.properties) ? rowContext.properties : []
  for (const prop of props) {
    if (!prop || prop.type === 'title' || prop.type === 'ai_autofill') continue
    if (selectedIds.size > 0 && !selectedIds.has(prop.id)) continue
    const formatted = formatPropValue(prop, rowContext.values?.[prop.id], optionMaps?.get(prop.id))
    if (!formatted) continue
    lines.push(`${prop.name}: ${formatted}`)
  }

  if (propConfig.includePageBody !== false && typeof rowContext.bodyMarkdown === 'string') {
    const trimmedBody = rowContext.bodyMarkdown.trim()
    if (trimmedBody) {
      const clipped = trimmedBody.length > MAX_BODY_CHARS
        ? `${trimmedBody.slice(0, MAX_BODY_CHARS)}\n[truncated]`
        : trimmedBody
      lines.push('', 'Page Content:', clipped)
    }
  }

  return {
    system: systemParts.join('\n'),
    prompt: lines.join('\n'),
  }
}

/**
 * Execute `ai_autofill` generation for one or many rows of a database and persist results.
 *
 * @param {object} options
 * @param {ReturnType<import('./store.js').createNotionStore>} options.store
 * @param {ReturnType<import('./ai-runtime.js').createAiRuntime> | null | undefined} options.aiRuntime
 * @param {string} options.databaseId
 * @param {string} options.propertyId
 * @param {string[]} [options.pageIds]
 * @param {boolean} [options.onlyEmpty]
 * @param {boolean} [options.overwrite]
 * @param {number} [options.maxRows]
 * @param {{ provider: string, model: string } | null} [options.model]
 * @param {AbortSignal} [options.signal]
 */
export async function runDatabaseAutofill({
  store,
  aiRuntime,
  databaseId,
  propertyId,
  pageIds,
  onlyEmpty = true,
  overwrite = false,
  maxRows = 50,
  model,
  signal,
}) {
  const dbId = typeof databaseId === 'string' ? databaseId.trim() : ''
  const propId = typeof propertyId === 'string' ? propertyId.trim() : ''
  if (!dbId) return fail('bad-request', 'databaseId is required')
  if (!propId) return fail('bad-request', 'propertyId is required')

  const db = store.getDatabase(dbId)
  if (!db) return fail('not-found', 'database not found')

  const targetProp = db.properties.find(p => p.id === propId)
  if (!targetProp) return fail('not-found', 'property not found')
  if (targetProp.type !== 'ai_autofill') {
    return fail('bad-request', `property "${targetProp.name}" is not of type ai_autofill`)
  }

  if (!aiRuntime || typeof aiRuntime.completeText !== 'function') {
    return fail('dsh-unavailable', 'DSH AI runtime is not available')
  }

  let resolvedRoute
  try {
    resolvedRoute = await aiRuntime.resolveRoute(model ?? targetProp.aiAutofill?.model ?? undefined, signal)
  } catch (err) {
    const code = err?.code || 'dsh-unavailable'
    return fail(code, err instanceof Error ? err.message : String(err))
  }

  const optionMaps = new Map()
  for (const p of db.properties) {
    if (p && (p.type === 'select' || p.type === 'status' || p.type === 'multi_select')) {
      optionMaps.set(p.id, buildOptionLabelMap(p))
    }
  }

  const limit = Math.min(Math.max(1, Math.round(Number(maxRows) || 50)), 200)
  const queryRes = store.queryDatabase({ databaseId: dbId, limit })
  if (!queryRes.ok) return queryRes

  const filterIds = Array.isArray(pageIds) && pageIds.length > 0
    ? new Set(pageIds.filter(id => typeof id === 'string' && id.trim()).map(id => id.trim()))
    : null

  const candidateRows = filterIds
    ? queryRes.value.rows.filter(r => filterIds.has(r.pageId))
    : queryRes.value.rows

  const shouldSkipExisting = !overwrite && Boolean(onlyEmpty)
  const cfg = targetProp.aiAutofill ?? { mode: 'summary', prompt: '', sourcePropertyIds: [], includePageBody: true, model: null }

  /** @type {Array<{ pageId: string, status: 'updated' | 'skipped' | 'failed', value?: string, error?: string }>} */
  const results = new Array(candidateRows.length)
  let updated = 0
  let skipped = 0
  let failed = 0
  let cursor = 0

  const worker = async () => {
    while (cursor < candidateRows.length) {
      if (signal?.aborted) return
      const index = cursor++
      const row = candidateRows[index]
      const existing = row.properties?.[propId]
      const hasValue = typeof existing === 'string' ? existing.trim().length > 0 : (existing !== null && existing !== undefined && existing !== '')

      if (shouldSkipExisting && hasValue) {
        skipped++
        results[index] = { pageId: row.pageId, status: 'skipped', value: String(existing) }
        continue
      }

      const rowMeta = typeof store.getPageMeta === 'function' ? store.getPageMeta(row.pageId) : null
      if (rowMeta?.isLocked) {
        failed++
        results[index] = { pageId: row.pageId, status: 'failed', error: 'page is locked and cannot be edited until unlocked' }
        continue
      }

      try {
        let bodyMarkdown = ''
        if (cfg.includePageBody !== false) {
          const fullPage = store.getPageRaw(row.pageId)
          if (fullPage) {
            bodyMarkdown = docToMarkdown(fullPage.contentJson, fullPage.title)
          }
        }

        const { system, prompt } = buildAutofillPrompt(
          {
            title: row.title,
            properties: db.properties,
            values: row.properties ?? {},
            bodyMarkdown,
          },
          cfg,
          optionMaps,
        )

        const completion = await aiRuntime.completeText({
          system,
          prompt,
          model: resolvedRoute,
          maxTokens: 512,
          signal,
        })

        const value = (completion?.text ?? '').trim()
        const saved = store.updateDatabaseRowProps({
          pageId: row.pageId,
          properties: { [propId]: value },
        })
        if (!saved.ok) {
          failed++
          results[index] = { pageId: row.pageId, status: 'failed', error: saved.error?.message || 'save failed' }
          continue
        }

        updated++
        results[index] = { pageId: row.pageId, status: 'updated', value }
      } catch (err) {
        failed++
        results[index] = {
          pageId: row.pageId,
          status: 'failed',
          error: err instanceof Error ? err.message : String(err),
        }
      }
    }
  }

  const workerCount = Math.min(MAX_CONCURRENCY, Math.max(1, candidateRows.length))
  await Promise.all(Array.from({ length: workerCount }, () => worker()))

  return {
    ok: true,
    value: {
      databaseId: dbId,
      propertyId: propId,
      updated,
      skipped,
      failed,
      results: results.filter(Boolean),
    },
  }
}
