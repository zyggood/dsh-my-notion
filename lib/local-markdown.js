/**
 * Direct local Markdown folder engine (`local_markdown` spaces).
 *
 * Mounts any existing host folder (e.g. a Git repo `docs/` directory or an
 * Obsidian vault) as a live My Notion space WITHOUT copying, importing, or
 * dropping metadata files inside the user's folder.
 *
 * Security invariants:
 * - Root path validated via `validateTargetDirectory(..., { rejectSystem: true })`
 *   and must already exist as a readable directory.
 * - Every target path is strictly confined inside `realpathSync(root)`.
 * - Symlinks escaping the root are ignored during scans and rejected on access.
 * - Local page/folder IDs are URL-safe and colon-free so `my-notion://page/<id>`
 *   and `shared/mention-utils.js` continue to work unchanged.
 * - Unmounting a space never deletes `local_root_path` on disk.
 *
 * @module dsh-my-notion/lib/local-markdown
 */

import { createHash, randomUUID } from 'node:crypto'
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'

import { markdownToDoc, parseFrontmatter } from '../shared/markdown-doc.js'
import { docToMarkdown, extractPlainText } from './content.js'
import { sanitizeSegment, validateTargetDirectory } from './export-mirror.js'
import {
  ALL_ALLOWED_MIMES,
  ALL_EXT_TO_MIME,
  ALLOWED_ASSET_MIMES,
  INLINE_ASSET_EXTS,
  MAX_ASSET_BYTES,
  MAX_FILE_BYTES,
  normalizeMime,
} from './store/assets.js'
import { buildSnippet } from './store/schema.js'

const LOCAL_FILE_PREFIX = 'lmdfile.'
const LOCAL_DIR_PREFIX = 'lmddir.'
const LOCAL_TRASH_PREFIX = 'lmdtrash_'

const MAX_SCAN_DEPTH = 20
const MAX_SCAN_FILES = 5000

const IGNORED_DIRS = new Set([
  '.git',
  'node_modules',
  '.obsidian',
  '.trash',
  'dist',
  'build',
  '.next',
  '.nuxt',
  '.turbo',
  '.cache',
  '__pycache__',
  '.venv',
  'venv',
  '.idea',
  '.vscode',
  'coverage',
  'target',
  'out',
])

const RESERVED_WINDOWS_NAMES = new Set([
  'CON', 'PRN', 'AUX', 'NUL',
  'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
  'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9',
])

const LOCAL_ASSET_ROUTE = '/api/dsh-my-notion/local-asset'
const WIKI_LINK_RE = /(?<!!)\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]/g
const MD_LINK_RE = /(?<!!)\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g
const FRONTMATTER_RE = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/
const RACY_CLEAN_MS = 1000

/**
 * Per-space incremental cache keyed by `${space.id}::${rootReal}`.
 * Avoids full-vault `readFileSync` on every page open, autosave, search, and graph build.
 * @type {Map<string, {
 *   spaceId: string,
 *   rootReal: string,
 *   pages: any[],
 *   fileIndex: Map<string, { relPath: string, title: string, id: string }>,
 *   fileList: { relPath: string, title: string, id: string, absPath: string, mtimeMs: number, size: number, ctimeMs: number }[],
 *   assetByBasename: Map<string, string[]>,
 *   fileEntries: Map<string, { id: string, relPath: string, title: string, absPath: string, mtimeMs: number, size: number, ctimeMs: number, hash: string, rawMarkdown: string, body: string, outgoingTargets: Set<string>, ownWrite?: boolean }>,
 *   backlinksByTargetId: Map<string, Set<string>>,
 * }>}
 */
const localSpaceCache = new Map()

/**
 * Invalidate cached scan/content/backlink state for a local Markdown space.
 * @param {string | undefined | null} spaceId
 */
export function invalidateLocalSpaceCache(spaceId) {
  if (!spaceId) {
    localSpaceCache.clear()
    return
  }
  const prefix = `${spaceId}::`
  for (const key of localSpaceCache.keys()) {
    if (key.startsWith(prefix)) localSpaceCache.delete(key)
  }
}

function isStatRacyClean(st, cached) {
  if (!cached || !st) return false
  if (cached.mtimeMs !== st.mtimeMs || cached.size !== st.size || cached.ctimeMs !== st.ctimeMs) {
    return false
  }
  return Boolean(cached.ownWrite) || (Date.now() - st.mtimeMs > RACY_CLEAN_MS)
}

function extractOutgoingTargetIds(fileRelPath, selfId, text, fileIndex) {
  const targets = new Set()
  if (typeof text !== 'string' || !text) return targets
  if (text.includes('[[')) {
    WIKI_LINK_RE.lastIndex = 0
    let m
    while ((m = WIKI_LINK_RE.exec(text)) !== null) {
      const resolved = resolveWikiTarget(m[1], fileIndex)
      if (resolved && resolved.id !== selfId) targets.add(resolved.id)
    }
  }
  if (text.includes('](')) {
    MD_LINK_RE.lastIndex = 0
    let m
    while ((m = MD_LINK_RE.exec(text)) !== null) {
      const resolved = resolveRelativeMdLink(m[1], fileRelPath, fileIndex)
      if (resolved && resolved.id !== selfId) targets.add(resolved.id)
    }
  }
  return targets
}

function setFileOutgoingEdges(cache, fileRelPath, nextTargets, prevTargets) {
  if (prevTargets) {
    for (const targetId of prevTargets) {
      const set = cache.backlinksByTargetId.get(targetId)
      if (set) {
        set.delete(fileRelPath)
        if (set.size === 0) cache.backlinksByTargetId.delete(targetId)
      }
    }
  }
  for (const targetId of nextTargets) {
    let set = cache.backlinksByTargetId.get(targetId)
    if (!set) {
      set = new Set()
      cache.backlinksByTargetId.set(targetId, set)
    }
    set.add(fileRelPath)
  }
}

function getBacklinksFromCache(cache, targetId) {
  const sources = cache.backlinksByTargetId.get(targetId)
  if (!sources || sources.size === 0) return []
  const out = []
  for (const srcRel of sources) {
    const entry = cache.fileEntries.get(srcRel)
    if (!entry) continue
    out.push({
      id: entry.id,
      spaceId: cache.spaceId,
      title: entry.title,
      icon: null,
    })
  }
  return out
}

function getOrHydrateFileEntry(cache, fileMeta, forceRead = false) {
  const existing = cache.fileEntries.get(fileMeta.relPath)
  let st = null
  if (!forceRead && existing) {
    st = { mtimeMs: fileMeta.mtimeMs, size: fileMeta.size, ctimeMs: fileMeta.ctimeMs }
    if (isStatRacyClean(st, existing)) return existing
  }
  let rawMarkdown
  try {
    rawMarkdown = readFileSync(fileMeta.absPath, 'utf8')
    st = statSync(fileMeta.absPath)
  } catch {
    return existing ?? null
  }
  const hash = sha256Text(rawMarkdown)
  if (existing && existing.hash === hash) {
    existing.mtimeMs = st.mtimeMs
    existing.size = st.size
    existing.ctimeMs = st.ctimeMs
    existing.ownWrite = false
    return existing
  }
  const { body } = splitFrontmatterRaw(rawMarkdown)
  const prevTargets = existing?.outgoingTargets ?? null
  const outgoingTargets = extractOutgoingTargetIds(fileMeta.relPath, fileMeta.id, rawMarkdown, cache.fileIndex)
  const updated = {
    id: fileMeta.id,
    relPath: fileMeta.relPath,
    title: fileMeta.title,
    absPath: fileMeta.absPath,
    mtimeMs: st.mtimeMs,
    size: st.size,
    ctimeMs: st.ctimeMs,
    hash,
    rawMarkdown,
    body,
    outgoingTargets,
    ownWrite: false,
  }
  cache.fileEntries.set(fileMeta.relPath, updated)
  setFileOutgoingEdges(cache, fileMeta.relPath, outgoingTargets, prevTargets)
  return updated
}

