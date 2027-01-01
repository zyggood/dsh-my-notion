/**
 * Online SQLite backup, manifest inspection, and integrity validation.
 *
 * @module dsh-my-notion/lib/backup
 */

import { createHash } from 'node:crypto'
import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

import { validateTargetDirectory } from './export-mirror.js'

const MANIFEST_NAME = 'backup-manifest.json'
const SQLITE_NAME = 'workspace.sqlite'
const HASH_RE = /^[a-f0-9]{64}$/

function failure(code, message) {
  return { ok: false, error: { code, message } }
}

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex')
}

function resolveBackupRoot(targetDir) {
  const checked = validateTargetDirectory(targetDir, { rejectSystem: true })
  if (!checked.ok) {
    return failure('invalid-target-dir', checked.error.message)
  }
  const resolved = checked.value
  try {
    mkdirSync(resolved, { recursive: true })
  } catch (error) {
    return failure('invalid-target-dir', error instanceof Error ? error.message : String(error))
  }
  try {
    if (!statSync(resolved).isDirectory()) {
      return failure('invalid-target-dir', 'targetDir is not a directory')
    }
  } catch {
    return failure('invalid-target-dir', 'targetDir cannot be inspected')
  }
  return { ok: true, value: resolved }
}

function backupTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-')
}

function uniqueBackupDirectory(targetDir) {
  const base = `my-notion-backup-${backupTimestamp()}`
  let candidate = path.join(targetDir, base)
  let suffix = 2
  while (existsSync(candidate)) {
    candidate = path.join(targetDir, `${base}-${suffix}`)
    suffix += 1
  }
  mkdirSync(candidate, { recursive: false })
  return candidate
}

function vacuumInto(sourceDbPath, destinationDbPath) {
  let db = null
  try {
    db = new DatabaseSync(sourceDbPath)
    db.exec('PRAGMA busy_timeout = 5000;')
    db.prepare('VACUUM INTO ?').run(destinationDbPath)
    return existsSync(destinationDbPath) && statSync(destinationDbPath).isFile()
  } catch {
    return false
  } finally {
    try {
      db?.close()
    } catch {
      // Best effort close of the temporary backup connection.
    }
  }
}

function copyWithCheckpoint(sourceDbPath, destinationDbPath) {
  let db = null
  try {
    db = new DatabaseSync(sourceDbPath)
    db.exec('PRAGMA busy_timeout = 5000;')
    db.exec('PRAGMA wal_checkpoint(TRUNCATE);')
  } catch {
    // Even if a checkpoint is unavailable, copyFileSync below is the documented
    // last-resort fallback. Any committed WAL pages remain available to SQLite.
  } finally {
    try {
      db?.close()
    } catch {
      // Ignore close failures in the fallback path.
    }
  }
  copyFileSync(sourceDbPath, destinationDbPath)
}

function readDatabaseCounts(sqlitePath, store) {
  let db = null
  try {
    db = new DatabaseSync(sqlitePath, { readOnly: true })
    const spaces = db.prepare('SELECT COUNT(*) AS count FROM spaces').get()
    const pages = db.prepare('SELECT COUNT(*) AS count FROM pages').get()
    return {
      spaceCount: Number(spaces?.count ?? 0),
      pageCount: Number(pages?.count ?? 0),
    }
  } catch {
    try {
      return {
        spaceCount: store.listSpaces().length,
        pageCount: store.listPagesMeta({
          includeTrashed: true,
          includeRows: true,
          includeInlineDatabases: true,
        }).length,
      }
    } catch {
      return { spaceCount: 0, pageCount: 0 }
    }
  } finally {
    try {
      db?.close()
    } catch {
      // Read-only inspection helper; ignore close failures during fallback.
    }
  }
}

function copyAssets(sourceAssetsDir, backupDir) {
  const destinationRoot = path.join(backupDir, 'assets')
  if (!sourceAssetsDir || !existsSync(sourceAssetsDir)) {
    return { assetCount: 0, assets: [] }
  }
  let sourceStat
  try {
    sourceStat = statSync(sourceAssetsDir)
  } catch {
    return { assetCount: 0, assets: [] }
  }
  if (!sourceStat.isDirectory()) {
    return { assetCount: 0, assets: [] }
  }

  mkdirSync(destinationRoot, { recursive: true })
  const assets = []

  const walk = (directory) => {
    const entries = readdirSync(directory, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name))
    for (const entry of entries) {
      const sourcePath = path.join(directory, entry.name)
      if (entry.isSymbolicLink()) continue
      if (entry.isDirectory()) {
        walk(sourcePath)
        continue
      }
      if (!entry.isFile()) continue
      const relativePath = path.relative(sourceAssetsDir, sourcePath).split(path.sep).join('/')
      const destinationPath = path.join(destinationRoot, ...relativePath.split('/'))
      mkdirSync(path.dirname(destinationPath), { recursive: true })
      const bytes = readFileSync(sourcePath)
      copyFileSync(sourcePath, destinationPath)
      assets.push({
        path: relativePath,
        sha256: sha256(bytes),
        size: bytes.length,
      })
    }
  }
  walk(sourceAssetsDir)

  return {
    assetCount: assets.length,
    assets,
  }
}

