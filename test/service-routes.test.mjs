import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { createChunkReader, createRouteDefs, ROUTES } from '../lib/routes.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

let tmpDir
let store
let byPath

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-routes-'))
  const fakeChunk = path.join(tmpDir, 'editor-chunk.js')
  writeFileSync(fakeChunk, 'console.log("editor chunk stub");', 'utf8')

  store = createNotionStore(tmpDir)
  const chunkReader = createChunkReader(fakeChunk, '0.2.0')
  const service = createNotionService({
    store,
    readWorkspaces: () => [{ path: '/proj/alpha', name: 'Alpha' }],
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

describe('HTTP route contract (/api/dsh-my-notion/*)', () => {
  it('registers every required route path (63 total)', () => {
    const routes = Object.values(ROUTES)
    assert.equal(routes.length, 63, `expected 63 routes, got ${routes.length}`)
    for (const route of routes) {
      assert.ok(byPath.has(route), `route not registered: ${route}`)
    }
  })

  it('handles bootstrap, space CRUD, page CRUD, move, trash, restore, purge, search, markdown', async () => {
    const boot = await post(ROUTES.bootstrap)
    assert.equal(boot.res.status, 200)
    assert.equal(boot.json.ok, true)
    assert.equal(boot.json.value.spaces.length, 1)
    assert.equal(boot.json.value.workspaces.length, 1)
    assert.ok(boot.json.value.chunkHash.length > 0)

    const sp = await post(ROUTES.spacesCreate, { name: 'Docs', icon: '📚', boundWorkspacePath: '/proj/alpha' })
    assert.equal(sp.json.ok, true)
    const spaceId = sp.json.value.id

    const spUp = await post(ROUTES.spacesUpdate, { id: spaceId, name: 'Product Docs' })
    assert.equal(spUp.json.value.name, 'Product Docs')

    const p1 = await post(ROUTES.pagesCreate, { spaceId, title: 'Overview' })
    assert.equal(p1.json.ok, true)
    const p1Id = p1.json.value.page.id

    const p2 = await post(ROUTES.pagesCreate, { spaceId, parentId: p1Id, title: 'Details' })
    const p2Id = p2.json.value.page.id

    const saved = await post(ROUTES.pagesSave, {
      id: p2Id,
      title: 'Details v2',
      contentJson: {
        type: 'doc',
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hello HTTP routes' }] }],
      },
    })
    assert.equal(saved.json.ok, true)

    const got = await post(ROUTES.pagesGet, { id: p2Id })
    assert.equal(got.json.value.page.title, 'Details v2')
    assert.equal(got.json.value.breadcrumbs.length, 2)

    const cycle = await post(ROUTES.pagesMove, { id: p1Id, targetParentId: p2Id })
    assert.equal(cycle.res.status, 409)
    assert.equal(cycle.json.ok, false)

    const md = await post(ROUTES.pagesMarkdown, { id: p2Id })
    assert.equal(md.json.ok, true)
    assert.ok(md.json.value.markdown.includes('# Details v2'))
    assert.ok(md.json.value.markdown.includes('Hello HTTP routes'))

    const search = await post(ROUTES.search, { query: 'Hello HTTP' })
    assert.equal(search.json.ok, true)
    assert.equal(search.json.value.length, 1)

    const trashed = await post(ROUTES.pagesTrash, { id: p2Id })
    assert.equal(trashed.json.ok, true)
    const trashList = await post(ROUTES.pagesTrashList)
    assert.equal(trashList.json.value.length, 1)

    const restored = await post(ROUTES.pagesRestore, { id: p2Id })
    assert.equal(restored.json.ok, true)

    await post(ROUTES.pagesTrash, { id: p2Id })
    const purged = await post(ROUTES.pagesPurge, { id: p2Id })
    assert.equal(purged.json.ok, true)

    await post(ROUTES.pagesTrash, { id: p1Id })
    const emptied = await post(ROUTES.pagesTrashEmpty)
    assert.equal(emptied.json.ok, true)
    assert.equal(emptied.json.value.purgedCount, 1)
    assert.equal((await post(ROUTES.pagesTrashList)).json.value.length, 0)

    const spDel = await post(ROUTES.spacesDelete, { id: spaceId })
    assert.equal(spDel.json.ok, true)
  })

  it('serves all four portability endpoints with temp folders', async () => {
    const space = store.createSpace({ name: 'Portable Space', icon: '📦' })
    store.createPage({
      spaceId: space.id,
      title: 'Portable Page',
      contentJson: {
        type: 'doc',
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Portable body' }] }],
      },
    })

    const exportDir = mkdtempSync(path.join(tmpDir, 'export-'))
    const exported = await post(ROUTES.portabilityExport, {
      scope: 'space',
      spaceId: space.id,
      targetDir: exportDir,
      includeAssets: false,
    })
    assert.equal(exported.res.status, 200)
    assert.equal(exported.json.ok, true)
    assert.equal(exported.json.value.format, 'zip')
    assert.equal(exported.json.value.pagesExported, 1)
    assert.equal(existsSync(exported.json.value.outputPath), true)
    assert.equal(exported.json.value.outputPath.endsWith('.zip'), true)

    const exportedFolder = await post(ROUTES.portabilityExport, {
      scope: 'space',
      spaceId: space.id,
      targetDir: exportDir,
      includeAssets: false,
      format: 'folder',
    })
    assert.equal(exportedFolder.res.status, 200)
    assert.equal(exportedFolder.json.ok, true)
    assert.equal(exportedFolder.json.value.format, 'folder')
    assert.equal(existsSync(path.join(exportedFolder.json.value.outputPath, 'Portable Page.md')), true)

    const mirrorDir = mkdtempSync(path.join(tmpDir, 'mirror-'))
    const mirrorOptions = {
      scope: 'space',
      spaceId: space.id,
      targetDir: mirrorDir,
      includeAssets: false,
    }
    const mirrored = await post(ROUTES.portabilityMirror, mirrorOptions)
    assert.equal(mirrored.json.ok, true)
    assert.equal(mirrored.json.value.written, 1)
    assert.equal(existsSync(mirrored.json.value.manifestPath), true)

    const reMirrored = await post(ROUTES.portabilityMirror, mirrorOptions)
    assert.equal(reMirrored.json.ok, true)
    assert.equal(reMirrored.json.value.written, 0)
    assert.equal(reMirrored.json.value.unchanged, 1)

    const sourceDir = mkdtempSync(path.join(tmpDir, 'import-'))
    writeFileSync(
      path.join(sourceDir, 'Imported Note.md'),
      '# Imported Note\n\nHello from the HTTP import route.\n',
      'utf8',
    )
    const imported = await post(ROUTES.portabilityImport, { spaceId: space.id, sourceDir })
    assert.equal(imported.json.ok, true)
    assert.equal(imported.json.value.importedPages, 1)
    const titles = store.listPagesMeta({ spaceId: space.id }).map(item => item.title)
    assert.ok(titles.includes('Imported Note'))

    const importedZip = await post(ROUTES.portabilityImport, {
      spaceId: space.id,
      sourcePath: exported.json.value.outputPath,
    })
    assert.equal(importedZip.json.ok, true)
    assert.equal(importedZip.json.value.sourceKind, 'zip')
    assert.equal(importedZip.json.value.importedPages, 1)

    const singleMdPath = path.join(sourceDir, 'Single Route Note.md')
    writeFileSync(singleMdPath, '# Single Route Note\n\nSingle file import.\n', 'utf8')
    const importedSingle = await post(ROUTES.portabilityImport, {
      spaceId: space.id,
      sourcePath: singleMdPath,
    })
    assert.equal(importedSingle.json.ok, true)
    assert.equal(importedSingle.json.value.sourceKind, 'file')
    assert.equal(importedSingle.json.value.importedPages, 1)

    // Binary upload route for drag-and-drop import (ZIP, single MD, error cases).
    const uploadImportDef = byPath.get(ROUTES.portabilityImportUpload)
    const zipBytes = readFileSync(exported.json.value.outputPath)
    const upZipParams = new URLSearchParams({ spaceId: space.id, filename: '导出测试.zip', kind: 'zip' })
    const upZipRes = await uploadImportDef.fetch(new Request(`http://localhost${ROUTES.portabilityImportUpload}?${upZipParams}`, {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body: zipBytes,
    }))
    const upZipJson = await upZipRes.json()
    assert.equal(upZipRes.status, 200)
    assert.equal(upZipJson.ok, true)
    assert.equal(upZipJson.value.sourceKind, 'zip')
    assert.equal(upZipJson.value.importedPages, 1)

    const upMdParams = new URLSearchParams({ spaceId: space.id, filename: 'Dropped Note.md', kind: 'file' })
    const upMdRes = await uploadImportDef.fetch(new Request(`http://localhost${ROUTES.portabilityImportUpload}?${upMdParams}`, {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body: Buffer.from('Hello from drag and drop\n', 'utf8'),
    }))
    const upMdJson = await upMdRes.json()
    assert.equal(upMdRes.status, 200)
    assert.equal(upMdJson.ok, true)
    assert.equal(upMdJson.value.sourceKind, 'file')

    const upCsvParams = new URLSearchParams({ spaceId: space.id, filename: 'Tasks.csv', kind: 'file' })
    const upCsvRes = await uploadImportDef.fetch(new Request(`http://localhost${ROUTES.portabilityImportUpload}?${upCsvParams}`, {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body: Buffer.from('Title,Count,Done\r\nItem 1,3,true\r\n', 'utf8'),
    }))
    const upCsvJson = await upCsvRes.json()
    assert.equal(upCsvRes.status, 200)
    assert.equal(upCsvJson.ok, true)
    assert.equal(upCsvJson.value.importedDatabases, 1)

    const upEmptyRes = await uploadImportDef.fetch(new Request(`http://localhost${ROUTES.portabilityImportUpload}?spaceId=${space.id}&filename=a.md`, {
      method: 'POST',
      body: Buffer.alloc(0),
    }))
    assert.equal(upEmptyRes.status, 400)

    const upMissingSpaceRes = await uploadImportDef.fetch(new Request(`http://localhost${ROUTES.portabilityImportUpload}?spaceId=sp_missing&filename=a.md`, {
      method: 'POST',
      body: Buffer.from('hi', 'utf8'),
    }))
    assert.equal(upMissingSpaceRes.status, 404)

    const missingSpace = await post(ROUTES.portabilityImport, {
      spaceId: 'sp_missing',
      sourceDir,
    })
    assert.equal(missingSpace.res.status, 404)
    assert.equal(missingSpace.json.ok, false)
    assert.equal(missingSpace.json.error.code, 'not-found')

    const backupTarget = mkdtempSync(path.join(tmpDir, 'backup-'))
    const backedUp = await post(ROUTES.portabilityBackup, { targetDir: backupTarget })
    assert.equal(backedUp.json.ok, true)
    assert.equal(existsSync(backedUp.json.value.manifestPath), true)
    assert.equal(existsSync(backedUp.json.value.backupDir), true)
    assert.ok(backedUp.json.value.manifest.pageCount >= 1)
  })

  it('supports JSON base64 upload, raw binary upload, and asset GET headers', async () => {
    const uploadDef = byPath.get(ROUTES.upload)
    const assetDef = byPath.get(ROUTES.asset)

    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 9, 8, 7, 6])
    const jsonReq = new Request(`http://localhost${ROUTES.upload}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ base64: `data:image/png;base64,${png.toString('base64')}`, mimeType: 'image/png', filename: 'a.png' }),
    })
    const up1 = await (await uploadDef.fetch(jsonReq)).json()
    assert.equal(up1.ok, true)
    assert.equal(up1.value.deduplicated, false)

    const binReq = new Request(`http://localhost${ROUTES.upload}`, {
      method: 'POST',
      headers: { 'content-type': 'image/png' },
      body: png,
    })
    const up2 = await (await uploadDef.fetch(binReq)).json()
    assert.equal(up2.ok, true)
    assert.equal(up2.value.deduplicated, true)
    assert.equal(up2.value.assetId, up1.value.assetId)

    const getRes = await assetDef.fetch(new Request(`http://localhost${ROUTES.asset}?id=${up1.value.assetId}`))
    assert.equal(getRes.status, 200)
    assert.equal(getRes.headers.get('content-type'), 'image/png')
    assert.equal(getRes.headers.get('cache-control'), 'private, max-age=31536000, immutable')
    assert.equal(getRes.headers.get('x-content-type-options'), 'nosniff')
    const outBytes = Buffer.from(await getRes.arrayBuffer())
    assert.deepEqual(outBytes, png)

    const badGet = await assetDef.fetch(new Request(`http://localhost${ROUTES.asset}?id=../workspace.sqlite`))
    assert.equal(badGet.status, 400)
  })

  it('serves editor chunk JS with no-store header', async () => {
    const def = byPath.get(ROUTES.editorChunk)
    const res = await def.fetch(new Request(`http://localhost${ROUTES.editorChunk}`))
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('content-type'), 'application/javascript; charset=utf-8')
    assert.equal(res.headers.get('cache-control'), 'no-store')
    const body = await res.text()
    assert.ok(body.includes('editor chunk stub'))
  })

  it('browses subdirectories safely and creates folders via fs routes', async () => {
    const browseRoot = path.join(tmpDir, 'browse-root')
    const subA = path.join(browseRoot, 'alpha')
    const hiddenDir = path.join(browseRoot, '.hidden')
    const { mkdirSync } = await import('node:fs')
    mkdirSync(subA, { recursive: true })
    mkdirSync(hiddenDir, { recursive: true })
    writeFileSync(path.join(browseRoot, 'ignore-me.txt'), 'file', 'utf8')
    writeFileSync(path.join(browseRoot, 'notes.md'), '# Notes', 'utf8')
    writeFileSync(path.join(browseRoot, 'table.csv'), 'Title\nRow\n', 'utf8')
    writeFileSync(path.join(browseRoot, 'archive.zip'), 'zip', 'utf8')

    const list1 = await post(ROUTES.fsListDirs, { dir: browseRoot })
    assert.equal(list1.res.status, 200)
    assert.equal(list1.json.ok, true)
    assert.deepEqual(list1.json.value.entries.map(e => e.name), ['alpha'])
    assert.equal(list1.json.value.isRoot, false)

    const listImport = await post(ROUTES.fsListDirs, { dir: browseRoot, includeExtensions: ['.md', '.csv', '.zip'] })
    assert.equal(listImport.res.status, 200)
    assert.deepEqual(
      listImport.json.value.entries.map(e => ({ name: e.name, kind: e.kind })),
      [
        { name: 'alpha', kind: 'dir' },
        { name: 'archive.zip', kind: 'file' },
        { name: 'notes.md', kind: 'file' },
        { name: 'table.csv', kind: 'file' },
      ],
    )

    const listHidden = await post(ROUTES.fsListDirs, { dir: browseRoot, showHidden: true })
    assert.deepEqual(listHidden.json.value.entries.map(e => e.name), ['.hidden', 'alpha'])

    const missing = await post(ROUTES.fsListDirs, { dir: path.join(browseRoot, 'does-not-exist') })
    assert.equal(missing.res.status, 404)
    assert.equal(missing.json.ok, false)

    const created = await post(ROUTES.fsMkdir, { parentDir: browseRoot, name: 'exports' })
    assert.equal(created.res.status, 200)
    assert.equal(created.json.ok, true)
    assert.equal(existsSync(path.join(browseRoot, 'exports')), true)

    const dup = await post(ROUTES.fsMkdir, { parentDir: browseRoot, name: 'exports' })
    assert.equal(dup.res.status, 409)
    assert.equal(dup.json.ok, false)

    const traversal = await post(ROUTES.fsMkdir, { parentDir: browseRoot, name: '../escape' })
    assert.equal(traversal.res.status, 400)
    assert.equal(traversal.json.ok, false)
  })

  it('handles ai/status, ai/stream (SSE & unavailable), and ai/autofill routes', async () => {
    // Default test fixture has no aiRuntime mounted -> graceful unavailable responses.
    const st = await post(ROUTES.aiStatus)
    assert.equal(st.res.status, 200)
    assert.equal(st.json.ok, true)
    assert.equal(st.json.value.available, false)

    const streamUnavailable = await post(ROUTES.aiStream, { action: 'summarize', selection: 'hello' })
    assert.equal(streamUnavailable.res.status, 503)
    assert.equal(streamUnavailable.json.ok, false)
    assert.equal(streamUnavailable.json.error.code, 'dsh-unavailable')

    // With a mock aiRuntime, verify real SSE framing.
    const fakeChunk = path.join(tmpDir, 'editor-chunk.js')
    const mockAiRuntime = {
      getStatus: async () => ({ available: true, defaultModel: { provider: 'ds', model: 'chat' }, models: [] }),
      resolveRoute: async () => ({ provider: 'ds', model: 'chat' }),
      streamText: async function* () {
        yield { type: 'delta', text: 'Part 1 ' }
        yield { type: 'delta', text: 'Part 2' }
        yield { type: 'done', text: 'Part 1 Part 2', usage: null, finishReason: 'stop', route: { provider: 'ds', model: 'chat' } }
      },
      completeText: async () => ({ text: 'Auto summary', usage: null, finishReason: 'stop', route: { provider: 'ds', model: 'chat' } }),
    }
    const aiService = createNotionService({
      store,
      readWorkspaces: () => [],
      getChunkInfo: () => ({ version: '0.2.0', hash: 'test' }),
      aiRuntime: mockAiRuntime,
    })
    const aiDefs = new Map(createRouteDefs({ service: aiService, chunkReader: createChunkReader(fakeChunk, '0.2.0') }).map(d => [d.path, d]))

    const sseRes = await aiDefs.get(ROUTES.aiStream).fetch(new Request(`http://localhost${ROUTES.aiStream}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'improve', selection: 'draft text' }),
    }))
    assert.equal(sseRes.status, 200)
    assert.ok(sseRes.headers.get('content-type')?.includes('text/event-stream'))
    const rawSse = await sseRes.text()
    assert.ok(rawSse.includes('"type":"delta","text":"Part 1 "'))
    assert.ok(rawSse.includes('"type":"done","text":"Part 1 Part 2"'))

    // Autofill route against a real database column
    const sp = store.listSpaces()[0]
    const dbRes = store.createDatabase({ spaceId: sp.id, title: 'AI DB', template: 'blank' })
    const dbId = dbRes.value.database.id
    store.updateDatabase(dbId, {
      properties: [
        { id: 'title', name: 'Title', type: 'title', sortOrder: 1000 },
        { id: 'ai_col', name: 'AI', type: 'ai_autofill', sortOrder: 2000, aiAutofill: { mode: 'summary', prompt: '' } },
      ],
    })
    store.createDatabaseRow({ databaseId: dbId, title: 'Row A' })
    const afRes = await aiDefs.get(ROUTES.aiAutofill).fetch(new Request(`http://localhost${ROUTES.aiAutofill}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ databaseId: dbId, propertyId: 'ai_col' }),
    }))
    const afJson = await afRes.json()
    assert.equal(afRes.status, 200)
    assert.equal(afJson.ok, true)
    assert.equal(afJson.value.updated, 1)
  })

  it('supports binary export/backup downloads, backup ZIP inspect/restore, direct outputPath, and native-dialog validation', async () => {
    const space = store.listSpaces()[0]
    const page = store.createPage({
      spaceId: space.id,
      title: 'Archive Page',
      contentJson: {
        type: 'doc',
        content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Before archive restore' }] }],
      },
    })

    // 1. pages/markdown with outputPath
    const mdOutPath = path.join(tmpDir, 'direct-md', 'archive-page.md')
    const mdRes = await post(ROUTES.pagesMarkdown, { id: page.id, outputPath: mdOutPath })
    assert.equal(mdRes.res.status, 200)
    assert.equal(mdRes.json.ok, true)
    assert.equal(mdRes.json.value.outputPath, path.resolve(mdOutPath))
    assert.ok(readFileSync(mdOutPath, 'utf8').includes('Before archive restore'))

    // 2. portability/export with outputPath
    const zipOutPath = path.join(tmpDir, 'direct-zip', 'space-export.zip')
    const expDirect = await post(ROUTES.portabilityExport, {
      scope: 'space',
      spaceId: space.id,
      outputPath: zipOutPath,
      format: 'zip',
      includeAssets: false,
    })
    assert.equal(expDirect.res.status, 200)
    assert.equal(expDirect.json.ok, true)
    assert.equal(expDirect.json.value.outputPath, path.resolve(zipOutPath))
    assert.equal(existsSync(zipOutPath), true)

    // 3. portability/export-download binary ZIP response
    const exportDlDef = byPath.get(ROUTES.portabilityExportDownload)
    const expDlRes = await exportDlDef.fetch(new Request(`http://localhost${ROUTES.portabilityExportDownload}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ scope: 'space', spaceId: space.id, includeAssets: false }),
    }))
    assert.equal(expDlRes.status, 200)
    assert.equal(expDlRes.headers.get('content-type'), 'application/zip')
    assert.equal(expDlRes.headers.get('cache-control'), 'no-store')
    assert.equal(expDlRes.headers.get('x-content-type-options'), 'nosniff')
    assert.ok(expDlRes.headers.get('x-mn-filename')?.endsWith('.zip'))
    assert.ok(Number(expDlRes.headers.get('x-mn-pages')) >= 1)
    const expDlBytes = Buffer.from(await expDlRes.arrayBuffer())
    assert.ok(expDlBytes.length > 0)

    // 4. portability/backup with outputPath
    const bkOutPath = path.join(tmpDir, 'direct-bk', 'snapshot.zip')
    const bkDirect = await post(ROUTES.portabilityBackup, { outputPath: bkOutPath })
    assert.equal(bkDirect.res.status, 200)
    assert.equal(bkDirect.json.ok, true)
    assert.equal(bkDirect.json.value.outputPath, path.resolve(bkOutPath))
    assert.equal(existsSync(bkOutPath), true)

    // 5. portability/backup-download binary ZIP response
    const bkDlDef = byPath.get(ROUTES.portabilityBackupDownload)
    const bkDlRes = await bkDlDef.fetch(new Request(`http://localhost${ROUTES.portabilityBackupDownload}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}',
    }))
    assert.equal(bkDlRes.status, 200)
    assert.equal(bkDlRes.headers.get('content-type'), 'application/zip')
    assert.ok(bkDlRes.headers.get('x-mn-filename')?.endsWith('.zip'))
    const bkZipBytes = Buffer.from(await bkDlRes.arrayBuffer())
    assert.ok(bkZipBytes.length > 0)

    // 6. portability/backup-upload-inspect (valid & corrupt)
    const inspectDef = byPath.get(ROUTES.portabilityBackupUploadInspect)
    const inspectOk = await (await inspectDef.fetch(new Request(
      `http://localhost${ROUTES.portabilityBackupUploadInspect}?filename=good-backup.zip`,
      { method: 'POST', body: bkZipBytes },
    ))).json()
    assert.equal(inspectOk.ok, true)
    assert.equal(inspectOk.value.valid, true)
    assert.equal(inspectOk.value.filename, 'good-backup.zip')

    const inspectBad = await (await inspectDef.fetch(new Request(
      `http://localhost${ROUTES.portabilityBackupUploadInspect}?filename=bad.zip`,
      { method: 'POST', body: Buffer.from('not-a-zip') },
    ))).json()
    assert.equal(inspectBad.ok, false)

    // 7. Mutate store, then restore from backup ZIP via portability/backup-upload-restore
    store.savePage(page.id, { title: 'Mutated After Backup' })
    assert.equal(store.getPageRaw(page.id).title, 'Mutated After Backup')

    const restoreDef = byPath.get(ROUTES.portabilityBackupUploadRestore)
    const restoreRes = await (await restoreDef.fetch(new Request(
      `http://localhost${ROUTES.portabilityBackupUploadRestore}?filename=good-backup.zip`,
      { method: 'POST', body: bkZipBytes },
    ))).json()
    assert.equal(restoreRes.ok, true)
    assert.equal(restoreRes.value.restoredFrom, 'good-backup.zip')
    assert.ok(restoreRes.value.safetyBackupDir && existsSync(restoreRes.value.safetyBackupDir))
    assert.equal(store.getPageRaw(page.id).title, 'Archive Page')

    // 8. fs/native-dialog rejects invalid mode without spawning any OS dialog
    const badDlg = await post(ROUTES.fsNativeDialog, { mode: 'invalid' })
    assert.equal(badDlg.res.status, 400)
    assert.equal(badDlg.json.ok, false)
    assert.equal(badDlg.json.error.code, 'bad-request')
  })

  it('handles local Markdown routes (create-folder, rescan, stat, upload, local-asset)', async () => {
    const vaultDir = path.join(tmpDir, 'md-vault')
    const { mkdirSync } = await import('node:fs')
    mkdirSync(vaultDir, { recursive: true })
    writeFileSync(path.join(vaultDir, 'intro.md'), '# Intro\n\nHello local.\n', 'utf8')

    const created = await post(ROUTES.spacesCreate, {
      name: 'Local Docs',
      storageKind: 'local_markdown',
      localRootPath: vaultDir,
    })
    assert.equal(created.res.status, 200)
    assert.equal(created.json.ok, true)
    assert.equal(created.json.value.storageKind, 'local_markdown')
    const spaceId = created.json.value.id

    const rescanned = await post(ROUTES.localRescan, { spaceId })
    assert.equal(rescanned.res.status, 200)
    assert.equal(rescanned.json.ok, true)
    const intro = rescanned.json.value.pages.find(p => p.title === 'intro')
    assert.ok(intro)

    const folderRes = await post(ROUTES.localCreateFolder, { spaceId, name: 'guides' })
    assert.equal(folderRes.res.status, 200)
    assert.equal(folderRes.json.ok, true)
    assert.equal(folderRes.json.value.page.kind, 'folder')

    const statRes = await post(ROUTES.localStat, { id: intro.id })
    assert.equal(statRes.res.status, 200)
    assert.equal(statRes.json.value.exists, true)
    assert.ok(typeof statRes.json.value.hash === 'string' && statRes.json.value.hash.length === 64)

    const svgBytes = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"></svg>', 'utf8')
    const uploadDef = byPath.get(ROUTES.localUpload)
    const uploadRes = await uploadDef.fetch(new Request(
      `http://localhost${ROUTES.localUpload}?spaceId=${encodeURIComponent(spaceId)}&pageId=${encodeURIComponent(intro.id)}&filename=dot.svg&mimeType=image%2Fsvg%2Bxml`,
      { method: 'POST', headers: { 'content-type': 'image/svg+xml' }, body: svgBytes },
    ))
    const uploadJson = await uploadRes.json()
    assert.equal(uploadRes.status, 200)
    assert.equal(uploadJson.ok, true)
    assert.equal(uploadJson.value.relativePath, './assets/dot.svg')

    const assetDef = byPath.get(ROUTES.localAsset)
    const assetRes = await assetDef.fetch(new Request(`http://localhost${uploadJson.value.url}`, { method: 'GET' }))
    assert.equal(assetRes.status, 200)
    assert.equal(assetRes.headers.get('x-content-type-options'), 'nosniff')
    assert.ok(assetRes.headers.get('content-security-policy')?.includes("default-src 'none'"))
    assert.deepEqual(Buffer.from(await assetRes.arrayBuffer()), svgBytes)

    // Traversal must be rejected.
    const badAsset = await assetDef.fetch(new Request(
      `http://localhost${ROUTES.localAsset}?spaceId=${encodeURIComponent(spaceId)}&path=${encodeURIComponent('../workspace.sqlite')}`,
      { method: 'GET' },
    ))
    assert.equal(badAsset.status, 400)
  })
})
