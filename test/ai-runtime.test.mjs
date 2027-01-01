import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { buildAutofillPrompt, runDatabaseAutofill } from '../lib/ai-autofill.js'
import { createAiRuntime, normalizeModelRoute } from '../lib/ai-runtime.js'
import { createNotionStore } from '../lib/store.js'

function createMockCtx({ defaultModel, providers = [], modelsByProvider = {}, streamImpl } = {}) {
  const services = new Map()
  if (streamImpl || providers.length > 0) {
    services.set('llm', {
      listProviders: () => providers,
      listModels: async (id) => modelsByProvider[id] ?? [],
      async prepareCall(config) {
        return {
          config,
          stream: (opts) => streamImpl(opts),
        }
      },
      stream: (opts) => streamImpl(opts),
    })
  }
  if (defaultModel !== undefined) {
    services.set('agentDefaultModel', {
      currentSelection: () => defaultModel,
    })
  }
  return {
    get: (key) => services.get(key),
  }
}

describe('lib/ai-runtime', () => {
  it('normalizes model routes strictly', () => {
    assert.deepEqual(normalizeModelRoute({ provider: ' deepseek ', model: ' deepseek-chat ' }), {
      provider: 'deepseek',
      model: 'deepseek-chat',
    })
    assert.equal(normalizeModelRoute({ provider: '', model: 'x' }), null)
    assert.equal(normalizeModelRoute(null), null)
    assert.equal(normalizeModelRoute(['a', 'b']), null)
  })

  it('reports unavailable cleanly when llm service is missing', async () => {
    const rt = createAiRuntime({ get: () => undefined })
    const status = await rt.getStatus()
    assert.equal(status.available, false)
    assert.equal(status.defaultModel, null)
    assert.deepEqual(status.models, [])
    assert.equal(status.reason, 'llm-unavailable')
    await assert.rejects(() => rt.resolveRoute(), (err) => err.code === 'dsh-unavailable')
  })

  it('prefers agentDefaultModel and falls back to first advertised model', async () => {
    const ctx1 = createMockCtx({
      defaultModel: { provider: 'ds', model: 'chat' },
      providers: [{ id: 'ds', name: 'DeepSeek' }],
      modelsByProvider: { ds: [{ id: 'chat', name: 'DS Chat' }, { id: 'reasoner', name: 'DS Reasoner' }] },
      streamImpl: async function* () { yield { type: 'finish', reason: { kind: 'stop' } } },
    })
    const st1 = await createAiRuntime(ctx1).getStatus()
    assert.equal(st1.available, true)
    assert.deepEqual(st1.defaultModel, { provider: 'ds', model: 'chat' })
    assert.equal(st1.models.length, 2)

    const ctx2 = createMockCtx({
      defaultModel: null,
      providers: [{ id: 'ds', name: 'DeepSeek' }],
      modelsByProvider: { ds: [{ id: 'fallback-model', name: 'Fallback' }] },
      streamImpl: async function* () { yield { type: 'finish', reason: { kind: 'stop' } } },
    })
    const st2 = await createAiRuntime(ctx2).getStatus()
    assert.equal(st2.available, true)
    assert.deepEqual(st2.defaultModel, { provider: 'ds', model: 'fallback-model' })
  })

  it('streams text deltas separately from reasoning and handles finish stop/error/aborted', async () => {
    const captured = []
    const ctx = createMockCtx({
      defaultModel: { provider: 'ds', model: 'chat' },
      streamImpl: async function* (opts) {
        captured.push(opts)
        yield { type: 'reasoning-delta', index: 0, text: 'thinking...' }
        yield { type: 'text-delta', index: 1, text: 'Hello ' }
        yield { type: 'text-delta', index: 1, text: 'world' }
        yield { type: 'usage', usage: { inputTokens: 10, outputTokens: 2 } }
        yield { type: 'finish', reason: { kind: 'stop' } }
      },
    })
    const rt = createAiRuntime(ctx)
    const events = []
    for await (const ev of rt.streamText({ system: 'sys', prompt: 'hi' })) {
      events.push(ev)
    }
    assert.equal(captured[0].system, 'sys')
    assert.deepEqual(events.map(e => e.type), ['reasoning', 'delta', 'delta', 'done'])
    assert.equal(events[3].text, 'Hello world')
    assert.deepEqual(events[3].usage, { inputTokens: 10, outputTokens: 2 })

    const errCtx = createMockCtx({
      defaultModel: { provider: 'ds', model: 'chat' },
      streamImpl: async function* () {
        yield { type: 'finish', reason: { kind: 'error', failure: { code: 'RATE_LIMIT', message: 'slow down' } } }
      },
    })
    await assert.rejects(
      () => createAiRuntime(errCtx).completeText({ prompt: 'hi' }),
      (err) => err.code === 'RATE_LIMIT' && err.message === 'slow down',
    )

    const abortCtx = createMockCtx({
      defaultModel: { provider: 'ds', model: 'chat' },
      streamImpl: async function* () {
        yield { type: 'finish', reason: { kind: 'aborted', failure: { code: 'ABORTED', message: 'cancelled' } } }
      },
    })
    await assert.rejects(
      () => createAiRuntime(abortCtx).completeText({ prompt: 'hi' }),
      (err) => err.code === 'aborted' && err.name === 'AbortError',
    )
  })
})

