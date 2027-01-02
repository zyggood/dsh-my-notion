/**
 * Filesystem export planning and one-way local mirror synchronization.
 *
 * The exporter deliberately keeps all planning in memory first. `exportToFolder`
 * materializes that plan, while `syncMirror` diffs it against a manifest that
 * lists only files written by My Notion.
 *
 * @module dsh-my-notion/lib/export-mirror
 */

import { createHash } from 'node:crypto'
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmdirSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'

import { docToMarkdown } from './content.js'
import { createZipBuffer } from './zip.js'

const MIRROR_MANIFEST_NAME = '.my-notion-mirror.json'
const ASSET_DIR_NAME = 'assets'
const ASSET_URL_RE = /\/api\/dsh-my-notion\/asset\/?\?[^\s)"'<>`]+/g
const RESERVED_WINDOWS_NAMES = new Set([
  'CON', 'PRN', 'AUX', 'NUL',
  'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
  'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9',
])

function failure(code, message) {
  return { ok: false, error: { code, message } }
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex')
}

function comparePageMeta(a, b) {
  const orderA = Number.isFinite(Number(a?.sortOrder)) ? Number(a.sortOrder) : 0
  const orderB = Number.isFinite(Number(b?.sortOrder)) ? Number(b.sortOrder) : 0
  if (orderA !== orderB) return orderA - orderB
  const titleA = typeof a?.title === 'string' ? a.title : ''
  const titleB = typeof b?.title === 'string' ? b.title : ''
  const titleCompare = titleA.localeCompare(titleB)
  if (titleCompare !== 0) return titleCompare
  return String(a?.id ?? '').localeCompare(String(b?.id ?? ''))
}

function compareSpaces(a, b) {
  const orderA = Number.isFinite(Number(a?.sortOrder)) ? Number(a.sortOrder) : 0
  const orderB = Number.isFinite(Number(b?.sortOrder)) ? Number(b.sortOrder) : 0
  if (orderA !== orderB) return orderA - orderB
  const nameCompare = String(a?.name ?? '').localeCompare(String(b?.name ?? ''))
  if (nameCompare !== 0) return nameCompare
  return String(a?.id ?? '').localeCompare(String(b?.id ?? ''))
}

/**
 * Make a title safe for use as a single Windows/macOS/Linux path segment.
 *
 * @param {unknown} name
 * @returns {string}
 */