/**
 * Create a timestamped point-in-time SQLite + assets backup.
 *
 * @param {any} store
 * @param {{ targetDir: string }} options
 */
export function createBackup(store, { targetDir } = {}) {
  try {
    if (!store || typeof store.dbPath !== 'string' || !existsSync(store.dbPath)) {
      return failure('store-db-missing', 'store database path does not exist')
    }
    const root = resolveBackupRoot(targetDir)
    if (!root.ok) return root
    const backupDir = uniqueBackupDirectory(root.value)
    const sqlitePath = path.join(backupDir, SQLITE_NAME)

    let vacuumSucceeded = false
    if (typeof store.backupTo === 'function') {
      try {
        vacuumSucceeded = Boolean(store.backupTo(sqlitePath))
          && existsSync(sqlitePath)
          && statSync(sqlitePath).isFile()
      } catch {
        vacuumSucceeded = false
      }
    }
    if (!vacuumSucceeded) {
      try {
        if (existsSync(sqlitePath)) unlinkSync(sqlitePath)
      } catch {
        // Continue to secondary fallback below.
      }
      vacuumSucceeded = vacuumInto(store.dbPath, sqlitePath)
    }
    if (!vacuumSucceeded) {
      try {
        if (existsSync(sqlitePath)) unlinkSync(sqlitePath)
      } catch {
        // Continue to the copy fallback; copyFileSync will report a hard error.
      }
      copyWithCheckpoint(store.dbPath, sqlitePath)
    }
    if (!existsSync(sqlitePath)) {
      return failure('backup-failed', 'workspace.sqlite was not created')
    }

    const sqliteSha256 = sha256(readFileSync(sqlitePath))
    const counts = readDatabaseCounts(sqlitePath, store)
    const copiedAssets = copyAssets(store.assetsDir, backupDir)
    const createdAt = new Date().toISOString()
    const manifest = {
      version: 1,
      createdAt,
      sqliteSha256,
      spaceCount: counts.spaceCount,
      pageCount: counts.pageCount,
      assetCount: copiedAssets.assetCount,
      assets: copiedAssets.assets,
    }
    const manifestPath = path.join(backupDir, MANIFEST_NAME)
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)

    return {
      ok: true,
      value: {
        backupDir,
        manifestPath,
        manifest,
      },
    }
  } catch (error) {
    return failure('backup-failed', error instanceof Error ? error.message : String(error))
  }
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function validateManifest(value) {
  if (!isPlainObject(value)) return 'manifest must be a JSON object'
  if (value.version !== 1) return 'manifest.version must be 1'
  if (typeof value.createdAt !== 'string' || !value.createdAt.trim()) {
    return 'manifest.createdAt must be a non-empty string'
  }
  if (Number.isNaN(Date.parse(value.createdAt))) return 'manifest.createdAt must be a valid date'
  if (typeof value.sqliteSha256 !== 'string' || !HASH_RE.test(value.sqliteSha256)) {
    return 'manifest.sqliteSha256 must be a lowercase SHA-256 hex digest'
  }
  for (const field of ['spaceCount', 'pageCount', 'assetCount']) {
    if (!Number.isInteger(value[field]) || value[field] < 0) {
      return `manifest.${field} must be a non-negative integer`
    }
  }
  if (!Array.isArray(value.assets)) return 'manifest.assets must be an array'
  for (const asset of value.assets) {
    if (!isPlainObject(asset) || typeof asset.path !== 'string' || !asset.path.trim()) {
      return 'each manifest asset must have a non-empty path'
    }
    if (asset.sha256 !== undefined && (typeof asset.sha256 !== 'string' || !HASH_RE.test(asset.sha256))) {
      return `asset ${asset.path} has an invalid sha256`
    }
    if (asset.size !== undefined && (!Number.isInteger(asset.size) || asset.size < 0)) {
      return `asset ${asset.path} has an invalid size`
    }
  }
  return null
}

/**
 * Read and structurally validate a backup manifest without changing anything.
 *
 * @param {string} backupDir
 */
