import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { computeColumnAggregation } from '../shared/db-aggregations.js'
import { apply as hostApply } from '../lib/index.js'
import { validateBackupIntegrity } from '../lib/backup.js'
import { extractPageIdFromRef, makeDatabaseReferenceInsert, makePageReferenceInsert, matchMyNotionRef, parseMentionRef } from '../shared/mention-utils.js'
import { ROUTES } from '../lib/routes.js'
import { createZipBuffer } from '../lib/zip.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PKG = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'))

/**
 * Mount the real host `apply(ctx, { dataDir })` with mock Cordis services
 * and return HTTP helpers, registered agent tools, and a disposer.
 */
function mountPlugin({ dataDir, llm = null, defaultModel = null, workspaces = [] } = {}) {
  const cleanups = []
  const routes = new Map()
  const tools = new Map()

  const services = new Map()
  const workspaceRegistry = {
    list: () => workspaces,
  }
  const connection = {
    fetch: {
      register(spec) {
        assert.ok(!routes.has(spec.path), `duplicate route registration: ${spec.path}`)
        routes.set(spec.path, spec)
        return () => {
          routes.delete(spec.path)
        }
      },
    },
  }
  const toolsSvc = {
    register(def) {
      assert.ok(!tools.has(def.name), `duplicate tool registration: ${def.name}`)
      tools.set(def.name, def)
      return () => {
        tools.delete(def.name)
      }
    },
  }

  services.set('connection', connection)
  services.set('tools', toolsSvc)
  services.set('workspaceRegistry', workspaceRegistry)
  if (llm) services.set('llm', llm)
  if (defaultModel) services.set('agentDefaultModel', defaultModel)

  const ctx = {
    get(key) {
      return services.get(key)
    },
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') cleanups.push(dispose)
      return dispose
    },
    inject(names, callback) {
      if (names.every(n => services.has(n))) {
        const scoped = Object.create(ctx)
        for (const n of names) scoped[n] = services.get(n)
        callback(scoped)
      }
    },
  }

  hostApply(ctx, { dataDir })

  const post = async (routePath, body = {}, signal) => {
    const def = routes.get(routePath)
    assert.ok(def, `missing route ${routePath}`)
    const req = new Request(`http://localhost${routePath}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    })
    const res = await def.fetch(req)
    const contentType = res.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      return { res, json: await res.json() }
    }
    return { res, json: null }
  }

  const get = async (routePathWithQuery) => {
    const pathname = routePathWithQuery.split('?')[0]
    const def = routes.get(pathname)
    assert.ok(def, `missing route ${pathname}`)
    const req = new Request(`http://localhost${routePathWithQuery}`, { method: 'GET' })
    return def.fetch(req)
  }

  const postBinary = async (routePathWithQuery, buffer, headers = {}) => {
    const pathname = routePathWithQuery.split('?')[0]
    const def = routes.get(pathname)
    assert.ok(def, `missing route ${pathname}`)
    const req = new Request(`http://localhost${routePathWithQuery}`, {
      method: 'POST',
      headers,
      body: buffer,
    })
    const res = await def.fetch(req)
    return { res, json: await res.json() }
  }

  const dispose = () => {
    while (cleanups.length > 0) {
      const fn = cleanups.pop()
      fn()
    }
  }

  return { routes, tools, post, get, postBinary, dispose }
}

/**
 * Create a mock DSH `llm` service supporting `listProviders`, `listModels`, and `stream`.
 */
function createMockLlm({ models = [{ id: 'mock-fast', name: 'Mock Fast' }], handler } = {}) {
  const calls = []
  const llm = {
    calls,
    listProviders: () => [{ id: 'mock', name: 'Mock Provider' }],
    listModels: async (providerId) => (providerId === 'mock' ? models : []),
    async *stream(req) {
      calls.push(req)
      if (handler) {
        yield* handler(req)
        return
      }
      yield { type: 'reasoning-delta', text: 'thinking...' }
      yield { type: 'text-delta', text: `OK:${req.model}:` }
      yield { type: 'text-delta', text: 'done' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  }
  const defaultModel = {
    currentSelection: () => ({ provider: 'mock', model: models[0]?.id ?? 'mock-fast' }),
  }
  return { llm, defaultModel }
}

let tmpDir
let mounted

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-full-e2e-'))
})