export function sanitizeSegment(name) {
  let value = typeof name === 'string' ? name : (name === null || name === undefined ? '' : String(name))
  value = value.replace(/[\u0000-\u001f<>:"/\\|?*]/g, '')
  value = value.replace(/[. ]+$/g, '')
  if (!value) return 'untitled'

  const firstDot = value.indexOf('.')
  const stem = (firstDot === -1 ? value : value.slice(0, firstDot)).trim().toUpperCase()
  if (RESERVED_WINDOWS_NAMES.has(stem)) {
    value = `_${value}`
  }
  return value
}

function yamlValue(value) {
  if (value === null || value === undefined) return 'null'
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  if (typeof value === 'boolean') return value ? 'true' : 'false'
  return JSON.stringify(String(value))
}

function isoTime(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    try {
      return new Date(value).toISOString()
    } catch {
      return String(value)
    }
  }
  return typeof value === 'string' ? value : ''
}

function buildFrontmatter(meta, spaceName) {
  const lines = [
    '---',
    `id: ${yamlValue(meta.id)}`,
    `title: ${yamlValue(meta.title)}`,
    `icon: ${yamlValue(meta.icon ?? null)}`,
    `space: ${yamlValue(spaceName ?? '')}`,
    `createdAt: ${yamlValue(isoTime(meta.createdAt))}`,
    `updatedAt: ${yamlValue(isoTime(meta.updatedAt))}`,
    '---',
  ]
  return `${lines.join('\n')}\n`
}

function allocateSegment(title, taken) {
  const base = sanitizeSegment(title)
  let candidate = base
  let suffix = 2
  while (taken.has(candidate.toLocaleLowerCase())) {
    candidate = `${base} (${suffix})`
    suffix += 1
  }
  taken.add(candidate.toLocaleLowerCase())
  return candidate
}

function safeAssetFilename(assetId) {
  if (typeof assetId !== 'string') return null
  const decoded = assetId.trim()
  if (!decoded || decoded.length > 240) return null
  if (decoded.includes('/') || decoded.includes('\\')) return null
  const leaf = decoded
  if (!leaf || leaf === '.' || leaf === '..') return null
  if (!/^[A-Za-z0-9._-]+$/.test(leaf)) return null
  if (leaf === MIRROR_MANIFEST_NAME) return null
  return leaf
}

function extractAssetId(url) {
  const queryIndex = url.indexOf('?')
  if (queryIndex === -1) return null
  try {
    const params = new URLSearchParams(url.slice(queryIndex + 1).replace(/&amp;/g, '&'))
    const id = params.get('id')
    return id && id.trim() ? id.trim() : null
  } catch {
    return null
  }
}

function readAssetBytes(store, filename, sourceId) {
  if (typeof store?.readAsset === 'function') {
    const result = store.readAsset(filename)
    if (result?.ok) return Buffer.from(result.value.bytes)
    if (sourceId !== filename) {
      const bySource = store.readAsset(sourceId)
      if (bySource?.ok) return Buffer.from(bySource.value.bytes)
    }
  }

  if (typeof store?.assetsDir === 'string') {
    const assetsRoot = path.resolve(store.assetsDir)
    const candidate = path.resolve(assetsRoot, filename)
    const relative = path.relative(assetsRoot, candidate)
    if (relative && !relative.startsWith('..') && !path.isAbsolute(relative)) {
      try {
        if (statSync(candidate).isFile()) return readFileSync(candidate)
      } catch {
        return null
      }
    }
  }
  return null
}

function rewriteAssetLinks(markdown, markdownRelPath, store, includeAssets, assets) {
  return markdown.replace(ASSET_URL_RE, (url) => {
    const id = extractAssetId(url)
    if (!id) return url
    const filename = safeAssetFilename(id)
    if (!filename) return url

    if (includeAssets && !assets.has(filename)) {
      const bytes = readAssetBytes(store, filename, id)
      if (bytes) {
        assets.set(filename, {
          filename,
          relPath: `${ASSET_DIR_NAME}/${filename}`,
          bytes,
        })
      }
    }

    const assetRel = `${ASSET_DIR_NAME}/${filename}`
    return path.posix.relative(path.posix.dirname(markdownRelPath), assetRel)
  })
}

function buildOptionLabelMap(property) {
  const map = new Map()
  if (Array.isArray(property?.options)) {
    for (const item of property.options) {
      if (item && item.id !== undefined && item.label !== undefined) {
        map.set(item.id, String(item.label))
      }
    }
  }
  return map
}

function formatDatabaseCell(value, property, relationTargets, optionMap) {
  if (value === null || value === undefined) return ''
  if (property?.type === 'created_time' || property?.type === 'updated_time') {
    const date = new Date(Number(value))
    return Number.isNaN(date.getTime()) ? String(value) : date.toISOString()
  }
  if (property?.type === 'checkbox') return value ? 'true' : 'false'
  if (property?.type === 'select' || property?.type === 'status') {
    const map = optionMap ?? buildOptionLabelMap(property)
    return map.has(value) ? map.get(value) : String(value)
  }
  if (property?.type === 'multi_select' || property?.type === 'relation') {
    const values = Array.isArray(value) ? value : [value]
    const map = property?.type === 'multi_select' ? (optionMap ?? buildOptionLabelMap(property)) : null
    const labels = values.map((entry) => {
      if (property?.type === 'relation') {
        return relationTargets?.[entry]?.title ?? String(entry)
      }
      return map?.has(entry) ? map.get(entry) : String(entry)
    })
    return labels.join(', ')
  }
  if (Array.isArray(value)) return value.map(String).join(', ')
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value)
    } catch {
      return String(value)
    }
  }
  return String(value)
}

