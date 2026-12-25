import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { createDshSessionBridge } from '../lib/dsh-sessions.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

let tmpDir
let store

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-stepb-'))
})

afterEach(() => {
  store?.close()
  store = undefined
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

function createMockDshContext({ workspacePath, workspaceTitle = 'Alpha', workspaceId = 'ws_alpha' }) {
  const events = []
  const listeners = new Map()
  const liveSessions = new Map()
  const attachedIds = []
  const renameCalls = []
  const createdCalls = []

  const workspace = {
    id: workspaceId,
    path: workspacePath,
    title: workspaceTitle,
    async attachSession(sid) {
      attachedIds.push(sid)
    },
  }

  const emit = (name, ...args) => {
    const set = listeners.get(name)
    if (!set) return
    for (const fn of set) fn(...args)
  }

  const makeSession = (id, cwd) => {
    const log = []
    const session = {
      id,
      header: { id, cwd },
      log,
      append(type, data) {
        const entry = { type, data, seq: log.length, time: Date.now() }
        log.push(entry)
        events.push({ sessionId: id, ...entry })
        emit('session/event', session, entry)
        return entry
      },
    }
    return session
  }

  const ctx = {
    on(name, handler) {
      let set = listeners.get(name)
      if (!set) {
        set = new Set()
        listeners.set(name, set)
      }
      set.add(handler)
      return () => set.delete(handler)
    },
    get(serviceName) {
      if (serviceName === 'agents') {
        return {
          async create(opts) {
            createdCalls.push(opts)
            const s = makeSession(opts.sessionId, opts.meta?.cwd)
            liveSessions.set(s.id, s)
            return { agent: { id: s.id, session: s } }
          },
          get(id) {
            const s = liveSessions.get(id)
            return s ? { id, session: s } : undefined
          },
        }
      }
      if (serviceName === 'sessions') {
        return {
          get(id) {
            return liveSessions.get(id)
          },
        }
      }
      if (serviceName === 'workspaceRegistry') {
        return {
          list: () => [workspace],
          get: id => (id === workspaceId ? workspace : undefined),
        }
      }
      if (serviceName === 'sessionTitle') {
        return {
          rename(session, title) {
            renameCalls.push({ sessionId: session.id, title })
            session.append('session/title', {
              title,
              messageSeqs: [],
              source: { kind: 'user' },
            })
            return { title }
          },
        }
      }
      return undefined
    },
  }

  return {
    ctx,
    emit,
    makeSession,
    liveSessions,
    attachedIds,
    renameCalls,
    createdCalls,
    events,
    workspace,
  }
}

describe('Step B: Page as a Conversation + Overview/Trash', () => {
  it('migrates legacy pages table idempotently with session_id column and unique partial index', () => {
    const dbPath = path.join(tmpDir, 'workspace.sqlite')
    const raw = new DatabaseSync(dbPath)
    raw.exec(`
      CREATE TABLE spaces (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        icon TEXT NOT NULL,
        sort_order REAL NOT NULL,
        bound_workspace_path TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
      CREATE TABLE pages (
        id TEXT PRIMARY KEY,
        space_id TEXT NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
        parent_id TEXT REFERENCES pages(id) ON DELETE SET NULL,
        sort_order REAL NOT NULL,
        title TEXT NOT NULL,
        icon TEXT,
        cover TEXT,
        is_favorite INTEGER NOT NULL DEFAULT 0,
        is_full_width INTEGER NOT NULL DEFAULT 0,
        is_trashed INTEGER NOT NULL DEFAULT 0,
        trashed_at INTEGER,
        content_json TEXT NOT NULL,
        plain_text TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `)
    raw.close()

    // First open applies migration; second open verifies idempotency.
    store = createNotionStore(tmpDir)
    store.close()
    store = createNotionStore(tmpDir)

    const sp = store.listSpaces()[0]
    const p1 = store.createPage({ spaceId: sp.id, title: 'One' })
    const p2 = store.createPage({ spaceId: sp.id, title: 'Two' })

    store.setPageSessionId(p1.id, 'session-aaa')
    assert.equal(store.getPageBySessionId('session-aaa')?.id, p1.id)
    assert.equal(store.getPageMeta(p1.id)?.sessionId, 'session-aaa')
    assert.equal(store.getPageMeta(p2.id)?.sessionId, null)

    // Partial unique index rejects duplicate non-null session_id.
    assert.throws(() => {
      store.setPageSessionId(p2.id, 'session-aaa')
    })

    // Multiple NULL session_ids remain allowed.
    assert.equal(store.listSessionPageMappings().length, 1)
  })

  it('ensures workspace-bound spaces cleanly (case-insensitive on Windows)', () => {
    store = createNotionStore(tmpDir)
    const wsPath = path.join(tmpDir, 'MyProject')
    const first = store.ensureSpaceForWorkspace({ workspacePath: wsPath, workspaceName: 'MyProject' })
    assert.equal(first.name, 'MyProject')
    assert.equal(first.icon, '📁')

    const secondInput = process.platform === 'win32' ? wsPath.toUpperCase() : wsPath
    const second = store.ensureSpaceForWorkspace({ workspacePath: secondInput, workspaceName: 'Ignored' })
    assert.equal(second.id, first.id)
  })

  it('creates a non-blank DSH session-backed page & database with 0 LLM calls and attaches to workspace', async () => {
    store = createNotionStore(tmpDir)
    const wsDir = path.join(tmpDir, 'alpha-repo')
    const mock = createMockDshContext({ workspacePath: wsDir, workspaceTitle: 'Alpha Repo' })
    const bridge = createDshSessionBridge({ ctx: mock.ctx, store })
    const dispose = bridge.attachListeners()
    const service = createNotionService({ store, dshSessions: bridge })

    try {
      // 1. Create page-backed session
      const res = await service.createSessionPage({
        workspaceId: mock.workspace.id,
        title: 'Architecture Spec',
        icon: '📐',
      })
      assert.equal(res.ok, true)
      const { page, sessionId, space, mapping } = res.value
      assert.equal(space.name, 'Alpha Repo')
      assert.equal(mapping.sessionId, sessionId)
      assert.equal(mapping.icon, '📐')
      assert.equal(page.sessionId, sessionId)

      // Check minimal non-blank turn bracket (0 steps, 0 LLM calls!)
      const liveSession = mock.liveSessions.get(sessionId)
      assert.ok(liveSession)
      assert.equal(liveSession.log[0].type, 'turn/start')
      assert.deepEqual(liveSession.log[0].data, { turn: 1 })
      assert.equal(liveSession.log[1].type, 'turn/end')
      assert.deepEqual(liveSession.log[1].data, { turn: 1, reason: { kind: 'completed' } })
      assert.equal(liveSession.log.some(e => e.type === 'step/start' || e.type === 'user/message'), false)
      assert.ok(mock.attachedIds.includes(sessionId))
      assert.equal(mock.renameCalls[0].title, 'Architecture Spec')

      // 2. Create database-backed session
      const dbRes = await service.createSessionPage({
        workspaceId: mock.workspace.id,
        kind: 'database',
        template: 'tasks',
      })
      assert.equal(dbRes.ok, true)
      assert.equal(dbRes.value.page.kind, 'database')
      assert.ok(dbRes.value.database?.id)
      assert.ok(dbRes.value.view?.id)

      // 3. sessions/map & pages/by-session
      const mapRes = service.getSessionsMap()
      assert.equal(mapRes.ok, true)
      assert.equal(mapRes.value.bySessionId[sessionId].pageId, page.id)
      assert.equal(mapRes.value.bySessionId[dbRes.value.sessionId].kind, 'database')
      assert.equal(mapRes.value.workspaces.length, 1)

      const bySess = service.getPageBySession({ sessionId })
      assert.equal(bySess.ok, true)
      assert.equal(bySess.value.page.id, page.id)

      const missing = service.getPageBySession({ sessionId: 'session-does-not-exist' })
      assert.equal(missing.ok, true)
      assert.equal(missing.value.page, null)

      // 4. Child page resolves rootSessionId in overview
      const child = store.createPage({ spaceId: space.id, parentId: page.id, title: 'Sub Note' })
      const overview = service.getOverview({ spaceId: space.id })
      assert.equal(overview.ok, true)
      const childEntry = overview.value.recent.find(p => p.id === child.id)
      assert.ok(childEntry)
      assert.equal(childEntry.rootSessionId, sessionId)
      assert.equal(overview.value.databases.length, 1)
      assert.equal(overview.value.trashCount, 0)
    } finally {
      dispose()
    }
  })

  it('supports attachSessionId on an existing chat session and rejects duplicate binding', async () => {
    store = createNotionStore(tmpDir)
    const wsDir = path.join(tmpDir, 'chat-repo')
    const mock = createMockDshContext({ workspacePath: wsDir, workspaceTitle: 'Chat Repo' })
    const existing = mock.makeSession('session-existing-1', wsDir)
    mock.liveSessions.set(existing.id, existing)

    const bridge = createDshSessionBridge({ ctx: mock.ctx, store })
    const service = createNotionService({ store, dshSessions: bridge })

    const attached = await service.createSessionPage({
      attachSessionId: existing.id,
      title: 'Attached Notes',
    })
    assert.equal(attached.ok, true)
    assert.equal(attached.value.sessionId, existing.id)
    assert.equal(mock.createdCalls.length, 0)
    assert.equal(mock.renameCalls.length, 1)
    assert.equal(mock.renameCalls[0].title, 'Attached Notes')

    // Duplicate attach must fail cleanly with conflict.
    const dup = await service.createSessionPage({ attachSessionId: existing.id, title: 'Second' })
    assert.equal(dup.ok, false)
    assert.equal(dup.error.code, 'conflict')
  })

  it('syncs titles bidirectionally without echo loop (both page and database)', async () => {
    store = createNotionStore(tmpDir)
    const wsDir = path.join(tmpDir, 'sync-repo')
    const mock = createMockDshContext({ workspacePath: wsDir, workspaceTitle: 'Sync Repo' })
    const bridge = createDshSessionBridge({ ctx: mock.ctx, store })
    const dispose = bridge.attachListeners()
    const service = createNotionService({ store, dshSessions: bridge })

    try {
      const created = await service.createSessionPage({ workspaceId: mock.workspace.id, title: 'Initial' })
      const { page, sessionId } = created.value
      const liveSession = mock.liveSessions.get(sessionId)
      const initialRenameCount = mock.renameCalls.length

      // Notion -> DSH rename
      service.savePage({ id: page.id, title: 'Renamed in Notion' })
      assert.equal(mock.renameCalls.length, initialRenameCount + 1)
      assert.equal(mock.renameCalls.at(-1).title, 'Renamed in Notion')

      // Re-saving same title must NOT trigger duplicate rename.
      service.savePage({ id: page.id, title: 'Renamed in Notion' })
      assert.equal(mock.renameCalls.length, initialRenameCount + 1)

      // DSH left sidebar -> Notion rename
      liveSession.append('session/title', {
        title: 'Renamed in Sidebar',
        messageSeqs: [],
        source: { kind: 'user' },
      })
      assert.equal(store.getPageMeta(page.id)?.title, 'Renamed in Sidebar')
      // Guard must prevent echo call back into sessionTitle.rename!
      assert.equal(mock.renameCalls.length, initialRenameCount + 1)

      // Database title rename -> DSH
      const dbCreated = await service.createSessionPage({
        workspaceId: mock.workspace.id,
        kind: 'database',
        template: 'blank',
        title: 'Roadmap',
      })
      const dbRenameBefore = mock.renameCalls.length
      const dbUpd = service.updateDatabase({ databaseId: dbCreated.value.database.id, title: 'Q4 Roadmap' })
      assert.equal(dbUpd.ok, true)
      assert.equal(mock.renameCalls.length, dbRenameBefore + 1)
      assert.equal(mock.renameCalls.at(-1).title, 'Q4 Roadmap')
    } finally {
      dispose()
    }
  })

  it('Choice #1: archive events do NOT trash My Notion pages', async () => {
    store = createNotionStore(tmpDir)
    const wsDir = path.join(tmpDir, 'archive-repo')
    const mock = createMockDshContext({ workspacePath: wsDir, workspaceTitle: 'Archive Repo' })
    const bridge = createDshSessionBridge({ ctx: mock.ctx, store })
    const dispose = bridge.attachListeners()
    const service = createNotionService({ store, dshSessions: bridge })

    try {
      const created = await service.createSessionPage({ workspaceId: mock.workspace.id, title: 'Keep Me Safe' })
      const { page, sessionId } = created.value
      const liveSession = mock.liveSessions.get(sessionId)

      // Simulate various DSH archive notifications
      mock.emit('session/archived', sessionId)
      mock.emit('workspace/sessionArchived', sessionId)
      mock.emit('session/event', liveSession, { type: 'session/archived', data: { archived: true } })

      const after = store.getPageMeta(page.id)
      assert.equal(after?.isTrashed, false)
      assert.equal(service.listTrash().value.length, 0)
      assert.equal(service.getSessionsMap().value.bySessionId[sessionId]?.pageId, page.id)
    } finally {
      dispose()
    }
  })

  it('returns clear dsh-unavailable error when DSH agents service is absent', async () => {
    store = createNotionStore(tmpDir)
    const bridge = createDshSessionBridge({ ctx: null, store })
    const service = createNotionService({ store, dshSessions: bridge })
    const res = await service.createSessionPage({ title: 'Should Rollback' })
    assert.equal(res.ok, false)
    assert.equal(res.error.code, 'dsh-unavailable')
    // Verify orphan page was rolled back cleanly (only seeded welcome page exists)
    assert.equal(store.listPagesMeta().filter(p => p.title === 'Should Rollback').length, 0)
  })
})
