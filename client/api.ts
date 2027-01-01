/**
 * Typed client API wrapper for all `/api/dsh-my-notion/*` routes.
 */
import type {
  BootstrapPayload,
  EnsureWorkspaceSpaceResult,
  GraphData,
  PageBundle,
  PageMeta,
  PageRevisionFull,
  PageRevisionMeta,
  SearchResultItem,
  SpaceItem,
  TemplateItem,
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
  manifestPath?: string
  outputPath?: string
  bundleBytes?: number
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

export interface BackupArchiveInspectResult {
  valid: boolean
  filename: string
  manifest: CreateBackupResult['manifest']
  sqliteSha256: string
  integrityCheck: string
  assetsChecked: number
}

export interface NativeDialogFilter {
  name: string
  extensions: string[]
}

export interface NativeDialogResult {
  cancelled: boolean
  path: string | null
}

export interface ExportZipDownloadResult {
  bytes: Uint8Array
  filename: string
  pagesExported: number
  databasesExported: number
  assetsCopied: number
  filesWritten: number
  bundleBytes: number
}

export interface BackupZipDownloadResult {
  bytes: Uint8Array
  filename: string
  spaceCount: number
  pageCount: number
  assetCount: number
  bundleBytes: number
}

export interface BackupListItem {
  name: string
  backupDir: string
  createdAt: string | null
  spaceCount: number
  pageCount: number
  assetCount: number
  valid: boolean
  error?: string
}

export interface ListBackupsResult {
  targetDir: string
  backups: BackupListItem[]
}

export interface InspectBackupResult {
  backupDir: string
  valid: boolean
  sqliteSha256: string
  integrityCheck: string
  assetsChecked: number
}

export interface RestoreBackupResult {
  restoredFrom: string
  safetyBackupDir: string | null
  manifest: CreateBackupResult['manifest']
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

export interface AiModelOption {
  provider: string
  providerName: string
  id: string
  name: string
}

export interface AiStatusResult {
  available: boolean
  defaultModel: { provider: string; model: string } | null
  models: AiModelOption[]
  reason?: string
}

export type AiStreamAction =
  | 'custom'
  | 'continue'
  | 'summarize'
  | 'action_items'
  | 'outline'
  | 'improve'
  | 'shorter'
  | 'longer'
  | 'translate'

export interface AiStreamInput {
  action: AiStreamAction
  prompt?: string
  selection?: string
  pageContext?: string
  targetLanguage?: string
  model?: { provider: string; model: string } | null
  maxTokens?: number
}

export interface AiStreamCallbacks {
  onDelta: (delta: string) => void
  onReasoning?: (delta: string) => void
  onDone?: (payload: { text: string; finishReason?: string; route?: { provider: string; model: string } | null }) => void
  onError?: (error: { code: string; message: string }) => void
  signal?: AbortSignal
}

export interface AiAutofillInput {
  databaseId: string
  propertyId: string
  pageIds?: string[]
  onlyEmpty?: boolean
  overwrite?: boolean
  maxRows?: number
  model?: { provider: string; model: string } | null
}

export interface AiAutofillResult {
  databaseId: string
  propertyId: string
  updated: number
  skipped: number
  failed: number
  results: Array<{
    pageId: string
    status: 'updated' | 'skipped' | 'failed'
    value?: string
    error?: string
  }>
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
async function postEnvelope<T>(path: string, body: Record<string, unknown> = {}, signal?: AbortSignal): Promise<ApiEnvelope<T>> {
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal,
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

export interface LocalStatResult {
  exists: boolean
  hash?: string
  mtimeMs?: number
  size?: number
}

export interface LocalRescanResult {
  space: SpaceItem
  pages: PageMeta[]
}

export interface LocalAssetUploadResult extends UploadResult {
  assetRelPath: string
  relativePath: string
}

export interface SaveConflictError {
  code: string
  message: string
  diskHash?: string
  diskMarkdown?: string
  diskMtimeMs?: number
}

export type SavePageEnvelope =
  | { ok: true; value: { page: PageBundle['page']; backlinks: PageBundle['backlinks'] } }
  | { ok: false; error: SaveConflictError }

export const notionApi = {
  bootstrap(signal?: AbortSignal) {
    return postJson<BootstrapPayload>('/api/dsh-my-notion/bootstrap', {}, signal)
  },

  createSpace(input: {
    name: string
    icon?: string
    boundWorkspacePath?: string | null
    storageKind?: 'sqlite' | 'local_markdown'
    localRootPath?: string | null
  }) {
    return postJson<SpaceItem>('/api/dsh-my-notion/spaces/create', input)
  },

  updateSpace(input: {
    id: string
    name?: string
    icon?: string
    boundWorkspacePath?: string | null
    localRootPath?: string | null
    sortOrder?: number
  }) {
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
    kind?: 'page' | 'folder'
    rawMarkdown?: string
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
    isLocked?: boolean
    rawMarkdown?: string
    contentJson?: Record<string, unknown>
    expectedHash?: string
    force?: boolean
    revisionReason?: string
  }) {
    return postJson<{ page: PageBundle['page']; backlinks: PageBundle['backlinks'] }>(
      '/api/dsh-my-notion/pages/save',
      input,
    )
  },

  async savePageEnvelope(input: {
    id: string
    title?: string
    icon?: string | null
    cover?: string | null
    isFavorite?: boolean
    isFullWidth?: boolean
    isLocked?: boolean
    rawMarkdown?: string
    contentJson?: Record<string, unknown>
    expectedHash?: string
    force?: boolean
    revisionReason?: string
  }): Promise<SavePageEnvelope> {
    try {
      const res = await fetch('/api/dsh-my-notion/pages/save', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
      })
      const envelope = await res.json().catch(() => null)
      if (!envelope || typeof envelope !== 'object') {
        return { ok: false, error: { code: 'invalid-response', message: `HTTP ${res.status}` } }
      }
      if (envelope.ok) {
        return { ok: true, value: envelope.value }
      }
      const error = (envelope as { error?: SaveConflictError }).error
      return {
        ok: false,
        error: {
          code: typeof error?.code === 'string' ? error.code : 'request-failed',
          message: typeof error?.message === 'string' ? error.message : `HTTP ${res.status}`,
          diskHash: typeof error?.diskHash === 'string' ? error.diskHash : undefined,
          diskMarkdown: typeof error?.diskMarkdown === 'string' ? error.diskMarkdown : undefined,
          diskMtimeMs: typeof error?.diskMtimeMs === 'number' ? error.diskMtimeMs : undefined,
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

  localCreateFolder(input: { spaceId: string; parentId?: string | null; name: string }) {
    return postJson<PageBundle>('/api/dsh-my-notion/local/create-folder', input)
  },

  localStat(id: string, signal?: AbortSignal) {
    return postJson<LocalStatResult>('/api/dsh-my-notion/local/stat', { id }, signal)
  },

  localRescan(spaceId: string) {
    return postJson<LocalRescanResult>('/api/dsh-my-notion/local/rescan', { spaceId })
  },

  async uploadLocalAsset(
    spaceId: string,
    pageId: string,
    file: File | Blob,
    filename?: string,
  ): Promise<LocalAssetUploadResult> {
    const cleanName = filename || (file instanceof File ? file.name : 'image.png')
    const mimeType = file.type || 'application/octet-stream'
    const query = new URLSearchParams({
      spaceId,
      pageId,
      filename: cleanName,
      mimeType,
    })
    const res = await fetch(`/api/dsh-my-notion/local/upload?${query.toString()}`, {
      method: 'POST',
      headers: {
        'content-type': mimeType,
        'x-filename': encodeURIComponent(cleanName),
      },
      body: file,
    })
    const envelope = await res.json().catch(() => null)
    if (!envelope || !envelope.ok) {
      throw new Error(envelope?.error?.message || envelope?.error?.code || `HTTP ${res.status}`)
    }
    return envelope.value as LocalAssetUploadResult
  },

  listPageRevisions(pageId: string, limit = 50) {
    return postJson<{ revisions: PageRevisionMeta[] }>('/api/dsh-my-notion/pages/revisions/list', { pageId, limit })
  },

  getPageRevision(id: string) {
    return postJson<PageRevisionFull>('/api/dsh-my-notion/pages/revisions/get', { id })
  },

  createPageRevision(pageId: string, reason = 'manual') {
    return postJson<PageRevisionMeta>('/api/dsh-my-notion/pages/revisions/create', { pageId, reason })
  },

  restorePageRevision(id: string) {
    return postJson<{ page: PageBundle['page']; backlinks: PageBundle['backlinks'] }>(
      '/api/dsh-my-notion/pages/revisions/restore',
      { id },
    )
  },

  listTemplates(input: { spaceId?: string; databaseId?: string; kind?: 'page' | 'row' } = {}) {
    return postJson<{ templates: TemplateItem[] }>('/api/dsh-my-notion/templates/list', input)
  },

  createTemplate(input: {
    fromPageId?: string
    spaceId?: string | null
    databaseId?: string | null
    kind?: 'page' | 'row'
    title?: string
    icon?: string | null
    contentJson?: Record<string, unknown>
    properties?: Record<string, unknown>
  }) {
    return postJson<TemplateItem>('/api/dsh-my-notion/templates/create', input)
  },

  deleteTemplate(id: string) {
    return postJson<{ id: string; deleted: boolean }>('/api/dsh-my-notion/templates/delete', { id })
  },

  applyTemplate(input: { id: string; spaceId?: string; parentId?: string | null; databaseId?: string; title?: string }) {
    return postJson<any>('/api/dsh-my-notion/templates/apply', input)
  },

  getGraph(spaceId?: string) {
    return postJson<GraphData>('/api/dsh-my-notion/graph', spaceId ? { spaceId } : {})
  },

  listBackups(targetDir: string) {
    return postEnvelope<ListBackupsResult>('/api/dsh-my-notion/portability/backup-list', { targetDir })
  },

  inspectBackup(backupDir: string) {
    return postEnvelope<InspectBackupResult>('/api/dsh-my-notion/portability/backup-inspect', { backupDir })
  },

  restoreBackup(backupDir: string) {
    return postEnvelope<RestoreBackupResult>('/api/dsh-my-notion/portability/backup-restore', { backupDir })
  },

  async uploadFile(file: File): Promise<UploadResult> {
    const query = new URLSearchParams({
      filename: file.name || 'file',
      mimeType: file.type || 'application/octet-stream',
    })
    const res = await fetch(`/api/dsh-my-notion/upload-file?${query.toString()}`, {
      method: 'POST',
      headers: {
        'content-type': file.type || 'application/octet-stream',
        'x-filename': file.name || 'file',
      },
      body: file,
    })
    const envelope = await res.json().catch(() => null)
    if (!envelope || !envelope.ok) {
      throw new Error(envelope?.error?.message || envelope?.error?.code || `HTTP ${res.status}`)
    }
    return envelope.value as UploadResult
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

  exportMarkdown(id: string, outputPath?: string) {
    return postJson<{ id: string; title: string; markdown: string; outputPath?: string }>(
      '/api/dsh-my-notion/pages/markdown',
      outputPath ? { id, outputPath } : { id },
    )
  },

  exportMarkdownEnvelope(id: string, outputPath?: string) {
    return postEnvelope<{ id: string; title: string; markdown: string; outputPath?: string }>(
      '/api/dsh-my-notion/pages/markdown',
      outputPath ? { id, outputPath } : { id },
    )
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
    targetDir?: string
    outputPath?: string
    includeAssets?: boolean
    format?: 'zip' | 'folder'
  }) {
    return postEnvelope<ExportFolderResult>('/api/dsh-my-notion/portability/export', input)
  },

  async exportZipDownload(input: {
    scope: 'page' | 'space' | 'all'
    pageId?: string | null
    spaceId?: string | null
    includeAssets?: boolean
  }): Promise<ApiEnvelope<ExportZipDownloadResult>> {
    try {
      const res = await fetch('/api/dsh-my-notion/portability/export-download', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
      })
      const contentType = res.headers.get('content-type') || ''
      if (!res.ok || contentType.includes('application/json')) {
        const envelope = await res.json().catch(() => null)
        const error = envelope?.error
        return {
          ok: false,
          error: {
            code: typeof error?.code === 'string' ? error.code : `http-${res.status}`,
            message: typeof error?.message === 'string' ? error.message : `HTTP ${res.status}`,
          },
        }
      }
      const bytes = new Uint8Array(await res.arrayBuffer())
      const rawName = res.headers.get('x-mn-filename') || 'export.zip'
      let filename = 'export.zip'
      try { filename = decodeURIComponent(rawName) } catch { filename = rawName }
      return {
        ok: true,
        value: {
          bytes,
          filename,
          pagesExported: Number(res.headers.get('x-mn-pages') ?? 0),
          databasesExported: Number(res.headers.get('x-mn-databases') ?? 0),
          assetsCopied: Number(res.headers.get('x-mn-assets') ?? 0),
          filesWritten: Number(res.headers.get('x-mn-files') ?? 0),
          bundleBytes: bytes.byteLength,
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

  async backupZipDownload(): Promise<ApiEnvelope<BackupZipDownloadResult>> {
    try {
      const res = await fetch('/api/dsh-my-notion/portability/backup-download', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{}',
      })
      const contentType = res.headers.get('content-type') || ''
      if (!res.ok || contentType.includes('application/json')) {
        const envelope = await res.json().catch(() => null)
        const error = envelope?.error
        return {
          ok: false,
          error: {
            code: typeof error?.code === 'string' ? error.code : `http-${res.status}`,
            message: typeof error?.message === 'string' ? error.message : `HTTP ${res.status}`,
          },
        }
      }
      const bytes = new Uint8Array(await res.arrayBuffer())
      const rawName = res.headers.get('x-mn-filename') || 'my-notion-backup.zip'
      let filename = 'my-notion-backup.zip'
      try { filename = decodeURIComponent(rawName) } catch { filename = rawName }
      return {
        ok: true,
        value: {
          bytes,
          filename,
          spaceCount: Number(res.headers.get('x-mn-spaces') ?? 0),
          pageCount: Number(res.headers.get('x-mn-pages') ?? 0),
          assetCount: Number(res.headers.get('x-mn-assets') ?? 0),
          bundleBytes: bytes.byteLength,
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

  async inspectBackupUpload(file: File): Promise<ApiEnvelope<BackupArchiveInspectResult>> {
    try {
      const params = new URLSearchParams({ filename: file.name || 'backup.zip' })
      const res = await fetch(`/api/dsh-my-notion/portability/backup-upload-inspect?${params.toString()}`, {
        method: 'POST',
        headers: { 'content-type': 'application/octet-stream' },
        body: file,
      })
      const envelope = await res.json().catch(() => null)
      if (!envelope || typeof envelope !== 'object') {
        return { ok: false, error: { code: 'invalid-response', message: `HTTP ${res.status}` } }
      }
      if (envelope.ok) return { ok: true, value: envelope.value as BackupArchiveInspectResult }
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

  async restoreBackupUpload(file: File): Promise<ApiEnvelope<RestoreBackupResult>> {
    try {
      const params = new URLSearchParams({ filename: file.name || 'backup.zip' })
      const res = await fetch(`/api/dsh-my-notion/portability/backup-upload-restore?${params.toString()}`, {
        method: 'POST',
        headers: { 'content-type': 'application/octet-stream' },
        body: file,
      })
      const envelope = await res.json().catch(() => null)
      if (!envelope || typeof envelope !== 'object') {
        return { ok: false, error: { code: 'invalid-response', message: `HTTP ${res.status}` } }
      }
      if (envelope.ok) return { ok: true, value: envelope.value as RestoreBackupResult }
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

  createBackup(input: { targetDir?: string; outputPath?: string }) {
    return postEnvelope<CreateBackupResult>('/api/dsh-my-notion/portability/backup', input)
  },

  openNativeDialog(input: {
    mode: 'save' | 'open' | 'folder'
    title?: string
    defaultName?: string
    initialDir?: string
    filters?: NativeDialogFilter[]
  }) {
    return postEnvelope<NativeDialogResult>('/api/dsh-my-notion/fs/native-dialog', input)
  },

  listDirectories(input: { dir?: string; showHidden?: boolean; includeExtensions?: string[] } = {}) {
    return postEnvelope<ListDirectoriesResult>('/api/dsh-my-notion/fs/list-dirs', input)
  },

  createDirectory(input: { parentDir: string; name: string }) {
    return postEnvelope<CreateDirectoryResult>('/api/dsh-my-notion/fs/mkdir', input)
  },

  aiStatus(signal?: AbortSignal) {
    return postJson<AiStatusResult>('/api/dsh-my-notion/ai/status', {}, signal)
  },

  runAiAutofill(input: AiAutofillInput, signal?: AbortSignal) {
    return postEnvelope<AiAutofillResult>('/api/dsh-my-notion/ai/autofill', input as unknown as Record<string, unknown>, signal)
  },

  async streamAi(input: AiStreamInput, callbacks: AiStreamCallbacks): Promise<void> {
    const { onDelta, onReasoning, onDone, onError, signal } = callbacks
    let res: Response
    try {
      res = await fetch('/api/dsh-my-notion/ai/stream', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
        signal,
      })
    } catch (err) {
      if (signal?.aborted) return
      onError?.({
        code: 'network-error',
        message: err instanceof Error ? err.message : String(err),
      })
      return
    }

    const contentType = res.headers.get('content-type') || ''
    if (!res.ok || !contentType.includes('text/event-stream')) {
      const envelope = await res.json().catch(() => null)
      const err = envelope?.error
      onError?.({
        code: typeof err?.code === 'string' ? err.code : `http-${res.status}`,
        message: typeof err?.message === 'string' ? err.message : `HTTP ${res.status}`,
      })
      return
    }

    if (!res.body) {
      onError?.({ code: 'empty-stream', message: 'Empty AI response stream' })
      return
    }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let fullText = ''
    let sawDone = false

    const handleFrame = (rawFrame: string) => {
      for (const line of rawFrame.split(/\r?\n/)) {
        if (!line.startsWith('data:')) continue
        const jsonText = line.slice(5).trim()
        if (!jsonText) continue
        let event: any
        try {
          event = JSON.parse(jsonText)
        } catch {
          continue
        }
        if (event.type === 'delta' && typeof event.text === 'string') {
          fullText += event.text
          onDelta(event.text)
        } else if (event.type === 'reasoning' && typeof event.text === 'string') {
          onReasoning?.(event.text)
        } else if (event.type === 'done') {
          sawDone = true
          onDone?.({
            text: typeof event.text === 'string' ? event.text : fullText,
            finishReason: event.finishReason,
            route: event.route ?? null,
          })
        } else if (event.type === 'error') {
          sawDone = true
          onError?.({
            code: typeof event.code === 'string' ? event.code : 'ai-failed',
            message: typeof event.message === 'string' ? event.message : 'AI generation failed',
          })
        }
      }
    }

    try {
      while (true) {
        if (signal?.aborted) break
        const { value, done } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const parts = buffer.split(/\r?\n\r?\n/)
        buffer = parts.pop() ?? ''
        for (const frame of parts) handleFrame(frame)
      }
      buffer += decoder.decode()
      if (buffer.trim()) handleFrame(buffer)
      if (!sawDone && !signal?.aborted) {
        onDone?.({ text: fullText })
      }
    } catch (err) {
      if (!signal?.aborted) {
        onError?.({
          code: 'stream-error',
          message: err instanceof Error ? err.message : String(err),
        })
      }
    } finally {
      try {
        reader.releaseLock()
      } catch {
        // Ignore already released reader.
      }
    }
  },
}

const AI_STATUS_CACHE_TTL_MS = 30000
let aiStatusCache: { value: AiStatusResult; at: number } | null = null

export function encodeModelKey(route: { provider: string; model: string } | null | undefined): string {
  if (!route || !route.provider || !route.model) return ''
  return `${route.provider}::${route.model}`
}

export function decodeModelKey(key: string): { provider: string; model: string } | null {
  if (!key) return null
  const idx = key.indexOf('::')
  if (idx <= 0) return null
  const provider = key.slice(0, idx).trim()
  const model = key.slice(idx + 2).trim()
  if (!provider || !model) return null
  return { provider, model }
}

export async function getCachedAiStatus(signal?: AbortSignal): Promise<AiStatusResult> {
  if (aiStatusCache && Date.now() - aiStatusCache.at < AI_STATUS_CACHE_TTL_MS) {
    return aiStatusCache.value
  }
  const res = await notionApi.aiStatus(signal)
  aiStatusCache = { value: res, at: Date.now() }
  return res
}