function getOrRefreshSpaceCache(space, { hydrateAll = false } = {}) {
  const scan = scanLocalSpaceInternal(space)
  const cacheKey = `${space.id}::${scan.rootReal}`
  const prev = localSpaceCache.get(cacheKey)

  // Check if the set of markdown files changed (links need re-resolution if so).
  let topologyChanged = !prev || prev.fileList.length !== scan.fileList.length
  if (!topologyChanged && prev) {
    for (const file of scan.fileList) {
      if (!prev.fileEntries.has(file.relPath)) {
        topologyChanged = true
        break
      }
    }
  }

  const cache = {
    spaceId: space.id,
    rootReal: scan.rootReal,
    pages: scan.pages,
    fileIndex: scan.fileIndex,
    fileList: scan.fileList,
    assetByBasename: scan.assetByBasename,
    fileEntries: new Map(),
    backlinksByTargetId: new Map(),
  }

  for (const file of scan.fileList) {
    const oldEntry = prev?.fileEntries.get(file.relPath)
    if (oldEntry && !topologyChanged && isStatRacyClean(file, oldEntry)) {
      cache.fileEntries.set(file.relPath, oldEntry)
      setFileOutgoingEdges(cache, file.relPath, oldEntry.outgoingTargets, null)
    } else if (oldEntry && topologyChanged && isStatRacyClean(file, oldEntry)) {
      const nextTargets = extractOutgoingTargetIds(file.relPath, file.id, oldEntry.rawMarkdown, cache.fileIndex)
      oldEntry.outgoingTargets = nextTargets
      cache.fileEntries.set(file.relPath, oldEntry)
      setFileOutgoingEdges(cache, file.relPath, nextTargets, null)
    } else if (hydrateAll) {
      getOrHydrateFileEntry(cache, file, true)
    } else {
      // Carry forward stale entry so subsequent hydration can detect unchanged hash;
      // backlinks will be hydrated below only when needed.
      if (oldEntry) {
        cache.fileEntries.set(file.relPath, oldEntry)
        setFileOutgoingEdges(cache, file.relPath, oldEntry.outgoingTargets, null)
      }
    }
  }

  localSpaceCache.set(cacheKey, cache)
  return cache
}

function hydrateMissingOrChangedFiles(cache) {
  for (const file of cache.fileList) {
    const existing = cache.fileEntries.get(file.relPath)
    if (!existing || !isStatRacyClean(file, existing)) {
      getOrHydrateFileEntry(cache, file, false)
    }
  }
}

const ok = value => ({ ok: true, value })
const fail = (code, message, extra) => ({ ok: false, error: { code, message, ...(extra || {}) } })

function sha256Text(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex')
}

export function isMarkdownFilename(name) {
  const lower = String(name ?? '').toLowerCase()
  return lower.endsWith('.md') || lower.endsWith('.markdown')
}

export function stripMarkdownExt(name) {
  return String(name ?? '').replace(/\.(?:md|markdown)$/i, '')
}

function getMarkdownExt(name) {
  const m = /\.(?:md|markdown)$/i.exec(String(name ?? ''))
  return m ? m[0] : '.md'
}

export function isLocalMarkdownId(id) {
  return typeof id === 'string' && (id.startsWith(LOCAL_FILE_PREFIX) || id.startsWith(LOCAL_DIR_PREFIX))
}

export function isLocalTrashId(id) {
  return typeof id === 'string' && id.startsWith(LOCAL_TRASH_PREFIX)
}

function hasReservedSegment(relPosix) {
  for (const seg of relPosix.split('/')) {
    const firstDot = seg.indexOf('.')
    const stem = (firstDot === -1 ? seg : seg.slice(0, firstDot)).trim().toUpperCase()
    if (RESERVED_WINDOWS_NAMES.has(stem)) return true
  }
  return false
}

/**
 * Validate and normalize a POSIX relative path inside a local Markdown space.
 * Rejects absolute paths, drive letters, `..`, null bytes, and reserved names.
 *
 * @param {unknown} raw
 * @param {{ allowEmpty?: boolean }} [opts]
 * @returns {string | null}
 */
export function normalizeRelPath(raw, { allowEmpty = false } = {}) {
  if (typeof raw !== 'string') return null
  if (raw.includes('\u0000')) return null
  const slashed = raw.replace(/\\/g, '/').trim()
  if (!slashed) return allowEmpty ? '' : null
  if (slashed.startsWith('/') || /^[A-Za-z]:/.test(slashed)) return null
  const rawParts = slashed.split('/')
  const parts = []
  for (const part of rawParts) {
    if (!part || part === '.') continue
    if (part === '..') return null
    parts.push(part)
  }
  if (parts.length === 0) return allowEmpty ? '' : null
  const normalized = parts.join('/')
  if (hasReservedSegment(normalized)) return null
  return normalized
}

/**
 * Encode a deterministic URL-safe ID without colons (safe inside `my-notion://page/<id>`).
 * @param {string} spaceId
 * @param {'file' | 'folder'} entryKind
 * @param {string} posixRelPath
 */
export function encodeLocalId(spaceId, entryKind, posixRelPath) {
  const prefix = entryKind === 'folder' ? LOCAL_DIR_PREFIX : LOCAL_FILE_PREFIX
  const encoded = Buffer.from(posixRelPath, 'utf8').toString('base64url')
  return `${prefix}${spaceId}.${encoded}`
}

/**
 * Parse a local Markdown file or folder ID.
 * @param {unknown} id
 * @returns {{ entryKind: 'file' | 'folder', spaceId: string, relPath: string } | null}
 */
export function parseLocalId(id) {
  if (typeof id !== 'string') return null
  let entryKind
  let rest
  if (id.startsWith(LOCAL_FILE_PREFIX)) {
    entryKind = 'file'
    rest = id.slice(LOCAL_FILE_PREFIX.length)
  } else if (id.startsWith(LOCAL_DIR_PREFIX)) {
    entryKind = 'folder'
    rest = id.slice(LOCAL_DIR_PREFIX.length)
  } else {
    return null
  }
  const dot = rest.indexOf('.')
  if (dot <= 0 || dot >= rest.length - 1) return null
  const spaceId = rest.slice(0, dot)
  const b64 = rest.slice(dot + 1)
  if (!/^[A-Za-z0-9_-]+$/.test(spaceId) || !/^[A-Za-z0-9_-]+$/.test(b64)) return null
  let decoded
  try {
    decoded = Buffer.from(b64, 'base64url').toString('utf8')
  } catch {
    return null
  }
  const relPath = normalizeRelPath(decoded)
  if (!relPath) return null
  return { entryKind, spaceId, relPath }
}

/**
 * Validate a host directory intended to be mounted as a `local_markdown` space.
 * @param {unknown} rawPath
 * @returns {{ ok: true, value: string } | { ok: false, error: { code: string, message: string } }}
 */
export function validateLocalRootPath(rawPath) {
  const checked = validateTargetDirectory(rawPath, { rejectSystem: true })
  if (!checked.ok) return checked
  const resolved = checked.value
  if (!existsSync(resolved)) {
    return fail('not-found', `Directory does not exist: ${resolved}`)
  }
  let st
  try {
    st = statSync(resolved)
  } catch (err) {
    return fail('invalid-target-dir', err instanceof Error ? err.message : String(err))
  }
  if (!st.isDirectory()) {
    return fail('invalid-target-dir', `Path is not a directory: ${resolved}`)
  }
  try {
    readdirSync(resolved)
  } catch (err) {
    return fail('permission-denied', err instanceof Error ? err.message : String(err))
  }
  return ok(resolved)
}

function isInsideOrEqualRoot(rootReal, candidateReal) {
  const rel = path.relative(rootReal, candidateReal)
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))
}

function resolveRootReal(space) {
  if (!space || space.storageKind !== 'local_markdown' || !space.localRootPath) {
    return fail('bad-request', 'space is not a local Markdown space')
  }
  if (!existsSync(space.localRootPath)) {
    return fail('not-found', `Local folder not found: ${space.localRootPath}`)
  }
  try {
    const rootReal = realpathSync(space.localRootPath)
    if (!statSync(rootReal).isDirectory()) {
      return fail('not-found', `Local root is not a directory: ${space.localRootPath}`)
    }
    return ok(rootReal)
  } catch (err) {
    return fail('permission-denied', err instanceof Error ? err.message : String(err))
  }
}

/**
 * Safely resolve a relative path inside `rootReal`, guarding against traversal
 * and symlink escape.
 *
 * @param {string} rootReal
 * @param {string} rawRelPath
 * @param {{ mustExist?: boolean, allowEmpty?: boolean }} [opts]
 */
