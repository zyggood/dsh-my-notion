/**
 * Typed client API wrapper for all Phase 2 `/api/dsh-my-notion/databases/*` routes.
 *
 * Unwraps every backend `{ ok, value }` envelope shape and normalizes
 * `relationTargets` from `Record<targetPageId, RelationTargetItem>` into
 * `Record<propertyId, RelationTargetItem[]>`.
 */
import type {
  DatabaseCreateInput,
  DatabaseCreateResult,
  DatabaseGetInput,
  DatabaseGetResult,
  DatabaseListItem,
  DatabaseRow,
  DatabaseRowCreateInput,
  DatabaseRowReorderInput,
  DatabaseRowUpdatePropsInput,
  DatabaseSchema,
  DatabaseUpdateInput,
  DatabaseViewCreateInput,
  DatabaseViewSpec,
  DatabaseViewUpdateInput,
  PropertyDefinition,
  RelationTargetItem,
} from './db-types'

async function postJson<T>(
  path: string,
  body: Record<string, unknown> = {},
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })
  const envelope = await res.json().catch(() => null)
  if (!envelope || typeof envelope !== 'object') {
    throw new Error(`HTTP ${res.status}`)
  }
  if (!envelope.ok) {
    throw new Error(envelope.error?.message || envelope.error?.code || `HTTP ${res.status}`)
  }
  return envelope.value as T
}

interface RawDatabaseGetPayload {
  database: DatabaseSchema
  view: DatabaseViewSpec | null
  rows: DatabaseRow[]
  totalCount: number
  offset?: number
  limit?: number
  hasMore: boolean
  groupCounts?: Record<string, number>
  relationTargets?: Record<string, RelationTargetItem | RelationTargetItem[]> | null
}

/**
 * Normalize backend `relationTargets` (keyed by target `pageId`) into the
 * client view contract (keyed by relation `propertyId`).
 */
export function normalizeRelationTargets(
  properties: PropertyDefinition[],
  raw?: Record<string, RelationTargetItem | RelationTargetItem[]> | null,
): Record<string, RelationTargetItem[]> {
  const out: Record<string, RelationTargetItem[]> = {}
  if (!raw || typeof raw !== 'object') return out

  const values = Object.values(raw)
  if (values.some(Array.isArray)) {
    for (const [key, val] of Object.entries(raw)) {
      if (Array.isArray(val)) out[key] = val
    }
    return out
  }

  const items = values.filter(
    (v): v is RelationTargetItem => Boolean(v) && typeof v === 'object' && 'pageId' in v,
  )
  for (const prop of properties) {
    if (prop.type !== 'relation') continue
    out[prop.id] = prop.relationDatabaseId
      ? items.filter(item => item.databaseId === prop.relationDatabaseId)
      : items
  }
  return out
}

export const dbApi = {
  async list(input: { spaceId?: string } = {}, signal?: AbortSignal): Promise<DatabaseListItem[]> {
    const res = await postJson<{ databases: DatabaseListItem[] }>(
      '/api/dsh-my-notion/databases/list',
      input,
      signal,
    )
    return Array.isArray(res?.databases) ? res.databases : []
  },

  create(input: DatabaseCreateInput): Promise<DatabaseCreateResult> {
    return postJson<DatabaseCreateResult>(
      '/api/dsh-my-notion/databases/create',
      input as unknown as Record<string, unknown>,
    )
  },

  async get(input: DatabaseGetInput, signal?: AbortSignal): Promise<DatabaseGetResult> {
    const res = await postJson<RawDatabaseGetPayload>(
      '/api/dsh-my-notion/databases/get',
      input as unknown as Record<string, unknown>,
      signal,
    )
    return {
      database: res.database,
      view: res.view ?? null,
      rows: Array.isArray(res.rows) ? res.rows : [],
      totalCount: Number(res.totalCount ?? 0),
      offset: typeof res.offset === 'number' ? res.offset : (input.offset ?? 0),
      limit: typeof res.limit === 'number' ? res.limit : (input.limit ?? 200),
      hasMore: Boolean(res.hasMore),
      groupCounts: res.groupCounts,
      relationTargets: normalizeRelationTargets(res.database?.properties ?? [], res.relationTargets),
    }
  },

  async update(input: DatabaseUpdateInput): Promise<DatabaseSchema> {
    const res = await postJson<{ database: DatabaseSchema }>(
      '/api/dsh-my-notion/databases/update',
      input as unknown as Record<string, unknown>,
    )
    return res.database
  },

  delete(databaseId: string) {
    return postJson<{ id?: string; databaseId?: string; deleted: boolean }>(
      '/api/dsh-my-notion/databases/delete',
      { databaseId },
    )
  },

  async createView(input: DatabaseViewCreateInput): Promise<DatabaseViewSpec> {
    const res = await postJson<{ view: DatabaseViewSpec }>(
      '/api/dsh-my-notion/databases/views/create',
      input as unknown as Record<string, unknown>,
    )
    return res.view
  },

  async updateView(input: DatabaseViewUpdateInput): Promise<DatabaseViewSpec> {
    const res = await postJson<{ view: DatabaseViewSpec }>(
      '/api/dsh-my-notion/databases/views/update',
      input as unknown as Record<string, unknown>,
    )
    return res.view
  },

  deleteView(viewId: string) {
    return postJson<{ id?: string; viewId?: string; deleted: boolean }>(
      '/api/dsh-my-notion/databases/views/delete',
      { viewId },
    )
  },

  async createRow(input: DatabaseRowCreateInput): Promise<DatabaseRow> {
    const res = await postJson<{ row: DatabaseRow; page?: unknown }>(
      '/api/dsh-my-notion/databases/rows/create',
      input as unknown as Record<string, unknown>,
    )
    return res.row
  },

  async updateRowProps(input: DatabaseRowUpdatePropsInput): Promise<DatabaseRow> {
    const res = await postJson<{ row: DatabaseRow }>(
      '/api/dsh-my-notion/databases/rows/update-props',
      input as unknown as Record<string, unknown>,
    )
    return res.row
  },

  async reorderRow(input: DatabaseRowReorderInput): Promise<DatabaseRow> {
    const res = await postJson<{ row: DatabaseRow }>(
      '/api/dsh-my-notion/databases/rows/reorder',
      input as unknown as Record<string, unknown>,
    )
    return res.row
  },
}