export function inspectBackup(backupDir) {
  if (typeof backupDir !== 'string' || backupDir.trim() === '') {
    return failure('invalid-backup-dir', 'backupDir must be a non-empty path')
  }
  const resolved = path.resolve(backupDir.trim())
  let directoryStat
  try {
    directoryStat = statSync(resolved)
  } catch {
    return failure('backup-not-found', `backup directory not found: ${resolved}`)
  }
  if (!directoryStat.isDirectory()) {
    return failure('backup-not-directory', `backupDir is not a directory: ${resolved}`)
  }

  const manifestPath = path.join(resolved, MANIFEST_NAME)
  let parsed
  try {
    parsed = JSON.parse(readFileSync(manifestPath, 'utf8'))
  } catch (error) {
    const message = error instanceof Error && error.code === 'ENOENT'
      ? 'backup manifest is missing'
      : 'backup manifest is missing or corrupt'
    return failure('manifest-invalid', message)
  }

  const validationError = validateManifest(parsed)
  if (validationError) return failure('manifest-invalid', validationError)

  const sqlitePath = path.join(resolved, SQLITE_NAME)
  const assetsPath = path.join(resolved, 'assets')
  let sqliteExists = false
  let assetsDirExists = false
  try {
    sqliteExists = statSync(sqlitePath).isFile()
  } catch {
    sqliteExists = false
  }
  try {
    assetsDirExists = statSync(assetsPath).isDirectory()
  } catch {
    assetsDirExists = false
  }

  return {
    ok: true,
    value: {
      backupDir: resolved,
      manifest: parsed,
      sqliteExists,
      assetsDirExists,
    },
  }
}

function safeAssetPath(backupDir, relativePath) {
  if (typeof relativePath !== 'string' || !relativePath.trim() || relativePath.includes('\u0000')) return null
  const normalized = relativePath.replace(/\\/g, '/').trim()
  if (normalized.startsWith('/') || /^[A-Za-z]:/.test(normalized)) return null
  const candidate = path.resolve(backupDir, 'assets', ...normalized.split('/'))
  const root = path.resolve(backupDir, 'assets')
  const relative = path.relative(root, candidate)
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return null
  return candidate
}

/**
 * Verify the manifest, database digest, SQLite integrity, and listed assets.
 *
 * @param {string} backupDir
 */
export function validateBackupIntegrity(backupDir) {
  const inspection = inspectBackup(backupDir)
  if (!inspection.ok) return inspection

  const { backupDir: resolved, manifest, sqliteExists } = inspection.value
  if (!sqliteExists) {
    return failure('sqlite-missing', 'backup is missing workspace.sqlite')
  }
  const sqlitePath = path.join(resolved, SQLITE_NAME)

  let actualHash
  try {
    actualHash = sha256(readFileSync(sqlitePath))
  } catch {
    return failure('sqlite-missing', 'workspace.sqlite cannot be read')
  }
  if (actualHash !== manifest.sqliteSha256) {
    return failure('sqlite-hash-mismatch', 'workspace.sqlite SHA-256 does not match the manifest')
  }

  let assetsChecked = 0
  for (const asset of manifest.assets) {
    const assetPath = safeAssetPath(resolved, asset.path)
    if (!assetPath) {
      return failure('asset-invalid-path', `unsafe asset path in manifest: ${asset.path}`)
    }
    let assetStat
    try {
      assetStat = lstatSync(assetPath)
    } catch {
      return failure('asset-missing', `backup asset is missing: ${asset.path}`)
    }
    if (!assetStat.isFile() || assetStat.isSymbolicLink()) {
      return failure('asset-missing', `backup asset is not a regular file: ${asset.path}`)
    }
    if (typeof asset.sha256 === 'string') {
      const actualAssetHash = sha256(readFileSync(assetPath))
      if (actualAssetHash !== asset.sha256) {
        return failure('asset-hash-mismatch', `backup asset SHA-256 mismatch: ${asset.path}`)
      }
    }
    assetsChecked += 1
  }

  let db = null
  try {
    db = new DatabaseSync(sqlitePath, { readOnly: true })
    const rows = db.prepare('PRAGMA integrity_check').all()
    const value = rows.length === 1 ? String(Object.values(rows[0] ?? {})[0] ?? '') : ''
    if (value.toLowerCase() !== 'ok') {
      return failure('sqlite-integrity-failed', 'workspace.sqlite failed PRAGMA integrity_check')
    }
  } catch (error) {
    return failure(
      'sqlite-integrity-failed',
      `workspace.sqlite could not be validated: ${error instanceof Error ? error.message : String(error)}`,
    )
  } finally {
    try {
      db?.close()
    } catch {
      // Never mask the integrity result with a close error.
    }
  }

  return {
    ok: true,
    value: {
      backupDir: resolved,
      valid: true,
      sqliteSha256: actualHash,
      integrityCheck: 'ok',
      assetsChecked,
    },
  }
}

/**
 * List backup snapshot directories directly inside `targetDir`, newest first.
 *
 * @param {string} targetDir
 */