function csvField(value) {
  const text = value === null || value === undefined ? '' : String(value)
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

function buildCsv(store, database) {
  const properties = Array.isArray(database.properties)
    ? [...database.properties].sort((a, b) => {
      const orderA = Number.isFinite(Number(a?.sortOrder)) ? Number(a.sortOrder) : 0
      const orderB = Number.isFinite(Number(b?.sortOrder)) ? Number(b.sortOrder) : 0
      if (orderA !== orderB) return orderA - orderB
      return String(a?.name ?? a?.id ?? '').localeCompare(String(b?.name ?? b?.id ?? ''))
    })
    : []
  const columns = properties.length > 0
    ? properties
    : [{ id: '__title', name: 'Title', type: 'title', sortOrder: 0 }]

  const rows = []
  const relationTargets = {}
  let offset = 0
  let guard = 0
  while (guard < 10000) {
    const result = store.queryDatabase({
      databaseId: database.id,
      offset,
      limit: 500,
    })
    if (!result?.ok) break
    const page = result.value
    for (const row of page.rows ?? []) {
      rows.push(row)
    }
    if (page.relationTargets && typeof page.relationTargets === 'object') {
      Object.assign(relationTargets, page.relationTargets)
    }
    if (!page.hasMore || !Array.isArray(page.rows) || page.rows.length === 0) break
    offset += page.rows.length
    guard += 1
  }

  const optionMaps = new Map()
  for (const column of columns) {
    if (column.type === 'select' || column.type === 'status' || column.type === 'multi_select') {
      optionMaps.set(column.id, buildOptionLabelMap(column))
    }
  }

  const header = columns.map(column => csvField(column.name ?? column.id ?? '')).join(',')
  const records = rows.map((row) => columns.map((column) => {
    let value
    if (column.type === 'title') value = row.title
    else value = row.properties?.[column.id]
    return csvField(formatDatabaseCell(value, column, relationTargets, optionMaps.get(column.id)))
  }).join(','))

  return `${[header, ...records].join('\r\n')}\r\n`
}

function collectScopePages(store, scope, pageId, spaceId) {
  const spaces = store.listSpaces()
  const spacesById = new Map(spaces.map(space => [space.id, space]))
  const allPages = store.listPagesMeta({
    includeTrashed: true,
    includeRows: false,
    includeInlineDatabases: true,
  })
  const activePages = allPages.filter(page => !page?.isTrashed && !page?.archived && !page?.isArchived)
  const activeById = new Map(activePages.map(page => [page.id, page]))

  if (scope === 'page') {
    const selected = activeById.get(pageId) ?? store.getPageMeta(pageId)
    if (!selected) return failure('page-not-found', `page not found: ${pageId}`)
    if (selected.isTrashed || selected.archived || selected.isArchived) {
      return failure('page-trashed', 'trashed or archived pages cannot be exported')
    }
    if (!spacesById.has(selected.spaceId)) {
      return failure('space-not-found', `space not found: ${selected.spaceId}`)
    }

    const selectedIds = new Set([selected.id])
    let changed = true
    while (changed) {
      changed = false
      for (const page of activePages) {
        if (selectedIds.has(page.id)) continue
        if (page.parentId && selectedIds.has(page.parentId) && page.spaceId === selected.spaceId) {
          selectedIds.add(page.id)
          changed = true
        }
      }
    }
    return {
      ok: true,
      value: {
        spaces,
        spacesById,
        pages: activePages.filter(page => selectedIds.has(page.id)),
        roots: [selected],
        rootParentId: null,
      },
    }
  }

  if (scope === 'space') {
    const space = spacesById.get(spaceId)
    if (!space) return failure('space-not-found', `space not found: ${spaceId}`)
    const pages = activePages.filter(page => page.spaceId === spaceId)
    const pageIds = new Set(pages.map(page => page.id))
    return {
      ok: true,
      value: {
        spaces,
        spacesById,
        pages,
        roots: pages.filter(page => !page.parentId || !pageIds.has(page.parentId)).sort(comparePageMeta),
        rootParentId: null,
      },
    }
  }

  return {
    ok: true,
    value: {
      spaces,
      spacesById,
      pages: activePages,
      roots: [],
      rootParentId: null,
    },
  }
}

function buildExportPlan(store, options) {
  const scope = options?.scope
  if (scope !== 'page' && scope !== 'space' && scope !== 'all') {
    return failure('invalid-scope', "scope must be 'page', 'space', or 'all'")
  }
  const pageId = typeof options.pageId === 'string' ? options.pageId.trim() : ''
  const spaceId = typeof options.spaceId === 'string' ? options.spaceId.trim() : ''
  if (scope === 'page' && !pageId) {
    return failure('missing-page-id', 'pageId is required when scope is page')
  }
  if (scope === 'space' && !spaceId) {
    return failure('missing-space-id', 'spaceId is required when scope is space')
  }

  const collected = collectScopePages(store, scope, pageId, spaceId)
  if (!collected.ok) return collected
  const { spaces, spacesById, pages } = collected.value
  const includeAssets = options?.includeAssets !== false

  const pagesById = new Map(pages.map(page => [page.id, page]))
  const childrenByParent = new Map()
  for (const page of pages) {
    const key = page.parentId ?? '__root__'
    const list = childrenByParent.get(key) ?? []
    list.push(page)
    childrenByParent.set(key, list)
  }
  for (const list of childrenByParent.values()) list.sort(comparePageMeta)

  const stemById = new Map()
  const assignSiblingStems = (siblings, reserved = []) => {
    const taken = new Set(reserved.map(item => String(item).toLocaleLowerCase()))
    for (const sibling of [...siblings].sort(comparePageMeta)) {
      stemById.set(sibling.id, allocateSegment(sibling.title, taken))
    }
  }
  const assignTreeStems = (siblings) => {
    assignSiblingStems(siblings)
    for (const sibling of siblings) {
      const children = childrenByParent.get(sibling.id) ?? []
      if (children.length > 0) assignTreeStems(children)
    }
  }

  const databasesByPage = new Map()
  if (typeof store.listDatabases === 'function') {
    for (const summary of store.listDatabases()) {
      if (summary?.pageId && pagesById.has(summary.pageId)) {
        const database = typeof store.getDatabase === 'function'
          ? (store.getDatabase(summary.id) ?? summary)
          : summary
        databasesByPage.set(summary.pageId, database)
      }
    }
  }

  /** @type {Map<string, { data: Buffer, kind: string }>} */
  const files = new Map()
  /** @type {Map<string, { filename: string, relPath: string, bytes: Buffer }>} */
  const assets = new Map()
  const pageRecords = []
  let databasesExported = 0

  const addPage = (page, parentFolder) => {
    const stem = stemById.get(page.id) ?? sanitizeSegment(page.title)
    const pageFolder = parentFolder ? path.posix.join(parentFolder, stem) : stem
    const markdownRel = `${pageFolder}.md`
    const full = store.getPageRaw(page.id)
    if (!full) return

    const body = rewriteAssetLinks(
      docToMarkdown(full.contentJson),
      markdownRel,
      store,
      includeAssets,
      assets,
    )
    const space = spacesById.get(page.spaceId)
    const markdown = `${buildFrontmatter(page, space?.name ?? '')}\n${body}`
    const data = Buffer.from(markdown, 'utf8')
    files.set(markdownRel, { data, kind: 'page' })
    pageRecords.push({ page, markdownRel })

    const database = databasesByPage.get(page.id)
      ?? (page.kind === 'database' && page.databaseId ? store.getDatabase(page.databaseId) : null)
    if (database) {
      const csvRel = `${pageFolder}.csv`
      files.set(csvRel, {
        data: Buffer.from(buildCsv(store, database), 'utf8'),
        kind: 'database',
      })
      databasesExported += 1
    }

    for (const child of childrenByParent.get(page.id) ?? []) {
      addPage(child, pageFolder)
    }
  }

  if (scope === 'all') {
    const takenSpaceNames = new Set([ASSET_DIR_NAME])
    for (const space of [...spaces].sort(compareSpaces)) {
      const spacePages = pages.filter(page => page.spaceId === space.id)
      if (spacePages.length === 0) continue
      const spaceStem = allocateSegment(space.name, takenSpaceNames)
      const spacePageIds = new Set(spacePages.map(page => page.id))
      const roots = spacePages
        .filter(page => !page.parentId || !spacePageIds.has(page.parentId))
        .sort(comparePageMeta)
      assignTreeStems(roots)
      for (const root of roots) addPage(root, spaceStem)
    }
  } else {
    const roots = collected.value.roots
    assignSiblingStems(roots, [ASSET_DIR_NAME])
    for (const root of roots) {
      const children = childrenByParent.get(root.id) ?? []
      if (children.length > 0) assignTreeStems(children)
    }
    for (const root of [...roots].sort(comparePageMeta)) addPage(root, '')
  }

  let assetsCopied = 0
  for (const asset of assets.values()) {
    files.set(asset.relPath, { data: asset.bytes, kind: 'asset' })
    assetsCopied += 1
  }

  let bundleName
  if (scope === 'page') {
    bundleName = sanitizeSegment(collected.value.roots[0]?.title ?? 'page')
  } else if (scope === 'space') {
    bundleName = sanitizeSegment(spacesById.get(spaceId)?.name ?? 'space')
  } else {
    bundleName = `my-notion-export-${new Date().toISOString().slice(0, 10)}`
  }

  return {
    ok: true,
    value: {
      bundleName,
      files,
      pageRecords,
      pagesExported: pageRecords.length,
      databasesExported,
      assetsCopied,
    },
  }
}

function planExport(store, options) {
  const target = validateTargetDirectory(options?.targetDir, { rejectSystem: true })
  if (!target.ok) return target
  const plan = buildExportPlan(store, options)
  if (!plan.ok) return plan
  return {
    ok: true,
    value: {
      targetDir: target.value,
      ...plan.value,
    },
  }
}

function normalizedForCheck(value) {
  return value.replace(/\\/g, '/').replace(/\/+$/g, '').toLocaleLowerCase()
}

function unsafeSystemRoots() {
  const roots = new Set([
    '/etc',
    '/usr',
    '/bin',
    '/sbin',
    '/lib',
    '/lib64',
    '/boot',
    '/dev',
    '/proc',
    '/sys',
    '/System',
    '/Library',
    '/Applications',
    '/root',
    '/private/etc',
    '/private/usr',
    '/private/bin',
    'c:/windows',
    'c:/program files',
    'c:/program files (x86)',
    'c:/programdata',
    'c:/system volume information',
    'c:/recovery',
  ])
  for (const envName of ['SystemRoot', 'WINDIR', 'ProgramFiles', 'ProgramFiles(x86)', 'ProgramData']) {
    const envValue = process.env[envName]
    if (typeof envValue === 'string' && envValue.trim()) {
      roots.add(normalizedForCheck(envValue.trim()))
    }
  }
  return [...roots].filter(Boolean)
}

function isUnsafeSystemPath(rawPath, resolvedPath) {
  const candidates = [normalizedForCheck(rawPath), normalizedForCheck(resolvedPath)]
  for (const root of unsafeSystemRoots()) {
    for (const candidate of candidates) {
      if (candidate === root || candidate.startsWith(`${root}/`)) return true
    }
  }
  return /^\/\/[?.]\//.test(normalizedForCheck(rawPath))
}

export function validateTargetDirectory(rawTargetDir, { rejectSystem = false } = {}) {
  if (typeof rawTargetDir !== 'string' || rawTargetDir.trim() === '') {
    return failure('invalid-target-dir', 'targetDir must be a non-empty path')
  }
  if (rawTargetDir.includes('\u0000')) {
    return failure('invalid-target-dir', 'targetDir contains an invalid character')
  }
  const raw = rawTargetDir.trim()
  const resolved = path.resolve(raw)
  const parsed = path.parse(resolved)
  const isRoot = resolved === parsed.root
    || /^[A-Za-z]:[\\/]*$/.test(raw)
    || /^[\\/]+$/.test(raw)
    || /^\\\\[^\\/]+\\[^\\/]+\\?$/.test(raw)
  if (isRoot) {
    return failure('unsafe-target-dir', 'refusing to use a filesystem root as targetDir')
  }

  let canonical = resolved
  try {
    if (existsSync(resolved)) canonical = realpathSync(resolved)
  } catch {
    canonical = resolved
  }
  if (rejectSystem && isUnsafeSystemPath(raw, canonical)) {
    return failure('unsafe-target-dir', 'refusing to use a system directory as targetDir')
  }
  if (existsSync(resolved)) {
    try {
      if (!statSync(resolved).isDirectory()) {
        return failure('invalid-target-dir', 'targetDir exists and is not a directory')
      }
    } catch {
      return failure('invalid-target-dir', 'targetDir cannot be inspected')
    }
  }
  return { ok: true, value: resolved }
}

function ensureDirectory(directory) {
  mkdirSync(directory, { recursive: true })
}

function writePlannedFile(targetDir, relPath, data) {
  const targetPath = path.resolve(targetDir, ...relPath.split('/'))
  const relative = path.relative(path.resolve(targetDir), targetPath)
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`unsafe planned output path: ${relPath}`)
  }
  ensureDirectory(path.dirname(targetPath))
  writeFileSync(targetPath, data)
}