export function resolveSafeLocalPath(rootReal, rawRelPath, { mustExist = true, allowEmpty = false } = {}) {
  const relPath = normalizeRelPath(rawRelPath, { allowEmpty })
  if (relPath === null) {
    return fail('invalid-path', `Unsafe or invalid relative path: ${String(rawRelPath)}`)
  }
  const absPath = relPath === '' ? rootReal : path.resolve(rootReal, ...relPath.split('/'))
  if (!isInsideOrEqualRoot(rootReal, absPath)) {
    return fail('invalid-path', 'Path escapes mounted local folder')
  }

  if (mustExist) {
    if (!existsSync(absPath)) {
      return fail('not-found', `Path not found: ${relPath || '/'}`)
    }
    let realTarget
    try {
      realTarget = realpathSync(absPath)
    } catch {
      return fail('not-found', `Path cannot be resolved: ${relPath || '/'}`)
    }
    if (!isInsideOrEqualRoot(rootReal, realTarget)) {
      return fail('invalid-path', 'Symlink escapes mounted local folder')
    }
    return ok({ relPath, absPath: realTarget })
  }

  // Non-existing target: verify deepest existing ancestor stays inside `rootReal`.
  let ancestor = absPath
  while (!existsSync(ancestor)) {
    const parent = path.dirname(ancestor)
    if (parent === ancestor) break
    ancestor = parent
  }
  if (existsSync(ancestor)) {
    let ancestorReal
    try {
      ancestorReal = realpathSync(ancestor)
    } catch {
      return fail('invalid-path', 'Target parent cannot be resolved')
    }
    if (!isInsideOrEqualRoot(rootReal, ancestorReal)) {
      return fail('invalid-path', 'Target escapes mounted local folder via symlink')
    }
  }
  // If the target itself already exists as a symlink, verify its target too.
  try {
    const lst = lstatSync(absPath)
    if (lst.isSymbolicLink()) {
      const realTarget = realpathSync(absPath)
      if (!isInsideOrEqualRoot(rootReal, realTarget)) {
        return fail('invalid-path', 'Symlink escapes mounted local folder')
      }
    }
  } catch {
    // Target does not exist — expected for creation.
  }
  return ok({ relPath, absPath })
}

/**
 * Split leading YAML frontmatter verbatim while preserving BOM and dominant EOL.
 * @param {string} rawText
 */
export function splitFrontmatterRaw(rawText) {
  let text = typeof rawText === 'string' ? rawText : ''
  let bom = ''
  if (text.charCodeAt(0) === 0xFEFF) {
    bom = '\uFEFF'
    text = text.slice(1)
  }
  const crlfCount = (text.match(/\r\n/g) || []).length
  const lfOnlyCount = (text.match(/(?<!\r)\n/g) || []).length
  const eol = crlfCount > lfOnlyCount ? '\r\n' : '\n'

  const match = FRONTMATTER_RE.exec(text)
  if (!match) {
    return { bom, frontmatterRaw: '', body: text, eol, meta: {} }
  }
  const frontmatterRaw = match[0]
  const body = text.slice(frontmatterRaw.length)
  const parsed = parseFrontmatter(text)
  return { bom, frontmatterRaw, body, eol, meta: parsed.meta }
}

function buildLocalAssetUrl(spaceId, assetRelPath) {
  return `${LOCAL_ASSET_ROUTE}?spaceId=${encodeURIComponent(spaceId)}&path=${encodeURIComponent(assetRelPath)}`
}

function parseLocalAssetUrl(url, expectedSpaceId) {
  if (typeof url !== 'string') return null
  if (!url.startsWith(`${LOCAL_ASSET_ROUTE}?`)) return null
  try {
    const parsed = new URL(url, 'http://localhost')
    if (parsed.pathname !== LOCAL_ASSET_ROUTE) return null
    const spaceId = parsed.searchParams.get('spaceId') || ''
    const relPath = parsed.searchParams.get('path') || ''
    if (expectedSpaceId && spaceId !== expectedSpaceId) return null
    return normalizeRelPath(relPath)
  } catch {
    return null
  }
}

function formatRelativePosix(fromDir, targetRelPath) {
  const rel = path.posix.relative(fromDir || '.', targetRelPath)
  if (!rel) return targetRelPath
  if (rel.startsWith('.') || rel.startsWith('/')) return rel
  return `./${rel}`
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

/**
 * Scan a `local_markdown` space into PageMeta-compatible entries (folders + `.md` files).
 * Also collects a lookup index of files and asset basenames for link/image resolution.
 *
 * @param {any} space
 * @returns {{ pages: any[], fileIndex: Map<string, { relPath: string, title: string, id: string }>, fileList: { relPath: string, title: string, id: string, absPath: string, mtimeMs: number }[], assetByBasename: Map<string, string[]> }}
 */
export function scanLocalSpaceInternal(space) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) {
    throw Object.assign(new Error(rootRes.error.message), { code: rootRes.error.code })
  }
  const rootReal = rootRes.value
  const pages = []
  const fileIndex = new Map()
  const fileList = []
  const assetByBasename = new Map()
  let fileCount = 0

  const addFileIndexKey = (key, entry) => {
    const lower = key.toLowerCase()
    if (!fileIndex.has(lower)) fileIndex.set(lower, entry)
  }

  /**
   * @param {string} absDir
   * @param {string} relDir
   * @param {number} depth
   * @returns {boolean} True if this directory should be included (has `.md` descendant or is empty).
   */
  const walk = (absDir, relDir, depth) => {
    if (depth > MAX_SCAN_DEPTH || fileCount >= MAX_SCAN_FILES) return false
    let dirents
    try {
      dirents = readdirSync(absDir, { withFileTypes: true })
    } catch {
      return false
    }

    let visibleCount = 0
    const subDirs = []
    const mdFiles = []

    for (const dirent of dirents) {
      const name = dirent.name
      if (!name || name.startsWith('.')) continue
      if (IGNORED_DIRS.has(name) && dirent.isDirectory()) continue
      visibleCount += 1

      const childAbs = path.join(absDir, name)
      const childRel = relDir ? `${relDir}/${name}` : name

      let isDir = dirent.isDirectory()
      let isFile = dirent.isFile()
      if (dirent.isSymbolicLink()) {
        try {
          const realChild = realpathSync(childAbs)
          if (!isInsideOrEqualRoot(rootReal, realChild)) continue
          const st = statSync(realChild)
          isDir = st.isDirectory()
          isFile = st.isFile()
        } catch {
          continue
        }
      }

      if (isDir) {
        if (IGNORED_DIRS.has(name)) continue
        subDirs.push({ name, absPath: childAbs, relPath: childRel })
      } else if (isFile) {
        if (isMarkdownFilename(name)) {
          mdFiles.push({ name, absPath: childAbs, relPath: childRel })
        } else {
          const ext = path.extname(name).toLowerCase().slice(1)
          if (ext && Object.hasOwn(ALL_EXT_TO_MIME, ext)) {
            const key = name.toLowerCase()
            const list = assetByBasename.get(key)
            if (list) list.push(childRel)
            else assetByBasename.set(key, [childRel])
          }
        }
      }
    }

    subDirs.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
    mdFiles.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))

    const parentId = relDir ? encodeLocalId(space.id, 'folder', relDir) : null
    const includedChildren = []
    let order = 1000

    for (const sub of subDirs) {
      if (fileCount >= MAX_SCAN_FILES) break
      const keep = walk(sub.absPath, sub.relPath, depth + 1)
      if (!keep) continue
      let st
      try {
        st = statSync(sub.absPath)
      } catch {
        continue
      }
      const folderId = encodeLocalId(space.id, 'folder', sub.relPath)
      const node = {
        id: folderId,
        spaceId: space.id,
        parentId,
        sortOrder: order,
        title: sub.name,
        icon: '📁',
        cover: null,
        isFavorite: false,
        isFullWidth: false,
        isLocked: false,
        isTrashed: false,
        trashedAt: null,
        kind: 'folder',
        storageKind: 'local_markdown',
        localEntryKind: 'folder',
        localRelPath: sub.relPath,
        localMtimeMs: st.mtimeMs,
        databaseId: null,
        sessionId: null,
        createdAt: Math.round(st.birthtimeMs || st.mtimeMs),
        updatedAt: Math.round(st.mtimeMs),
      }
      includedChildren.push(node)
      order += 1000
    }

    for (const file of mdFiles) {
      if (fileCount >= MAX_SCAN_FILES) break
      fileCount += 1
      let st
      try {
        st = statSync(file.absPath)
      } catch {
        continue
      }
      const id = encodeLocalId(space.id, 'file', file.relPath)
      const title = stripMarkdownExt(file.name)
      const relNoExt = stripMarkdownExt(file.relPath)
      const indexEntry = { relPath: file.relPath, title, id }
      addFileIndexKey(relNoExt, indexEntry)
      addFileIndexKey(title, indexEntry)
      fileList.push({ ...indexEntry, absPath: file.absPath, mtimeMs: st.mtimeMs, size: st.size, ctimeMs: st.ctimeMs })

      const node = {
        id,
        spaceId: space.id,
        parentId,
        sortOrder: order,
        title,
        icon: null,
        cover: null,
        isFavorite: false,
        isFullWidth: false,
        isLocked: false,
        isTrashed: false,
        trashedAt: null,
        kind: 'page',
        storageKind: 'local_markdown',
        localEntryKind: 'file',
        localRelPath: file.relPath,
        localMtimeMs: st.mtimeMs,
        databaseId: null,
        sessionId: null,
        createdAt: Math.round(st.birthtimeMs || st.mtimeMs),
        updatedAt: Math.round(st.mtimeMs),
      }
      includedChildren.push(node)
      order += 1000
    }

    for (const child of includedChildren) pages.push(child)
    return includedChildren.length > 0 || visibleCount === 0
  }

  walk(rootReal, '', 0)
  return { rootReal, pages, fileIndex, fileList, assetByBasename }
}

