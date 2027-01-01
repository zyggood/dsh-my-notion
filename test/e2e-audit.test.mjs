import assert from 'node:assert/strict'
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { apply as hostApply } from '../lib/index.js'
import { ROUTES } from '../lib/routes.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/**
 * Mount the real host plugin through `apply(ctx, { dataDir })` with minimal
 * mock Cordis services and HTTP route helpers, so every test drives the exact
 * production route table + service + SQLite store end to end.
 */
function mountPlugin({ dataDir }) {
  const cleanups = []
  const routes = new Map()
  const tools = new Map()
  const services = new Map()

  services.set('connection', {
    fetch: {
      register(spec) {
        routes.set(spec.path, spec)
        return () => routes.delete(spec.path)
      },
    },
  })
  services.set('tools', {
    register(def) {
      tools.set(def.name, def)
      return () => tools.delete(def.name)
    },
  })
  services.set('workspaceRegistry', { list: () => [] })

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

  const post = async (routePath, body = {}) => {
    const def = routes.get(routePath)
    assert.ok(def, `missing route ${routePath}`)
    const req = new Request(`http://localhost${routePath}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    const res = await def.fetch(req)
    return { res, json: await res.json() }
  }

  const postRaw = async (routePathWithQuery, buffer, contentType = 'application/octet-stream') => {
    const pathname = routePathWithQuery.split('?')[0]
    const def = routes.get(pathname)
    assert.ok(def, `missing route ${pathname}`)
    const req = new Request(`http://localhost${routePathWithQuery}`, {
      method: 'POST',
      headers: { 'content-type': contentType },
      body: buffer,
    })
    const res = await def.fetch(req)
    return { res, json: await res.json() }
  }

  const dispose = () => {
    while (cleanups.length > 0) cleanups.pop()()
  }

  return { routes, tools, post, postRaw, dispose }
}

let tmpDir
let mounted

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-audit-e2e-'))
})

afterEach(() => {
  mounted?.dispose()
  mounted = null
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

const doc = (text) => ({
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text }] }],
})

