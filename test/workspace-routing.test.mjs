import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { listDshWorkspaces, readDshWorkspaces } from '../lib/index.js'
import { createChunkReader, createRouteDefs, ROUTES } from '../lib/routes.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

let tmpDir
let store
let byPath

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-ws-routing-'))
  const fakeChunk = path.join(tmpDir, 'editor-chunk.js')
  writeFileSync(fakeChunk, 'console.log("stub");', 'utf8')

  store = createNotionStore(tmpDir)
  const chunkReader = createChunkReader(fakeChunk, '0.2.0')
  const service = createNotionService({
    store,
    readWorkspaces: () => [{ id: 'ws-1', path: path.join(tmpDir, 'proj-a'), name: 'Project A' }],
    getChunkInfo: () => chunkReader.getInfo(),
  })
  const defs = createRouteDefs({ service, chunkReader })
  byPath = new Map(defs.map(d => [d.path, d]))
})

afterEach(() => {
  store?.close()
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

async function post(routePath, body = {}) {
  const def = byPath.get(routePath)
  assert.ok(def, `missing route ${routePath}`)
  const req = new Request(`http://localhost${routePath}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
  const res = await def.fetch(req)
  const json = await res.json()
  return { res, json }
}

describe('Route A workspace routing & backward compatibility', () => {
  it('POST /api/dsh-my-notion/spaces/ensure-workspace creates idempotently (including trailing slash & win32 case)', async () => {
    const wsPath = path.join(tmpDir, 'MyRepo')
    const first = await post(ROUTES.spacesEnsureWorkspace, {
      workspacePath: wsPath,
      workspaceName: 'My Repo',
      icon: '🚀',
    })
    assert.equal(first.res.status, 200)
    assert.equal(first.json.ok, true)
    assert.equal(first.json.value.created, true)
    assert.equal(first.json.value.space.name, 'My Repo')
    assert.equal(first.json.value.space.icon, '🚀')
    assert.equal(first.json.value.space.boundWorkspacePath, wsPath)

    const secondPath = process.platform === 'win32'
      ? `${wsPath.toUpperCase()}\\`
      : `${wsPath}/`
    const second = await post(ROUTES.spacesEnsureWorkspace, {
      workspacePath: secondPath,
      workspaceName: 'Different Name Ignored',
    })
    assert.equal(second.res.status, 200)
    assert.equal(second.json.ok, true)
    assert.equal(second.json.value.created, false)
    assert.equal(second.json.value.space.id, first.json.value.space.id)

    const missing = await post(ROUTES.spacesEnsureWorkspace, {})
    assert.equal(missing.res.status, 400)
    assert.equal(missing.json.ok, false)
  })

  it('removed Step B fake-session routes are no longer registered', () => {
    for (const removed of [
      '/api/dsh-my-notion/sessions/map',
      '/api/dsh-my-notion/pages/create-session-page',
      '/api/dsh-my-notion/pages/by-session',
      '/api/dsh-my-notion/overview',
    ]) {
      assert.equal(byPath.has(removed), false, `removed route still registered: ${removed}`)
    }
  })

  it('listDshWorkspaces prefers live workspaceRegistry.list() and falls back to workspace.json', () => {
    const wsFile = path.join(tmpDir, 'workspace.json')
    writeFileSync(wsFile, JSON.stringify({
      workspaces: [
        { path: '/fallback/one', name: 'Fallback One' },
        { path: '/fallback/two' },
      ],
    }), 'utf8')

    // Fallback when registry is absent.
    const fallbackList = listDshWorkspaces({ get: () => undefined }, wsFile)
    assert.equal(fallbackList.length, 2)
    assert.equal(fallbackList[0].path, '/fallback/one')
    assert.equal(fallbackList[0].name, 'Fallback One')
    assert.equal(fallbackList[1].name, 'two')

    // Live registry takes precedence.
    const liveList = listDshWorkspaces({
      get: (name) => name === 'workspaceRegistry'
        ? { list: () => [{ id: 'w-live', path: '/live/repo', title: 'Live Repo' }] }
        : undefined,
    }, wsFile)
    assert.deepEqual(liveList, [{ id: 'w-live', path: '/live/repo', name: 'Live Repo' }])

    // Empty live registry falls back cleanly.
    const emptyLive = listDshWorkspaces({
      get: (name) => name === 'workspaceRegistry' ? { list: () => [] } : undefined,
    }, wsFile)
    assert.equal(emptyLive.length, 2)
  })

  it('supports DSH 0.4.0 workspaceRegistry environments.mainDirectory() and workspace.json v3', () => {
    const v3File = path.join(tmpDir, 'workspace-v3.json')
    writeFileSync(v3File, JSON.stringify({
      unit: { name: 'workspace', version: 3 },
      global: {
        initialized: true,
        workspaceIds: ['ws-b', 'ws-a'],
      },
      tables: {
        workspaces: {
          'ws-a': {
            title: 'Alpha',
            defaultEnvironmentId: 'env-a',
            sessionIds: [],
          },
          'ws-b': {
            title: 'Beta',
            defaultEnvironmentId: 'env-b',
            sessionIds: [],
          },
        },
        environments: {
          'env-a': { resources: [{ kind: 'dir', path: '/repos/alpha' }] },
          'env-b': { resources: [{ kind: 'dir', path: '/repos/beta' }, { kind: 'dir', path: '/repos/beta-extra' }] },
        },
      },
    }), 'utf8')

    // v3 file parsing respects global.workspaceIds order, titles, ids, and main dir.
    assert.deepEqual(readDshWorkspaces(v3File), [
      { id: 'ws-b', path: '/repos/beta', name: 'Beta' },
      { id: 'ws-a', path: '/repos/alpha', name: 'Alpha' },
    ])
    assert.deepEqual(listDshWorkspaces({ get: () => undefined }, v3File), [
      { id: 'ws-b', path: '/repos/beta', name: 'Beta' },
      { id: 'ws-a', path: '/repos/alpha', name: 'Alpha' },
    ])

    // Live DSH 0.4.0 registry without Workspace.path uses environments.mainDirectory().
    const envDirs = new Map([['env-1', '/live/v4-repo']])
    const liveV4 = listDshWorkspaces({
      get: (name) => name === 'workspaceRegistry'
        ? {
            list: () => [{ id: 'w-v4', title: 'Live V4', defaultEnvironmentId: 'env-1' }],
            environments: {
              mainDirectory: (envId) => envDirs.get(envId),
            },
          }
        : undefined,
    }, v3File)
    assert.deepEqual(liveV4, [{ id: 'w-v4', path: '/live/v4-repo', name: 'Live V4' }])
  })

  it('store.js opens an existing SQLite DB with populated session_id column without errors', () => {
    const legacyDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-legacy-'))
    try {
      const dbPath = path.join(legacyDir, 'workspace.sqlite')
      // First create schema via store.
      const firstStore = createNotionStore(legacyDir)
      const [space] = firstStore.listSpaces()
      const page = firstStore.createPage({ spaceId: space.id, title: 'Legacy Session Page' })
      firstStore.close()

      // Populate session_id directly as Step B would have.
      const raw = new DatabaseSync(dbPath)
      raw.prepare('UPDATE pages SET session_id = ? WHERE id = ?').run('session-legacy-123', page.id)
      raw.close()

      // Reopen via Route A store and verify column + data remain intact.
      const reopened = createNotionStore(legacyDir)
      const meta = reopened.getPageMeta(page.id)
      assert.ok(meta)
      assert.equal(meta.title, 'Legacy Session Page')
      assert.equal(meta.sessionId, 'session-legacy-123')
      reopened.close()
    } finally {
      rmSync(legacyDir, { recursive: true, force: true })
    }
  })
})
