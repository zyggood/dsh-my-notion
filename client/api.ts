/**
 * Typed client API wrapper for all `/api/dsh-my-notion/*` routes.
 */
import type {
  BootstrapPayload,
  EnsureWorkspaceSpaceResult,
  PageBundle,
  PageMeta,
  SearchResultItem,
  SpaceItem,
  UploadResult,
} from './types'

export type ApiEnvelope<T> =
  | { ok: true; value: T }
  | { ok: false; error: { code: string; message: string } }

export interface ExportFolderResult {
  format: 'zip' | 'folder'
  targetDir: string
  outputPath: string
  bundleBytes?: number
  filesWritten: number
  assetsCopied: number
  pagesExported: number
  databasesExported: number
}

export interface SyncMirrorResult {
  targetDir: string
  written: number
  unchanged: number
  pruned: number
  manifestPath: string
}

export interface ImportMarkdownResult {
  sourceKind?: 'file' | 'folder' | 'zip'
  importedPages: number
  importedDatabases?: number
  assetsImported: number
  skipped: number
}

export interface CreateBackupResult {
  backupDir: string
  manifestPath: string
  manifest: {
    version: number
    createdAt: string
    sqliteSha256: string
    spaceCount: number
    pageCount: number
    assetCount: number
    assets: Array<{ path: string; sha256?: string; size?: number }>
  }
}

export interface DirectoryShortcut {
  kind: 'home' | 'desktop' | 'documents' | 'downloads'
  path: string
}

export interface DirectoryEntry {
  name: string
  path: string
  kind?: 'dir' | 'file'
  ext?: string
  size?: number
}

export interface ListDirectoriesResult {
  currentDir: string
  parentDir: string | null
  isRoot: boolean
  shortcuts: DirectoryShortcut[]
  drives: string[]
  entries: DirectoryEntry[]
  truncated: boolean
}

export interface CreateDirectoryResult {
  path: string
  name: string
}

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

/**
 * Like {@link postJson}, but resolves the raw envelope so callers can render
 * host errors (`{ ok: false, error }`) instead of catching exceptions.
 */
async function postEnvelope<T>(path: string, body: Record<string, unknown> = {}): Promise<ApiEnvelope<T>> {
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    const envelope = await res.json().catch(() => null)
    if (!envelope || typeof envelope !== 'object') {
      return { ok: false, error: { code: 'invalid-response', message: `HTTP ${res.status}` } }
    }
    if (envelope.ok) {
      return { ok: true, value: envelope.value as T }
    }
    const error = (envelope as { error?: { code?: unknown; message?: unknown } }).error
    return {
      ok: false,
      error: {
        code: typeof error?.code === 'string' ? error.code : 'request-failed',
        message: typeof error?.message === 'string' ? error.message : `HTTP ${res.status}`,
      },
    }
  } catch (error) {
    return {
      ok: false,
      error: {
        code: 'network-error',
        message: error instanceof Error ? error.message : String(error),
      },
    }
  }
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

  ensureWorkspaceSpace(input: { workspacePath: string; workspaceName?: string | null; icon?: string }) {
    return postJson<EnsureWorkspaceSpaceResult>('/api/dsh-my-notion/spaces/ensure-workspace', input)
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

  emptyTrash() {
    return postJson<{ purgedCount: number }>('/api/dsh-my-notion/pages/trash-empty', {})
  },

  exportMarkdown(id: string) {
    return postJson<{ id: string; title: string; markdown: string }>('/api/dsh-my-notion/pages/markdown', { id })
  },

  search(query: string, opts: { spaceId?: string; limit?: number } = {}, signal?: AbortSignal) {
    return postJson<SearchResultItem[]>('/api/dsh-my-notion/search', { query, ...opts }, signal)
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

  exportFolder(input: {
    scope: 'page' | 'space' | 'all'
    pageId?: string | null
    spaceId?: string | null
    targetDir: string
    includeAssets?: boolean
    format?: 'zip' | 'folder'
  }) {
    return postEnvelope<ExportFolderResult>('/api/dsh-my-notion/portability/export', input)
  },

  syncMirror(input: {
    scope: 'page' | 'space' | 'all'
    pageId?: string | null
    spaceId?: string | null
    targetDir: string
    includeAssets?: boolean
  }) {
    return postEnvelope<SyncMirrorResult>('/api/dsh-my-notion/portability/mirror', input)
  },

  importMarkdown(input: { spaceId: string; parentId?: string | null; sourcePath?: string; sourceDir?: string }) {
    return postEnvelope<ImportMarkdownResult>('/api/dsh-my-notion/portability/import', input)
  },

  async importMarkdownUpload(input: {
    spaceId: string
    parentId?: string | null
    filename: string
    kind: 'zip' | 'file' | 'folder'
    bytes: Uint8Array
  }): Promise<ApiEnvelope<ImportMarkdownResult>> {
    try {
      const params = new URLSearchParams({
        spaceId: input.spaceId,
        filename: input.filename,
        kind: input.kind,
      })
      if (input.parentId) params.set('parentId', input.parentId)
      const payload = new Uint8Array(input.bytes.byteLength)
      payload.set(input.bytes)
      const res = await fetch(`/api/dsh-my-notion/portability/import-upload?${params.toString()}`, {
        method: 'POST',
        headers: { 'content-type': 'application/octet-stream' },
        body: new Blob([payload], { type: 'application/octet-stream' }),
      })
      const envelope = await res.json().catch(() => null)
      if (!envelope || typeof envelope !== 'object') {
        return { ok: false, error: { code: 'invalid-response', message: `HTTP ${res.status}` } }
      }
      if (envelope.ok) {
        return { ok: true, value: envelope.value as ImportMarkdownResult }
      }
      const error = (envelope as { error?: { code?: unknown; message?: unknown } }).error
      return {
        ok: false,
        error: {
          code: typeof error?.code === 'string' ? error.code : 'request-failed',
          message: typeof error?.message === 'string' ? error.message : `HTTP ${res.status}`,
        },
      }
    } catch (error) {
      return {
        ok: false,
        error: {
          code: 'network-error',
          message: error instanceof Error ? error.message : String(error),
        },
      }
    }
  },

  createBackup(input: { targetDir: string }) {
    return postEnvelope<CreateBackupResult>('/api/dsh-my-notion/portability/backup', input)
  },

  listDirectories(input: { dir?: string; showHidden?: boolean; includeExtensions?: string[] } = {}) {
    return postEnvelope<ListDirectoriesResult>('/api/dsh-my-notion/fs/list-dirs', input)
  },

  createDirectory(input: { parentDir: string; name: string }) {
    return postEnvelope<CreateDirectoryResult>('/api/dsh-my-notion/fs/mkdir', input)
  },
}