describe('E2E audit: page editing, lock and revision history over HTTP', () => {
  it('locks edits, blocks revision restore while locked, and does not leak snapshots on rejected saves', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const boot = await mounted.post(ROUTES.bootstrap)
    const spaceId = boot.json.value.spaces[0].id

    const created = await mounted.post(ROUTES.pagesCreate, {
      spaceId,
      title: 'Locked Doc',
      contentJson: doc('version one'),
    })
    const pageId = created.json.value.page.id

    // v1 is snapshotted before saving v2.
    const savedV2 = await mounted.post(ROUTES.pagesSave, {
      id: pageId,
      title: 'Locked Doc',
      contentJson: doc('version two'),
      revisionReason: 'manual',
    })
    assert.equal(savedV2.res.status, 200)

    const revs = await mounted.post(ROUTES.pagesRevisionsList, { pageId })
    assert.equal(revs.json.value.revisions.length, 1)
    const v1RevId = revs.json.value.revisions[0].id

    // Lock the page.
    const locked = await mounted.post(ROUTES.pagesSave, { id: pageId, isLocked: true })
    assert.equal(locked.json.value.page.isLocked, true)

    // Normal edit is rejected with 409 page-locked and no new revision is created.
    const blocked = await mounted.post(ROUTES.pagesSave, {
      id: pageId,
      title: 'Tampered',
      revisionReason: 'agent_before_edit',
      contentJson: doc('hacked'),
    })
    assert.equal(blocked.res.status, 409)
    assert.equal(blocked.json.error.code, 'page-locked')

    const revsAfterBlocked = await mounted.post(ROUTES.pagesRevisionsList, { pageId })
    assert.equal(revsAfterBlocked.json.value.revisions.length, 1)

    // Restoring history on a locked page is also rejected.
    const restoreBlocked = await mounted.post(ROUTES.pagesRevisionsRestore, { id: v1RevId })
    assert.equal(restoreBlocked.res.status, 409)
    assert.equal(restoreBlocked.json.error.code, 'page-locked')

    const fetched = await mounted.post(ROUTES.pagesGet, { id: pageId })
    assert.equal(fetched.json.value.page.title, 'Locked Doc')
    assert.equal(fetched.json.value.page.contentJson.content[0].content[0].text, 'version two')

    // Unlock, then history restore succeeds and creates a before_restore snapshot.
    const unlocked = await mounted.post(ROUTES.pagesSave, { id: pageId, isLocked: false })
    assert.equal(unlocked.json.value.page.isLocked, false)

    const restored = await mounted.post(ROUTES.pagesRevisionsRestore, { id: v1RevId })
    assert.equal(restored.res.status, 200)
    assert.equal(restored.json.value.page.contentJson.content[0].content[0].text, 'version one')

    const finalRevs = await mounted.post(ROUTES.pagesRevisionsList, { pageId })
    assert.equal(finalRevs.json.value.revisions[0].reason, 'before_restore')
  })

  it('rejects locked database row property updates until unlocked', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id

    const dbRes = await mounted.post(ROUTES.databasesCreate, { spaceId, title: 'Locked Rows', template: 'blank' })
    const dbId = dbRes.json.value.database.id
    const rowRes = await mounted.post(ROUTES.databasesRowsCreate, {
      databaseId: dbId,
      title: 'Row One',
      properties: { text: 'original' },
    })
    const rowPageId = rowRes.json.value.row.pageId
    const textPropId = dbRes.json.value.database.properties.find(p => p.type === 'text').id
    const selectProp = dbRes.json.value.database.properties.find(p => p.type === 'select' || p.type === 'status')

    const lockRes = await mounted.post(ROUTES.pagesSave, { id: rowPageId, isLocked: true })
    assert.equal(lockRes.json.value.page.isLocked, true)

    const blockedUpdate = await mounted.post(ROUTES.databasesRowsUpdateProps, {
      pageId: rowPageId,
      properties: { [textPropId]: 'changed', title: 'Changed Title' },
    })
    assert.equal(blockedUpdate.res.status, 409)
    assert.equal(blockedUpdate.json.error.code, 'page-locked')

    if (selectProp) {
      const blockedReorder = await mounted.post(ROUTES.databasesRowsReorder, {
        databaseId: dbId,
        pageId: rowPageId,
        groupPropertyId: selectProp.id,
        groupValue: selectProp.options?.[0]?.id ?? 'todo',
      })
      assert.equal(blockedReorder.res.status, 409)
      assert.equal(blockedReorder.json.error.code, 'page-locked')
    } else {
      const blockedReorder = await mounted.post(ROUTES.databasesRowsReorder, {
        databaseId: dbId,
        pageId: rowPageId,
        groupPropertyId: textPropId,
        groupValue: 'moved',
      })
      assert.equal(blockedReorder.res.status, 409)
      assert.equal(blockedReorder.json.error.code, 'page-locked')
    }

    const afterBlocked = await mounted.post(ROUTES.databasesGet, { databaseId: dbId })
    assert.equal(afterBlocked.json.value.rows[0].title, 'Row One')
    assert.equal(afterBlocked.json.value.rows[0].properties[textPropId], 'original')

    await mounted.post(ROUTES.pagesSave, { id: rowPageId, isLocked: false })
    const allowed = await mounted.post(ROUTES.databasesRowsUpdateProps, {
      pageId: rowPageId,
      properties: { [textPropId]: 'changed' },
    })
    assert.equal(allowed.res.status, 200)
    assert.equal(allowed.json.value.row.properties[textPropId], 'changed')
  })
})

