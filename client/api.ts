/**
 * Typed client API wrapper for all `/api/dsh-my-notion/*` routes.
 */
import type {
  BootstrapPayload,
  CreateSessionPageInput,
  CreateSessionPageResult,
  OverviewPayload,
  PageBundle,
  PageMeta,
  SearchResultItem,
  SessionsMapPayload,
  SpaceItem,
  UploadResult,
} from './types'

async function postJson<T>(path: string, body: Record<string, unknown> = {}, signal?: AbortSignal): Promise<T> {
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

export const notionApi = {
  bootstrap(signal?: AbortSignal) {
    return postJson<BootstrapPayload>('/api/dsh-my-notion/bootstrap', {}, signal)
  },

  createSpace(input: { name: string; icon?: string; boundWorkspacePath?: string | null }) {
    return postJson<SpaceItem>('/api/dsh-my-notion/spaces/create', input)
  },

  updateSpace(input: { id: string; name?: string; icon?: string; boundWorkspacePath?: string | null; sortOrder?: number }) {
    return postJson<SpaceItem>('/api/dsh-my-notion/spaces/update', input)
  },

  deleteSpace(id: string) {
    return postJson<{ id: string; deleted: boolean }>('/api/dsh-my-notion/spaces/delete', { id })
  },

  getPage(id: string, signal?: AbortSignal) {
    return postJson<PageBundle>('/api/dsh-my-notion/pages/get', { id }, signal)
  },

  createPage(input: {
    spaceId: string
    parentId?: string | null
    title?: string
    icon?: string | null
    cover?: string | null
    contentJson?: Record<string, unknown>
  }) {
    return postJson<PageBundle>('/api/dsh-my-notion/pages/create', input)
  },

  savePage(input: {
    id: string
    title?: string
    icon?: string | null
    cover?: string | null
    isFavorite?: boolean
    isFullWidth?: boolean
    contentJson?: Record<string, unknown>
  }) {
    return postJson<{ page: PageBundle['page']; backlinks: PageBundle['backlinks'] }>(
      '/api/dsh-my-notion/pages/save',
      input,
    )
  },

  movePage(input: { id: string; targetSpaceId?: string; targetParentId?: string | null; sortOrder?: number }) {
    return postJson<PageMeta>('/api/dsh-my-notion/pages/move', input)
  },

  trashPage(id: string) {
    return postJson<{ id: string; trashedIds: string[]; trashedAt: number }>('/api/dsh-my-notion/pages/trash', { id })
  },

  restorePage(id: string) {
    return postJson<PageMeta>('/api/dsh-my-notion/pages/restore', { id })
  },

  purgePage(id: string) {
    return postJson<{ id: string; purged: boolean }>('/api/dsh-my-notion/pages/purge', { id })
  },

  listTrash() {
    return postJson<PageMeta[]>('/api/dsh-my-notion/pages/trash-list', {})
  },

  exportMarkdown(id: string) {
    return postJson<{ id: string; title: string; markdown: string }>('/api/dsh-my-notion/pages/markdown', { id })
  },

  search(query: string, opts: { spaceId?: string; limit?: number } = {}, signal?: AbortSignal) {
    return postJson<SearchResultItem[]>('/api/dsh-my-notion/search', { query, ...opts }, signal)
  },

  getSessionsMap(signal?: AbortSignal) {
    return postJson<SessionsMapPayload>('/api/dsh-my-notion/sessions/map', {}, signal)
  },

  createSessionPage(input: CreateSessionPageInput = {}) {
    return postJson<CreateSessionPageResult>('/api/dsh-my-notion/pages/create-session-page', input as Record<string, unknown>)
  },

  getPageBySession(sessionId: string, signal?: AbortSignal) {
    return postJson<PageBundle | { page: null }>('/api/dsh-my-notion/pages/by-session', { sessionId }, signal)
  },

  getOverview(input: { spaceId?: string } = {}, signal?: AbortSignal) {
    return postJson<OverviewPayload>('/api/dsh-my-notion/overview', input, signal)
  },

  async uploadImage(file: File | Blob, filename?: string): Promise<UploadResult> {
    const mimeType = file.type || 'image/png'
    const res = await fetch('/api/dsh-my-notion/upload', {
      method: 'POST',
      headers: {
        'content-type': mimeType,
        'x-filename': encodeURIComponent(filename || (file instanceof File ? file.name : 'image')),
      },
      body: file,
    })
    const envelope = await res.json().catch(() => null)
    if (!envelope?.ok) {
      throw new Error(envelope?.error?.message || `Upload failed (${res.status})`)
    }
    return envelope.value as UploadResult
  },
}