export function listBackups(targetDir) {
  const checked = validateTargetDirectory(targetDir, { rejectSystem: true })
  if (!checked.ok) {
    return failure('invalid-target-dir', checked.error.message)
  }
  const resolved = checked.value
  if (!existsSync(resolved)) {
    return { ok: true, value: { targetDir: resolved, backups: [] } }
  }
  let entries
  try {
    entries = readdirSync(resolved, { withFileTypes: true })
  } catch (error) {
    return failure('invalid-target-dir', error instanceof Error ? error.message : String(error))
  }
  const backups = []
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.isSymbolicLink()) continue
    const dir = path.join(resolved, entry.name)
    const manifestPath = path.join(dir, MANIFEST_NAME)
    if (!existsSync(manifestPath)) continue
    const inspected = inspectBackup(dir)
    if (!inspected.ok) {
      backups.push({
        name: entry.name,
        backupDir: dir,
        createdAt: null,
        spaceCount: 0,
        pageCount: 0,
        assetCount: 0,
        valid: false,
        error: inspected.error.message,
      })
      continue
    }
    const { manifest, sqliteExists } = inspected.value
    backups.push({
      name: entry.name,
      backupDir: dir,
      createdAt: manifest.createdAt,
      spaceCount: manifest.spaceCount,
      pageCount: manifest.pageCount,
      assetCount: manifest.assetCount,
      valid: sqliteExists,
      ...(sqliteExists ? {} : { error: 'workspace.sqlite missing' }),
    })
  }
  backups.sort((a, b) => {
    const ta = a.createdAt ? Date.parse(a.createdAt) : 0
    const tb = b.createdAt ? Date.parse(b.createdAt) : 0
    return tb - ta || b.name.localeCompare(a.name)
  })
  return { ok: true, value: { targetDir: resolved, backups } }
}

/**
 * Restore a validated backup snapshot into the live store.
 *
 * Always validates integrity first, writes a safety pre-restore snapshot,
 * swaps `workspace.sqlite` + `assets/`, and calls `store.reopen()`.
 *
 * @param {any} store
 * @param {{ backupDir: string }} options
 */
export function restoreBackup(store, { backupDir } = {}) {
  try {
    if (!store || typeof store.dbPath !== 'string' || typeof store.dataDir !== 'string') {
      return failure('store-invalid', 'store does not expose dbPath/dataDir')
    }
    const integrity = validateBackupIntegrity(backupDir)
    if (!integrity.ok) return integrity

    const inspected = inspectBackup(backupDir)
    if (!inspected.ok) return inspected

    const resolvedBackupDir = inspected.value.backupDir
    const backupSqlitePath = path.join(resolvedBackupDir, SQLITE_NAME)
    const backupAssetsDir = path.join(resolvedBackupDir, 'assets')

    // Safety pre-restore snapshot (best effort inside dataDir/pre-restore-backups).
    const safetyDir = path.join(store.dataDir, 'pre-restore-backups')
    const safetyRes = createBackup(store, { targetDir: safetyDir })
    const safetyBackupDir = safetyRes.ok ? safetyRes.value.backupDir : null

    // Close live handle, remove stale WAL/SHM sidecars, copy DB + assets, reopen.
    if (typeof store.close === 'function') store.close()
    for (const suffix of ['-wal', '-shm']) {
      const sidecar = `${store.dbPath}${suffix}`
      try {
        if (existsSync(sidecar)) unlinkSync(sidecar)
      } catch {
        // Ignore if not present.
      }
    }
    mkdirSync(path.dirname(store.dbPath), { recursive: true })
    copyFileSync(backupSqlitePath, store.dbPath)

    if (store.assetsDir && existsSync(backupAssetsDir) && statSync(backupAssetsDir).isDirectory()) {
      mkdirSync(store.assetsDir, { recursive: true })
      const copyTree = (srcRoot, dstRoot) => {
        for (const entry of readdirSync(srcRoot, { withFileTypes: true })) {
          if (entry.isSymbolicLink()) continue
          const src = path.join(srcRoot, entry.name)
          const dst = path.join(dstRoot, entry.name)
          if (entry.isDirectory()) {
            mkdirSync(dst, { recursive: true })
            copyTree(src, dst)
          } else if (entry.isFile()) {
            copyFileSync(src, dst)
          }
        }
      }
      copyTree(backupAssetsDir, store.assetsDir)
    }

    if (typeof store.reopen === 'function') store.reopen()

    return {
      ok: true,
      value: {
        restoredFrom: resolvedBackupDir,
        safetyBackupDir,
        manifest: inspected.value.manifest,
      },
    }
  } catch (error) {
    try {
      if (typeof store?.reopen === 'function') store.reopen()
    } catch {
      // Do not mask original restore error.
    }
    return failure('restore-failed', error instanceof Error ? error.message : String(error))
  }
}
