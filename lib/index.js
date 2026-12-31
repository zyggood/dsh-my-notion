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

import { registerAgentTools } from './agent-tools.js'
import { createAiRuntime } from './ai-runtime.js'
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
    return typeof pkg?.version === 'string' ? pkg.version : '0.3.2'
  } catch {
    return '0.3.2'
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
 * Supports DSH 0.4.0 workspace domain v3 (`tables.workspaces` + `tables.environments`
 * + `global.workspaceIds`), v2 (`tables.workspaces` with `.path`), and legacy array shapes.
 * Never throws when missing or malformed.
 *
 * @param {string} filePath
 * @returns {{ id: string | null, path: string, name: string }[]}
 */
export function readDshWorkspaces(filePath) {
  try {
    if (!filePath || !existsSync(filePath)) return []
    const parsed = JSON.parse(readFileSync(filePath, 'utf8'))
    const out = []
    const seen = new Set()

    const wsTable = parsed?.tables?.workspaces
    if (wsTable && typeof wsTable === 'object' && !Array.isArray(wsTable)) {
      const envTable = parsed?.tables?.environments && typeof parsed.tables.environments === 'object'
        ? parsed.tables.environments
        : null
      const orderedIds = []
      const addedIds = new Set()
      if (Array.isArray(parsed?.global?.workspaceIds)) {
        for (const id of parsed.global.workspaceIds) {
          if (typeof id === 'string' && Object.hasOwn(wsTable, id) && !addedIds.has(id)) {
            addedIds.add(id)
            orderedIds.push(id)
          }
        }
      }
      for (const id of Object.keys(wsTable)) {
        if (!addedIds.has(id)) {
          addedIds.add(id)
          orderedIds.push(id)
        }
      }
      for (const id of orderedIds) {
        const entry = wsTable[id]
        if (!entry || typeof entry !== 'object') continue
        let wsPath = typeof entry.path === 'string'
          ? entry.path
          : (typeof entry.dir === 'string' ? entry.dir : (typeof entry.root === 'string' ? entry.root : ''))
        if (!wsPath && envTable && typeof entry.defaultEnvironmentId === 'string') {
          const env = envTable[entry.defaultEnvironmentId]
          const resources = Array.isArray(env?.resources) ? env.resources : []
          const dirRes = resources.find(r => r?.kind === 'dir' && typeof r.path === 'string' && r.path.trim() !== '')
          const firstPath = dirRes?.path ?? (typeof resources[0]?.path === 'string' ? resources[0].path : '')
          if (typeof firstPath === 'string' && firstPath.trim() !== '') {
            wsPath = firstPath
          }
        }
        if (!wsPath || seen.has(wsPath)) continue
        seen.add(wsPath)
        const wsName = (typeof entry.title === 'string' && entry.title.trim())
          ? entry.title.trim()
          : ((typeof entry.name === 'string' && entry.name.trim()) ? entry.name.trim() : (path.basename(wsPath) || wsPath))
        out.push({ id, path: wsPath, name: wsName })
      }
      return out
    }

    const rawList = Array.isArray(parsed)
      ? parsed
      : (Array.isArray(parsed?.workspaces) ? parsed.workspaces : (Array.isArray(parsed?.items) ? parsed.items : []))
    for (const entry of rawList) {
      const wsPath = typeof entry === 'string'
        ? entry
        : (typeof entry?.path === 'string' ? entry.path : (typeof entry?.dir === 'string' ? entry.dir : (typeof entry?.root === 'string' ? entry.root : '')))
      if (!wsPath || seen.has(wsPath)) continue
      seen.add(wsPath)
      const wsId = (entry && typeof entry === 'object' && typeof entry.id === 'string') ? entry.id : null
      const wsName = (entry && typeof entry === 'object' && typeof entry.name === 'string' && entry.name.trim())
        ? entry.name.trim()
        : ((entry && typeof entry === 'object' && typeof entry.title === 'string' && entry.title.trim())
            ? entry.title.trim()
            : (path.basename(wsPath) || wsPath))
      out.push({ id: wsId, path: wsPath, name: wsName })
    }
    return out
  } catch {
    return []
  }
}

/**
 * List DSH workspaces read-only, preferring live `workspaceRegistry.list()`
 * (supporting both DSH 0.3.x `w.path` and DSH 0.4.0 `environments.mainDirectory(w.defaultEnvironmentId)`)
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
        const resolved = []
        for (const w of items) {
          if (!w || typeof w !== 'object') continue
          let wsPath = typeof w.path === 'string' && w.path.trim() !== '' ? w.path : ''
          if (!wsPath && typeof w.defaultEnvironmentId === 'string' && typeof registry.environments?.mainDirectory === 'function') {
            try {
              const mainDir = registry.environments.mainDirectory(w.defaultEnvironmentId)
              if (typeof mainDir === 'string' && mainDir.trim() !== '') {
                wsPath = mainDir
              }
            } catch {
              // Skip environments whose main directory cannot be resolved.
            }
          }
          if (!wsPath) continue
          resolved.push({
            id: typeof w.id === 'string' ? w.id : null,
            path: wsPath,
            name: (typeof w.title === 'string' && w.title.trim())
              ? w.title.trim()
              : (typeof w.name === 'string' && w.name.trim() ? w.name.trim() : (path.basename(wsPath) || wsPath)),
          })
        }
        if (resolved.length > 0) return resolved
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
  const aiRuntime = createAiRuntime(ctx)
  const service = createNotionService({
    store,
    readWorkspaces: () => listDshWorkspaces(ctx, workspacesFile),
    getChunkInfo: () => chunkReader.getInfo(),
    aiRuntime,
  })

  // Close SQLite cleanly on plugin disposal.
  ctx.effect(() => () => {
    store.close()
  }, 'my-notion: sqlite store')

  // Register DSH Agent tools (no-op when `tools` service is unavailable).
  registerAgentTools(ctx, service)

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