describe('E2E audit: database page lifecycle cascades through routes', () => {
  it('trash/restore/purge on a database host page keeps rows consistent, searchable state accurate, and leaves no orphans', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id

    const created = await mounted.post(ROUTES.databasesCreate, { spaceId, title: 'Task Board', template: 'tasks' })
    const dbId = created.json.value.database.id
    const hostPageId = created.json.value.page.id

    const initialDb = await mounted.post(ROUTES.databasesGet, { databaseId: dbId })
    const seedRowIds = initialDb.json.value.rows.map(r => r.pageId)
    const firstRowId = seedRowIds[0]

    // Create a nested child page under one database row to verify multi-hop cascade.
    const rowChild = await mounted.post(ROUTES.pagesCreate, {
      spaceId,
      parentId: firstRowId,
      title: 'Row Child Subpage',
      contentJson: doc('nested under row'),
    })
    assert.equal(rowChild.res.status, 200)
    const rowChildId = rowChild.json.value.page.id

    // Seed rows are searchable before trash.
    const beforeSearch = await mounted.post(ROUTES.search, { query: 'Design database schema', spaceId })
    assert.ok(beforeSearch.json.value.some(r => r.id !== hostPageId))

    // Trash host page -> databases list excludes it, rows + nested child disappear from search,
    // and trash list shows the host page without flooding it with cascaded rows.
    const trashed = await mounted.post(ROUTES.pagesTrash, { id: hostPageId })
    assert.equal(trashed.res.status, 200)
    assert.equal(trashed.json.value.trashedIds.length, 5)
    assert.ok(trashed.json.value.trashedIds.includes(rowChildId))

    const dbListAfterTrash = await mounted.post(ROUTES.databasesList, { spaceId })
    assert.ok(!dbListAfterTrash.json.value.databases.some(d => d.id === dbId))

    const searchWhileTrashed = await mounted.post(ROUTES.search, { query: 'Design database schema', spaceId })
    assert.equal(searchWhileTrashed.json.value.length, 0)
    const childSearchWhileTrashed = await mounted.post(ROUTES.search, { query: 'Row Child Subpage', spaceId })
    assert.equal(childSearchWhileTrashed.json.value.length, 0)

    const trashListWhileHostTrashed = await mounted.post(ROUTES.pagesTrashList)
    assert.ok(trashListWhileHostTrashed.json.value.some(p => p.id === hostPageId))
    for (const rid of seedRowIds) {
      assert.ok(!trashListWhileHostTrashed.json.value.some(p => p.id === rid), `row ${rid} should be hidden while host is in Trash`)
    }

    // Restoring a single row while its parent database host is still trashed is rejected.
    const restoreRowBlocked = await mounted.post(ROUTES.pagesRestore, { id: firstRowId })
    assert.equal(restoreRowBlocked.res.status, 409)
    assert.equal(restoreRowBlocked.json.error.code, 'conflict')

    // Restore host page -> host + rows + nested child come back together.
    const restored = await mounted.post(ROUTES.pagesRestore, { id: hostPageId })
    assert.equal(restored.res.status, 200)

    const dbListAfterRestore = await mounted.post(ROUTES.databasesList, { spaceId })
    assert.ok(dbListAfterRestore.json.value.databases.some(d => d.id === dbId))

    const queryAfterRestore = await mounted.post(ROUTES.databasesGet, { databaseId: dbId })
    assert.equal(queryAfterRestore.json.value.totalCount, 3)

    const searchAfterRestore = await mounted.post(ROUTES.search, { query: 'Design database schema', spaceId })
    assert.ok(searchAfterRestore.json.value.some(r => r.title === 'Design database schema & views'))
    const childSearchAfterRestore = await mounted.post(ROUTES.search, { query: 'Row Child Subpage', spaceId })
    assert.ok(childSearchAfterRestore.json.value.some(r => r.id === rowChildId))

    // Individually trashing a row of a live database IS visible in Trash, then restores cleanly.
    const trashSingleRow = await mounted.post(ROUTES.pagesTrash, { id: firstRowId })
    assert.equal(trashSingleRow.res.status, 200)
    const trashListSingleRow = await mounted.post(ROUTES.pagesTrashList)
    assert.ok(trashListSingleRow.json.value.some(p => p.id === firstRowId))
    const restoreSingleRow = await mounted.post(ROUTES.pagesRestore, { id: firstRowId })
    assert.equal(restoreSingleRow.res.status, 200)

    // Trash again then purge host -> rows, fts entries and database all gone.
    await mounted.post(ROUTES.pagesTrash, { id: hostPageId })
    const purged = await mounted.post(ROUTES.pagesPurge, { id: hostPageId })
    assert.equal(purged.res.status, 200)

    const dbGone = await mounted.post(ROUTES.databasesGet, { databaseId: dbId })
    assert.equal(dbGone.res.status, 404)

    const lookupRow = await mounted.post(ROUTES.search, { query: 'Design database schema', spaceId })
    assert.equal(lookupRow.json.value.length, 0)

    const trashList = await mounted.post(ROUTES.pagesTrashList)
    assert.deepEqual(trashList.json.value.map(p => p.id), [rowChildId])
    assert.equal(trashList.json.value[0].parentId, null)

    // Also verify emptyTrash cleans up a trashed database host + its rows + FTS + remaining trashed subpage.
    const created2 = await mounted.post(ROUTES.databasesCreate, { spaceId, title: 'Trash Empty Board', template: 'tasks' })
    const db2Id = created2.json.value.database.id
    const host2Id = created2.json.value.page.id
    await mounted.post(ROUTES.pagesTrash, { id: host2Id })
    const emptied = await mounted.post(ROUTES.pagesTrashEmpty)
    assert.equal(emptied.res.status, 200)
    assert.equal((await mounted.post(ROUTES.pagesTrashList)).json.value.length, 0)
    assert.equal((await mounted.post(ROUTES.databasesGet, { databaseId: db2Id })).res.status, 404)
    assert.equal((await mounted.post(ROUTES.search, { query: 'Design database schema', spaceId })).json.value.length, 0)
  })
})