/**
 * Public scanner returning `{ pages }` compatible with bootstrap/rescan.
 * @param {any} space
 */
export function scanLocalSpace(space) {
  const { pages } = scanLocalSpaceInternal(space)
  return { pages }
}

function buildBreadcrumbs(space, relPath, entryKind) {
  if (!relPath) return []
  const parts = relPath.split('/')
  const crumbs = []
  let acc = ''
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i]
    acc = acc ? `${acc}/${part}` : part
    const isLast = i === parts.length - 1
    if (isLast && entryKind === 'file') {
      crumbs.push({
        id: encodeLocalId(space.id, 'file', acc),
        spaceId: space.id,
        title: stripMarkdownExt(part),
        icon: null,
        isTrashed: false,
      })
    } else {
      crumbs.push({
        id: encodeLocalId(space.id, 'folder', acc),
        spaceId: space.id,
        title: part,
        icon: '📁',
        isTrashed: false,
      })
    }
  }
  return crumbs
}

function resolveWikiTarget(rawTarget, fileIndex) {
  const cleaned = String(rawTarget ?? '').trim().split('#')[0].trim().replace(/\\/g, '/')
  if (!cleaned) return null
  const noExt = stripMarkdownExt(cleaned)
  const lowerFull = noExt.toLowerCase()
  if (fileIndex.has(lowerFull)) return fileIndex.get(lowerFull)
  const base = path.posix.basename(noExt).toLowerCase()
  if (fileIndex.has(base)) return fileIndex.get(base)
  return null
}