function allocateZipPath(targetDir, bundleName) {
  const base = sanitizeSegment(bundleName)
  let candidate = path.join(targetDir, `${base}.zip`)
  let suffix = 2
  while (existsSync(candidate)) {
    candidate = path.join(targetDir, `${base} (${suffix}).zip`)
    suffix += 1
  }
  return candidate
}

function isEmptyDirectory(dirPath) {
  try {
    return statSync(dirPath).isDirectory() && readdirSync(dirPath).length === 0
  } catch {
    return false
  }
}

function allocateSubfolderPath(targetDir, bundleName) {
  const base = sanitizeSegment(bundleName)
  let candidate = path.join(targetDir, base)
  let suffix = 2
  while (existsSync(candidate) && !isEmptyDirectory(candidate)) {
    candidate = path.join(targetDir, `${base} (${suffix})`)
    suffix += 1
  }
  return candidate
}

export function validateOutputFilePath(rawFilePath, { rejectSystem = true } = {}) {
  if (typeof rawFilePath !== 'string' || rawFilePath.trim() === '') {
    return failure('invalid-output-path', 'outputPath must be a non-empty path')
  }
  if (rawFilePath.includes('\u0000')) {
    return failure('invalid-output-path', 'outputPath contains an invalid character')
  }
  const raw = rawFilePath.trim()
  const resolved = path.resolve(raw)
  const parsed = path.parse(resolved)
  const isRoot = resolved === parsed.root
    || /^[A-Za-z]:[\\/]*$/.test(raw)
    || /^[\\/]+$/.test(raw)
    || /^\\\\[^\\/]+\\[^\\/]+\\?$/.test(raw)
  if (isRoot) {
    return failure('unsafe-output-path', 'refusing to write directly to a filesystem root')
  }

  let canonical = resolved
  try {
    if (existsSync(resolved)) canonical = realpathSync(resolved)
  } catch {
    canonical = resolved
  }
  const parentDir = path.dirname(resolved)
  let canonicalParent = parentDir
  try {
    if (existsSync(parentDir)) canonicalParent = realpathSync(parentDir)
  } catch {
    canonicalParent = parentDir
  }
  if (rejectSystem && (isUnsafeSystemPath(raw, canonical) || isUnsafeSystemPath(parentDir, canonicalParent))) {
    return failure('unsafe-output-path', 'refusing to write into a system directory')
  }
  if (existsSync(resolved)) {
    try {
      if (statSync(resolved).isDirectory()) {
        return failure('invalid-output-path', 'outputPath is a directory')
      }
    } catch {
      return failure('invalid-output-path', 'outputPath cannot be inspected')
    }
  }
  return { ok: true, value: resolved }
}

