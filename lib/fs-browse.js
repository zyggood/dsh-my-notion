/**
 * Safe host directory listing & creation helpers for the Data Portability
 * folder picker (`FolderPickerDialog`).
 *
 * Strictly returns subdirectories only (never files), blocks traversal/invalid
 * folder names on creation, and exposes OS home/desktop/documents/downloads
 * shortcuts plus Windows drive roots.
 *
 * @module dsh-my-notion/lib/fs-browse
 */

import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const MAX_DIR_ENTRIES = 500
const SAFE_EXT_RE = /^\.[a-z0-9]{1,10}$/
const ILLEGAL_NAME_RE = /[\u0000-\u001f<>:"/\\|?*]/
const RESERVED_WINDOWS_NAMES = new Set([
  'CON', 'PRN', 'AUX', 'NUL',
  'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
  'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9',
])

const ok = value => ({ ok: true, value })
const fail = (code, message) => ({ ok: false, error: { code, message } })

function isExistingDirectory(dirPath) {
  try {
    return statSync(dirPath).isDirectory()
  } catch {
    return false
  }
}

function listShortcuts() {
  const home = os.homedir()
  const candidates = [
    { kind: 'home', path: home },
    { kind: 'desktop', path: path.join(home, 'Desktop') },
    { kind: 'documents', path: path.join(home, 'Documents') },
    { kind: 'downloads', path: path.join(home, 'Downloads') },
  ]
  return candidates.filter(item => isExistingDirectory(item.path))
}

const DRIVES_CACHE_TTL_MS = 30_000
let drivesCache = { at: 0, drives: /** @type {string[]} */ ([]) }

function listDrives() {
  if (process.platform !== 'win32') return []
  const now = Date.now()
  if (drivesCache.at > 0 && now - drivesCache.at < DRIVES_CACHE_TTL_MS) {
    return drivesCache.drives
  }
  const drives = []
  for (let code = 65; code <= 90; code += 1) {
    const root = `${String.fromCharCode(code)}:\\`
    try {
      if (existsSync(root)) drives.push(root)
    } catch {
      // Skip unreadable drive letters (e.g. unmounted optical/network drives).
    }
  }
  drivesCache = { at: now, drives }
  return drives
}

function normalizeExtensions(rawList) {
  const out = new Set()
  if (!Array.isArray(rawList)) return out
  for (const item of rawList) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim().toLowerCase()
    if (!trimmed) continue
    const dotted = trimmed.startsWith('.') ? trimmed : `.${trimmed}`
    if (SAFE_EXT_RE.test(dotted)) out.add(dotted)
  }
  return out
}

/**
 * List immediate subdirectories (and optionally matching files) of a host directory.
 *
 * @param {object} [opts]
 * @param {string} [opts.dir] - Target directory (defaults to `os.homedir()`).
 * @param {boolean} [opts.showHidden] - Include dot-prefixed entries.
 * @param {string[]} [opts.includeExtensions] - Optional file extensions (e.g. `['.md', '.zip']`).
 */
export function listDirectories({ dir, showHidden = false, includeExtensions = [] } = {}) {
  const raw = typeof dir === 'string' && dir.trim() ? dir.trim() : os.homedir()
  const resolved = path.resolve(raw)
  const extSet = normalizeExtensions(includeExtensions)

  if (!existsSync(resolved)) {
    return fail('not-found', `Directory does not exist: ${resolved}`)
  }
  if (!isExistingDirectory(resolved)) {
    return fail('not-a-directory', `Path is not a directory: ${resolved}`)
  }

  let dirents
  try {
    dirents = readdirSync(resolved, { withFileTypes: true })
  } catch (error) {
    return fail('permission-denied', error instanceof Error ? error.message : String(error))
  }

  const dirs = []
  const files = []
  for (const entry of dirents) {
    const name = entry.name
    if (!showHidden && name.startsWith('.')) continue
    const fullPath = path.join(resolved, name)
    let isDir = entry.isDirectory()
    let isFile = entry.isFile()
    if (!isDir && !isFile && entry.isSymbolicLink()) {
      try {
        const st = statSync(fullPath)
        isDir = st.isDirectory()
        isFile = st.isFile()
      } catch {
        continue
      }
    }
    if (isDir) {
      dirs.push({ name, path: fullPath, kind: 'dir' })
    } else if (isFile && extSet.size > 0) {
      const ext = path.extname(name).toLowerCase()
      if (!extSet.has(ext)) continue
      let size = 0
      try {
        size = statSync(fullPath).size
      } catch {
        size = 0
      }
      files.push({ name, path: fullPath, kind: 'file', ext, size })
    }
  }

  dirs.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
  files.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
  const combined = [...dirs, ...files]
  const truncated = combined.length > MAX_DIR_ENTRIES
  const entries = truncated ? combined.slice(0, MAX_DIR_ENTRIES) : combined

  const parent = path.dirname(resolved)
  const isRoot = parent === resolved

  return ok({
    currentDir: resolved,
    parentDir: isRoot ? null : parent,
    isRoot,
    shortcuts: listShortcuts(),
    drives: listDrives(),
    entries,
    truncated,
  })
}

/**
 * Validate a single new folder name (no separators, no traversal, no reserved names).
 * @param {unknown} rawName
 */
function validateFolderName(rawName) {
  if (typeof rawName !== 'string') return fail('bad-request', 'folder name must be a string')
  const trimmed = rawName.trim()
  if (!trimmed) return fail('bad-request', 'folder name cannot be empty')
  if (trimmed === '.' || trimmed === '..') return fail('bad-request', 'invalid folder name')
  if (trimmed.includes('/') || trimmed.includes('\\')) {
    return fail('bad-request', 'folder name cannot contain path separators')
  }
  if (ILLEGAL_NAME_RE.test(trimmed)) {
    return fail('bad-request', 'folder name contains illegal characters')
  }
  if (/[. ]$/.test(trimmed)) {
    return fail('bad-request', 'folder name cannot end with a dot or space')
  }
  const stem = trimmed.split('.')[0].trim().toUpperCase()
  if (RESERVED_WINDOWS_NAMES.has(stem)) {
    return fail('bad-request', `reserved folder name: ${trimmed}`)
  }
  return ok(trimmed)
}

/**
 * Create a single child folder inside an existing host directory.
 *
 * @param {object} [opts]
 * @param {string} [opts.parentDir]
 * @param {string} [opts.name]
 */
export function createDirectory({ parentDir, name } = {}) {
  const rawParent = typeof parentDir === 'string' ? parentDir.trim() : ''
  if (!rawParent) return fail('bad-request', 'parentDir is required')
  const resolvedParent = path.resolve(rawParent)
  if (!existsSync(resolvedParent)) {
    return fail('not-found', `Parent directory does not exist: ${resolvedParent}`)
  }
  if (!isExistingDirectory(resolvedParent)) {
    return fail('not-a-directory', `Parent path is not a directory: ${resolvedParent}`)
  }

  const validName = validateFolderName(name)
  if (!validName.ok) return validName

  const targetPath = path.join(resolvedParent, validName.value)
  if (path.dirname(targetPath) !== resolvedParent) {
    return fail('bad-request', 'invalid target folder path')
  }

  try {
    mkdirSync(targetPath, { recursive: false })
  } catch (error) {
    const code = error && typeof error === 'object' ? error.code : undefined
    if (code === 'EEXIST') {
      return fail('conflict', `Folder already exists: ${validName.value}`)
    }
    return fail('io-error', error instanceof Error ? error.message : String(error))
  }

  return ok({ path: targetPath, name: validName.value })
}