afterEach(() => {
  mounted?.dispose()
  mounted = null
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

describe('Full E2E: host plugin lifecycle & disposal', () => {
  it('mounts via apply(ctx), registers 40 routes & 8 tools, serves bootstrap, and disposes cleanly', async () => {
    const dataDir = path.join(tmpDir, 'data')
    const { llm, defaultModel } = createMockLlm()
    mounted = mountPlugin({
      dataDir,
      llm,
      defaultModel,
      workspaces: [{ id: 'w1', path: path.join(tmpDir, 'ws-a'), name: 'WS Alpha' }],
    })

    assert.equal(mounted.routes.size, Object.keys(ROUTES).length)
    assert.equal(mounted.tools.size, 8)

    const boot = await mounted.post(ROUTES.bootstrap)
    assert.equal(boot.res.status, 200)
    assert.equal(boot.json.ok, true)
    assert.equal(boot.json.value.chunkVersion, PKG.version)
    assert.ok(boot.json.value.spaces.length >= 1)
    assert.equal(boot.json.value.workspaces.length, 1)

    // Dispose and verify routes & tools are unregistered cleanly.
    mounted.dispose()
    assert.equal(mounted.routes.size, 0)
    assert.equal(mounted.tools.size, 0)
    mounted = null
  })
})

describe('Full E2E: Database Phase 2.5 (Formula, Rollup, Calendar, Aggregations)', () => {
  it('computes formula, rollup, calendar dates, and table aggregations through HTTP routes', async () => {
    const dataDir = path.join(tmpDir, 'data')
    mounted = mountPlugin({ dataDir })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id

    // Create Tasks DB and Projects DB.
    const tasksRes = await mounted.post(ROUTES.databasesCreate, { spaceId, title: 'Tasks', template: 'blank' })
    assert.equal(tasksRes.res.status, 200)
    const tasksDbId = tasksRes.json.value.database.id

    const projectsRes = await mounted.post(ROUTES.databasesCreate, { spaceId, title: 'Projects', template: 'blank' })
    assert.equal(projectsRes.res.status, 200)
    const projectsDbId = projectsRes.json.value.database.id

    // Configure Tasks properties: hours (number), rate (number), cost (formula), due (date), cycleA/cycleB (circular formula).
    const tasksUpdate = await mounted.post(ROUTES.databasesUpdate, {
      databaseId: tasksDbId,
      properties: [
        { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
        { id: 'hours', name: 'Hours', type: 'number', sortOrder: 1 },
        { id: 'rate', name: 'Rate', type: 'number', sortOrder: 2 },
        { id: 'cost', name: 'Cost', type: 'formula', sortOrder: 3, formulaExpression: 'prop("Hours") * prop("Rate")' },
        { id: 'due', name: 'Due', type: 'date', sortOrder: 4 },
        { id: 'cyc_a', name: 'CycleA', type: 'formula', sortOrder: 5, formulaExpression: 'prop("CycleB") + 1' },
        { id: 'cyc_b', name: 'CycleB', type: 'formula', sortOrder: 6, formulaExpression: 'prop("CycleA") + 1' },
      ],
    })
    assert.equal(tasksUpdate.res.status, 200)

    const t1 = (await mounted.post(ROUTES.databasesRowsCreate, {
      databaseId: tasksDbId,
      title: 'Design API',
      properties: { hours: 4, rate: 100, due: { start: '2026-12-20' } },
    })).json.value.row
    const t2 = (await mounted.post(ROUTES.databasesRowsCreate, {
      databaseId: tasksDbId,
      title: 'Write E2E',
      properties: { hours: 6, rate: 150, due: { start: '2026-12-25' } },
    })).json.value.row

    // Create Table view with footer aggregations & Calendar view.
    const tableView = (await mounted.post(ROUTES.databasesViewsCreate, {
      databaseId: tasksDbId,
      name: 'Cost Table',
      type: 'table',
      config: {
        columnAggregations: {
          hours: 'sum',
          cost: 'sum',
          due: 'latest',
        },
      },
    })).json.value.view

    const calView = (await mounted.post(ROUTES.databasesViewsCreate, {
      databaseId: tasksDbId,
      name: 'Due Calendar',
      type: 'calendar',
      config: {
        calendarDatePropertyId: 'due',
      },
    })).json.value.view
    assert.equal(calView.type, 'calendar')

    const queriedTasks = await mounted.post(ROUTES.databasesGet, {
      databaseId: tasksDbId,
      viewId: tableView.id,
    })
    assert.equal(queriedTasks.res.status, 200)
    const row1 = queriedTasks.json.value.rows.find(r => r.pageId === t1.pageId)
    const row2 = queriedTasks.json.value.rows.find(r => r.pageId === t2.pageId)
    assert.equal(row1.properties.cost, 400)
    assert.equal(row2.properties.cost, 900)
    // Circular formulas must not crash and must return a structured #ERR string.
    assert.match(String(row1.properties.cyc_a ?? ''), /^#ERR:.*circular/i)
    // Table footer aggregations (persisted on view.config.columnAggregations, computed via lib/db-aggregations).
    const savedAggs = queriedTasks.json.value.view.config.columnAggregations
    assert.deepEqual(savedAggs, { hours: 'sum', cost: 'sum', due: 'latest' })
    const propsById = new Map(queriedTasks.json.value.database.properties.map(p => [p.id, p]))
    assert.equal(computeColumnAggregation(propsById.get('hours'), queriedTasks.json.value.rows, savedAggs.hours).value, 10)
    assert.equal(computeColumnAggregation(propsById.get('cost'), queriedTasks.json.value.rows, savedAggs.cost).value, 1300)
    assert.equal(computeColumnAggregation(propsById.get('due'), queriedTasks.json.value.rows, savedAggs.due).value, '2026-12-25')

    // Move task date (Calendar drag-to-reschedule flow).
    const movedDate = await mounted.post(ROUTES.databasesRowsUpdateProps, {
      pageId: t1.pageId,
      properties: { due: { start: '2026-12-28' } },
    })
    assert.equal(movedDate.res.status, 200)
    const calQuery = await mounted.post(ROUTES.databasesGet, {
      databaseId: tasksDbId,
      viewId: calView.id,
    })
    assert.equal(calQuery.json.value.rows.find(r => r.pageId === t1.pageId).properties.due.start, '2026-12-28')

    // Configure Projects with relation -> Tasks + Rollup sum(hours) and count_values(title).
    const projectsUpdate = await mounted.post(ROUTES.databasesUpdate, {
      databaseId: projectsDbId,
      properties: [
        { id: 'title', name: 'Project', type: 'title', sortOrder: 0 },
        { id: 'tasks', name: 'Tasks', type: 'relation', sortOrder: 1, relationDatabaseId: tasksDbId },
        { id: 'total_hours', name: 'Total Hours', type: 'rollup', sortOrder: 2, relationPropertyId: 'tasks', targetPropertyId: 'hours', rollupFunction: 'sum' },
        { id: 'task_count', name: 'Task Count', type: 'rollup', sortOrder: 3, relationPropertyId: 'tasks', targetPropertyId: 'title', rollupFunction: 'count_values' },
      ],
    })
    assert.equal(projectsUpdate.res.status, 200)

    await mounted.post(ROUTES.databasesRowsCreate, {
      databaseId: projectsDbId,
      title: 'Release v0.2.0',
      properties: { tasks: [t1.pageId, t2.pageId] },
    })

    const projQuery = await mounted.post(ROUTES.databasesGet, { databaseId: projectsDbId })
    assert.equal(projQuery.res.status, 200)
    assert.equal(projQuery.json.value.rows[0].properties.total_hours, 10)
    assert.equal(projQuery.json.value.rows[0].properties.task_count, 2)
  })
})

describe('Full E2E: Data Portability (export, import, upload CSV/ZIP/MD, backup, fs)', () => {
  it('roundtrips export -> import -> upload CSV/MD/ZIP -> backup integrity check -> fs browse', async () => {
    const dataDir = path.join(tmpDir, 'data')
    const exportDir = path.join(tmpDir, 'export')
    const backupDir = path.join(tmpDir, 'backup')
    const browseDir = path.join(tmpDir, 'browse')
    mkdirSync(exportDir, { recursive: true })
    mkdirSync(backupDir, { recursive: true })
    mkdirSync(browseDir, { recursive: true })

    mounted = mountPlugin({ dataDir })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id

    // Seed a page with an uploaded PNG asset and a Tasks database.
    const png1x1 = Buffer.from(
      '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082',
      'hex',
    )
    const up = await mounted.post(ROUTES.upload, {
      base64: `data:image/png;base64,${png1x1.toString('base64')}`,
      filename: 'pixel.png',
    })
    assert.equal(up.res.status, 200)
    const assetId = up.json.value.assetId

    await mounted.post(ROUTES.pagesCreate, {
      spaceId,
      title: 'Portable Doc',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: 'Hello portability!' }] },
          { type: 'image', attrs: { src: `/api/dsh-my-notion/asset?id=${assetId}`, alt: 'pixel' } },
        ],
      },
    })
    await mounted.post(ROUTES.databasesCreate, { spaceId, title: 'Roadmap DB', template: 'tasks' })

    // 1. Export folder
    const expFolder = await mounted.post(ROUTES.portabilityExport, {
      scope: 'space',
      spaceId,
      targetDir: exportDir,
      includeAssets: true,
      format: 'folder',
    })
    assert.equal(expFolder.res.status, 200)
    assert.ok(expFolder.json.value.filesWritten >= 2)
    assert.ok(expFolder.json.value.assetsCopied >= 1)

    // 2. Export ZIP & re-import into a second space
    const expZip = await mounted.post(ROUTES.portabilityExport, {
      scope: 'space',
      spaceId,
      targetDir: exportDir,
      includeAssets: true,
      format: 'zip',
    })
    assert.equal(expZip.res.status, 200)
    assert.ok(existsSync(expZip.json.value.outputPath))

    const targetSpace = (await mounted.post(ROUTES.spacesCreate, { name: 'Imported Space' })).json.value
    const zipBytes = readFileSync(expZip.json.value.outputPath)
    const reimpZip = await mounted.postBinary(
      `${ROUTES.portabilityImportUpload}?spaceId=${encodeURIComponent(targetSpace.id)}&filename=export.zip&kind=zip`,
      zipBytes,
      { 'content-type': 'application/octet-stream' },
    )
    assert.equal(reimpZip.res.status, 200)
    assert.ok(reimpZip.json.value.importedPages >= 1)
    assert.ok(reimpZip.json.value.importedDatabases >= 1)

    // 3. Import standalone CSV -> real database with inferred types
    const csv = Buffer.from('Name,Count,Done,Website\nAlpha,42,true,https://example.com\nBeta,7,false,https://openai.com\n', 'utf8')
    const impCsv = await mounted.postBinary(
      `${ROUTES.portabilityImportUpload}?spaceId=${encodeURIComponent(targetSpace.id)}&filename=items.csv&kind=file`,
      csv,
      { 'content-type': 'application/octet-stream' },
    )
    assert.equal(impCsv.res.status, 200)
    assert.equal(impCsv.json.value.importedDatabases, 1)

    // 4. Import single .md via upload & reject empty payload
    const mdZip = createZipBuffer([{ name: 'note.md', data: Buffer.from('# Zip Note\n\nBody text.', 'utf8') }])
    const impMdZip = await mounted.postBinary(
      `${ROUTES.portabilityImportUpload}?spaceId=${encodeURIComponent(targetSpace.id)}&filename=notes.zip&kind=zip`,
      mdZip,
      { 'content-type': 'application/octet-stream' },
    )
    assert.equal(impMdZip.res.status, 200)
    assert.equal(impMdZip.json.value.importedPages, 1)

    const emptyRes = await mounted.postBinary(
      `${ROUTES.portabilityImportUpload}?spaceId=${encodeURIComponent(targetSpace.id)}&filename=empty.md&kind=file`,
      Buffer.alloc(0),
      { 'content-type': 'application/octet-stream' },
    )
    assert.equal(emptyRes.res.status, 400)

    // 5. SQLite backup & cryptographic integrity validation
    const backupRes = await mounted.post(ROUTES.portabilityBackup, { targetDir: backupDir })
    assert.equal(backupRes.res.status, 200)
    const validated = validateBackupIntegrity(backupRes.json.value.backupDir)
    assert.equal(validated.ok, true)

    // 6. Safe fs browse + mkdir + invalid name rejection
    const mkRes = await mounted.post(ROUTES.fsMkdir, { parentDir: browseDir, name: 'Sub Folder' })
    assert.equal(mkRes.res.status, 200)
    const badMk = await mounted.post(ROUTES.fsMkdir, { parentDir: browseDir, name: '../escape' })
    assert.equal(badMk.res.status, 400)
    writeFileSync(path.join(browseDir, 'ignore.txt'), 'secret')
    const listed = await mounted.post(ROUTES.fsListDirs, { dir: browseDir })
    assert.equal(listed.res.status, 200)
    assert.deepEqual(listed.json.value.entries.map(e => e.name), ['Sub Folder'])
  })
})

