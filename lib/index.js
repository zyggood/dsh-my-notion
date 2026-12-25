/**
 * `dsh-my-notion` Host plugin entry.
 *
 * Mounts the SQLite workspace store, reads DSH project workspaces read-only,
 * and registers all `/api/dsh-my-notion/*` routes through `connection.fetch.register`
 * inside `ctx.effect` so teardown closes SQLite and unregisters every route cleanly.
 *
 * @module dsh-my-notion
 */

import { existsSync, readFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { createChunkReader, createRouteDefs } from './routes.js'
import { createNotionService } from './service.js'
import { createNotionStore } from './store.js'

/** Loader diagnostic name. */
export const name = 'my-notion'

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url))
const PKG_PATH = path.resolve(MODULE_DIR, '..', 'package.json')
const CHUNK_PATH = path.resolve(MODULE_DIR, 'editor-chunk.js')

/**
 * Read package version without throwing.
 * @returns {string}
 */
function readPackageVersion() {
  try {
    const pkg = JSON.parse(readFileSync(PKG_PATH, 'utf8'))
    return typeof pkg?.version === 'string' ? pkg.version : '0.1.0'
  } catch {
    return '0.1.0'
  }
}

/**
 * Resolve a path under DSH home using `dshHomePath` when provided.
 * @param {object} ctx
 * @param {...string} parts
 * @returns {string}
 */
function resolveDshHome(ctx, ...parts) {
  try {
    const homePath = ctx.get?.('dshHomePath')
    if (typeof homePath === 'function') {
      return homePath(...parts)
    }
  } catch {
    // Fallback below when running outside full launcher.
  }
  const base = (typeof process.env.DSH_HOME === 'string' && process.env.DSH_HOME.trim() !== '')
    ? process.env.DSH_HOME.trim()
    : path.join(os.homedir(), '.dsh')
  return path.join(base, ...parts)
}

/**
 * Safely read DSH workspaces read-only from `storages/workspace.json`.
 * Never throws when missing or malformed.
 *
 * @param {string} filePath
 * @returns {{ path: string, name: string }[]}
 */
export function readDshWorkspaces(filePath) {
  try {
    if (!filePath || !existsSync(filePath)) return []
    const parsed = JSON.parse(readFileSync(filePath, 'utf8'))
    const rawList = Array.isArray(parsed)
      ? parsed
      : (Array.isArray(parsed?.workspaces) ? parsed.workspaces : (Array.isArray(parsed?.items) ? parsed.items : []))
    const out = []
    const seen = new Set()
    for (const entry of rawList) {
      const wsPath = typeof entry === 'string'
        ? entry
        : (typeof entry?.path === 'string' ? entry.path : (typeof entry?.dir === 'string' ? entry.dir : (typeof entry?.root === 'string' ? entry.root : '')))
      if (!wsPath || seen.has(wsPath)) continue
      seen.add(wsPath)
      const wsName = (entry && typeof entry === 'object' && typeof entry.name === 'string' && entry.name.trim())
        ? entry.name.trim()
        : path.basename(wsPath) || wsPath
      out.push({ path: wsPath, name: wsName })
    }
    return out
  } catch {
    return []
  }
}

/**
 * List DSH workspaces read-only, preferring live `workspaceRegistry.list()`
 * and falling back to `storages/workspace.json`. Never mutates DSH sessions.
 *
 * @param {any} ctx
 * @param {string} workspacesFile
 * @returns {{ id: string | null, path: string, name: string }[]}
 */
export function listDshWorkspaces(ctx, workspacesFile) {
  let registry
  try {
    registry = ctx && typeof ctx.get === 'function' ? ctx.get('workspaceRegistry') : ctx?.workspaceRegistry
  } catch {
    registry = undefined
  }
  if (registry && typeof registry.list === 'function') {
    try {
      const items = registry.list()
      if (Array.isArray(items) && items.length > 0) {
        return items
          .filter(w => w && typeof w.path === 'string' && w.path.trim() !== '')
          .map(w => ({
            id: typeof w.id === 'string' ? w.id : null,
            path: w.path,
            name: (typeof w.title === 'string' && w.title.trim())
              ? w.title.trim()
              : (typeof w.name === 'string' && w.name.trim() ? w.name.trim() : (path.basename(w.path) || w.path)),
          }))
      }
    } catch {
      // Fall through to workspace.json fallback.
    }
  }
  return readDshWorkspaces(workspacesFile)
    .filter(w => w && typeof w.path === 'string' && w.path.trim() !== '')
    .map(w => ({
      id: typeof w.id === 'string' ? w.id : null,
      path: w.path,
      name: (typeof w.name === 'string' && w.name.trim()) ? w.name.trim() : (path.basename(w.path) || w.path),
    }))
}

/**
 * Cordis plugin entry.
 * @param {object} ctx
 * @param {{ dataDir?: string }} [config]
 */
export function apply(ctx, config) {
  const dataDir = (config && typeof config.dataDir === 'string' && config.dataDir.trim() !== '')
    ? path.resolve(config.dataDir.trim())
    : resolveDshHome(ctx, 'state', 'my-notion')

  const workspacesFile = resolveDshHome(ctx, 'storages', 'workspace.json')
  const store = createNotionStore(dataDir)
  const chunkReader = createChunkReader(CHUNK_PATH, readPackageVersion())
  const service = createNotionService({
    store,
    readWorkspaces: () => listDshWorkspaces(ctx, workspacesFile),
    getChunkInfo: () => chunkReader.getInfo(),
  })

  // Close SQLite cleanly on plugin disposal.
  ctx.effect(() => () => {
    store.close()
  }, 'my-notion: sqlite store')

  // Register authenticated Fetch routes when `connection` service is available.
  const routeDefs = createRouteDefs({ service, chunkReader })
  ctx.inject(['connection'], (scoped) => {
    const connection = scoped?.connection
    if (typeof connection?.fetch?.register !== 'function') return
    for (const def of routeDefs) {
      const spec = def.requestBody
        ? { path: def.path, methods: def.methods, requestBody: def.requestBody, fetch: def.fetch }
        : { path: def.path, methods: def.methods, fetch: def.fetch }
      scoped.effect(
        () => connection.fetch.register(spec),
        `my-notion: route ${def.path}`,
      )
    }
  })
}