describe('lib/ai-autofill', () => {
  let tmpDir
  let store
  let spaceId
  let dbId
  let row1Id
  let row2Id

  beforeEach(() => {
    tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-autofill-'))
    store = createNotionStore(tmpDir)
    const space = store.createSpace({ name: 'AI Space' })
    spaceId = space.id
    const created = store.createDatabase({ spaceId, title: 'Notes', template: 'blank' })
    assert.equal(created.ok, true)
    dbId = created.value.database.id
    store.updateDatabase(dbId, {
      properties: [
        { id: 'title', name: 'Title', type: 'title', sortOrder: 1000 },
        { id: 'notes', name: 'Notes', type: 'text', sortOrder: 2000 },
        {
          id: 'ai_sum',
          name: 'Summary',
          type: 'ai_autofill',
          sortOrder: 3000,
          aiAutofill: {
            mode: 'summary',
            prompt: 'One crisp sentence.',
            sourcePropertyIds: ['notes'],
            includePageBody: true,
          },
        },
      ],
    })
    const r1 = store.createDatabaseRow({ databaseId: dbId, title: 'Doc 1', properties: { notes: 'Alpha beta' } })
    const r2 = store.createDatabaseRow({ databaseId: dbId, title: 'Doc 2', properties: { notes: 'Gamma delta', ai_sum: 'Existing' } })
    row1Id = r1.value.row.pageId
    row2Id = r2.value.row.pageId
  })

  afterEach(() => {
    store?.close()
    if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
  })

  it('builds structured prompt respecting sourcePropertyIds and body toggle', () => {
    const built = buildAutofillPrompt(
      {
        title: 'Spec',
        properties: [
          { id: 'title', name: 'Title', type: 'title' },
          { id: 'notes', name: 'Notes', type: 'text' },
          { id: 'secret', name: 'Secret', type: 'text' },
        ],
        values: { notes: 'Public detail', secret: 'Hidden' },
        bodyMarkdown: 'Body text here',
      },
      { mode: 'summary', prompt: 'Keep short', sourcePropertyIds: ['notes'], includePageBody: true },
    )
    assert.ok(built.system.includes('Keep short'))
    assert.ok(built.prompt.includes('Public detail'))
    assert.ok(!built.prompt.includes('Hidden'))
    assert.ok(built.prompt.includes('Body text here'))
  })

  it('fills only empty rows by default, supports overwrite, and persists to SQLite', async () => {
    const aiRuntime = {
      resolveRoute: async () => ({ provider: 'mock', model: 'm1' }),
      completeText: async ({ prompt }) => ({
        text: prompt.includes('Doc 1') ? 'Summary 1' : 'Summary 2',
        usage: null,
        finishReason: 'stop',
        route: { provider: 'mock', model: 'm1' },
      }),
    }

    const res1 = await runDatabaseAutofill({
      store,
      aiRuntime,
      databaseId: dbId,
      propertyId: 'ai_sum',
      onlyEmpty: true,
      overwrite: false,
    })
    assert.equal(res1.ok, true)
    assert.equal(res1.value.updated, 1)
    assert.equal(res1.value.skipped, 1)
    assert.equal(res1.value.failed, 0)

    const q1 = store.queryDatabase({ databaseId: dbId })
    const r1Props = q1.value.rows.find(r => r.pageId === row1Id).properties
    const r2Props = q1.value.rows.find(r => r.pageId === row2Id).properties
    assert.equal(r1Props.ai_sum, 'Summary 1')
    assert.equal(r2Props.ai_sum, 'Existing')

    // Overwrite explicit single row
    const res2 = await runDatabaseAutofill({
      store,
      aiRuntime,
      databaseId: dbId,
      propertyId: 'ai_sum',
      pageIds: [row2Id],
      overwrite: true,
    })
    assert.equal(res2.ok, true)
    assert.equal(res2.value.updated, 1)
    const q2 = store.queryDatabase({ databaseId: dbId })
    assert.equal(q2.value.rows.find(r => r.pageId === row2Id).properties.ai_sum, 'Summary 2')
  })

  it('reports per-row failures cleanly without aborting batch', async () => {
    let calls = 0
    const aiRuntime = {
      resolveRoute: async () => ({ provider: 'mock', model: 'm1' }),
      completeText: async () => {
        calls++
        if (calls === 1) throw new Error('boom')
        return { text: 'ok', usage: null, finishReason: 'stop', route: { provider: 'mock', model: 'm1' } }
      },
    }
    const res = await runDatabaseAutofill({
      store,
      aiRuntime,
      databaseId: dbId,
      propertyId: 'ai_sum',
      onlyEmpty: false,
      overwrite: true,
    })
    assert.equal(res.ok, true)
    assert.equal(res.value.failed, 1)
    assert.equal(res.value.updated, 1)
  })

  it('skips LLM invocation for locked rows and reports them as failed', async () => {
    store.savePage(row1Id, { isLocked: true })
    let calls = 0
    const aiRuntime = {
      resolveRoute: async () => ({ provider: 'mock', model: 'm1' }),
      completeText: async () => {
        calls++
        return { text: 'Generated', usage: null, finishReason: 'stop', route: { provider: 'mock', model: 'm1' } }
      },
    }
    const res = await runDatabaseAutofill({
      store,
      aiRuntime,
      databaseId: dbId,
      propertyId: 'ai_sum',
      onlyEmpty: false,
      overwrite: true,
    })
    assert.equal(res.ok, true)
    assert.equal(calls, 1)
    assert.equal(res.value.updated, 1)
    assert.equal(res.value.failed, 1)
    const lockedResult = res.value.results.find(r => r.pageId === row1Id)
    assert.equal(lockedResult?.status, 'failed')
    assert.match(lockedResult?.error || '', /locked/i)
  })
})
