/**
 * HTTP route handlers registered on DSH's authenticated `/api` channel.
 *
 * Every JSON route answers `{ ok: true, value } | { ok: false, error: { code, message } }`.
 * Asset GET serves binary images with immutable cache + `nosniff`.
 * Chunk GET serves `lib/editor-chunk.js` with `no-store`.
 *
 * @module dsh-my-notion/lib/routes
 */

import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { Readable } from 'node:stream'
import { gzipSync } from 'node:zlib'

import { MAX_ASSET_BYTES, MAX_FILE_BYTES, normalizeMime } from './store.js'

/** Exact route paths, shared with the client bundle. */
export const ROUTES = Object.freeze({
  bootstrap: '/api/dsh-my-notion/bootstrap',
  spacesCreate: '/api/dsh-my-notion/spaces/create',
  spacesUpdate: '/api/dsh-my-notion/spaces/update',
  spacesDelete: '/api/dsh-my-notion/spaces/delete',
  spacesEnsureWorkspace: '/api/dsh-my-notion/spaces/ensure-workspace',
  pagesGet: '/api/dsh-my-notion/pages/get',
  pagesCreate: '/api/dsh-my-notion/pages/create',
  pagesSave: '/api/dsh-my-notion/pages/save',
  pagesMove: '/api/dsh-my-notion/pages/move',
  pagesTrash: '/api/dsh-my-notion/pages/trash',
  pagesRestore: '/api/dsh-my-notion/pages/restore',
  pagesPurge: '/api/dsh-my-notion/pages/purge',
  pagesTrashList: '/api/dsh-my-notion/pages/trash-list',
  pagesTrashEmpty: '/api/dsh-my-notion/pages/trash-empty',
  pagesMarkdown: '/api/dsh-my-notion/pages/markdown',
  pagesRevisionsList: '/api/dsh-my-notion/pages/revisions/list',
  pagesRevisionsGet: '/api/dsh-my-notion/pages/revisions/get',
  pagesRevisionsCreate: '/api/dsh-my-notion/pages/revisions/create',
  pagesRevisionsRestore: '/api/dsh-my-notion/pages/revisions/restore',
  templatesList: '/api/dsh-my-notion/templates/list',
  templatesCreate: '/api/dsh-my-notion/templates/create',
  templatesDelete: '/api/dsh-my-notion/templates/delete',
  templatesApply: '/api/dsh-my-notion/templates/apply',
  graph: '/api/dsh-my-notion/graph',
  search: '/api/dsh-my-notion/search',
  upload: '/api/dsh-my-notion/upload',
  uploadFile: '/api/dsh-my-notion/upload-file',
  asset: '/api/dsh-my-notion/asset',
  editorChunk: '/api/dsh-my-notion/chunk/editor.js',
  databasesList: '/api/dsh-my-notion/databases/list',
  databasesCreate: '/api/dsh-my-notion/databases/create',
  databasesGet: '/api/dsh-my-notion/databases/get',
  databasesUpdate: '/api/dsh-my-notion/databases/update',
  databasesDelete: '/api/dsh-my-notion/databases/delete',
  databasesViewsCreate: '/api/dsh-my-notion/databases/views/create',
  databasesViewsUpdate: '/api/dsh-my-notion/databases/views/update',
  databasesViewsDelete: '/api/dsh-my-notion/databases/views/delete',
  databasesRowsCreate: '/api/dsh-my-notion/databases/rows/create',
  databasesRowsUpdateProps: '/api/dsh-my-notion/databases/rows/update-props',
  databasesRowsReorder: '/api/dsh-my-notion/databases/rows/reorder',
  portabilityExport: '/api/dsh-my-notion/portability/export',
  portabilityExportDownload: '/api/dsh-my-notion/portability/export-download',
  portabilityMirror: '/api/dsh-my-notion/portability/mirror',
  portabilityImport: '/api/dsh-my-notion/portability/import',
  portabilityImportUpload: '/api/dsh-my-notion/portability/import-upload',
  portabilityBackup: '/api/dsh-my-notion/portability/backup',
  portabilityBackupDownload: '/api/dsh-my-notion/portability/backup-download',
  portabilityBackupList: '/api/dsh-my-notion/portability/backup-list',
  portabilityBackupInspect: '/api/dsh-my-notion/portability/backup-inspect',
  portabilityBackupRestore: '/api/dsh-my-notion/portability/backup-restore',
  portabilityBackupUploadInspect: '/api/dsh-my-notion/portability/backup-upload-inspect',
  portabilityBackupUploadRestore: '/api/dsh-my-notion/portability/backup-upload-restore',
  fsListDirs: '/api/dsh-my-notion/fs/list-dirs',
  fsMkdir: '/api/dsh-my-notion/fs/mkdir',
  fsNativeDialog: '/api/dsh-my-notion/fs/native-dialog',
  aiStatus: '/api/dsh-my-notion/ai/status',
  aiStream: '/api/dsh-my-notion/ai/stream',
  aiAutofill: '/api/dsh-my-notion/ai/autofill',
  localCreateFolder: '/api/dsh-my-notion/local/create-folder',
  localStat: '/api/dsh-my-notion/local/stat',
  localRescan: '/api/dsh-my-notion/local/rescan',
  localUpload: '/api/dsh-my-notion/local/upload',
  localAsset: '/api/dsh-my-notion/local-asset',
})

