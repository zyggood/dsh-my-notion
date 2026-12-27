import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { createChunkReader, createRouteDefs, ROUTES } from '../lib/routes.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const REAL_CHUNK = path.join(ROOT, 'lib', 'editor-chunk.js')

let tmpDir
let store
let byPath

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-e2e-'))
  store = createNotionStore(tmpDir)
  const chunkReader = createChunkReader(REAL_CHUNK, '0.2.0')
  const service = createNotionService({
    store,
    readWorkspaces: () => [
      { id: 'ws-alpha', path: 'C:\\proj\\alpha', name: 'Alpha' },
      { id: 'ws-beta', path: 'C:\\proj\\beta', name: 'Beta' },
    ],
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

async function getRaw(routePathWithQuery) {
  const pathname = routePathWithQuery.split('?')[0]
  const def = byPath.get(pathname)
  assert.ok(def, `missing route ${pathname}`)
  const req = new Request(`http://localhost${routePathWithQuery}`, { method: 'GET' })
  return def.fetch(req)
}

function upsertPage(list, incoming) {
  const exists = list.some(p => p.id === incoming.id)
  return exists
    ? list.map(p => (p.id === incoming.id ? { ...p, ...incoming } : p))
    : [...list, { ...incoming }]
}

describe('End-to-end functional flows', () => {
  it('regression: footer quick-create pages 1/2/3/4 persist across upsert sync, bootstrap, search, and get', async () => {
    const boot0 = await post(ROUTES.bootstrap)
    assert.equal(boot0.res.status, 200)
    const spaceId = boot0.json.value.spaces[0].id
    let workspacePages = [...boot0.json.value.pages]

    const createdIds = []
    for (const title of ['1', '2', '3', '4']) {
      // Simulate SidebarFooterTree creating a blank page via pages/create.
      const created = await post(ROUTES.pagesCreate, { spaceId, parentId: null, title: '' })
      assert.equal(created.res.status, 200)
      const pageId = created.json.value.page.id
      createdIds.push(pageId)

      // Simulate Workspace.openPage upserting bundle.page so onTreeSync never drops it.
      const fetched = await post(ROUTES.pagesGet, { id: pageId })
      assert.equal(fetched.res.status, 200)
      workspacePages = upsertPage(workspacePages, fetched.json.value.page)
      assert.ok(workspacePages.some(p => p.id === pageId))

      // Simulate typing title & autosaving via pages/save + handlePageSaved upsert.
      const saved = await post(ROUTES.pagesSave, { id: pageId, title })
      assert.equal(saved.res.status, 200)
      workspacePages = upsertPage(workspacePages, saved.json.value.page)
    }

    // All 4 must be present in simulated UI state, bootstrap, search, and direct get.
    for (let i = 0; i < 4; i++) {
      const id = createdIds[i]
      const expectedTitle = String(i + 1)
      assert.equal(workspacePages.find(p => p.id === id)?.title, expectedTitle)

      const got = await post(ROUTES.pagesGet, { id })
      assert.equal(got.json.value.page.title, expectedTitle)

      const found = await post(ROUTES.search, { query: expectedTitle, spaceId })
      assert.ok(found.json.value.some(r => r.id === id && r.title === expectedTitle))
    }

    const bootAfter = await post(ROUTES.bootstrap)
    for (const id of createdIds) {
      assert.ok(bootAfter.json.value.pages.some(p => p.id === id))
    }
  })

  it('routes workspace spaces, nested subpages, cross-space moves, and rejects cycles', async () => {
    const ensureA = await post(ROUTES.spacesEnsureWorkspace, {
      workspacePath: 'C:\\proj\\alpha',
      workspaceName: 'Alpha',
    })
    assert.equal(ensureA.res.status, 200)
    assert.equal(ensureA.json.value.created, true)
    const spaceA = ensureA.json.value.space.id

    const ensureB = await post(ROUTES.spacesEnsureWorkspace, {
      workspacePath: 'C:\\proj\\beta',
      workspaceName: 'Beta',
    })
    assert.equal(ensureB.json.value.created, true)
    const spaceB = ensureB.json.value.space.id

    const rootA = (await post(ROUTES.pagesCreate, { spaceId: spaceA, parentId: null, title: 'Root A' })).json.value.page
    const childA = (await post(ROUTES.pagesCreate, { spaceId: spaceA, parentId: rootA.id, title: 'Child A' })).json.value.page
    const grandChildA = (await post(ROUTES.pagesCreate, { spaceId: spaceA, parentId: childA.id, title: 'Grandchild A' })).json.value.page

    // Cycle move must be rejected with 409.
    const cycleRes = await post(ROUTES.pagesMove, { id: rootA.id, targetSpaceId: spaceA, targetParentId: grandChildA.id })
    assert.equal(cycleRes.res.status, 409)

    // Cross-space move must relocate cleanly.
    const moved = await post(ROUTES.pagesMove, { id: childA.id, targetSpaceId: spaceB, targetParentId: null })
    assert.equal(moved.res.status, 200)
    const childAfter = (await post(ROUTES.pagesGet, { id: childA.id })).json.value.page
    assert.equal(childAfter.spaceId, spaceB)
    assert.equal(childAfter.parentId, null)

    const boot = (await post(ROUTES.bootstrap)).json.value
    assert.ok(boot.activeWorkspaceHints.some(h => h.spaceId === spaceA))
    assert.ok(boot.activeWorkspaceHints.some(h => h.spaceId === spaceB))
  })

  it('handles favorite, fullWidth, inline [[pageId]] backlinks, Markdown export, trash cascade, restore & purge', async () => {
    const spaceId = (await post(ROUTES.bootstrap)).json.value.spaces[0].id
    const target = (await post(ROUTES.pagesCreate, { spaceId, parentId: null, title: '知识图谱' })).json.value.page
    const source = (await post(ROUTES.pagesCreate, { spaceId, parentId: null, title: '主文档' })).json.value.page
    const child = (await post(ROUTES.pagesCreate, { spaceId, parentId: source.id, title: '子页面' })).json.value.page

    const saved = await post(ROUTES.pagesSave, {
      id: source.id,
      isFavorite: true,
      isFullWidth: true,
      contentJson: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: '参考 ' },
              { type: 'pageLink', attrs: { pageId: target.id, title: target.title } },
            ],
          },
        ],
      },
    })
    assert.equal(saved.json.value.page.isFavorite, true)
    assert.equal(saved.json.value.page.isFullWidth, true)

    // Backlinks must show source on target.
    const targetBundle = (await post(ROUTES.pagesGet, { id: target.id })).json.value
    assert.ok(targetBundle.backlinks.some(b => b.id === source.id))

    // Chinese substring search must match.
    const zhSearch = (await post(ROUTES.search, { query: '图谱' })).json.value
    assert.ok(zhSearch.some(r => r.id === target.id))

    // Markdown export.
    const md = (await post(ROUTES.pagesMarkdown, { id: source.id })).json.value
    assert.ok(md.markdown.includes('主文档'))
    assert.ok(md.markdown.includes('参考'))

    // Trash cascades to child and clears backlinks.
    const trashed = (await post(ROUTES.pagesTrash, { id: source.id })).json.value
    assert.ok(trashed.trashedIds.includes(source.id))
    assert.ok(trashed.trashedIds.includes(child.id))

    const trashList = (await post(ROUTES.pagesTrashList)).json.value
    assert.ok(trashList.some(p => p.id === source.id))

    const targetAfterTrash = (await post(ROUTES.pagesGet, { id: target.id })).json.value
    assert.equal(targetAfterTrash.backlinks.length, 0)

    // Restore then purge.
    await post(ROUTES.pagesRestore, { id: source.id })
    const restored = (await post(ROUTES.pagesGet, { id: source.id })).json.value
    assert.equal(restored.page.isTrashed, false)

    await post(ROUTES.pagesTrash, { id: source.id })
    const purged = await post(ROUTES.pagesPurge, { id: source.id })
    assert.equal(purged.res.status, 200)
    const gone = await post(ROUTES.pagesGet, { id: source.id })
    assert.equal(gone.res.status, 404)
  })

  it('uploads images (base64 & raw binary), deduplicates by SHA-256, and serves bytes safely', async () => {
    const png1x1 = Buffer.from(
      '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082',
      'hex',
    )
    const up1 = await post(ROUTES.upload, {
      base64: png1x1.toString('base64'),
      mimeType: 'image/png',
      filename: 'dot.png',
    })
    assert.equal(up1.res.status, 200)
    assert.equal(up1.json.value.deduplicated, false)

    const rawReq = new Request(`http://localhost${ROUTES.upload}`, {
      method: 'POST',
      headers: { 'content-type': 'image/png', 'x-filename': 'dot-copy.png' },
      body: png1x1,
    })
    const up2Res = await byPath.get(ROUTES.upload).fetch(rawReq)
    const up2 = await up2Res.json()
    assert.equal(up2Res.status, 200)
    assert.equal(up2.value.deduplicated, true)
    assert.equal(up2.value.assetId, up1.json.value.assetId)

    const assetRes = await getRaw(`${ROUTES.asset}?id=${encodeURIComponent(up1.json.value.assetId)}`)
    assert.equal(assetRes.status, 200)
    assert.equal(assetRes.headers.get('content-type'), 'image/png')
    assert.equal(assetRes.headers.get('x-content-type-options'), 'nosniff')
    assert.deepEqual(Buffer.from(await assetRes.arrayBuffer()), png1x1)
  })

  it('exercises full Phase 2 database flows: templates, views, rows, props, filter/sort, trash/restore', async () => {
    const spaceId = (await post(ROUTES.bootstrap)).json.value.spaces[0].id

    const blankDb = await post(ROUTES.databasesCreate, { spaceId, title: 'Blank DB', template: 'blank', isInline: false })
    assert.equal(blankDb.res.status, 200)
    const notesDb = await post(ROUTES.databasesCreate, { spaceId, title: 'Notes DB', template: 'notes', isInline: false })
    assert.equal(notesDb.res.status, 200)
    const tasksDb = await post(ROUTES.databasesCreate, { spaceId, title: 'Tasks DB', template: 'tasks', isInline: false })
    assert.equal(tasksDb.res.status, 200)

    const dbId = tasksDb.json.value.database.id
    const dbPageId = tasksDb.json.value.page.id
    const listRes = await post(ROUTES.databasesList)
    assert.equal(listRes.json.value.databases.length, 3)

    // Create a new row & update its title via update-props (Side Peek flow).
    const rowCreated = await post(ROUTES.databasesRowsCreate, {
      databaseId: dbId,
      title: 'Fix sync bug',
    })
    assert.equal(rowCreated.res.status, 200)
    const rowPageId = rowCreated.json.value.row.pageId
    const updatedRow = await post(ROUTES.databasesRowsUpdateProps, {
      pageId: rowPageId,
      properties: { title: 'Fix sync bug (verified)' },
    })
    assert.equal(updatedRow.res.status, 200)
    assert.equal(updatedRow.json.value.row.title, 'Fix sync bug (verified)')

    // Create a Board view and Linked View query with search.
    const boardView = await post(ROUTES.databasesViewsCreate, {
      databaseId: dbId,
      name: 'Kanban',
      type: 'board',
    })
    assert.equal(boardView.res.status, 200)

    const queried = await post(ROUTES.databasesGet, {
      databaseId: dbId,
      viewId: boardView.json.value.view.id,
      search: 'sync bug',
      limit: 50,
    })
    assert.equal(queried.res.status, 200)
    assert.equal(queried.json.value.totalCount, 1)
    assert.equal(queried.json.value.rows[0].pageId, rowPageId)

    // Trash & restore database page.
    await post(ROUTES.pagesTrash, { id: dbPageId })
    const afterTrashList = await post(ROUTES.databasesList)
    assert.ok(!afterTrashList.json.value.databases.some(d => d.id === dbId))
    await post(ROUTES.pagesRestore, { id: dbPageId })
    const afterRestoreList = await post(ROUTES.databasesList)
    assert.ok(afterRestoreList.json.value.databases.some(d => d.id === dbId))
  })

  it('serves the real built editor-chunk.js with no-store header and chunk registration', async () => {
    const res = await getRaw(`${ROUTES.editorChunk}?v=test`)
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('cache-control'), 'no-store')
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
    const body = await res.text()
    assert.ok(body.includes('window.__DSH_MY_NOTION_CHUNKS__'))
    assert.ok(body.includes('Workspace'))
    assert.ok(body.includes('QuickSwitcher'))
  })
})