function resolveRelativeMdLink(rawHref, sourceRelPath, fileIndex) {
  const href = String(rawHref ?? '').trim()
  if (!href || /^(?:[a-zA-Z][a-zA-Z\d+.-]*:|\/\/|#)/.test(href)) return null
  const decoded = safeDecode(href.split(/[?#]/, 1)[0]).replace(/\\/g, '/')
  if (!isMarkdownFilename(decoded)) return null
  const sourceDir = path.posix.dirname(sourceRelPath)
  const joined = sourceDir === '.' ? decoded : path.posix.join(sourceDir, decoded)
  const normalized = normalizeRelPath(joined)
  if (!normalized) return null
  const key = stripMarkdownExt(normalized).toLowerCase()
  return fileIndex.get(key) ?? null
}

function createLocalImageResolver(space, rootReal, pageRelPath, assetByBasename) {
  const pageDir = path.posix.dirname(pageRelPath)
  const dirPrefix = pageDir === '.' ? '' : pageDir

  const tryRelCandidate = (candidateRaw) => {
    const norm = normalizeRelPath(candidateRaw)
    if (!norm) return null
    const checked = resolveSafeLocalPath(rootReal, norm, { mustExist: true })
    if (!checked.ok) return null
    try {
      if (!statSync(checked.value.absPath).isFile()) return null
    } catch {
      return null
    }
    return buildLocalAssetUrl(space.id, checked.value.relPath)
  }

  return (src) => {
    if (typeof src !== 'string') return undefined
    const trimmed = src.trim()
    if (!trimmed) return undefined
    if (/^(?:[a-zA-Z][a-zA-Z\d+.-]*:|\/\/|\/api\/)/.test(trimmed)) return undefined

    const decoded = safeDecode(trimmed.split(/[?#]/, 1)[0]).replace(/\\/g, '/')
    if (!decoded) return undefined

    // 1. Direct relative path from the Markdown file's directory.
    if (!decoded.startsWith('/')) {
      const joined = dirPrefix ? path.posix.join(dirPrefix, decoded) : decoded
      const hit = tryRelCandidate(joined)
      if (hit) return hit
    }

    // 2. Root-relative path inside mounted space.
    const rootCandidate = decoded.replace(/^\/+/, '')
    const rootHit = tryRelCandidate(rootCandidate)
    if (rootHit) return rootHit

    // 3. Obsidian-style bare filename / attachment folder fallback.
    if (!decoded.includes('/')) {
      const localAssetsHit = tryRelCandidate(dirPrefix ? `${dirPrefix}/assets/${decoded}` : `assets/${decoded}`)
      if (localAssetsHit) return localAssetsHit
      const rootAssetsHit = tryRelCandidate(`assets/${decoded}`)
      if (rootAssetsHit) return rootAssetsHit
      const byName = assetByBasename.get(decoded.toLowerCase())
      if (byName && byName.length > 0) {
        return buildLocalAssetUrl(space.id, byName[0])
      }
    }

    return undefined
  }
}

function collectBacklinks(targetId, targetRelPath, fileList, fileIndex) {
  const backlinks = []
  const seen = new Set()
  for (const file of fileList) {
    if (file.relPath === targetRelPath) continue
    let text
    try {
      text = readFileSync(file.absPath, 'utf8')
    } catch {
      continue
    }
    let matched = false
    if (text.includes('[[')) {
      WIKI_LINK_RE.lastIndex = 0
      let m
      while ((m = WIKI_LINK_RE.exec(text)) !== null) {
        const resolved = resolveWikiTarget(m[1], fileIndex)
        if (resolved && resolved.id === targetId) {
          matched = true
          break
        }
      }
    }
    if (!matched && text.includes('](')) {
      MD_LINK_RE.lastIndex = 0
      let m
      while ((m = MD_LINK_RE.exec(text)) !== null) {
        const resolved = resolveRelativeMdLink(m[1], file.relPath, fileIndex)
        if (resolved && resolved.id === targetId) {
          matched = true
          break
        }
      }
    }
    if (matched && !seen.has(file.id)) {
      seen.add(file.id)
      backlinks.push({
        id: file.id,
        spaceId: parseLocalId(file.id)?.spaceId ?? '',
        title: file.title,
        icon: null,
      })
    }
  }
  return backlinks
}

/**
 * Read a local Markdown file or folder as a full `PageBundle`.
 *
 * @param {any} space
 * @param {'file' | 'folder'} entryKind
 * @param {string} rawRelPath
 */
export function readLocalEntry(space, entryKind, rawRelPath) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value
  const safe = resolveSafeLocalPath(rootReal, rawRelPath, { mustExist: true })
  if (!safe.ok) return safe
  const { relPath, absPath } = safe.value

  let st
  try {
    st = statSync(absPath)
  } catch (err) {
    return fail('not-found', err instanceof Error ? err.message : String(err))
  }

  let cache
  try {
    cache = getOrRefreshSpaceCache(space, { hydrateAll: false })
  } catch (err) {
    return fail(err?.code || 'io-error', err instanceof Error ? err.message : String(err))
  }

  const id = encodeLocalId(space.id, entryKind, relPath)
  const parentDir = path.posix.dirname(relPath)
  const parentId = parentDir === '.' ? null : encodeLocalId(space.id, 'folder', parentDir)

  if (entryKind === 'folder') {
    if (!st.isDirectory()) return fail('not-found', `Not a directory: ${relPath}`)
    const children = cache.pages.filter(p => p.parentId === id)
    return ok({
      page: {
        id,
        spaceId: space.id,
        parentId,
        sortOrder: 0,
        title: path.posix.basename(relPath),
        icon: '📁',
        cover: null,
        isFavorite: false,
        isFullWidth: false,
        isLocked: false,
        isTrashed: false,
        trashedAt: null,
        kind: 'folder',
        storageKind: 'local_markdown',
        localEntryKind: 'folder',
        localRelPath: relPath,
        localMtimeMs: st.mtimeMs,
        contentJson: { type: 'doc', content: [{ type: 'paragraph' }] },
        plainText: '',
        createdAt: Math.round(st.birthtimeMs || st.mtimeMs),
        updatedAt: Math.round(st.mtimeMs),
      },
      breadcrumbs: buildBreadcrumbs(space, relPath, 'folder'),
      children,
      backlinks: [],
    })
  }

  if (!st.isFile() || !isMarkdownFilename(relPath)) {
    return fail('not-found', `Not a Markdown file: ${relPath}`)
  }

  const fileMeta = cache.fileList.find(f => f.relPath === relPath) ?? {
    id,
    relPath,
    title: stripMarkdownExt(path.posix.basename(relPath)),
    absPath,
    mtimeMs: st.mtimeMs,
    size: st.size,
    ctimeMs: st.ctimeMs,
  }
  const entry = getOrHydrateFileEntry(cache, fileMeta, false)
  if (!entry) {
    return fail('io-error', `Failed to read file: ${relPath}`)
  }
  hydrateMissingOrChangedFiles(cache)

  const rawMarkdown = entry.rawMarkdown
  const localHash = entry.hash
  const { frontmatterRaw, body, meta } = splitFrontmatterRaw(rawMarkdown)
  const resolveImage = createLocalImageResolver(space, rootReal, relPath, cache.assetByBasename)
  const resolvePageLink = (targetTitle) => {
    const hit = resolveWikiTarget(targetTitle, cache.fileIndex)
    return hit ? { pageId: hit.id, title: hit.title } : null
  }
  const contentJson = markdownToDoc(body, { resolveImage, resolvePageLink })
  const plainText = extractPlainText(contentJson)
  const backlinks = getBacklinksFromCache(cache, id)

  return ok({
    page: {
      id,
      spaceId: space.id,
      parentId,
      sortOrder: 0,
      title: stripMarkdownExt(path.posix.basename(relPath)),
      icon: null,
      cover: null,
      isFavorite: false,
      isFullWidth: false,
      isLocked: false,
      isTrashed: false,
      trashedAt: null,
      kind: 'page',
      storageKind: 'local_markdown',
      localEntryKind: 'file',
      localRelPath: relPath,
      localMtimeMs: st.mtimeMs,
      localHash,
      rawMarkdown,
      frontmatterRaw,
      frontmatterMeta: meta,
      contentJson,
      plainText,
      createdAt: Math.round(st.birthtimeMs || st.mtimeMs),
      updatedAt: Math.round(st.mtimeMs),
    },
    breadcrumbs: buildBreadcrumbs(space, relPath, 'file'),
    children: [],
    backlinks,
  })
}

/**
 * Lightweight stat + hash check for external-change polling.
 * Uses cached hash when `(mtimeMs, size, ctimeMs)` are unchanged and racy-clean.
 * @param {any} space
 * @param {string} rawRelPath
 */
export function statLocalFile(space, rawRelPath) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return ok({ exists: false })
  const rootReal = rootRes.value
  const safe = resolveSafeLocalPath(rootReal, rawRelPath, { mustExist: false })
  if (!safe.ok) return safe
  if (!existsSync(safe.value.absPath)) return ok({ exists: false })
  try {
    const st = statSync(safe.value.absPath)
    if (!st.isFile()) return ok({ exists: false })
    const cacheKey = `${space.id}::${rootReal}`
    const cache = localSpaceCache.get(cacheKey)
    const cached = cache?.fileEntries.get(safe.value.relPath)
    if (isStatRacyClean(st, cached)) {
      return ok({
        exists: true,
        hash: cached.hash,
        mtimeMs: st.mtimeMs,
        size: st.size,
      })
    }
    const raw = readFileSync(safe.value.absPath, 'utf8')
    const hash = sha256Text(raw)
    if (cached && cached.hash === hash) {
      cached.mtimeMs = st.mtimeMs
      cached.size = st.size
      cached.ctimeMs = st.ctimeMs
      cached.ownWrite = false
    } else if (cache && cached) {
      const { body } = splitFrontmatterRaw(raw)
      const prevTargets = cached.outgoingTargets
      const nextTargets = extractOutgoingTargetIds(safe.value.relPath, cached.id, raw, cache.fileIndex)
      cached.mtimeMs = st.mtimeMs
      cached.size = st.size
      cached.ctimeMs = st.ctimeMs
      cached.hash = hash
      cached.rawMarkdown = raw
      cached.body = body
      cached.outgoingTargets = nextTargets
      cached.ownWrite = false
      setFileOutgoingEdges(cache, safe.value.relPath, nextTargets, prevTargets)
    }
    return ok({
      exists: true,
      hash,
      mtimeMs: st.mtimeMs,
      size: st.size,
    })
  } catch {
    return ok({ exists: false })
  }
}

function allocateUniqueFilePath(absDir, stem, ext = '.md') {
  const base = sanitizeSegment(stem || 'Untitled')
  let candidate = `${base}${ext}`
  let idx = 2
  const existing = new Set(
    existsSync(absDir) ? readdirSync(absDir).map(n => n.toLocaleLowerCase()) : [],
  )
  while (existing.has(candidate.toLocaleLowerCase())) {
    candidate = `${base} ${idx}${ext}`
    idx += 1
  }
  return candidate
}

/**
 * Create a new Markdown file directly inside a `local_markdown` space.
 */
export function createLocalPage(space, { parentRelPath = '', title = '', rawMarkdown, contentJson } = {}) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value
  const safeDir = resolveSafeLocalPath(rootReal, parentRelPath || '', { mustExist: true, allowEmpty: true })
  if (!safeDir.ok) return safeDir
  if (!statSync(safeDir.value.absPath).isDirectory()) {
    return fail('bad-request', 'parent path is not a directory')
  }

  const fileName = allocateUniqueFilePath(safeDir.value.absPath, title.trim() || 'Untitled', '.md')
  const relPath = safeDir.value.relPath ? `${safeDir.value.relPath}/${fileName}` : fileName
  const absPath = path.join(safeDir.value.absPath, fileName)

  let text
  if (typeof rawMarkdown === 'string') {
    text = rawMarkdown
  } else if (contentJson) {
    text = docToMarkdown(contentJson)
  } else if (title.trim()) {
    text = `# ${title.trim()}\n\n`
  } else {
    text = ''
  }

  try {
    writeFileSync(absPath, text, 'utf8')
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }
  invalidateLocalSpaceCache(space.id)
  return readLocalEntry(space, 'file', relPath)
}

function validateSingleFolderName(rawName) {
  if (typeof rawName !== 'string') return fail('bad-request', 'folder name must be a string')
  const trimmed = rawName.trim()
  if (!trimmed || trimmed === '.' || trimmed === '..') {
    return fail('bad-request', 'invalid folder name')
  }
  if (trimmed.includes('/') || trimmed.includes('\\')) {
    return fail('bad-request', 'folder name cannot contain path separators')
  }
  if (/[\u0000-\u001f<>:"/\\|?*]/.test(trimmed) || /[. ]$/.test(trimmed)) {
    return fail('bad-request', 'folder name contains illegal characters')
  }
  const stem = trimmed.split('.')[0].trim().toUpperCase()
  if (RESERVED_WINDOWS_NAMES.has(stem)) {
    return fail('bad-request', `reserved folder name: ${trimmed}`)
  }
  return ok(trimmed)
}

/**
 * Create a new subdirectory inside a `local_markdown` space.
 */
export function createLocalFolder(space, { parentRelPath = '', name } = {}) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value
  const safeParent = resolveSafeLocalPath(rootReal, parentRelPath || '', { mustExist: true, allowEmpty: true })
  if (!safeParent.ok) return safeParent
  if (!statSync(safeParent.value.absPath).isDirectory()) {
    return fail('bad-request', 'parent path is not a directory')
  }
  const validName = validateSingleFolderName(name)
  if (!validName.ok) return validName

  const relPath = safeParent.value.relPath ? `${safeParent.value.relPath}/${validName.value}` : validName.value
  const absPath = path.join(safeParent.value.absPath, validName.value)
  try {
    mkdirSync(absPath, { recursive: false })
  } catch (err) {
    if (err && typeof err === 'object' && err.code === 'EEXIST') {
      return fail('conflict', `Folder already exists: ${validName.value}`)
    }
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }
  invalidateLocalSpaceCache(space.id)
  return readLocalEntry(space, 'folder', relPath)
}

function renameWithCaseSupport(oldAbs, newAbs) {
  if (oldAbs === newAbs) return
  const oldDir = path.dirname(oldAbs)
  const newDir = path.dirname(newAbs)
  const isCaseOnly = oldDir === newDir && path.basename(oldAbs).toLocaleLowerCase() === path.basename(newAbs).toLocaleLowerCase()
  if (isCaseOnly) {
    const tmp = path.join(oldDir, `.mn-tmp-${randomUUID().slice(0, 8)}-${path.basename(newAbs)}`)
    renameSync(oldAbs, tmp)
    renameSync(tmp, newAbs)
    return
  }
  renameSync(oldAbs, newAbs)
}

/**
 * Save changes directly to a local Markdown file with optimistic conflict detection.
 */
export function saveLocalPage(space, rawRelPath, { title, rawMarkdown, contentJson, expectedHash, force = false } = {}) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value
  const safe = resolveSafeLocalPath(rootReal, rawRelPath, { mustExist: true })
  if (!safe.ok) return safe
  const { relPath, absPath } = safe.value
  if (!statSync(absPath).isFile() || !isMarkdownFilename(relPath)) {
    return fail('not-found', `Not a Markdown file: ${relPath}`)
  }

  let currentText
  let currentStat
  try {
    currentText = readFileSync(absPath, 'utf8')
    currentStat = statSync(absPath)
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }
  const actualHash = sha256Text(currentText)
  if (expectedHash && actualHash !== expectedHash && !force) {
    return fail('conflict', 'File was modified externally on disk', {
      diskHash: actualHash,
      diskMarkdown: currentText,
      diskMtimeMs: currentStat.mtimeMs,
    })
  }

  const pageDir = path.posix.dirname(relPath)
  const dirPrefix = pageDir === '.' ? '' : pageDir
  const { bom, frontmatterRaw, eol } = splitFrontmatterRaw(currentText)

  let nextText = currentText
  if (typeof rawMarkdown === 'string') {
    // Byte-for-byte write from Source / Split mode (zero reformatting).
    nextText = rawMarkdown
  } else if (contentJson !== undefined) {
    const rewriteImageSrc = (src) => {
      const assetRel = parseLocalAssetUrl(src, space.id)
      if (!assetRel) return src
      return formatRelativePosix(dirPrefix, assetRel)
    }
    let bodyMd = docToMarkdown(contentJson, undefined, { rewriteImageSrc })
    if (eol === '\r\n') {
      bodyMd = bodyMd.replace(/\r?\n/g, '\r\n')
    }
    if (frontmatterRaw) {
      const sep = frontmatterRaw.endsWith('\n\n') || frontmatterRaw.endsWith('\r\n\r\n')
        ? ''
        : (bodyMd ? eol : '')
      nextText = `${bom}${frontmatterRaw}${sep}${bodyMd}`
    } else {
      nextText = `${bom}${bodyMd}`
    }
  }

  let targetRelPath = relPath
  let targetAbsPath = absPath
  const currentBase = path.posix.basename(relPath)
  const currentStem = stripMarkdownExt(currentBase)
  const ext = getMarkdownExt(currentBase)

  if (typeof title === 'string') {
    const desiredStem = sanitizeSegment(title.trim() || currentStem)
    if (desiredStem && desiredStem !== currentStem) {
      const newFileName = `${desiredStem}${ext}`
      const parentAbs = path.dirname(absPath)
      const candidateAbs = path.join(parentAbs, newFileName)
      const isCaseOnly = newFileName.toLocaleLowerCase() === currentBase.toLocaleLowerCase()
      if (!isCaseOnly) {
        const siblingNames = new Set(readdirSync(parentAbs).map(n => n.toLocaleLowerCase()))
        if (siblingNames.has(newFileName.toLocaleLowerCase())) {
          return fail('conflict', `A file named "${newFileName}" already exists`)
        }
      }
      targetAbsPath = candidateAbs
      targetRelPath = dirPrefix ? `${dirPrefix}/${newFileName}` : newFileName
    }
  }

  try {
    if (nextText !== currentText) {
      writeFileSync(absPath, nextText, 'utf8')
    }
    if (targetAbsPath !== absPath) {
      renameWithCaseSupport(absPath, targetAbsPath)
    }
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }

  const oldId = encodeLocalId(space.id, 'file', relPath)
  const renamed = targetAbsPath !== absPath

  // Fast path: content-only save on a cached space updates ONLY this file's cache entry & edges.
  const cacheKey = `${space.id}::${rootReal}`
  const cache = !renamed ? localSpaceCache.get(cacheKey) : null
  if (cache) {
    try {
      const st = statSync(targetAbsPath)
      const nextHash = sha256Text(nextText)
      const parsedNext = splitFrontmatterRaw(nextText)
      const prevEntry = cache.fileEntries.get(relPath)
      const prevTargets = prevEntry?.outgoingTargets ?? null
      const nextTargets = extractOutgoingTargetIds(relPath, oldId, nextText, cache.fileIndex)
      cache.fileEntries.set(relPath, {
        id: oldId,
        relPath,
        title: currentStem,
        absPath: targetAbsPath,
        mtimeMs: st.mtimeMs,
        size: st.size,
        ctimeMs: st.ctimeMs,
        hash: nextHash,
        rawMarkdown: nextText,
        body: parsedNext.body,
        outgoingTargets: nextTargets,
        ownWrite: true,
      })
      setFileOutgoingEdges(cache, relPath, nextTargets, prevTargets)

      const resolveImage = createLocalImageResolver(space, rootReal, relPath, cache.assetByBasename)
      const resolvePageLink = (targetTitle) => {
        const hit = resolveWikiTarget(targetTitle, cache.fileIndex)
        return hit ? { pageId: hit.id, title: hit.title } : null
      }
      const nextDoc = contentJson !== undefined
        ? contentJson
        : markdownToDoc(parsedNext.body, { resolveImage, resolvePageLink })
      const plainText = extractPlainText(nextDoc)
      const parentId = dirPrefix ? encodeLocalId(space.id, 'folder', dirPrefix) : null

      return ok({
        page: {
          id: oldId,
          spaceId: space.id,
          parentId,
          sortOrder: 0,
          title: currentStem,
          icon: null,
          cover: null,
          isFavorite: false,
          isFullWidth: false,
          isLocked: false,
          isTrashed: false,
          trashedAt: null,
          kind: 'page',
          storageKind: 'local_markdown',
          localEntryKind: 'file',
          localRelPath: relPath,
          localMtimeMs: st.mtimeMs,
          localHash: nextHash,
          rawMarkdown: nextText,
          frontmatterRaw: parsedNext.frontmatterRaw,
          frontmatterMeta: parsedNext.meta,
          contentJson: nextDoc,
          plainText,
          createdAt: Math.round(st.birthtimeMs || st.mtimeMs),
          updatedAt: Math.round(st.mtimeMs),
        },
        backlinks: getBacklinksFromCache(cache, oldId),
      })
    } catch {
      invalidateLocalSpaceCache(space.id)
    }
  }

  if (renamed) {
    invalidateLocalSpaceCache(space.id)
  }
  const read = readLocalEntry(space, 'file', targetRelPath)
  if (!read.ok) return read
  const actuallyRenamed = read.value.page.id !== oldId
  return ok({
    page: {
      ...read.value.page,
      ...(actuallyRenamed ? { renamedFromId: oldId } : {}),
    },
    backlinks: read.value.backlinks,
  })
}

/**
 * Rename a folder inside a `local_markdown` space.
 */
export function renameLocalFolder(space, rawRelPath, newName) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value
  const safe = resolveSafeLocalPath(rootReal, rawRelPath, { mustExist: true })
  if (!safe.ok) return safe
  const { relPath, absPath } = safe.value
  if (!statSync(absPath).isDirectory()) {
    return fail('not-found', `Not a directory: ${relPath}`)
  }
  const validName = validateSingleFolderName(newName)
  if (!validName.ok) return validName

  const currentBase = path.posix.basename(relPath)
  if (validName.value === currentBase) {
    const read = readLocalEntry(space, 'folder', relPath)
    return read.ok ? ok({ page: read.value.page, backlinks: [] }) : read
  }

  const parentAbs = path.dirname(absPath)
  const candidateAbs = path.join(parentAbs, validName.value)
  const isCaseOnly = validName.value.toLocaleLowerCase() === currentBase.toLocaleLowerCase()
  if (!isCaseOnly) {
    const siblingNames = new Set(readdirSync(parentAbs).map(n => n.toLocaleLowerCase()))
    if (siblingNames.has(validName.value.toLocaleLowerCase())) {
      return fail('conflict', `A folder named "${validName.value}" already exists`)
    }
  }

  try {
    renameWithCaseSupport(absPath, candidateAbs)
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }

  invalidateLocalSpaceCache(space.id)
  const dirPrefix = path.posix.dirname(relPath)
  const newRelPath = dirPrefix === '.' ? validName.value : `${dirPrefix}/${validName.value}`
  const read = readLocalEntry(space, 'folder', newRelPath)
  if (!read.ok) return read
  const oldId = encodeLocalId(space.id, 'folder', relPath)
  return ok({
    page: { ...read.value.page, renamedFromId: oldId },
    backlinks: [],
  })
}

/**
 * Move a `.md` file or folder to another folder inside the same `local_markdown` space.
 */
export function moveLocalEntry(space, rawRelPath, entryKind, targetParentRelPath = '') {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value
  const srcSafe = resolveSafeLocalPath(rootReal, rawRelPath, { mustExist: true })
  if (!srcSafe.ok) return srcSafe
  const dstDirSafe = resolveSafeLocalPath(rootReal, targetParentRelPath || '', { mustExist: true, allowEmpty: true })
  if (!dstDirSafe.ok) return dstDirSafe
  if (!statSync(dstDirSafe.value.absPath).isDirectory()) {
    return fail('bad-request', 'target parent is not a directory')
  }

  const srcRel = srcSafe.value.relPath
  const dstDirRel = dstDirSafe.value.relPath
  if (entryKind === 'folder' && (dstDirRel === srcRel || dstDirRel.startsWith(`${srcRel}/`))) {
    return fail('cycle-detected', 'cannot move a folder inside itself or its descendant')
  }

  const baseName = path.posix.basename(srcRel)
  const dstRel = dstDirRel ? `${dstDirRel}/${baseName}` : baseName
  if (dstRel === srcRel) {
    const read = readLocalEntry(space, entryKind, srcRel)
    return read.ok ? ok(read.value.page) : read
  }
  const dstAbs = path.join(dstDirSafe.value.absPath, baseName)
  const existing = new Set(readdirSync(dstDirSafe.value.absPath).map(n => n.toLocaleLowerCase()))
  if (existing.has(baseName.toLocaleLowerCase())) {
    return fail('conflict', `"${baseName}" already exists in target folder`)
  }

  try {
    renameSync(srcSafe.value.absPath, dstAbs)
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }

  invalidateLocalSpaceCache(space.id)
  const read = readLocalEntry(space, entryKind, dstRel)
  return read.ok ? ok(read.value.page) : read
}

function movePathSafe(src, dest) {
  mkdirSync(path.dirname(dest), { recursive: true })
  try {
    renameSync(src, dest)
  } catch (err) {
    if (err && typeof err === 'object' && err.code === 'EXDEV') {
      cpSync(src, dest, { recursive: true })
      rmSync(src, { recursive: true, force: true })
    } else {
      throw err
    }
  }
}

/**
 * Move a local `.md` file or folder into My Notion's recoverable trash dir
 * (`<dataDir>/local-trash/<spaceId>/<trashId>/<basename>`) so the user's
 * mounted folder stays 100% clean.
 */
export function trashLocalEntry(store, space, rawRelPath, entryKind) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const safe = resolveSafeLocalPath(rootRes.value, rawRelPath, { mustExist: true })
  if (!safe.ok) return safe
  const { relPath, absPath } = safe.value
  const oldId = encodeLocalId(space.id, entryKind, relPath)
  const trashId = `${LOCAL_TRASH_PREFIX}${randomUUID().replace(/-/g, '').slice(0, 12)}`
  const baseName = path.posix.basename(relPath)
  const trashRelPath = path.posix.join(space.id, trashId, baseName)
  const destAbs = path.join(store.localTrashDir, space.id, trashId, baseName)
  const trashedAt = Date.now()
  const title = entryKind === 'folder' ? baseName : stripMarkdownExt(baseName)

  // Collect IDs of descendant entries if trashing a folder so UI cleans them up too.
  const trashedIds = [oldId]
  if (entryKind === 'folder') {
    try {
      const scan = scanLocalSpaceInternal(space)
      const prefix = `${relPath}/`
      for (const p of scan.pages) {
        if (p.localRelPath && p.localRelPath.startsWith(prefix)) {
          trashedIds.push(p.id)
        }
      }
    } catch {
      // Ignore scan error during trash.
    }
  }

  try {
    movePathSafe(absPath, destAbs)
    store.insertLocalTrash({
      id: trashId,
      spaceId: space.id,
      originalRelPath: relPath,
      trashRelPath,
      title,
      entryKind,
      trashedAt,
    })
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }

  invalidateLocalSpaceCache(space.id)
  return ok({ id: oldId, trashedIds, trashedAt })
}

/**
 * Restore a trashed local Markdown file or folder back into its mounted folder.
 */
export function restoreLocalEntry(store, trashRecord) {
  const space = store.getSpace(trashRecord.spaceId)
  if (!space || space.storageKind !== 'local_markdown') {
    return fail('not-found', 'mounted local space no longer exists')
  }
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value

  const srcAbs = path.join(store.localTrashDir, ...trashRecord.trashRelPath.split('/'))
  if (!existsSync(srcAbs)) {
    store.deleteLocalTrash(trashRecord.id)
    return fail('not-found', 'trashed file is missing from trash storage')
  }

  const origDirRel = path.posix.dirname(trashRecord.originalRelPath)
  const targetDirRel = origDirRel === '.' ? '' : origDirRel
  const dstDirSafe = resolveSafeLocalPath(rootReal, targetDirRel, { mustExist: false, allowEmpty: true })
  if (!dstDirSafe.ok) return dstDirSafe
  mkdirSync(dstDirSafe.value.absPath, { recursive: true })

  const origBase = path.posix.basename(trashRecord.originalRelPath)
  let targetBase = origBase
  if (trashRecord.entryKind === 'file') {
    targetBase = allocateUniqueFilePath(dstDirSafe.value.absPath, stripMarkdownExt(origBase), getMarkdownExt(origBase))
  } else {
    const existing = new Set(readdirSync(dstDirSafe.value.absPath).map(n => n.toLocaleLowerCase()))
    let idx = 2
    while (existing.has(targetBase.toLocaleLowerCase())) {
      targetBase = `${origBase} (${idx})`
      idx += 1
    }
  }

  const finalAbs = path.join(dstDirSafe.value.absPath, targetBase)
  const finalRel = targetDirRel ? `${targetDirRel}/${targetBase}` : targetBase
  try {
    movePathSafe(srcAbs, finalAbs)
    rmSync(path.join(store.localTrashDir, trashRecord.spaceId, trashRecord.id), { recursive: true, force: true })
    store.deleteLocalTrash(trashRecord.id)
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }

  invalidateLocalSpaceCache(space.id)
  const read = readLocalEntry(space, trashRecord.entryKind, finalRel)
  return read.ok ? ok(read.value.page) : read
}

export function purgeLocalTrashEntry(store, trashRecord) {
  try {
    rmSync(path.join(store.localTrashDir, trashRecord.spaceId, trashRecord.id), { recursive: true, force: true })
  } catch {
    // Best-effort removal.
  }
  store.deleteLocalTrash(trashRecord.id)
  return ok({ id: trashRecord.id, purged: true })
}

export function emptyLocalTrash(store) {
  const rows = store.listLocalTrash()
  for (const row of rows) {
    try {
      rmSync(path.join(store.localTrashDir, row.spaceId, row.id), { recursive: true, force: true })
    } catch {
      // Best-effort removal.
    }
  }
  store.clearLocalTrash()
  return rows.length
}

/**
 * Case-insensitive English & CJK substring search across a `local_markdown` space.
 */
export function searchLocalSpace(space, rawQuery, limit = 20) {
  const q = typeof rawQuery === 'string' ? rawQuery.trim() : ''
  if (!q) return []
  const lowerQ = q.toLowerCase()
  let cache
  try {
    cache = getOrRefreshSpaceCache(space, { hydrateAll: false })
    hydrateMissingOrChangedFiles(cache)
  } catch {
    return []
  }

  const results = []
  for (const file of cache.fileList) {
    const entry = cache.fileEntries.get(file.relPath)
    if (!entry) continue
    const body = entry.body
    const lowerTitle = file.title.toLowerCase()
    const lowerBody = body.toLowerCase()
    const titleHit = lowerTitle.includes(lowerQ)
    const bodyHit = lowerBody.includes(lowerQ)
    if (!titleHit && !bodyHit) continue

    const info = buildSnippet(file.title, body, q)
    results.push({
      id: file.id,
      spaceId: space.id,
      spaceName: space.name,
      spaceIcon: space.icon,
      title: file.title,
      icon: null,
      updatedAt: Math.round(entry.mtimeMs),
      snippet: info.snippet,
      matchField: info.matchField,
      titleSegments: info.titleSegments,
      snippetSegments: info.snippetSegments,
      storageKind: 'local_markdown',
      localRelPath: file.relPath,
    })
  }

  results.sort((a, b) => {
    if (a.matchField !== b.matchField) return a.matchField === 'title' ? -1 : 1
    return b.updatedAt - a.updatedAt
  })
  return results.slice(0, limit)
}

/**
 * Build knowledge-graph nodes and edges (`[[wiki-links]]` + relative `.md` links).
 */
export function buildLocalSpaceGraph(space) {
  let cache
  try {
    cache = getOrRefreshSpaceCache(space, { hydrateAll: false })
    hydrateMissingOrChangedFiles(cache)
  } catch {
    return { nodes: [], edges: [] }
  }

  const degree = new Map()
  const edges = []
  const edgeSet = new Set()

  const addEdge = (source, target) => {
    if (!source || !target || source === target) return
    const key = `${source}::${target}`
    if (edgeSet.has(key)) return
    edgeSet.add(key)
    edges.push({ source, target, kind: 'page_link' })
    degree.set(source, (degree.get(source) ?? 0) + 1)
    degree.set(target, (degree.get(target) ?? 0) + 1)
  }

  for (const file of cache.fileList) {
    const entry = cache.fileEntries.get(file.relPath)
    if (!entry) continue
    for (const targetId of entry.outgoingTargets) {
      addEdge(file.id, targetId)
    }
  }

  const nodes = cache.fileList.map(file => ({
    id: file.id,
    spaceId: space.id,
    spaceName: space.name,
    title: file.title,
    icon: null,
    kind: 'page',
    degree: degree.get(file.id) ?? 0,
  }))

  return { nodes, edges }
}

/**
 * Save an uploaded image or attachment inside the local space's `assets/` folder.
 * Prefers `<root>/assets` if it already exists and `<pageDir>/assets` does not;
 * otherwise writes to `<pageDir>/assets`.
 */
export function saveLocalAsset(space, pageRelPath, bytes, rawMimeType, rawFilename = '') {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const rootReal = rootRes.value

  const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes || [])
  if (buf.length === 0) return fail('bad-request', 'uploaded file is empty')

  const extNoDot = path.extname(String(rawFilename || '')).toLowerCase().slice(1)
  const normMime = normalizeMime(rawMimeType || '')
  const resolvedMime = (normMime && Object.hasOwn(ALL_ALLOWED_MIMES, normMime))
    ? normMime
    : (extNoDot && Object.hasOwn(ALL_EXT_TO_MIME, extNoDot) ? normalizeMime(ALL_EXT_TO_MIME[extNoDot]) : '')
  if (!resolvedMime || !Object.hasOwn(ALL_ALLOWED_MIMES, resolvedMime)) {
    return fail('unsupported-mime', `Unsupported file type: ${rawMimeType || extNoDot || 'unknown'}`)
  }

  const isImage = Object.hasOwn(ALLOWED_ASSET_MIMES, resolvedMime)
  const cap = isImage ? MAX_ASSET_BYTES : MAX_FILE_BYTES
  if (buf.length > cap) {
    return fail('asset-too-large', `File exceeds ${cap} bytes limit`)
  }

  const safeExtNoDot = (extNoDot && Object.hasOwn(ALL_EXT_TO_MIME, extNoDot))
    ? extNoDot
    : ALL_ALLOWED_MIMES[resolvedMime]
  const safeExt = `.${safeExtNoDot}`
  const rawStem = path.basename(String(rawFilename || ''), path.extname(String(rawFilename || '')))
  const stem = sanitizeSegment(rawStem || (isImage ? 'image' : 'file'))

  const pageDirRaw = pageRelPath ? path.posix.dirname(pageRelPath) : '.'
  const pageDir = pageDirRaw === '.' ? '' : pageDirRaw
  const pageAssetsAbs = pageDir ? path.join(rootReal, ...pageDir.split('/'), 'assets') : path.join(rootReal, 'assets')
  const rootAssetsAbs = path.join(rootReal, 'assets')
  const useRootAssets = Boolean(pageDir) && existsSync(rootAssetsAbs) && !existsSync(pageAssetsAbs)
  const targetAssetsDirRel = useRootAssets ? 'assets' : (pageDir ? `${pageDir}/assets` : 'assets')

  const safeDir = resolveSafeLocalPath(rootReal, targetAssetsDirRel, { mustExist: false })
  if (!safeDir.ok) return safeDir
  mkdirSync(safeDir.value.absPath, { recursive: true })

  const existing = new Set(readdirSync(safeDir.value.absPath).map(n => n.toLocaleLowerCase()))
  let fileName = `${stem}${safeExt}`
  let idx = 2
  while (existing.has(fileName.toLocaleLowerCase())) {
    fileName = `${stem}-${idx}${safeExt}`
    idx += 1
  }

  const assetRelPath = `${targetAssetsDirRel}/${fileName}`
  const assetAbsPath = path.join(safeDir.value.absPath, fileName)
  try {
    writeFileSync(assetAbsPath, buf)
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }

  const relativePath = formatRelativePosix(pageDir, assetRelPath)
  const url = buildLocalAssetUrl(space.id, assetRelPath)
  const sha256 = createHash('sha256').update(buf).digest('hex')
  return ok({
    assetId: fileName,
    assetRelPath,
    relativePath,
    url,
    mimeType: resolvedMime,
    ext: safeExtNoDot,
    size: buf.length,
    sha256,
    deduplicated: false,
    filename: fileName,
  })
}

/**
 * Resolve a local asset path + metadata safely without reading file bytes into memory.
 */
export function resolveLocalAssetInfo(space, rawAssetRelPath) {
  const rootRes = resolveRootReal(space)
  if (!rootRes.ok) return rootRes
  const safe = resolveSafeLocalPath(rootRes.value, rawAssetRelPath, { mustExist: true })
  if (!safe.ok) return safe

  const { relPath, absPath } = safe.value
  let st
  try {
    st = statSync(absPath)
  } catch {
    return fail('not-found', `Asset not found: ${relPath}`)
  }
  if (!st.isFile()) return fail('not-found', `Asset is not a file: ${relPath}`)

  const extNoDot = path.extname(absPath).toLowerCase().slice(1)
  const mimeType = extNoDot && Object.hasOwn(ALL_EXT_TO_MIME, extNoDot) ? ALL_EXT_TO_MIME[extNoDot] : ''
  if (!mimeType) {
    return fail('unsupported-mime', `Asset extension not allowed: .${extNoDot || '(none)'}`)
  }

  return ok({
    absPath,
    size: st.size,
    mtimeMs: st.mtimeMs,
    mimeType,
    inline: INLINE_ASSET_EXTS.has(extNoDot),
    filename: path.posix.basename(relPath),
  })
}

/**
 * Safely read a local asset strictly confined inside `space.localRootPath`.
 */
export function readLocalAsset(space, rawAssetRelPath) {
  const info = resolveLocalAssetInfo(space, rawAssetRelPath)
  if (!info.ok) return info
  let bytes
  try {
    bytes = readFileSync(info.value.absPath)
  } catch (err) {
    return fail('io-error', err instanceof Error ? err.message : String(err))
  }
  return ok({
    bytes,
    mimeType: info.value.mimeType,
    inline: info.value.inline,
    filename: info.value.filename,
    size: info.value.size,
    mtimeMs: info.value.mtimeMs,
  })
}