/** JSON payloads may contain full rich documents (up to 4 MiB). */
const MAX_JSON_CHARS = 4 * 1024 * 1024

/** Base64 JSON upload cap (slightly larger than 10 MiB binary limit). */
const MAX_UPLOAD_JSON_CHARS = 15 * 1024 * 1024

/** Raw binary import upload cap (ZIP / folder bundle / Markdown). */
const MAX_IMPORT_UPLOAD_BYTES = 128 * 1024 * 1024

/** Raw binary backup archive upload cap (SQLite + assets ZIP). */
const MAX_BACKUP_UPLOAD_BYTES = 256 * 1024 * 1024

/**
 * Build a JSON response with `no-store` cache header.
 * @param {object} value
 * @param {number} [status]
 * @returns {Response}
 */
export function json(value, status = 200) {
  return Response.json(value, { status, headers: { 'cache-control': 'no-store' } })
}

/**
 * Map a service result envelope into an HTTP Response.
 * @param {{ ok: true, value: any } | { ok: false, error: { code: string, message: string } }} result
 * @returns {Response}
 */
function fromResult(result) {
  if (result.ok) return json(result, 200)
  const code = result.error?.code
  let status = 400
  if (code === 'not-found') status = 404
  else if (code === 'cycle-detected' || code === 'conflict' || code === 'page-locked' || code === 'dialog-busy') status = 409
  else if (code === 'asset-too-large') status = 413
  else if (code === 'unsupported-mime') status = 415
  else if (code === 'dialog-unavailable') status = 501
  else if (code === 'dsh-unavailable') status = 503
  return json(result, status)
}

/**
 * Read a JSON object body safely.
 * @param {Request} request
 * @param {number} [maxChars]
 */
async function readJsonBody(request, maxChars = MAX_JSON_CHARS) {
  let text
  try {
    text = await request.text()
  } catch {
    return { ok: false, response: json({ ok: false, error: { code: 'bad-body', message: 'request body is not readable' } }, 400) }
  }
  if (text.length > maxChars) {
    return { ok: false, response: json({ ok: false, error: { code: 'body-too-large', message: 'request body too large' } }, 413) }
  }
  if (text.trim() === '') return { ok: true, body: {} }
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    return { ok: false, response: json({ ok: false, error: { code: 'bad-json', message: 'body is not valid JSON' } }, 400) }
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, response: json({ ok: false, error: { code: 'bad-json', message: 'body must be a JSON object' } }, 400) }
  }
  return { ok: true, body: parsed }
}

/**
 * Build a cached reader for `lib/editor-chunk.js` that computes its SHA-256 hash
 * and caches a pre-compressed gzip Buffer.
 * @param {string} chunkPath
 * @param {string} version
 */
