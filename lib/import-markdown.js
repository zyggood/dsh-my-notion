/**
 * Markdown import helpers: a small, dependency-free Markdown -> TipTap
 * converter plus a recursive folder importer for My Notion.
 *
 * @module dsh-my-notion/lib/import-markdown
 */

import {
  lstatSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from 'node:fs'
import path from 'node:path'

import { readZipBuffer } from './zip.js'
import { isFenceStart, markdownToDoc, parseFrontmatter } from './markdown-doc.js'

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
    if (!name.startsWith('.') && isMarkdownName(name)) return true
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
    if (entry.isFile() && isMarkdownName(entry.name)) return true
    if (entry.isDirectory() && diskHasMarkdown(path.join(directory, entry.name), stats)) return true
  }
  return false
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
  if (typeof spaceId !== 'string' || spaceId.trim() === '') {
    return failure('missing-space-id', 'spaceId is required')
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
    else if (lower === '.md' || lower === '.markdown') sourceKind = 'file'
    else {
      return failure('unsupported-source', 'Source must be a folder, a .md file, or a .zip archive')
    }
  } else if (!sourceStat.isDirectory()) {
    return failure('unsupported-source', 'Source must be a folder, a .md file, or a .zip archive')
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

  const imageCache = new Map()
  const importedAssetIds = new Set()
  const failedImages = new Set()
  const stats = { importedPages: 0, skipped: 0 }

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
    stats.importedPages += 1
    return created
  }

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

  const importDiskDirectory = (sourceRoot, directory, targetParentId, { isRoot = false, skipContainer = false } = {}) => {
    let entries
    try {
      entries = listEntries(directory)
    } catch {
      stats.skipped += 1
      return targetParentId
    }

    const mdEntries = []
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
        mdEntries.push(entry)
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
    const remainingMd = mdEntries.filter(entry => !picked || entry.name !== picked.name)
    const mdStems = new Set(remainingMd.map(entry => stripMarkdownExt(entry.name).toLowerCase()))
    const combined = [
      ...remainingMd,
      ...dirEntries,
    ].sort((a, b) => a.name.localeCompare(b.name))

    for (const entry of combined) {
      if (entry.isDirectory()) {
        if (mdStems.has(entry.name.toLowerCase())) continue
        importDiskDirectory(sourceRoot, path.join(directory, entry.name), nextParentId, { isRoot: false, skipContainer: false })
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

  const importVirtualDir = (fileMap, node, targetParentId, { isRoot = false, skipContainer = false } = {}) => {
    const mdEntries = []
    for (const entry of node.files.values()) {
      const lower = entry.name.toLowerCase()
      if (lower.startsWith('.')) {
        stats.skipped += 1
        continue
      }
      if (isMarkdownName(entry.name)) mdEntries.push(entry)
      else stats.skipped += 1
    }
    mdEntries.sort((a, b) => a.name.localeCompare(b.name))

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
    const remainingMd = mdEntries.filter(entry => !picked || entry.name !== picked.name)
    const mdStems = new Set(remainingMd.map(entry => stripMarkdownExt(entry.name).toLowerCase()))
    const combined = [
      ...remainingMd.map(entry => ({ kind: 'file', name: entry.name, entry })),
      ...dirEntries.map(entry => ({ kind: 'dir', name: entry.name, entry })),
    ].sort((a, b) => a.name.localeCompare(b.name))

    for (const item of combined) {
      if (item.kind === 'dir') {
        if (mdStems.has(item.name.toLowerCase())) continue
        importVirtualDir(fileMap, item.entry, nextParentId, { isRoot: false, skipContainer: false })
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

  try {
    if (sourceKind === 'file') {
      const sourceRoot = realpathSync(path.dirname(resolvedSource))
      createPageFromDiskFile(sourceRoot, resolvedSource, normalizedParentId)
    } else if (sourceKind === 'zip') {
      if (sourceStat.size > MAX_ZIP_FILE_BYTES) {
        return failure('zip-limit-exceeded', 'ZIP archive exceeds the 128 MiB limit')
      }
      const archiveBytes = readFileSync(resolvedSource)
      let parsed = readZipBuffer(archiveBytes)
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
      importVirtualDir(fileMap, root, normalizedParentId, { isRoot: true, skipContainer: false })
    } else {
      const sourceRoot = realpathSync(resolvedSource)
      importDiskDirectory(sourceRoot, sourceRoot, normalizedParentId, { isRoot: true, skipContainer: false })
    }
  } catch (error) {
    return failure('import-failed', error instanceof Error ? error.message : String(error))
  }

  return {
    ok: true,
    value: {
      sourceKind,
      importedPages: stats.importedPages,
      assetsImported: importedAssetIds.size,
      skipped: stats.skipped,
    },
  }
}

export const importMarkdown = importMarkdownFolder