describe('E2E audit: CSV import builds a usable database view', () => {
  it('exposes inferred columns in the default view config and queries/filters imported rows', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id

    const csv = 'Name,Score,Notes\nAlpha,10,first\nBeta,25,second\nGamma,5,third\n'
    const imp = await mounted.postRaw(
      `${ROUTES.portabilityImportUpload}?spaceId=${encodeURIComponent(spaceId)}&filename=scores.csv&kind=file`,
      Buffer.from(csv, 'utf8'),
      'text/csv',
    )
    assert.equal(imp.res.status, 200)
    assert.equal(imp.json.value.importedDatabases, 1)

    const dbs = await mounted.post(ROUTES.databasesList, { spaceId })
    const imported = dbs.json.value.databases.find(d => d.title === 'scores')
    assert.ok(imported, 'imported database should be listed')

    const queried = await mounted.post(ROUTES.databasesGet, { databaseId: imported.id })
    assert.equal(queried.res.status, 200)
    const properties = queried.json.value.database.properties
    const scoreProp = properties.find(p => p.name === 'Score')
    assert.equal(scoreProp.type, 'number')

    // The default view must expose every inferred column, otherwise the table UI hides them.
    const visibleIds = queried.json.value.view.config.visiblePropertyIds
    for (const prop of properties) {
      assert.ok(visibleIds.includes(prop.id), `default view should include ${prop.id}`)
    }
    assert.equal(queried.json.value.totalCount, 3)

    // Save numeric descending sort first and verify order.
    const viewId = queried.json.value.view.id
    const sortedView = await mounted.post(ROUTES.databasesViewsUpdate, {
      viewId,
      config: {
        sorts: [{ propertyId: scoreProp.id, direction: 'desc' }],
      },
    })
    assert.equal(sortedView.res.status, 200)
    const sorted = await mounted.post(ROUTES.databasesGet, { databaseId: imported.id })
    assert.deepEqual(sorted.json.value.rows.map(r => r.title), ['Beta', 'Alpha', 'Gamma'])

    // Save a filter on the imported view and confirm numeric filtering works.
    const updatedView = await mounted.post(ROUTES.databasesViewsUpdate, {
      viewId,
      config: {
        filters: [{ propertyId: scoreProp.id, op: 'gt', value: 15 }],
      },
    })
    assert.equal(updatedView.res.status, 200)

    const filtered = await mounted.post(ROUTES.databasesGet, { databaseId: imported.id })
    assert.equal(filtered.json.value.totalCount, 1)
    assert.equal(filtered.json.value.rows[0].title, 'Beta')
    assert.equal(filtered.json.value.rows[0].properties[scoreProp.id], 25)
  })
})