export function createChunkReader(chunkPath, version = '0.3.3') {
  let cachedMtime = -1
  let cachedSize = -1
  let cachedHash = 'missing'
  let cachedBody = null
  let cachedGzip = null

  const refresh = () => {
    if (!existsSync(chunkPath)) {
      cachedBody = null
      cachedGzip = null
      cachedHash = 'missing'
      cachedMtime = -1
      cachedSize = -1
      return null
    }
    const stat = statSync(chunkPath)
    if (stat.mtimeMs !== cachedMtime || stat.size !== cachedSize || cachedBody === null) {
      const buf = readFileSync(chunkPath)
      cachedBody = buf.toString('utf8')
      cachedGzip = gzipSync(buf, { level: 6 })
      cachedHash = createHash('sha256').update(buf).digest('hex').slice(0, 12)
      cachedMtime = stat.mtimeMs
      cachedSize = stat.size
    }
    return cachedBody
  }

  return {
    getInfo() {
      refresh()
      return { version, hash: cachedHash }
    },
    read() {
      return refresh()
    },
    readWithMeta() {
      const code = refresh()
      if (code === null) return null
      return { code, gzip: cachedGzip, hash: cachedHash }
    },
  }
}

/**
 * Parse a single HTTP `Range: bytes=start-end` header against `totalSize`.
 * @param {string | null} rangeHeader
 * @param {number} totalSize
 * @returns {{ start: number, end: number } | 'unsatisfiable' | null}
 */
function parseByteRange(rangeHeader, totalSize) {
  if (!rangeHeader || !rangeHeader.startsWith('bytes=')) return null
  const spec = rangeHeader.slice(6).split(',')[0].trim()
  const match = /^(\d*)-(\d*)$/.exec(spec)
  if (!match || (match[1] === '' && match[2] === '')) return null
  let start
  let end
  if (match[1] === '') {
    const suffixLen = Number(match[2])
    if (!Number.isFinite(suffixLen) || suffixLen <= 0 || totalSize <= 0) return 'unsatisfiable'
    start = Math.max(0, totalSize - suffixLen)
    end = totalSize - 1
  } else {
    start = Number(match[1])
    end = match[2] === '' ? totalSize - 1 : Number(match[2])
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= totalSize || end < start) {
      return 'unsatisfiable'
    }
    end = Math.min(end, totalSize - 1)
  }
  return { start, end }
}

/**
 * Serve a file stream with optional `Range` (206 Partial Content) support.
 * @param {string} filePath
 * @param {number} size
 * @param {Headers} headers
 * @param {Request} request
 */
function serveFileResponse(filePath, size, headers, request) {
  headers.set('accept-ranges', 'bytes')
  const range = parseByteRange(request.headers.get('range'), size)
  if (range === 'unsatisfiable') {
    headers.set('content-range', `bytes */${size}`)
    return new Response(null, { status: 416, headers })
  }
  if (range) {
    headers.set('content-range', `bytes ${range.start}-${range.end}/${size}`)
    headers.set('content-length', String(range.end - range.start + 1))
    const stream = Readable.toWeb(createReadStream(filePath, { start: range.start, end: range.end }))
    return new Response(/** @type {ReadableStream} */ (stream), { status: 206, headers })
  }
  headers.set('content-length', String(size))
  const stream = Readable.toWeb(createReadStream(filePath))
  return new Response(/** @type {ReadableStream} */ (stream), { status: 200, headers })
}

/**
 * Create route definitions for all `/api/dsh-my-notion/*` endpoints.
 *
 * @param {object} options
 * @param {ReturnType<import('./service.js').createNotionService>} options.service
 * @param {ReturnType<typeof createChunkReader>} options.chunkReader
 * @returns {{ path: string, methods: string[], requestBody?: string, fetch: (request: Request) => Promise<Response> }[]}
 */