/**
 * Build a self-contained `.zip` export entirely in memory (used by browser
 * Save File pickers, Blob fallback downloads, and direct `outputPath` writes).
 *
 * @param {any} store
 * @param {{ scope: 'page'|'space'|'all', pageId?: string, spaceId?: string, includeAssets?: boolean }} options
 */
export function exportToZipBuffer(store, options) {
  try {
    const plan = buildExportPlan(store, options)
    if (!plan.ok) return plan
    const zipBuffer = createZipBuffer(
      [...plan.value.files.entries()].map(([name, file]) => ({ name, data: file.data })),
    )
    const filename = `${sanitizeSegment(plan.value.bundleName)}.zip`
    return {
      ok: true,
      value: {
        format: 'zip',
        filename,
        bundleName: plan.value.bundleName,
        buffer: zipBuffer,
        bundleBytes: zipBuffer.length,
        filesWritten: plan.value.files.size,
        assetsCopied: plan.value.assetsCopied,
        pagesExported: plan.value.pagesExported,
        databasesExported: plan.value.databasesExported,
      },
    }
  } catch (error) {
    return failure('export-failed', error instanceof Error ? error.message : String(error))
  }
}

/**
 * Export a page, a space, or every space as a self-contained `.zip` archive
 * (default) or a dedicated named subfolder inside `targetDir`. When
 * `format === 'zip'` and `outputPath` is provided, writes directly to that path.
 *
 * @param {any} store
 * @param {{ scope: 'page'|'space'|'all', pageId?: string, spaceId?: string, targetDir?: string, outputPath?: string, includeAssets?: boolean, format?: 'zip'|'folder' }} options
 */