describe('Full E2E: Phase 4 AI (SSE stream, autofill, 8 agent tools, @mentions)', () => {
  it('streams AI SSE with model override, runs ai_autofill, executes all 8 agent tools, and roundtrips @mentions', async () => {
    const dataDir = path.join(tmpDir, 'data')
    const { llm, defaultModel } = createMockLlm({
      models: [
        { id: 'mock-fast', name: 'Mock Fast' },
        { id: 'mock-smart', name: 'Mock Smart' },
      ],
    })
    mounted = mountPlugin({ dataDir, llm, defaultModel })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id

    // 1. ai/status
    const status = await mounted.post(ROUTES.aiStatus)
    assert.equal(status.res.status, 200)
    assert.equal(status.json.value.available, true)
    assert.equal(status.json.value.models.length, 2)
    assert.equal(status.json.value.defaultModel.model, 'mock-fast')

    // 2. ai/stream SSE with explicit model override
    const streamOut = await mounted.post(ROUTES.aiStream, {
      action: 'summarize',
      selection: 'Local-first Notion clone for DSH.',
      model: { provider: 'mock', model: 'mock-smart' },
    })
    assert.equal(streamOut.res.status, 200)
    assert.match(streamOut.res.headers.get('content-type') || '', /text\/event-stream/)
    const sseText = await streamOut.res.text()
    const frames = sseText
      .split(/\r?\n\r?\n/)
      .map(block => block.split(/\r?\n/).find(l => l.startsWith('data:')))
      .filter(Boolean)
      .map(line => JSON.parse(line.slice(5).trim()))
    assert.ok(frames.some(f => f.type === 'reasoning' && f.text === 'thinking...'))
    assert.ok(frames.some(f => f.type === 'delta' && f.text.includes('mock-smart')))
    assert.ok(frames.some(f => f.type === 'done' && f.text === 'OK:mock-smart:done'))

    // 3. ai/autofill with overwrite: false (default) then overwrite: true
    const db = (await mounted.post(ROUTES.databasesCreate, { spaceId, title: 'Docs', template: 'blank' })).json.value.database
    await mounted.post(ROUTES.databasesUpdate, {
      databaseId: db.id,
      properties: [
        { id: 'title', name: 'Title', type: 'title', sortOrder: 0 },
        { id: 'ai_sum', name: 'Summary', type: 'ai_autofill', sortOrder: 1, aiAutofill: { mode: 'summary', prompt: '', sourcePropertyIds: [], includePageBody: true, model: null } },
      ],
    })
    const rowA = (await mounted.post(ROUTES.databasesRowsCreate, { databaseId: db.id, title: 'Row A', properties: { ai_sum: 'existing' } })).json.value.row
    const rowB = (await mounted.post(ROUTES.databasesRowsCreate, { databaseId: db.id, title: 'Row B' })).json.value.row

    const fill1 = await mounted.post(ROUTES.aiAutofill, {
      databaseId: db.id,
      propertyId: 'ai_sum',
      model: { provider: 'mock', model: 'mock-smart' },
    })
    assert.equal(fill1.res.status, 200)
    assert.equal(fill1.json.value.updated, 1)
    assert.equal(fill1.json.value.skipped, 1)

    const afterFill1 = (await mounted.post(ROUTES.databasesGet, { databaseId: db.id })).json.value.rows
    assert.equal(afterFill1.find(r => r.pageId === rowA.pageId).properties.ai_sum, 'existing')
    assert.equal(afterFill1.find(r => r.pageId === rowB.pageId).properties.ai_sum, 'OK:mock-smart:done')

    // 4. All 8 agent tools roundtrip with @mention reference parsing
    const toolList = await mounted.tools.get('my_notion_list_spaces').execute({})
    assert.ok(toolList.spaces.length >= 1)

    const createdPage = await mounted.tools.get('my_notion_create_page').execute({
      title: 'Agent E2E Page',
      markdown: '# Initial\n\nSeed text.',
      spaceId,
    })
    await mounted.tools.get('my_notion_append_page').execute({
      pageId: createdPage.id,
      markdown: 'Appended line.',
    })

    const searchHits = await mounted.tools.get('my_notion_search').execute({ query: 'Agent E2E' })
    assert.ok(searchHits.results.some(r => r.id === createdPage.id))

    const pageRef = makePageReferenceInsert({ id: createdPage.id, title: 'Agent E2E Page' })
    const matched = matchMyNotionRef(`Please read ${pageRef.clipboardText} carefully.`, 0)
    assert.ok(matched)
    assert.equal(matched.data.pageId, createdPage.id)
    assert.equal(extractPageIdFromRef(pageRef.ref), createdPage.id)

    const dbRef = makeDatabaseReferenceInsert({ id: db.id, pageId: 'dbp_1', title: 'Docs' })
    assert.deepEqual(parseMentionRef(dbRef.ref), { kind: 'database', id: db.id, pageId: 'dbp_1' })

    const readBack = await mounted.tools.get('my_notion_get_page').execute({ pageId: matched.data.pageId })
    assert.ok(readBack.markdown.includes('Seed text.'))
    assert.ok(readBack.markdown.includes('Appended line.'))

    const dbQueried = await mounted.tools.get('my_notion_query_database').execute({ databaseId: db.id })
    assert.equal(dbQueried.totalCount, 2)

    const upsertedRow = await mounted.tools.get('my_notion_upsert_database_row').execute({
      databaseId: db.id,
      title: 'Row C (Agent)',
    })
    assert.equal(upsertedRow.action, 'created')

    const trashed = await mounted.tools.get('my_notion_trash_page').execute({ pageId: createdPage.id })
    assert.equal(trashed.id, createdPage.id)
    const afterTrash = await mounted.post(ROUTES.pagesGet, { id: createdPage.id })
    assert.equal(afterTrash.json.value.page.isTrashed, true)
  })
})