export function createRouteDefs({ service, chunkReader }) {
  const postJson = (path, handler) => ({
    path,
    methods: ['POST'],
    requestBody: 'buffered',
    fetch: async (request) => {
      const read = await readJsonBody(request)
      if (!read.ok) return read.response
      try {
        return fromResult(await handler(read.body, request.signal))
      } catch (error) {
        return json({ ok: false, error: { code: 'internal-error', message: error instanceof Error ? error.message : String(error) } }, 500)
      }
    },
  })

  return [
    postJson(ROUTES.bootstrap, () => service.bootstrap()),
    postJson(ROUTES.spacesCreate, body => service.createSpace(body)),
    postJson(ROUTES.spacesUpdate, body => service.updateSpace(body)),
    postJson(ROUTES.spacesDelete, body => service.deleteSpace(body)),
    postJson(ROUTES.spacesEnsureWorkspace, body => service.ensureWorkspaceSpace(body)),
    postJson(ROUTES.pagesGet, body => service.getPage(body)),
    postJson(ROUTES.pagesCreate, body => service.createPage(body)),
    postJson(ROUTES.pagesSave, body => service.savePage(body)),
    postJson(ROUTES.pagesMove, body => service.movePage(body)),
    postJson(ROUTES.pagesTrash, body => service.trashPage(body)),
    postJson(ROUTES.pagesRestore, body => service.restorePage(body)),
    postJson(ROUTES.pagesPurge, body => service.purgePage(body)),
    postJson(ROUTES.pagesTrashList, () => service.listTrash()),
    postJson(ROUTES.pagesTrashEmpty, () => service.emptyTrash()),
    postJson(ROUTES.pagesMarkdown, body => service.exportPageMarkdown(body)),
    postJson(ROUTES.pagesRevisionsList, body => service.listPageRevisions(body)),
    postJson(ROUTES.pagesRevisionsGet, body => service.getPageRevision(body)),
    postJson(ROUTES.pagesRevisionsCreate, body => service.createPageRevision(body)),
    postJson(ROUTES.pagesRevisionsRestore, body => service.restorePageRevision(body)),
    postJson(ROUTES.templatesList, body => service.listTemplates(body)),
    postJson(ROUTES.templatesCreate, body => service.createTemplate(body)),
    postJson(ROUTES.templatesDelete, body => service.deleteTemplate(body)),
    postJson(ROUTES.templatesApply, body => service.applyTemplate(body)),
    postJson(ROUTES.graph, body => service.getGraph(body)),
    postJson(ROUTES.search, body => service.search(body.query, { spaceId: body.spaceId, limit: body.limit })),
    postJson(ROUTES.databasesList, body => service.listDatabases(body)),
    postJson(ROUTES.databasesCreate, body => service.createDatabase(body)),
    postJson(ROUTES.databasesGet, body => service.getDatabase(body)),
    postJson(ROUTES.databasesUpdate, body => service.updateDatabase(body)),
    postJson(ROUTES.databasesDelete, body => service.deleteDatabase(body)),
    postJson(ROUTES.databasesViewsCreate, body => service.createDatabaseView(body)),
    postJson(ROUTES.databasesViewsUpdate, body => service.updateDatabaseView(body)),
    postJson(ROUTES.databasesViewsDelete, body => service.deleteDatabaseView(body)),
    postJson(ROUTES.databasesRowsCreate, body => service.createDatabaseRow(body)),
    postJson(ROUTES.databasesRowsUpdateProps, body => service.updateDatabaseRowProps(body)),
    postJson(ROUTES.databasesRowsReorder, body => service.reorderDatabaseRow(body)),
    postJson(ROUTES.portabilityExport, body => service.exportToFolder(body)),
    postJson(ROUTES.portabilityMirror, body => service.syncMirror(body)),
    postJson(ROUTES.portabilityImport, body => service.importMarkdownFolder(body)),
    postJson(ROUTES.portabilityBackup, body => service.createBackup(body)),
    postJson(ROUTES.portabilityBackupList, body => service.listBackups(body)),
    postJson(ROUTES.portabilityBackupInspect, body => service.inspectBackup(body)),
    postJson(ROUTES.portabilityBackupRestore, body => service.restoreBackup(body)),
    postJson(ROUTES.fsListDirs, body => service.listDirectories(body)),
    postJson(ROUTES.fsMkdir, body => service.createDirectory(body)),
    postJson(ROUTES.fsNativeDialog, (body, signal) => service.showNativeDialog(body, signal)),
    postJson(ROUTES.aiStatus, (_body, signal) => service.getAiStatus(signal)),
    postJson(ROUTES.aiAutofill, (body, signal) => service.runAiAutofill(body, signal)),
    postJson(ROUTES.localCreateFolder, body => service.createLocalFolder(body)),
    postJson(ROUTES.localStat, body => service.statLocalPage(body)),
    postJson(ROUTES.localRescan, body => service.rescanLocalSpace(body)),

    // Binary ZIP download for Markdown/DB export (used by showSaveFilePicker / Blob fallback).
    {
      path: ROUTES.portabilityExportDownload,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        const read = await readJsonBody(request)
        if (!read.ok) return read.response
        try {
          const res = service.exportZipBuffer(read.body)
          if (!res.ok) return fromResult(res)
          const headers = new Headers({
            'content-type': 'application/zip',
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
            'content-disposition': `attachment; filename="export.zip"; filename*=UTF-8''${encodeURIComponent(res.value.filename)}`,
            'x-mn-filename': encodeURIComponent(res.value.filename),
            'x-mn-pages': String(res.value.pagesExported),
            'x-mn-databases': String(res.value.databasesExported),
            'x-mn-assets': String(res.value.assetsCopied),
            'x-mn-files': String(res.value.filesWritten),
          })
          return new Response(res.value.buffer, { status: 200, headers })
        } catch (error) {
          return json({ ok: false, error: { code: 'internal-error', message: error instanceof Error ? error.message : String(error) } }, 500)
        }
      },
    },

    // Binary ZIP download for full SQLite + assets backup archive.
    {
      path: ROUTES.portabilityBackupDownload,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async () => {
        try {
          const res = service.createBackupArchiveBuffer()
          if (!res.ok) return fromResult(res)
          const headers = new Headers({
            'content-type': 'application/zip',
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
            'content-disposition': `attachment; filename="backup.zip"; filename*=UTF-8''${encodeURIComponent(res.value.filename)}`,
            'x-mn-filename': encodeURIComponent(res.value.filename),
            'x-mn-spaces': String(res.value.manifest.spaceCount ?? 0),
            'x-mn-pages': String(res.value.manifest.pageCount ?? 0),
            'x-mn-assets': String(res.value.manifest.assetCount ?? 0),
          })
          return new Response(res.value.buffer, { status: 200, headers })
        } catch (error) {
          return json({ ok: false, error: { code: 'internal-error', message: error instanceof Error ? error.message : String(error) } }, 500)
        }
      },
    },

    // Binary ZIP upload to verify a backup archive before restoring.
    {
      path: ROUTES.portabilityBackupUploadInspect,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        try {
          const url = new URL(request.url, 'http://localhost')
          const filename = url.searchParams.get('filename') || 'backup.zip'
          const buffer = Buffer.from(await request.arrayBuffer())
          if (buffer.length === 0) {
            return fromResult({ ok: false, error: { code: 'bad-request', message: 'backup payload is empty' } })
          }
          if (buffer.length > MAX_BACKUP_UPLOAD_BYTES) {
            return fromResult({ ok: false, error: { code: 'asset-too-large', message: 'backup payload exceeds 256 MiB limit' } })
          }
          return fromResult(service.inspectBackupArchive({ buffer, filename }))
        } catch (error) {
          return json({ ok: false, error: { code: 'internal-error', message: error instanceof Error ? error.message : String(error) } }, 500)
        }
      },
    },

    // Binary ZIP upload to restore a verified backup archive into the live store.
    {
      path: ROUTES.portabilityBackupUploadRestore,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        try {
          const url = new URL(request.url, 'http://localhost')
          const filename = url.searchParams.get('filename') || 'backup.zip'
          const buffer = Buffer.from(await request.arrayBuffer())
          if (buffer.length === 0) {
            return fromResult({ ok: false, error: { code: 'bad-request', message: 'backup payload is empty' } })
          }
          if (buffer.length > MAX_BACKUP_UPLOAD_BYTES) {
            return fromResult({ ok: false, error: { code: 'asset-too-large', message: 'backup payload exceeds 256 MiB limit' } })
          }
          return fromResult(service.restoreBackupArchive({ buffer, filename }))
        } catch (error) {
          return json({ ok: false, error: { code: 'internal-error', message: error instanceof Error ? error.message : String(error) } }, 500)
        }
      },
    },

    // Server-Sent Events stream for in-editor `/ai` & selection actions.
    {
      path: ROUTES.aiStream,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        const read = await readJsonBody(request)
        if (!read.ok) return read.response
        const init = await service.streamAi(read.body, request.signal)
        if (!init.ok) return fromResult(init)

        const encoder = new TextEncoder()
        const stream = init.value.stream
        const body = new ReadableStream({
          async start(controller) {
            const send = (payload) => {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`))
            }
            try {
              for await (const event of stream) {
                if (request.signal?.aborted) break
                send(event)
              }
            } catch (error) {
              if (!request.signal?.aborted) {
                const code = (error && typeof error === 'object' && 'code' in error && typeof error.code === 'string')
                  ? error.code
                  : 'ai-failed'
                const message = error instanceof Error ? error.message : String(error)
                send({ type: 'error', code, message })
              }
            } finally {
              try {
                controller.close()
              } catch {
                // Already closed or cancelled.
              }
            }
          },
          async cancel() {
            if (typeof stream?.return === 'function') {
              try { await stream.return() } catch { /* ignore */ }
            }
          },
        })

        return new Response(body, {
          status: 200,
          headers: {
            'content-type': 'text/event-stream; charset=utf-8',
            'cache-control': 'no-store',
            'x-content-type-options': 'nosniff',
          },
        })
      },
    },

    // Accepts raw binary `.md`, `.zip`, or client-packed folder bundle ZIP.
    {
      path: ROUTES.portabilityImportUpload,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        try {
          const url = new URL(request.url, 'http://localhost')
          const spaceId = url.searchParams.get('spaceId') || ''
          const parentId = url.searchParams.get('parentId') || null
          const filename = url.searchParams.get('filename') || ''
          const kind = url.searchParams.get('kind') || ''
          const buffer = Buffer.from(await request.arrayBuffer())
          if (buffer.length === 0) {
            return fromResult({ ok: false, error: { code: 'bad-request', message: 'import payload is empty' } })
          }
          if (buffer.length > MAX_IMPORT_UPLOAD_BYTES) {
            return fromResult({ ok: false, error: { code: 'asset-too-large', message: 'import payload exceeds 128 MiB limit' } })
          }
          return fromResult(service.importMarkdownUpload({ spaceId, parentId, filename, kind, buffer }))
        } catch (error) {
          return json({ ok: false, error: { code: 'internal-error', message: error instanceof Error ? error.message : String(error) } }, 500)
        }
      },
    },

    // Accepts JSON `{ base64, mimeType, filename }` OR raw binary image with `content-type`.
    {
      path: ROUTES.upload,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        const contentType = normalizeMime(request.headers.get('content-type') || '')
        if (contentType === 'application/json') {
          const read = await readJsonBody(request, MAX_UPLOAD_JSON_CHARS)
          if (!read.ok) return read.response
          let rawBase64 = typeof read.body.base64 === 'string' ? read.body.base64.trim() : ''
          let mimeType = typeof read.body.mimeType === 'string' ? read.body.mimeType : ''
          const dataUrlMatch = /^data:([^;,]+);base64,(.*)$/s.exec(rawBase64)
          if (dataUrlMatch) {
            if (!mimeType) mimeType = dataUrlMatch[1]
            rawBase64 = dataUrlMatch[2]
          }
          if (!rawBase64) {
            return fromResult({ ok: false, error: { code: 'bad-request', message: 'base64 image payload is required' } })
          }
          const bytes = Buffer.from(rawBase64, 'base64')
          return fromResult(service.saveAsset(bytes, mimeType, read.body.filename))
        }

        // Raw binary image upload.
        const buf = Buffer.from(await request.arrayBuffer())
        if (buf.length > MAX_ASSET_BYTES) {
          return fromResult({ ok: false, error: { code: 'asset-too-large', message: `image exceeds ${MAX_ASSET_BYTES} bytes` } })
        }
        const filename = request.headers.get('x-filename') || ''
        return fromResult(service.saveAsset(buf, contentType, filename))
      },
    },

    // Accepts JSON `{ base64, mimeType, filename }` OR raw binary file (PDF/docs/media/images up to 25 MiB).
    {
      path: ROUTES.uploadFile,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        const contentType = normalizeMime(request.headers.get('content-type') || '')
        if (contentType === 'application/json') {
          const read = await readJsonBody(request, 36 * 1024 * 1024)
          if (!read.ok) return read.response
          let rawBase64 = typeof read.body.base64 === 'string' ? read.body.base64.trim() : ''
          let mimeType = typeof read.body.mimeType === 'string' ? read.body.mimeType : ''
          const dataUrlMatch = /^data:([^;,]+);base64,(.*)$/s.exec(rawBase64)
          if (dataUrlMatch) {
            if (!mimeType) mimeType = dataUrlMatch[1]
            rawBase64 = dataUrlMatch[2]
          }
          if (!rawBase64) {
            return fromResult({ ok: false, error: { code: 'bad-request', message: 'base64 file payload is required' } })
          }
          const bytes = Buffer.from(rawBase64, 'base64')
          return fromResult(service.saveFileAsset(bytes, mimeType, read.body.filename))
        }
        const buf = Buffer.from(await request.arrayBuffer())
        if (buf.length > MAX_FILE_BYTES) {
          return fromResult({ ok: false, error: { code: 'asset-too-large', message: `file exceeds ${MAX_FILE_BYTES} bytes` } })
        }
        const url = new URL(request.url, 'http://localhost')
        const filename = url.searchParams.get('filename') || request.headers.get('x-filename') || ''
        const mimeType = url.searchParams.get('mimeType') || contentType
        return fromResult(service.saveFileAsset(buf, mimeType, filename))
      },
    },

    // Binary image/file GET with immutable cache, Range (206), streaming + nosniff.
    {
      path: ROUTES.asset,
      methods: ['GET'],
      fetch: async (request) => {
        const url = new URL(request.url, 'http://localhost')
        const id = url.searchParams.get('id') || ''
        if (typeof service.resolveAssetInfo === 'function') {
          const infoRes = service.resolveAssetInfo(id)
          if (!infoRes.ok) return fromResult(infoRes)
          const { assetId, mimeType, inline, targetPath, size } = infoRes.value
          const disposition = inline ? 'inline' : 'attachment'
          const headers = new Headers({
            'content-type': mimeType,
            'cache-control': 'private, max-age=31536000, immutable',
            'x-content-type-options': 'nosniff',
            'content-disposition': `${disposition}; filename="${assetId}"`,
          })
          if (mimeType === 'image/svg+xml') {
            headers.set('content-security-policy', "default-src 'none'; style-src 'unsafe-inline'")
          }
          return serveFileResponse(targetPath, size, headers, request)
        }
        const res = service.readAsset(id)
        if (!res.ok) return fromResult(res)
        const disposition = res.value.inline ? 'inline' : 'attachment'
        const headers = new Headers({
          'content-type': res.value.mimeType,
          'cache-control': 'private, max-age=31536000, immutable',
          'x-content-type-options': 'nosniff',
          'content-disposition': `${disposition}; filename="${res.value.assetId}"`,
        })
        if (res.value.mimeType === 'image/svg+xml') {
          headers.set('content-security-policy', "default-src 'none'; style-src 'unsafe-inline'")
        }
        return new Response(res.value.bytes, { status: 200, headers })
      },
    },

    // Binary upload directly into a mounted local Markdown space's `assets/` folder.
    {
      path: ROUTES.localUpload,
      methods: ['POST'],
      requestBody: 'buffered',
      fetch: async (request) => {
        try {
          const url = new URL(request.url, 'http://localhost')
          const spaceId = url.searchParams.get('spaceId') || ''
          const pageId = url.searchParams.get('pageId') || ''
          const filename = url.searchParams.get('filename') || request.headers.get('x-filename') || ''
          const mimeType = url.searchParams.get('mimeType') || normalizeMime(request.headers.get('content-type') || '')
          const buf = Buffer.from(await request.arrayBuffer())
          if (buf.length > MAX_FILE_BYTES) {
            return fromResult({ ok: false, error: { code: 'asset-too-large', message: `file exceeds ${MAX_FILE_BYTES} bytes` } })
          }
          return fromResult(service.saveLocalAsset({ spaceId, pageId, bytes: buf, mimeType, filename }))
        } catch (error) {
          return json({ ok: false, error: { code: 'internal-error', message: error instanceof Error ? error.message : String(error) } }, 500)
        }
      },
    },

    // Binary GET for relative assets inside a mounted local Markdown space (ETag/304 + Range + streaming).
    {
      path: ROUTES.localAsset,
      methods: ['GET'],
      fetch: async (request) => {
        const url = new URL(request.url, 'http://localhost')
        const spaceId = url.searchParams.get('spaceId') || ''
        const assetPath = url.searchParams.get('path') || ''
        if (typeof service.resolveLocalAssetInfo === 'function') {
          const infoRes = service.resolveLocalAssetInfo({ spaceId, path: assetPath })
          if (!infoRes.ok) return fromResult(infoRes)
          const { absPath, size, mtimeMs, mimeType, inline, filename } = infoRes.value
          const etag = `W/"${size}-${Math.round(mtimeMs)}"`
          const disposition = inline ? 'inline' : 'attachment'
          const safeName = String(filename || 'asset').replace(/["\r\n\\]/g, '_')
          const headers = new Headers({
            'content-type': mimeType,
            'cache-control': 'private, no-cache',
            etag,
            'x-content-type-options': 'nosniff',
            'content-disposition': `${disposition}; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(filename || 'asset')}`,
          })
          if (normalizeMime(mimeType) === 'image/svg+xml') {
            headers.set('content-security-policy', "default-src 'none'; style-src 'unsafe-inline'")
          }
          if (request.headers.get('if-none-match') === etag) {
            return new Response(null, { status: 304, headers })
          }
          return serveFileResponse(absPath, size, headers, request)
        }
        const res = service.readLocalAsset({ spaceId, path: assetPath })
        if (!res.ok) return fromResult(res)
        const disposition = res.value.inline ? 'inline' : 'attachment'
        const safeName = String(res.value.filename || 'asset').replace(/["\r\n\\]/g, '_')
        const headers = new Headers({
          'content-type': res.value.mimeType,
          'cache-control': 'private, no-cache',
          'x-content-type-options': 'nosniff',
          'content-disposition': `${disposition}; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(res.value.filename || 'asset')}`,
        })
        if (normalizeMime(res.value.mimeType) === 'image/svg+xml') {
          headers.set('content-security-policy', "default-src 'none'; style-src 'unsafe-inline'")
        }
        return new Response(res.value.bytes, { status: 200, headers })
      },
    },

    // Lazy-loaded editor chunk: ETag/304, gzip when accepted, immutable ONLY when ?v=<matchingHash>, else no-store.
    {
      path: ROUTES.editorChunk,
      methods: ['GET'],
      fetch: async (request) => {
        const meta = typeof chunkReader.readWithMeta === 'function'
          ? chunkReader.readWithMeta()
          : (() => {
              const code = chunkReader.read()
              return code === null ? null : { code, gzip: null, hash: chunkReader.getInfo().hash }
            })()
        if (meta === null) {
          return new Response('// dsh-my-notion editor chunk not built\n', {
            status: 404,
            headers: {
              'content-type': 'application/javascript; charset=utf-8',
              'cache-control': 'no-store',
            },
          })
        }
        const url = new URL(request.url, 'http://localhost')
        const versionParam = url.searchParams.get('v')
        const isImmutable = Boolean(versionParam && versionParam === meta.hash)
        const etag = `"${meta.hash}"`
        const cacheControl = isImmutable
          ? 'private, max-age=31536000, immutable'
          : 'no-store'
        const headers = new Headers({
          'content-type': 'application/javascript; charset=utf-8',
          'cache-control': cacheControl,
          etag,
          vary: 'accept-encoding',
          'x-content-type-options': 'nosniff',
        })
        if (request.headers.get('if-none-match') === etag) {
          return new Response(null, { status: 304, headers })
        }
        const acceptEncoding = request.headers.get('accept-encoding') || ''
        if (meta.gzip && /\bgzip\b/i.test(acceptEncoding)) {
          headers.set('content-encoding', 'gzip')
          headers.set('content-length', String(meta.gzip.length))
          return new Response(meta.gzip, { status: 200, headers })
        }
        return new Response(meta.code, { status: 200, headers })
      },
    },
  ]
}