export function exportToFolder(store, options) {
  try {
    const format = options?.format === undefined ? 'zip' : options.format
    if (format !== 'zip' && format !== 'folder') {
      return failure('invalid-format', 'format must be "zip" or "folder"')
    }
    if (format === 'zip' && typeof options?.outputPath === 'string' && options.outputPath.trim()) {
      const checked = validateOutputFilePath(options.outputPath, { rejectSystem: true })
      if (!checked.ok) return checked
      const built = exportToZipBuffer(store, options)
      if (!built.ok) return built
      ensureDirectory(path.dirname(checked.value))
      writeFileSync(checked.value, built.value.buffer)
      return {
        ok: true,
        value: {
          format: 'zip',
          targetDir: path.dirname(checked.value),
          outputPath: checked.value,
          bundleBytes: built.value.bundleBytes,
          filesWritten: built.value.filesWritten,
          assetsCopied: built.value.assetsCopied,
          pagesExported: built.value.pagesExported,
          databasesExported: built.value.databasesExported,
        },
      }
    }
    const plan = planExport(store, options)
    if (!plan.ok) return plan
    ensureDirectory(plan.value.targetDir)

    if (format === 'zip') {
      const zipBuffer = createZipBuffer(
        [...plan.value.files.entries()].map(([name, file]) => ({ name, data: file.data })),
      )
      const outputPath = allocateZipPath(plan.value.targetDir, plan.value.bundleName)
      writeFileSync(outputPath, zipBuffer)
      return {
        ok: true,
        value: {
          format: 'zip',
          targetDir: plan.value.targetDir,
          outputPath,
          bundleBytes: zipBuffer.length,
          filesWritten: plan.value.files.size,
          assetsCopied: plan.value.assetsCopied,
          pagesExported: plan.value.pagesExported,
          databasesExported: plan.value.databasesExported,
        },
      }
    }

    const outputPath = allocateSubfolderPath(plan.value.targetDir, plan.value.bundleName)
    ensureDirectory(outputPath)
    for (const [relPath, file] of plan.value.files) {
      writePlannedFile(outputPath, relPath, file.data)
    }
    return {
      ok: true,
      value: {
        format: 'folder',
        targetDir: plan.value.targetDir,
        outputPath,
        filesWritten: plan.value.files.size,
        assetsCopied: plan.value.assetsCopied,
        pagesExported: plan.value.pagesExported,
        databasesExported: plan.value.databasesExported,
      },
    }
  } catch (error) {
    return failure('export-failed', error instanceof Error ? error.message : String(error))
  }
}