describe('Full E2E: Built client.js & editor-chunk.js VM smoke test', () => {
  it('loads lib/client.js, registers all slots/menus/triggers, disposes cleanly, and loads lib/editor-chunk.js', () => {
    const clientCode = readFileSync(path.join(ROOT, 'lib/client.js'), 'utf8')
    const chunkCode = readFileSync(path.join(ROOT, 'lib/editor-chunk.js'), 'utf8')

    let loadedModule = null
    const styles = []
    const windowObj = {
      __ModuleLoader__: {
        load(entry) {
          loadedModule = entry
        },
      },
      addEventListener() {},
      removeEventListener() {},
      innerWidth: 1280,
      innerHeight: 800,
    }
    const documentObj = {
      documentElement: { dataset: {}, style: {} },
      head: {
        appendChild(el) {
          styles.push(el)
        },
      },
      createElement(tag) {
        return {
          tagName: tag.toUpperCase(),
          dataset: {},
          style: {},
          textContent: '',
          remove() {},
        }
      },
      navigator: { userAgent: 'node-vm', platform: 'Win32' },
      querySelector() {
        return null
      },
      querySelectorAll() {
        return []
      },
    }

    // Minimal React stub sufficient for module evaluation and apply(ctx).
    const reactStub = {
      Component: class {},
      createContext: (v) => ({ Provider: () => null, Consumer: () => null, _currentValue: v }),
      useContext: (c) => c?._currentValue,
      createElement: () => null,
      Fragment: Symbol('Fragment'),
      useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
      useEffect: () => {},
      useLayoutEffect: () => {},
      useCallback: (fn) => fn,
      useMemo: (fn) => fn(),
      useRef: (v) => ({ current: v }),
      memo: (c) => c,
      forwardRef: (c) => c,
    }
    const jsxStub = { jsx: () => null, jsxs: () => null, Fragment: reactStub.Fragment }
    const reactDomStub = { createPortal: (c) => c }
    const fakeRequire = (spec) => {
      if (spec === 'react') return reactStub
      if (spec === 'react/jsx-runtime') return jsxStub
      if (spec === 'react-dom') return reactDomStub
      throw new Error(`Unexpected runtime require: ${spec}`)
    }

    const sandbox = {
      window: windowObj,
      document: documentObj,
      navigator: { userAgent: 'node-vm', platform: 'Win32' },
      console,
      localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
      setTimeout,
      clearTimeout,
      URL,
      URLSearchParams,
      TextEncoder,
      TextDecoder,
      Uint8Array,
      DataView,
      ArrayBuffer,
      Blob,
      AbortController,
      Request,
      Response,
      Headers,
      fetch: async () => new Response('{}', { status: 200 }),
    }
    sandbox.globalThis = sandbox

    vm.runInNewContext(clientCode, sandbox, { filename: 'lib/client.js' })
    assert.ok(loadedModule, 'lib/client.js must call __ModuleLoader__.load')
    assert.equal(loadedModule.id, 'dsh-my-notion')

    const exportsObj = loadedModule.factory(fakeRequire)
    assert.equal(typeof exportsObj.apply, 'function')

    const registeredSlots = []
    const registeredMenus = []
    const registeredTriggers = []
    const registeredUserText = []
    const cleanups = []

    const mockCtx = {
      slots: {
        inject(_name, factory) {
          const d = factory()
          return typeof d === 'function' ? d : () => {}
        },
        register(opts) {
          registeredSlots.push(opts)
          return () => {}
        },
      },
      locale: {
        register: () => () => {},
        bind: () => (k) => k,
      },
      layout: {
        selectPanel() {},
        panelInfo: { subscribe: () => () => {}, getSnapshot: () => null },
      },
      contextMenus: {
        register(def) {
          registeredMenus.push(def)
          return () => {}
        },
      },
      inputTriggers: {
        registerSource(def) {
          registeredTriggers.push(def)
          return () => {}
        },
      },
      uiConversation: {
        userText: {
          register(def) {
            registeredUserText.push(def)
            return () => {}
          },
        },
      },
      effect(fn) {
        const d = fn()
        if (typeof d === 'function') cleanups.push(d)
      },
    }

    exportsObj.apply(mockCtx)
    assert.ok(styles.length >= 1, 'shell styles should be installed')
    assert.equal(registeredSlots.length, 7, 'expected 7 registered UI slots')
    assert.equal(registeredMenus.length, 1, 'expected workspace context menu contribution')
    assert.equal(registeredTriggers.length, 1, 'expected @My Notion input trigger')
    assert.equal(registeredUserText.length, 1, 'expected my-notion-ref userText rule')

    // Dispose all client effects cleanly.
    while (cleanups.length > 0) cleanups.pop()()

    // Now verify lib/editor-chunk.js registers and exports expected components.
    vm.runInNewContext(chunkCode, sandbox, { filename: 'lib/editor-chunk.js' })
    const reg = windowObj.__DSH_MY_NOTION_CHUNKS__
    assert.ok(reg?.factories?.[PKG.version], `editor-chunk must register factory for v${PKG.version}`)
    const chunkExports = reg.factories[PKG.version](fakeRequire)
    for (const key of ['Workspace', 'QuickSwitcher', 'SidebarFooterTree', 'PluginSettings', 'registerFullLocales', 'mentionSource']) {
      assert.ok(chunkExports[key], `editor-chunk missing export ${key}`)
    }
  })
})