describe('E2E audit: cross-space moves and child metadata', () => {
  it('moves a database page with its database record and rows when moved across spaces', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceA = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id
    const spaceB = (await mounted.post(ROUTES.spacesCreate, { name: 'Space B' })).json.value.id

    const dbRes = await mounted.post(ROUTES.databasesCreate, { spaceId: spaceA, title: 'Moving DB', template: 'blank' })
    const dbId = dbRes.json.value.database.id
    const hostPageId = dbRes.json.value.page.id
    const rowRes = await mounted.post(ROUTES.databasesRowsCreate, { databaseId: dbId, title: 'Row X' })
    const rowPageId = rowRes.json.value.row.pageId
    const rowChild = await mounted.post(ROUTES.pagesCreate, { spaceId: spaceA, parentId: rowPageId, title: 'Row Nested Child' })
    const rowChildId = rowChild.json.value.page.id

    // Moving a database row page directly is rejected.
    const moveRowRejected = await mounted.post(ROUTES.pagesMove, { id: rowPageId, targetSpaceId: spaceB })
    assert.equal(moveRowRejected.res.status, 400)
    assert.equal(moveRowRejected.json.error.code, 'bad-request')

    const moved = await mounted.post(ROUTES.pagesMove, { id: hostPageId, targetSpaceId: spaceB })
    assert.equal(moved.res.status, 200)
    assert.equal(moved.json.value.spaceId, spaceB)

    const listA = await mounted.post(ROUTES.databasesList, { spaceId: spaceA })
    const listB = await mounted.post(ROUTES.databasesList, { spaceId: spaceB })
    assert.ok(!listA.json.value.databases.some(d => d.id === dbId))
    assert.ok(listB.json.value.databases.some(d => d.id === dbId))

    const queried = await mounted.post(ROUTES.databasesGet, { databaseId: dbId })
    assert.equal(queried.json.value.database.spaceId, spaceB)
    assert.equal(queried.json.value.rows[0].spaceId, spaceB)
    assert.equal(queried.json.value.rows[0].pageId, rowPageId)

    const fetchedRowChild = await mounted.post(ROUTES.pagesGet, { id: rowChildId })
    assert.equal(fetchedRowChild.json.value.page.spaceId, spaceB)
  })

  it('reports child database pages with database metadata in pages/get children and agent tool', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id

    const parent = await mounted.post(ROUTES.pagesCreate, { spaceId, title: 'Parent' })
    const parentId = parent.json.value.page.id
    const childDb = await mounted.post(ROUTES.databasesCreate, {
      spaceId,
      parentId,
      title: 'Child Database',
      template: 'blank',
    })
    const childPageId = childDb.json.value.page.id
    const childDatabaseId = childDb.json.value.database.id

    const got = await mounted.post(ROUTES.pagesGet, { id: parentId })
    const child = got.json.value.children.find(c => c.id === childPageId)
    assert.ok(child)
    assert.equal(child.kind, 'database')
    assert.equal(child.ownedDatabaseId, childDatabaseId)

    const toolParent = await mounted.tools.get('my_notion_get_page').execute({ pageId: parentId })
    const toolChild = toolParent.children.find(c => c.id === childPageId)
    assert.ok(toolChild)
    assert.equal(toolChild.kind, 'database')
    assert.equal(toolChild.ownedDatabaseId, childDatabaseId)

    const toolHost = await mounted.tools.get('my_notion_get_page').execute({ pageId: childPageId })
    assert.equal(toolHost.databaseId, childDatabaseId)
  })

  it('rejects cross-space and trashed parentId in templates/apply', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceA = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id
    const spaceB = (await mounted.post(ROUTES.spacesCreate, { name: 'Template Target Space' })).json.value.id

    const tplRes = await mounted.post(ROUTES.templatesCreate, {
      spaceId: spaceA,
      kind: 'page',
      title: 'Meeting Notes',
      contentJson: doc('agenda'),
    })
    assert.equal(tplRes.res.status, 200)
    const tplId = tplRes.json.value.id

    const parentInB = await mounted.post(ROUTES.pagesCreate, { spaceId: spaceB, title: 'Parent in B' })
    const crossSpace = await mounted.post(ROUTES.templatesApply, {
      id: tplId,
      spaceId: spaceA,
      parentId: parentInB.json.value.page.id,
    })
    assert.equal(crossSpace.res.status, 400)
    assert.equal(crossSpace.json.error.code, 'bad-request')

    const parentInA = await mounted.post(ROUTES.pagesCreate, { spaceId: spaceA, title: 'Trashed Parent' })
    await mounted.post(ROUTES.pagesTrash, { id: parentInA.json.value.page.id })
    const trashedParent = await mounted.post(ROUTES.templatesApply, {
      id: tplId,
      spaceId: spaceA,
      parentId: parentInA.json.value.page.id,
    })
    assert.equal(trashedParent.res.status, 400)
    assert.equal(trashedParent.json.error.code, 'bad-request')
  })
})