function safeRelativePath(value) {
  if (typeof value !== 'string') return null
  const replaced = value.replace(/\\/g, '/').trim()
  if (!replaced || replaced.includes('\u0000')) return null
  if (replaced.startsWith('/') || /^[A-Za-z]:/.test(replaced)) return null
  const normalized = path.posix.normalize(replaced)
  if (
    !normalized
    || normalized === '.'
    || normalized === '..'
    || normalized.startsWith('../')
    || normalized === MIRROR_MANIFEST_NAME
  ) {
    return null
  }
  return normalized
}

function resolveManagedPath(targetDir, relPath) {
  const normalized = safeRelativePath(relPath)
  if (!normalized) return null
  const targetPath = path.resolve(targetDir, ...normalized.split('/'))
  const relative = path.relative(path.resolve(targetDir), targetPath)
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return null
  return { relPath: normalized, targetPath }
}

function readManifest(targetDir) {
  const manifestPath = path.join(targetDir, MIRROR_MANIFEST_NAME)
  if (!existsSync(manifestPath)) return { ok: true, value: { files: {}, manifestPath, existed: false } }
  try {
    const parsed = JSON.parse(readFileSync(manifestPath, 'utf8'))
    if (!isPlainObject(parsed) || parsed.version !== 1 || !isPlainObject(parsed.files)) {
      return { ok: true, value: { files: {}, manifestPath, existed: true, corrupt: true } }
    }
    return { ok: true, value: { files: parsed.files, manifestPath, existed: true } }
  } catch {
    return { ok: true, value: { files: {}, manifestPath, existed: true, corrupt: true } }
  }
}

function previousHash(manifestEntry) {
  if (typeof manifestEntry === 'string' && /^[a-f0-9]{64}$/i.test(manifestEntry)) {
    return manifestEntry.toLowerCase()
  }
  if (isPlainObject(manifestEntry) && typeof manifestEntry.sha256 === 'string' && /^[a-f0-9]{64}$/i.test(manifestEntry.sha256)) {
    return manifestEntry.sha256.toLowerCase()
  }
  return null
}

function hashExistingFile(targetPath) {
  try {
    const stat = lstatSync(targetPath)
    if (!stat.isFile()) return null
    return sha256(readFileSync(targetPath))
  } catch {
    return null
  }
}

function hasSymlinkAncestor(root, targetPath, dirCache) {
  const resolvedRoot = path.resolve(root)
  const parent = path.dirname(path.resolve(targetPath))
  if (dirCache && dirCache.has(parent)) return dirCache.get(parent)
  const relative = path.relative(resolvedRoot, parent)
  if (!relative) {
    if (dirCache) dirCache.set(parent, false)
    return false
  }
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    if (dirCache) dirCache.set(parent, true)
    return true
  }
  let current = resolvedRoot
  for (const segment of relative.split(path.sep).filter(Boolean)) {
    current = path.join(current, segment)
    if (dirCache && dirCache.has(current)) {
      if (dirCache.get(current)) {
        dirCache.set(parent, true)
        return true
      }
      continue
    }
    try {
      const stat = lstatSync(current)
      const bad = stat.isSymbolicLink() || !stat.isDirectory()
      if (dirCache) dirCache.set(current, bad)
      if (bad) {
        if (dirCache) dirCache.set(parent, true)
        return true
      }
    } catch {
      if (dirCache) dirCache.set(parent, false)
      return false
    }
  }
  if (dirCache) dirCache.set(parent, false)
  return false
}

function removeEmptyOwnedDirectories(startDirectory, targetDir) {
  const root = path.resolve(targetDir)
  let current = path.resolve(startDirectory)
  while (current !== root) {
    const relative = path.relative(root, current)
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) break
    try {
      const stat = lstatSync(current)
      if (!stat.isDirectory() || stat.isSymbolicLink()) break
      if (readdirSync(current).length > 0) break
      rmdirSync(current)
    } catch {
      break
    }
    current = path.dirname(current)
  }
}

/**
 * One-way synchronize a folder with the current My Notion export projection.
 *
 * Only files listed in `.my-notion-mirror.json` may be overwritten or pruned.
 *
 * @param {any} store
 * @param {{ scope: 'page'|'space'|'all', pageId?: string, spaceId?: string, targetDir: string, includeAssets?: boolean }} options
 */
