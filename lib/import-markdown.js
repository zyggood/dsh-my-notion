/**
 * Markdown import helpers: a small, dependency-free Markdown -> TipTap
 * converter plus a recursive folder importer for My Notion.
 *
 * @module dsh-my-notion/lib/import-markdown
 */

import {
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from 'node:fs'
import path from 'node:path'

import { buildDefaultViewConfig } from './db-query.js'
import { readZipBuffer } from './zip.js'
import { isFenceStart, markdownToDoc, parseFrontmatter } from '../shared/markdown-doc.js'

export { markdownToDoc, parseFrontmatter }

const MAX_ZIP_FILE_BYTES = 128 * 1024 * 1024
const NOTION_UUID_SUFFIX_RE = /\s+[0-9a-f]{32}$/i
const NOTION_EXPORT_WRAPPER_RE = /^Export-[0-9a-f-]{8,}$/i

const EMPTY_DOC = () => ({ type: 'doc', content: [{ type: 'paragraph' }] })

const IMAGE_MIME_BY_EXT = Object.freeze({
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
})

function failure(code, message) {
  return { ok: false, error: { code, message } }
}

function plainHeadingText(value) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/[*_~]{1,3}/g, '')
    .replace(/\\(.)/g, '$1')
    .trim()
}

function firstH1Title(markdown) {
  let inFence = false
  for (const line of String(markdown ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    if (isFenceStart(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const heading = /^ {0,3}#(?:\s+(.*?))?\s*$/.exec(line)
    if (heading) {
      const title = plainHeadingText(heading[1] ?? '')
      if (title) return title
    }
  }
  return ''
}

function isInsideRoot(root, candidate) {
  const relative = path.relative(root, candidate)
  return relative !== ''
    && relative !== '..'
    && !relative.startsWith(`..${path.sep}`)
    && !path.isAbsolute(relative)
}

function decodeLocalReference(src) {
  const withoutSuffix = src.split(/[?#]/, 1)[0]
  try {
    return decodeURIComponent(withoutSuffix)
  } catch {
    return withoutSuffix
  }
}

function listEntries(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
}

function isMarkdownName(name) {
  const lower = String(name ?? '').toLowerCase()
  return lower.endsWith('.md') || lower.endsWith('.markdown')
}

function stripMarkdownExt(name) {
  return String(name ?? '').replace(/\.(?:md|markdown)$/i, '')
}

function isCsvName(name) {
  return String(name ?? '').toLowerCase().endsWith('.csv')
}

function stripCsvExt(name) {
  return String(name ?? '').replace(/\.csv$/i, '')
}

/**
 * RFC 4180 CSV parser supporting quoted fields, escaped quotes, embedded newlines,
 * CRLF/LF, and optional UTF-8 BOM.
 *
 * @param {string} rawText
 * @returns {string[][]}
 */
export function parseCsv(rawText) {
  let text = typeof rawText === 'string' ? rawText : ''
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1)
  if (!text) return []

  const rows = []
  let row = []
  let field = ''
  let inQuotes = false

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]
    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"'
        i += 1
      } else if (char === '"') {
        inQuotes = false
      } else {
        field += char
      }
      continue
    }
    if (char === '"') {
      inQuotes = true
    } else if (char === ',') {
      row.push(field)
      field = ''
    } else if (char === '\r' || char === '\n') {
      if (char === '\r' && text[i + 1] === '\n') i += 1
      row.push(field)
      field = ''
      rows.push(row)
      row = []
    } else {
      field += char
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  while (rows.length > 0 && rows[rows.length - 1].every(cell => cell.trim() === '')) {
    rows.pop()
  }
  return rows
}

const CSV_BOOL_RE = /^(?:true|false|yes|no)$/i
const CSV_NUM_RE = /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/
const CSV_URL_RE = /^https?:\/\/\S+$/i
const CSV_DATE_RE = /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)?$/

function inferCsvColumnType(values) {
  const nonEmpty = values.map(v => String(v ?? '').trim()).filter(Boolean)
  if (nonEmpty.length === 0) return 'text'
  if (nonEmpty.every(v => CSV_BOOL_RE.test(v))) return 'checkbox'
  if (nonEmpty.every(v => CSV_NUM_RE.test(v))) return 'number'
  if (nonEmpty.every(v => CSV_URL_RE.test(v))) return 'url'
  if (nonEmpty.every(v => CSV_DATE_RE.test(v))) return 'date'
  return 'text'
}

function inferCsvSchema(headers, dataRows) {
  const count = Math.max(1, headers.length)
  const props = []
  for (let i = 0; i < count; i += 1) {
    const rawHeader = String(headers[i] ?? '').trim()
    if (i === 0) {
      props.push({ id: 'title', name: rawHeader || 'Title', type: 'title', sortOrder: 0 })
      continue
    }
    const sample = dataRows.map(row => row[i] ?? '')
    props.push({
      id: `col_${i}`,
      name: rawHeader || `Column ${i + 1}`,
      type: inferCsvColumnType(sample),
      sortOrder: i * 1000,
    })
  }
  return props
}

function coerceCsvCellValue(raw, propType) {
  const trimmed = String(raw ?? '').trim()
  if (!trimmed) return undefined
  if (propType === 'checkbox') {
    if (/^(?:true|yes)$/i.test(trimmed)) return true
    if (/^(?:false|no)$/i.test(trimmed)) return false
    return undefined
  }
  if (propType === 'number') {
    const n = Number(trimmed)
    return Number.isFinite(n) ? n : undefined
  }
  return String(raw ?? '')
}

function stripNotionUuid(name) {
  const raw = String(name ?? '').trim()
  const cleaned = raw.replace(NOTION_UUID_SUFFIX_RE, '').trim()
  return cleaned || raw
}

function unwrapNotionExportWrapper(entries) {
  if (!Array.isArray(entries) || entries.length === 0) return entries
  let wrapper = null
  for (const entry of entries) {
    const slash = entry.path.indexOf('/')
    if (slash === -1) return entries
    const top = entry.path.slice(0, slash)
    if (!NOTION_EXPORT_WRAPPER_RE.test(top)) return entries
    if (wrapper === null) wrapper = top
    else if (wrapper !== top) return entries
  }
  if (!wrapper) return entries
  const prefix = `${wrapper}/`
  return entries
    .map(entry => ({ path: entry.path.slice(prefix.length), data: entry.data }))
    .filter(entry => entry.path.length > 0)
}

function buildVirtualTree(entries) {
  const root = { name: '', relPath: '', dirs: new Map(), files: new Map() }
  const fileMap = new Map()
  for (const entry of entries) {
    const parts = entry.path.split('/').filter(Boolean)
    if (parts.length === 0) continue
    let node = root
    for (let i = 0; i < parts.length - 1; i += 1) {
      const seg = parts[i]
      let next = node.dirs.get(seg)
      if (!next) {
        const relPath = node.relPath ? `${node.relPath}/${seg}` : seg
        next = { name: seg, relPath, dirs: new Map(), files: new Map() }
        node.dirs.set(seg, next)
      }
      node = next
    }
    const fileName = parts[parts.length - 1]
    node.files.set(fileName, { name: fileName, relPath: entry.path, data: entry.data })
    fileMap.set(entry.path, entry.data)
  }
  return { root, fileMap }
}

function virtualHasMarkdown(node) {
  for (const [name] of node.files) {
    if (!name.startsWith('.') && (isMarkdownName(name) || isCsvName(name))) return true
  }
  for (const [name, child] of node.dirs) {
    const lower = name.toLowerCase()
    if (lower.startsWith('.') || lower === 'assets') continue
    if (virtualHasMarkdown(child)) return true
  }
  return false
}

function diskHasMarkdown(directory, stats) {
  let entries
  try {
    entries = listEntries(directory)
  } catch {
    return false
  }
  for (const entry of entries) {
    const lower = entry.name.toLowerCase()
    if (lower.startsWith('.') || lower === 'assets' || entry.isSymbolicLink()) continue
    if (entry.isFile() && (isMarkdownName(entry.name) || isCsvName(entry.name))) return true
    if (entry.isDirectory() && diskHasMarkdown(path.join(directory, entry.name), stats)) return true
  }
  return false
}

function resolveImportTarget(store, spaceId, parentId) {
  if (typeof spaceId !== 'string' || spaceId.trim() === '') {
    return failure('missing-space-id', 'spaceId is required')
  }
  const space = typeof store?.getSpace === 'function'
    ? store.getSpace(spaceId.trim())
    : store?.listSpaces?.().find(item => item.id === spaceId.trim())
  if (!space) return failure('space-not-found', `space not found: ${spaceId}`)

  const normalizedParentId = parentId === null || parentId === undefined || parentId === ''
    ? null
    : String(parentId)
  if (normalizedParentId) {
    const parent = store.getPageMeta(normalizedParentId)
    if (!parent) return failure('parent-not-found', `parent page not found: ${normalizedParentId}`)
    if (parent.spaceId !== space.id) {
      return failure('invalid-parent', 'parent page belongs to a different space')
    }
  }
  return { ok: true, value: { space, normalizedParentId } }
}

function createImportContext(store, space) {
  const imageCache = new Map()
  const importedAssetIds = new Set()
  const failedImages = new Set()
  const importedRecords = []
  const stats = { importedPages: 0, importedDatabases: 0, skipped: 0 }

  const ingestImageBytes = (cacheKey, ext, readBytes) => {
    if (imageCache.has(cacheKey)) return imageCache.get(cacheKey)
    if (failedImages.has(cacheKey)) return undefined
    const mimeType = IMAGE_MIME_BY_EXT[ext.toLowerCase()]
    if (!mimeType) {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    let bytes
    try {
      bytes = readBytes()
    } catch {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    if (!bytes) {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    const saved = store.saveAsset(bytes, mimeType)
    if (!saved?.ok) {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    importedAssetIds.add(saved.value.assetId)
    imageCache.set(cacheKey, saved.value.url)
    return saved.value.url
  }

  const createPageFromMarkdown = (raw, fallbackStem, targetParentId, resolveImage) => {
    const { meta, body } = parseFrontmatter(raw)
    let title = typeof meta.title === 'string' || typeof meta.title === 'number'
      ? String(meta.title).trim()
      : ''
    if (!title) title = firstH1Title(body)
    if (!title) title = stripNotionUuid(fallbackStem)
    const icon = typeof meta.icon === 'string' && meta.icon.trim() ? meta.icon.trim() : null

    const created = store.createPage({
      spaceId: space.id,
      parentId: targetParentId,
      title,
      icon,
      contentJson: EMPTY_DOC(),
    })
    if (!created?.id) {
      stats.skipped += 1
      return null
    }
    const document = markdownToDoc(body, { resolveImage })
    store.savePage(created.id, { title, icon, contentJson: document })
    if (body.includes('[[')) {
      importedRecords.push({ id: created.id, title, icon, body, resolveImage })
    }
    stats.importedPages += 1
    return created
  }

  const createDatabaseFromCsv = (csvRaw, fallbackStem, targetParentId, options = {}) => {
    if (typeof store?.createDatabase !== 'function' || typeof store?.createDatabaseRow !== 'function') {
      stats.skipped += 1
      return null
    }
    const rows = parseCsv(csvRaw)
    if (rows.length === 0) {
      stats.skipped += 1
      return null
    }
    const headers = rows[0]
    if (!headers.some(h => String(h ?? '').trim() !== '')) {
      stats.skipped += 1
      return null
    }
    const dataRows = rows.slice(1).filter(row => row.some(cell => String(cell ?? '').trim() !== ''))
    const title = (typeof options.titleOverride === 'string' && options.titleOverride.trim())
      ? options.titleOverride.trim()
      : (stripNotionUuid(fallbackStem) || 'Imported Database')
    const icon = options.iconOverride !== undefined && options.iconOverride !== null
      ? options.iconOverride
      : '🗃️'

    const created = store.createDatabase({
      spaceId: space.id,
      parentId: targetParentId,
      title,
      icon,
      template: 'blank',
    })
    if (!created?.ok || !created.value?.database?.id) {
      stats.skipped += 1
      return null
    }
    const database = created.value.database
    const hostPage = created.value.page
    const defaultView = created.value.view
    const properties = inferCsvSchema(headers, dataRows)

    if (typeof store.updateDatabase === 'function') {
      store.updateDatabase(database.id, { properties })
    }
    if (defaultView?.id && typeof store.updateDatabaseView === 'function') {
      store.updateDatabaseView(defaultView.id, {
        config: buildDefaultViewConfig(properties, 'table'),
      })
    }

    const rowBodyMap = options.rowBodyMap instanceof Map ? options.rowBodyMap : null
    for (const row of dataRows) {
      const rowTitle = String(row[0] ?? '').trim() || 'Untitled'
      const rowProps = {}
      for (let i = 1; i < properties.length; i += 1) {
        const prop = properties[i]
        const value = coerceCsvCellValue(row[i], prop.type)
        if (value !== undefined) rowProps[prop.id] = value
      }
      let contentJson = EMPTY_DOC()
      if (rowBodyMap) {
        const key = rowTitle.toLowerCase()
        const bodyEntry = rowBodyMap.get(key)
        if (bodyEntry && !bodyEntry.consumed) {
          bodyEntry.consumed = true
          contentJson = markdownToDoc(bodyEntry.body, { resolveImage: bodyEntry.resolveImage })
        }
      }
      store.createDatabaseRow({
        databaseId: database.id,
        title: rowTitle,
        properties: rowProps,
        contentJson,
      })
    }

    stats.importedDatabases += 1
    stats.importedPages += 1
    return { page: hostPage, database }
  }

  const makeZipImageResolver = (fileMap, markdownZipPath) => (src) => {
    if (typeof src !== 'string' || !src.trim()) return undefined
    if (/^(?:[a-zA-Z][a-zA-Z\d+.-]*:|\/\/|\/)/.test(src.trim())) return undefined

    const decoded = decodeLocalReference(src.trim()).replace(/\\/g, '/')
    if (!decoded) return undefined
    const baseDir = path.posix.dirname(markdownZipPath)
    const joined = baseDir === '.' ? decoded : path.posix.join(baseDir, decoded)
    const normalized = path.posix.normalize(joined)
    if (
      !normalized
      || normalized === '.'
      || normalized === '..'
      || normalized.startsWith('../')
      || normalized.startsWith('/')
    ) {
      stats.skipped += 1
      return undefined
    }
    if (!fileMap.has(normalized)) {
      stats.skipped += 1
      return undefined
    }
    return ingestImageBytes(`zip:${normalized}`, path.posix.extname(normalized), () => fileMap.get(normalized))
  }

  const createPageFromZipEntry = (fileMap, entry, targetParentId) => {
    const raw = entry.data.toString('utf8')
    const stem = stripMarkdownExt(entry.name)
    return createPageFromMarkdown(
      raw,
      stem,
      targetParentId,
      makeZipImageResolver(fileMap, entry.relPath),
    )
  }

  const importVirtualDir = (fileMap, node, targetParentId, { isRoot = false, skipContainer = false, excludeMdNames = null } = {}) => {
    const mdEntries = []
    const csvEntries = []
    for (const entry of node.files.values()) {
      const lower = entry.name.toLowerCase()
      if (lower.startsWith('.')) {
        stats.skipped += 1
        continue
      }
      if (isMarkdownName(entry.name)) {
        if (excludeMdNames && excludeMdNames.has(entry.name)) continue
        mdEntries.push(entry)
      } else if (isCsvName(entry.name)) {
        csvEntries.push(entry)
      } else {
        stats.skipped += 1
      }
    }
    mdEntries.sort((a, b) => a.name.localeCompare(b.name))
    csvEntries.sort((a, b) => a.name.localeCompare(b.name))

    const dirEntries = []
    for (const child of node.dirs.values()) {
      const lower = child.name.toLowerCase()
      if (lower.startsWith('.') || lower === 'assets') {
        stats.skipped += 1
        continue
      }
      dirEntries.push(child)
    }
    dirEntries.sort((a, b) => a.name.localeCompare(b.name))

    const picked = skipContainer
      ? null
      : (mdEntries.find(entry => entry.name.toLowerCase() === 'index.md')
        ?? mdEntries.find(entry => entry.name.toLowerCase() === 'readme.md')
        ?? null)

    let nextParentId = targetParentId
    if (picked) {
      const page = createPageFromZipEntry(fileMap, picked, targetParentId)
      if (page?.id) nextParentId = page.id
    } else if (!isRoot && !skipContainer) {
      if (!virtualHasMarkdown(node)) {
        stats.skipped += 1
        return targetParentId
      }
      const container = store.createPage({
        spaceId: space.id,
        parentId: targetParentId,
        title: stripNotionUuid(node.name),
        icon: null,
        contentJson: EMPTY_DOC(),
      })
      if (container?.id) {
        nextParentId = container.id
        stats.importedPages += 1
      }
    }

    const dirByLower = new Map(dirEntries.map(entry => [entry.name.toLowerCase(), entry]))
    const csvStems = new Set(csvEntries.map(entry => stripCsvExt(entry.name).toLowerCase()))
    const mdByStem = new Map()
    const remainingMd = mdEntries.filter(entry => !picked || entry.name !== picked.name)
    for (const entry of remainingMd) {
      mdByStem.set(stripMarkdownExt(entry.name).toLowerCase(), entry)
    }
    const mdOnlyEntries = remainingMd.filter(entry => !csvStems.has(stripMarkdownExt(entry.name).toLowerCase()))
    const claimedDirStems = new Set([
      ...mdOnlyEntries.map(entry => stripMarkdownExt(entry.name).toLowerCase()),
      ...csvStems,
    ])
    const combined = [
      ...csvEntries.map(entry => ({ kind: 'csv', name: entry.name, entry })),
      ...mdOnlyEntries.map(entry => ({ kind: 'file', name: entry.name, entry })),
      ...dirEntries.map(entry => ({ kind: 'dir', name: entry.name, entry })),
    ].sort((a, b) => a.name.localeCompare(b.name))

    for (const item of combined) {
      if (item.kind === 'dir') {
        if (claimedDirStems.has(item.name.toLowerCase())) continue
        importVirtualDir(fileMap, item.entry, nextParentId, { isRoot: false, skipContainer: false })
        continue
      }
      if (item.kind === 'csv') {
        const stemKey = stripCsvExt(item.entry.name).toLowerCase()
        const metaMd = mdByStem.get(stemKey)
        let titleOverride
        let iconOverride
        if (metaMd) {
          const parsedMeta = parseFrontmatter(metaMd.data.toString('utf8')).meta
          if (typeof parsedMeta.title === 'string' && parsedMeta.title.trim()) titleOverride = parsedMeta.title.trim()
          if (typeof parsedMeta.icon === 'string' && parsedMeta.icon.trim()) iconOverride = parsedMeta.icon.trim()
        }
        const siblingDir = dirByLower.get(stemKey)
        const rowBodyMap = new Map()
        if (siblingDir) {
          for (const childEntry of siblingDir.files.values()) {
            if (childEntry.name.startsWith('.') || !isMarkdownName(childEntry.name)) continue
            const parsedChild = parseFrontmatter(childEntry.data.toString('utf8'))
            const rowKey = stripNotionUuid(stripMarkdownExt(childEntry.name)).toLowerCase()
            rowBodyMap.set(rowKey, {
              name: childEntry.name,
              body: parsedChild.body,
              resolveImage: makeZipImageResolver(fileMap, childEntry.relPath),
              consumed: false,
            })
          }
        }
        const dbResult = createDatabaseFromCsv(
          item.entry.data.toString('utf8'),
          stripCsvExt(item.entry.name),
          nextParentId,
          { titleOverride, iconOverride, rowBodyMap },
        )
        if (siblingDir) {
          const consumedNames = new Set(
            [...rowBodyMap.values()].filter(v => v.consumed).map(v => v.name),
          )
          importVirtualDir(
            fileMap,
            siblingDir,
            dbResult?.page?.id ?? nextParentId,
            { isRoot: false, skipContainer: true, excludeMdNames: consumedNames },
          )
        }
        continue
      }
      const page = createPageFromZipEntry(fileMap, item.entry, nextParentId)
      const stemKey = stripMarkdownExt(item.name).toLowerCase()
      const siblingDir = dirByLower.get(stemKey)
      if (siblingDir) {
        importVirtualDir(
          fileMap,
          siblingDir,
          page?.id ?? nextParentId,
          { isRoot: false, skipContainer: true },
        )
      }
    }
    return nextParentId
  }

  const importZipArchive = (archiveBytes, targetParentId) => {
    const parsed = readZipBuffer(archiveBytes)
    if (!parsed.ok) return parsed
    let entries = parsed.value.entries
    // Unwrap Notion's nested single-ZIP wrapper once if present.
    if (entries.length === 1 && entries[0].path.toLowerCase().endsWith('.zip')) {
      const inner = readZipBuffer(entries[0].data)
      if (!inner.ok) return inner
      entries = inner.value.entries
    }
    entries = unwrapNotionExportWrapper(entries)
    const { root, fileMap } = buildVirtualTree(entries)
    importVirtualDir(fileMap, root, targetParentId, { isRoot: true, skipContainer: false })
    return { ok: true }
  }

  const hasPageLinkNode = (node) => {
    if (!node || typeof node !== 'object') return false
    if (node.type === 'pageLink') return true
    if (Array.isArray(node.content)) return node.content.some(hasPageLinkNode)
    return false
  }

  const finalizeWikiLinks = () => {
    if (importedRecords.length === 0) return
    const titleMap = new Map()
    if (typeof store?.listPagesMeta === 'function') {
      for (const p of store.listPagesMeta({ spaceId: space.id })) {
        if (!p || p.isTrashed) continue
        const key = String(p.title || '').trim().toLowerCase()
        if (key && !titleMap.has(key)) {
          titleMap.set(key, { pageId: p.id, title: p.title })
        }
      }
    }
    for (const rec of importedRecords) {
      const key = String(rec.title || '').trim().toLowerCase()
      if (key) titleMap.set(key, { pageId: rec.id, title: rec.title })
    }
    const resolvePageLink = (targetTitle) => {
      const key = String(targetTitle || '').trim().toLowerCase()
      return key ? (titleMap.get(key) ?? null) : null
    }
    for (const rec of importedRecords) {
      const document = markdownToDoc(rec.body, {
        resolveImage: rec.resolveImage,
        resolvePageLink,
      })
      if (hasPageLinkNode(document)) {
        store.savePage(rec.id, { title: rec.title, icon: rec.icon, contentJson: document })
      }
    }
  }

  return {
    stats,
    importedAssetIds,
    ingestImageBytes,
    createPageFromMarkdown,
    createDatabaseFromCsv,
    importZipArchive,
    finalizeWikiLinks,
  }
}

/**
 * Import a single Markdown file, a Markdown folder, or a `.zip` archive
 * (including My Notion and Notion export bundles) into a space.
 *
 * Accepts `sourcePath` or legacy `sourceDir`.
 *
 * @param {any} store
 * @param {{ spaceId: string, parentId?: string | null, sourcePath?: string, sourceDir?: string }} options
 */
export function importMarkdownFolder(store, { spaceId, parentId = null, sourcePath, sourceDir } = {}) {
  const rawSource = typeof sourcePath === 'string' && sourcePath.trim()
    ? sourcePath.trim()
    : (typeof sourceDir === 'string' && sourceDir.trim() ? sourceDir.trim() : '')
  if (!rawSource) {
    return failure('invalid-source-dir', 'sourcePath must be a non-empty file or directory path')
  }

  const resolvedSource = path.resolve(rawSource)
  let sourceStat
  try {
    sourceStat = statSync(resolvedSource)
  } catch {
    return failure('source-not-found', `source not found: ${resolvedSource}`)
  }

  let sourceKind = 'folder'
  if (sourceStat.isFile()) {
    const lower = path.extname(resolvedSource).toLowerCase()
    if (lower === '.zip') sourceKind = 'zip'
    else if (lower === '.md' || lower === '.markdown' || lower === '.csv') sourceKind = 'file'
    else {
      return failure('unsupported-source', 'Source must be a folder, a .md/.csv file, or a .zip archive')
    }
  } else if (!sourceStat.isDirectory()) {
    return failure('unsupported-source', 'Source must be a folder, a .md/.csv file, or a .zip archive')
  }

  const target = resolveImportTarget(store, spaceId, parentId)
  if (!target.ok) return target
  const { space, normalizedParentId } = target.value
  const ctx = createImportContext(store, space)
  const { stats, importedAssetIds, ingestImageBytes, createPageFromMarkdown, createDatabaseFromCsv, importZipArchive, finalizeWikiLinks } = ctx

  const makeDiskImageResolver = (sourceRoot, markdownPath) => (src) => {
    if (typeof src !== 'string' || !src.trim()) return undefined
    if (/^(?:[a-zA-Z][a-zA-Z\d+.-]*:|\/\/|\/)/.test(src.trim())) return undefined

    const decoded = decodeLocalReference(src.trim())
    if (!decoded) return undefined
    const lexicalTarget = path.resolve(path.dirname(markdownPath), decoded)
    if (!isInsideRoot(sourceRoot, lexicalTarget)) {
      stats.skipped += 1
      return undefined
    }

    let canonical
    try {
      canonical = realpathSync(lexicalTarget)
    } catch {
      stats.skipped += 1
      return undefined
    }
    if (!isInsideRoot(sourceRoot, canonical)) {
      stats.skipped += 1
      return undefined
    }

    return ingestImageBytes(canonical, path.extname(canonical), () => {
      if (!statSync(canonical).isFile()) return null
      return readFileSync(canonical)
    })
  }

  const createPageFromDiskFile = (sourceRoot, markdownPath, targetParentId) => {
    let raw
    try {
      raw = readFileSync(markdownPath, 'utf8')
    } catch {
      stats.skipped += 1
      return null
    }
    const stem = stripMarkdownExt(path.basename(markdownPath))
    return createPageFromMarkdown(
      raw,
      stem,
      targetParentId,
      makeDiskImageResolver(sourceRoot, markdownPath),
    )
  }

  const importDiskDirectory = (sourceRoot, directory, targetParentId, { isRoot = false, skipContainer = false, excludeMdNames = null } = {}) => {
    let entries
    try {
      entries = listEntries(directory)
    } catch {
      stats.skipped += 1
      return targetParentId
    }

    const mdEntries = []
    const csvEntries = []
    const dirEntries = []
    for (const entry of entries) {
      const lowerName = entry.name.toLowerCase()
      if (lowerName.startsWith('.') || lowerName === 'assets' || entry.isSymbolicLink()) {
        stats.skipped += 1
        continue
      }
      if (entry.isDirectory()) {
        dirEntries.push(entry)
      } else if (entry.isFile() && isMarkdownName(entry.name)) {
        if (excludeMdNames && excludeMdNames.has(entry.name)) continue
        mdEntries.push(entry)
      } else if (entry.isFile() && isCsvName(entry.name)) {
        csvEntries.push(entry)
      } else {
        stats.skipped += 1
      }
    }

    const picked = skipContainer
      ? null
      : (mdEntries.find(entry => entry.name.toLowerCase() === 'index.md')
        ?? mdEntries.find(entry => entry.name.toLowerCase() === 'readme.md')
        ?? null)

    let nextParentId = targetParentId
    if (picked) {
      const page = createPageFromDiskFile(sourceRoot, path.join(directory, picked.name), targetParentId)
      if (page?.id) nextParentId = page.id
    } else if (!isRoot && !skipContainer) {
      if (!diskHasMarkdown(directory, stats)) {
        stats.skipped += 1
        return targetParentId
      }
      const container = store.createPage({
        spaceId: space.id,
        parentId: targetParentId,
        title: stripNotionUuid(path.basename(directory)),
        icon: null,
        contentJson: EMPTY_DOC(),
      })
      if (container?.id) {
        nextParentId = container.id
        stats.importedPages += 1
      }
    }

    const dirByLower = new Map(dirEntries.map(entry => [entry.name.toLowerCase(), entry]))
    const csvStems = new Set(csvEntries.map(entry => stripCsvExt(entry.name).toLowerCase()))
    const remainingMd = mdEntries.filter(entry => !picked || entry.name !== picked.name)
    const mdByStem = new Map(remainingMd.map(entry => [stripMarkdownExt(entry.name).toLowerCase(), entry]))
    const mdOnlyEntries = remainingMd.filter(entry => !csvStems.has(stripMarkdownExt(entry.name).toLowerCase()))
    const claimedDirStems = new Set([
      ...mdOnlyEntries.map(entry => stripMarkdownExt(entry.name).toLowerCase()),
      ...csvStems,
    ])
    const combined = [
      ...csvEntries,
      ...mdOnlyEntries,
      ...dirEntries,
    ].sort((a, b) => a.name.localeCompare(b.name))

    for (const entry of combined) {
      if (entry.isDirectory()) {
        if (claimedDirStems.has(entry.name.toLowerCase())) continue
        importDiskDirectory(sourceRoot, path.join(directory, entry.name), nextParentId, { isRoot: false, skipContainer: false })
        continue
      }
      if (isCsvName(entry.name)) {
        const stemKey = stripCsvExt(entry.name).toLowerCase()
        const metaMd = mdByStem.get(stemKey)
        let titleOverride
        let iconOverride
        if (metaMd) {
          try {
            const parsedMeta = parseFrontmatter(readFileSync(path.join(directory, metaMd.name), 'utf8')).meta
            if (typeof parsedMeta.title === 'string' && parsedMeta.title.trim()) titleOverride = parsedMeta.title.trim()
            if (typeof parsedMeta.icon === 'string' && parsedMeta.icon.trim()) iconOverride = parsedMeta.icon.trim()
          } catch {
            // Ignore unreadable metadata stub.
          }
        }
        const siblingDir = dirByLower.get(stemKey)
        const rowBodyMap = new Map()
        if (siblingDir) {
          const siblingDirPath = path.join(directory, siblingDir.name)
          try {
            for (const childEntry of listEntries(siblingDirPath)) {
              if (!childEntry.isFile() || childEntry.name.startsWith('.') || !isMarkdownName(childEntry.name)) continue
              const childPath = path.join(siblingDirPath, childEntry.name)
              const parsedChild = parseFrontmatter(readFileSync(childPath, 'utf8'))
              const rowKey = stripNotionUuid(stripMarkdownExt(childEntry.name)).toLowerCase()
              rowBodyMap.set(rowKey, {
                name: childEntry.name,
                body: parsedChild.body,
                resolveImage: makeDiskImageResolver(sourceRoot, childPath),
                consumed: false,
              })
            }
          } catch {
            // Ignore unreadable sibling dir.
          }
        }
        let csvRaw = ''
        try {
          csvRaw = readFileSync(path.join(directory, entry.name), 'utf8')
        } catch {
          stats.skipped += 1
          continue
        }
        const dbResult = createDatabaseFromCsv(
          csvRaw,
          stripCsvExt(entry.name),
          nextParentId,
          { titleOverride, iconOverride, rowBodyMap },
        )
        if (siblingDir) {
          const consumedNames = new Set(
            [...rowBodyMap.values()].filter(v => v.consumed).map(v => v.name),
          )
          importDiskDirectory(
            sourceRoot,
            path.join(directory, siblingDir.name),
            dbResult?.page?.id ?? nextParentId,
            { isRoot: false, skipContainer: true, excludeMdNames: consumedNames },
          )
        }
        continue
      }
      const page = createPageFromDiskFile(sourceRoot, path.join(directory, entry.name), nextParentId)
      const stemKey = stripMarkdownExt(entry.name).toLowerCase()
      const siblingDir = dirByLower.get(stemKey)
      if (siblingDir) {
        importDiskDirectory(
          sourceRoot,
          path.join(directory, siblingDir.name),
          page?.id ?? nextParentId,
          { isRoot: false, skipContainer: true },
        )
      }
    }
    return nextParentId
  }

  try {
    if (sourceKind === 'file') {
      if (isCsvName(resolvedSource)) {
        createDatabaseFromCsv(readFileSync(resolvedSource, 'utf8'), stripCsvExt(path.basename(resolvedSource)), normalizedParentId)
      } else {
        const sourceRoot = realpathSync(path.dirname(resolvedSource))
        createPageFromDiskFile(sourceRoot, resolvedSource, normalizedParentId)
      }
    } else if (sourceKind === 'zip') {
      if (sourceStat.size > MAX_ZIP_FILE_BYTES) {
        return failure('zip-limit-exceeded', 'ZIP archive exceeds the 128 MiB limit')
      }
      const archiveBytes = readFileSync(resolvedSource)
      const imported = importZipArchive(archiveBytes, normalizedParentId)
      if (!imported.ok) return imported
    } else {
      const sourceRoot = realpathSync(resolvedSource)
      importDiskDirectory(sourceRoot, sourceRoot, normalizedParentId, { isRoot: true, skipContainer: false })
    }
  } catch (error) {
    return failure('import-failed', error instanceof Error ? error.message : String(error))
  }

  finalizeWikiLinks()

  return {
    ok: true,
    value: {
      sourceKind,
      importedPages: stats.importedPages,
      importedDatabases: stats.importedDatabases,
      assetsImported: importedAssetIds.size,
      skipped: stats.skipped,
    },
  }
}

/**
 * Import an uploaded in-memory buffer (`.md`/`.markdown` file, `.zip` archive,
 * or client-packed folder bundle ZIP) into a space.
 *
 * @param {any} store
 * @param {{ spaceId: string, parentId?: string | null, filename?: string, buffer?: Buffer | Uint8Array, kind?: 'zip' | 'file' | 'folder' | string }} options
 */
export function importMarkdownBuffer(store, { spaceId, parentId = null, filename = '', buffer, kind } = {}) {
  const target = resolveImportTarget(store, spaceId, parentId)
  if (!target.ok) return target
  const { space, normalizedParentId } = target.value

  const buf = Buffer.isBuffer(buffer) ? buffer : (buffer instanceof Uint8Array ? Buffer.from(buffer) : null)
  if (!buf || buf.length === 0) {
    return failure('bad-request', 'import payload is empty')
  }
  if (buf.length > MAX_ZIP_FILE_BYTES) {
    return failure('zip-limit-exceeded', 'Import payload exceeds the 128 MiB limit')
  }

  const safeName = typeof filename === 'string' ? filename.trim() : ''
  const lowerName = safeName.toLowerCase()
  const normKind = typeof kind === 'string' ? kind.trim().toLowerCase() : ''

  let effectiveKind = null
  if (normKind === 'folder') effectiveKind = 'folder'
  else if (normKind === 'zip' || lowerName.endsWith('.zip')) effectiveKind = 'zip'
  else if (normKind === 'file' || isMarkdownName(safeName) || isCsvName(safeName)) effectiveKind = 'file'

  if (!effectiveKind) {
    return failure('unsupported-source', 'Uploaded file must be a .md/.csv file, .zip archive, or folder bundle')
  }

  const ctx = createImportContext(store, space)
  try {
    if (effectiveKind === 'file') {
      if (isCsvName(safeName)) {
        ctx.createDatabaseFromCsv(buf.toString('utf8'), stripCsvExt(path.basename(safeName)), normalizedParentId)
      } else {
        const fallbackStem = stripMarkdownExt(path.basename(safeName || 'Imported.md')) || 'Imported'
        ctx.createPageFromMarkdown(buf.toString('utf8'), fallbackStem, normalizedParentId, () => undefined)
      }
    } else {
      const imported = ctx.importZipArchive(buf, normalizedParentId)
      if (!imported.ok) return imported
    }
  } catch (error) {
    return failure('import-failed', error instanceof Error ? error.message : String(error))
  }

  ctx.finalizeWikiLinks()

  return {
    ok: true,
    value: {
      sourceKind: effectiveKind,
      importedPages: ctx.stats.importedPages,
      importedDatabases: ctx.stats.importedDatabases,
      assetsImported: ctx.importedAssetIds.size,
      skipped: ctx.stats.skipped,
    },
  }
}

export const importMarkdown = importMarkdownFolder