describe('E2E audit: export, import and backup restore journeys', () => {
  it('exports a space to ZIP, re-imports it into a fresh space, and preserves CJK content plus backlinks', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceA = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id
    const targetPage = await mounted.post(ROUTES.pagesCreate, { spaceId: spaceA, title: '目标页面' })
    const targetId = targetPage.json.value.page.id
    const source = await mounted.post(ROUTES.pagesCreate, {
      spaceId: spaceA,
      title: '源文档',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: '本地知识库导出测试' }] },
          {
            type: 'paragraph',
            content: [{ type: 'pageLink', attrs: { pageId: targetId, title: '目标页面' } }],
          },
        ],
      },
    })
    const sourceId = source.json.value.page.id

    // Saving the link populates backlinks on the target.
    const targetAfter = await mounted.post(ROUTES.pagesGet, { id: targetId })
    assert.ok(targetAfter.json.value.backlinks.some(b => b.id === sourceId))

    const exportDir = path.join(tmpDir, 'exports')
    const exported = await mounted.post(ROUTES.portabilityExport, {
      scope: 'space',
      spaceId: spaceA,
      targetDir: exportDir,
      format: 'zip',
    })
    assert.equal(exported.res.status, 200)
    const zipPath = exported.json.value.outputPath
    assert.equal(exported.json.value.format, 'zip')
    assert.ok(existsSync(zipPath))

    // Import as raw upload into a brand-new space.
    const spaceB = (await mounted.post(ROUTES.spacesCreate, { name: 'Import Target' })).json.value.id
    const zipBuffer = (await import('node:fs')).readFileSync(zipPath)
    const imported = await mounted.postRaw(
      `${ROUTES.portabilityImportUpload}?spaceId=${encodeURIComponent(spaceB)}&filename=${encodeURIComponent('export.zip')}&kind=zip`,
      zipBuffer,
      'application/zip',
    )
    assert.equal(imported.res.status, 200)
    assert.ok(imported.json.value.importedPages >= 2)

    const search = await mounted.post(ROUTES.search, { query: '本地知识库', spaceId: spaceB })
    assert.ok(search.json.value.some(r => r.title === '源文档'))

    const bootAfter = await mounted.post(ROUTES.bootstrap)
    const spaceBPages = bootAfter.json.value.pages.filter(p => p.spaceId === spaceB)
    const importedTarget = spaceBPages.find(p => p.title === '目标页面')
    const importedSource = spaceBPages.find(p => p.title === '源文档')
    assert.ok(importedTarget, 'imported target page should exist in spaceB')
    assert.ok(importedSource, 'imported source page should exist in spaceB')
    const importedTargetDetail = await mounted.post(ROUTES.pagesGet, { id: importedTarget.id })
    assert.ok(
      importedTargetDetail.json.value.backlinks.some(b => b.id === importedSource.id),
      'imported target page should preserve backlink from imported source page',
    )
  })

  it('creates a verified backup, restores it after mutations, and writes a safety pre-restore snapshot', async () => {
    mounted = mountPlugin({ dataDir: path.join(tmpDir, 'data') })
    const spaceId = (await mounted.post(ROUTES.bootstrap)).json.value.spaces[0].id
    const created = await mounted.post(ROUTES.pagesCreate, { spaceId, title: 'Backup Target' })
    const pageId = created.json.value.page.id
    await mounted.post(ROUTES.pagesSave, {
      id: pageId,
      title: 'Backup Target',
      contentJson: doc('original content'),
    })

    const backupRoot = path.join(tmpDir, 'backups')
    const backup = await mounted.post(ROUTES.portabilityBackup, { targetDir: backupRoot })
    assert.equal(backup.res.status, 200)
    const backupDir = backup.json.value.backupDir
    assert.ok(existsSync(backupDir))

    const inspected = await mounted.post(ROUTES.portabilityBackupInspect, { backupDir })
    assert.equal(inspected.res.status, 200)
    assert.equal(inspected.json.value.valid, true)

    const listed = await mounted.post(ROUTES.portabilityBackupList, { targetDir: backupRoot })
    assert.equal(listed.json.value.backups.length, 1)
    assert.equal(listed.json.value.backups[0].valid, true)

    // Verify tamper detection on a copied backup before restoring the clean backup.
    const tamperedDir = path.join(tmpDir, 'tampered-backup')
    cpSync(backupDir, tamperedDir, { recursive: true })
    const sqlitePath = path.join(tamperedDir, 'workspace.sqlite')
    const dbBytes = Buffer.from(readFileSync(sqlitePath))
    dbBytes[0] = dbBytes[0] ^ 0xff
    writeFileSync(sqlitePath, dbBytes)
    const tamperedInspect = await mounted.post(ROUTES.portabilityBackupInspect, { backupDir: tamperedDir })
    assert.equal(tamperedInspect.res.status, 400)
    assert.equal(tamperedInspect.json.ok, false)
    assert.equal(tamperedInspect.json.error.code, 'sqlite-hash-mismatch')

    // Mutate after the backup.
    await mounted.post(ROUTES.pagesSave, {
      id: pageId,
      title: 'Mutated Title',
      contentJson: doc('mutated content'),
    })

    const restored = await mounted.post(ROUTES.portabilityBackupRestore, { backupDir })
    assert.equal(restored.res.status, 200)
    assert.ok(restored.json.value.safetyBackupDir && existsSync(restored.json.value.safetyBackupDir))

    const afterRestore = await mounted.post(ROUTES.pagesGet, { id: pageId })
    assert.equal(afterRestore.json.value.page.title, 'Backup Target')
    assert.equal(afterRestore.json.value.page.contentJson.content[0].content[0].text, 'original content')
  })
})