export function syncMirror(store, options) {
  try {
    const target = validateTargetDirectory(options?.targetDir, { rejectSystem: true })
    if (!target.ok) return target

    const plan = planExport(store, { ...options, targetDir: target.value })
    if (!plan.ok) return plan
    const targetDir = plan.value.targetDir
    ensureDirectory(targetDir)

    const manifestState = readManifest(targetDir)
    if (!manifestState.ok) return manifestState
    const previousFiles = manifestState.value.files
    const previousManaged = new Map()

    for (const [rawRel, entry] of Object.entries(previousFiles)) {
      const resolved = resolveManagedPath(targetDir, rawRel)
      if (!resolved) continue
      previousManaged.set(resolved.relPath, {
        targetPath: resolved.targetPath,
        hash: previousHash(entry),
      })
    }

    /** @type {Map<string, Buffer>} */
    const desired = new Map()
    for (const [relPath, file] of plan.value.files) {
      const resolved = resolveManagedPath(targetDir, relPath)
      if (!resolved) return failure('invalid-output-path', `unsafe output path: ${relPath}`)
      desired.set(resolved.relPath, file.data)
    }

    const symlinkDirCache = new Map()
    /** @type {Map<string, { targetPath: string, size: number }>} */
    const existingStats = new Map()

    // Fail closed instead of overwriting files we do not own.
    for (const relPath of desired.keys()) {
      const resolved = resolveManagedPath(targetDir, relPath)
      if (!resolved) return failure('invalid-output-path', `unsafe output path: ${relPath}`)
      if (hasSymlinkAncestor(targetDir, resolved.targetPath, symlinkDirCache)) {
        return failure('symlinked-target-path', `refusing to traverse a symlinked path: ${relPath}`)
      }
      if (!existsSync(resolved.targetPath)) continue
      let stat
      try {
        stat = lstatSync(resolved.targetPath)
      } catch {
        return failure('unreadable-target', `cannot inspect ${relPath}`)
      }
      if (!stat.isFile() || stat.isSymbolicLink()) {
        return failure('unmanaged-path-conflict', `refusing to replace non-file path: ${relPath}`)
      }
      if (!previousManaged.has(relPath)) {
        return failure('unmanaged-file-conflict', `refusing to overwrite unrelated file: ${relPath}`)
      }
      existingStats.set(relPath, { targetPath: resolved.targetPath, size: stat.size })
    }

    const nextFiles = {}
    let written = 0
    let unchanged = 0
    for (const [relPath, data] of desired) {
      const resolved = resolveManagedPath(targetDir, relPath)
      if (!resolved) return failure('invalid-output-path', `unsafe output path: ${relPath}`)
      const digest = sha256(data)
      const prevEntry = previousManaged.get(relPath)
      const existingInfo = existingStats.get(relPath)
      let isUnchanged = false
      if (existingInfo && prevEntry?.hash === digest && existingInfo.size === data.length) {
        isUnchanged = true
      } else if (existingInfo) {
        isUnchanged = hashExistingFile(resolved.targetPath) === digest
      }
      if (isUnchanged) {
        unchanged += 1
      } else {
        ensureDirectory(path.dirname(resolved.targetPath))
        writeFileSync(resolved.targetPath, data)
        written += 1
      }
      nextFiles[relPath] = digest
    }

    const staleEntries = [...previousManaged.entries()].filter(([relPath]) => !desired.has(relPath))
    const dirsToClean = []
    let pruned = 0
    for (const [relPath, entry] of staleEntries) {
      const resolved = resolveManagedPath(targetDir, relPath)
      if (!resolved) continue
      if (hasSymlinkAncestor(targetDir, resolved.targetPath, symlinkDirCache)) continue
      let stat
      try {
        stat = lstatSync(resolved.targetPath)
      } catch {
        continue
      }
      if (!stat.isFile() || stat.isSymbolicLink() || !entry.hash) continue
      const currentHash = hashExistingFile(resolved.targetPath)
      if (currentHash !== entry.hash) continue
      try {
        unlinkSync(resolved.targetPath)
      } catch {
        continue
      }
      pruned += 1
      dirsToClean.push(path.dirname(resolved.targetPath))
    }

    dirsToClean.sort((a, b) => b.length - a.length)
    for (const directory of dirsToClean) {
      removeEmptyOwnedDirectories(directory, targetDir)
    }

    const manifest = {
      version: 1,
      targetDir,
      updatedAt: new Date().toISOString(),
      files: Object.fromEntries(Object.entries(nextFiles).sort(([a], [b]) => a.localeCompare(b))),
    }
    const manifestPath = path.join(targetDir, MIRROR_MANIFEST_NAME)
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)

    return {
      ok: true,
      value: {
        targetDir,
        written,
        unchanged,
        pruned,
        manifestPath,
      },
    }
  } catch (error) {
    return failure('mirror-failed', error instanceof Error ? error.message : String(error))
  }
}
