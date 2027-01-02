import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { describe, it } from 'node:test'
import { gunzipSync } from 'node:zlib'

import { evaluateFormula, parseFormula } from '../lib/formula.js'
import {
  encodeLocalId,
  invalidateLocalSpaceCache,
  readLocalEntry,
  saveLocalPage,
  statLocalFile,
} from '../lib/local-markdown.js'
import { createChunkReader, createRouteDefs, ROUTES } from '../lib/routes.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'
import { createZipBuffer, readZipBuffer } from '../lib/zip.js'

function parseZipMethods(zipBuf) {
  const methods = new Map()
  const eocdOffset = zipBuf.length - 22
  const total = zipBuf.readUInt16LE(eocdOffset + 10)
  let cursor = zipBuf.readUInt32LE(eocdOffset + 16)
  for (let i = 0; i < total; i += 1) {
    const method = zipBuf.readUInt16LE(cursor + 10)
    const nameLen = zipBuf.readUInt16LE(cursor + 28)
    const extraLen = zipBuf.readUInt16LE(cursor + 30)
    const commentLen = zipBuf.readUInt16LE(cursor + 32)
    const name = zipBuf.subarray(cursor + 46, cursor + 46 + nameLen).toString('utf8')
    methods.set(name, method)
    cursor += 46 + nameLen + extraLen + commentLen
  }
  return methods
}

describe('Performance optimization regressions', () => {
  it('aligns FTS5 rowids with pages.rowid, adds idx_pages_parent, migrates legacy DBs, and backfills first_image_url', () => {
    const tmp = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-perf-sql-'))
    try {
      const dbPath = path.join(tmp, 'workspace.sqlite')
      const legacy = new DatabaseSync(dbPath)
      legacy.exec(`
        CREATE TABLE spaces (
          id TEXT PRIMARY KEY, name TEXT NOT NULL, icon TEXT NOT NULL,
          sort_order REAL NOT NULL, bound_workspace_path TEXT,
          created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
        );
        CREATE TABLE pages (
          id TEXT PRIMARY KEY, space_id TEXT NOT NULL, parent_id TEXT,
          sort_order REAL NOT NULL, title TEXT NOT NULL, icon TEXT, cover TEXT,
          is_favorite INTEGER NOT NULL DEFAULT 0, is_full_width INTEGER NOT NULL DEFAULT 0,
          is_trashed INTEGER NOT NULL DEFAULT 0, trashed_at INTEGER,
          content_json TEXT NOT NULL, plain_text TEXT NOT NULL,
          created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL
        );
        CREATE VIRTUAL TABLE pages_fts USING fts5(page_id UNINDEXED, title, plain_text, tokenize='unicode61');
      `)
      const now = Date.now()
      const imgDoc = JSON.stringify({
        type: 'doc',
        content: [{ type: 'image', attrs: { src: '/api/dsh-my-notion/asset?id=abc.png' } }],
      })
      legacy.prepare('INSERT INTO spaces VALUES (?, ?, ?, ?, NULL, ?, ?)').run('sp_1', 'Legacy', '📁', 1000, now, now)
      legacy.prepare('INSERT INTO pages VALUES (?, ?, NULL, ?, ?, NULL, NULL, 0, 0, 0, NULL, ?, ?, ?, ?)').run(
        'pg_img', 'sp_1', 1000, 'Image Page', imgDoc, 'hello legacy english', now, now,
      )
      // Deliberately insert misaligned rowid (999) into pages_fts.
      legacy.prepare('INSERT INTO pages_fts (rowid, page_id, title, plain_text) VALUES (999, ?, ?, ?)').run(
        'pg_img', 'Image Page', 'hello legacy english',
      )
      legacy.close()

      const store = createNotionStore(tmp)
      try {
        const inspect = new DatabaseSync(dbPath, { readOnly: true })
        const idxs = inspect.prepare("SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='pages'").all().map(r => r.name)
        assert.ok(idxs.includes('idx_pages_parent'), 'idx_pages_parent must exist')

        const pageRow = inspect.prepare('SELECT rowid, first_image_url FROM pages WHERE id = ?').get('pg_img')
        assert.equal(pageRow.first_image_url, '/api/dsh-my-notion/asset?id=abc.png')

        const ftsRow = inspect.prepare('SELECT rowid, page_id FROM pages_fts WHERE page_id = ?').get('pg_img')
        assert.equal(ftsRow.rowid, pageRow.rowid, 'pages_fts.rowid must align with pages.rowid')
        inspect.close()

        // Search (English + CJK) and recursive breadcrumbs/descendants
        const sp = store.listSpaces()[0]
        const child = store.createPage({ spaceId: sp.id, parentId: 'pg_img', title: '子页面', contentJson: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: '架构优化测试' }] }] } })
        const grand = store.createPage({ spaceId: sp.id, parentId: child.id, title: '孙页面' })

        assert.deepEqual(store.getBreadcrumbs(grand.id).map(b => b.id), ['pg_img', child.id, grand.id])
        assert.deepEqual(new Set(store.getDescendantIds('pg_img')), new Set([child.id, grand.id]))
        assert.ok(store.search('legacy').some(r => r.id === 'pg_img'))
        assert.ok(store.search('架构优化').some(r => r.id === child.id))

        // Delete space clears FTS rows cleanly
        store.deleteSpace(sp.id)
        assert.equal(store.search('legacy').length, 0)
        assert.equal(store.search('架构优化').length, 0)
      } finally {
        store.close()
      }
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  it('caches parsed formula ASTs and memoizes deep diamond formulas in O(depth)', () => {
    const first = parseFormula('prop("a") + prop("b") * 2')
    const second = parseFormula('prop("a") + prop("b") * 2')
    assert.equal(first.ok, true)
    assert.strictEqual(first.ast, second.ast, 'parseFormula should return cached AST object')

    // 20-level diamond: without memoization this evaluates 2^20 (>1M) sub-expressions.
    const props = [{ id: 'base', name: 'base', type: 'number' }]
    for (let k = 1; k <= 20; k += 1) {
      const prev = k === 1 ? 'base' : `f${k - 1}`
      props.push({
        id: `f${k}`,
        name: `f${k}`,
        type: 'formula',
        formulaExpression: `prop("${prev}") + prop("${prev}")`,
      })
    }
    const start = performance.now()
    const res = evaluateFormula('prop("f20")', { properties: { base: 1 } }, props, { memo: new Map() })
    const elapsed = performance.now() - start
    assert.equal(res.ok, true)
    assert.equal(res.value, 2 ** 20)
    assert.ok(elapsed < 100, `expected diamond formula < 100ms, took ${elapsed.toFixed(1)}ms`)
  })

  it('maintains accurate incremental backlinks and caches statLocalFile hashes for local Markdown', () => {
    const tmp = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-perf-lmd-'))
    try {
      const targetPath = path.join(tmp, 'Target.md')
      const sourcePath = path.join(tmp, 'Source.md')
      writeFileSync(targetPath, '# Target\n', 'utf8')
      writeFileSync(sourcePath, 'Hello [[Target]]\n', 'utf8')
      // Set mtime in the past so racy-clean check triggers reliably.
      const past = new Date(Date.now() - 5000)
      utimesSync(targetPath, past, past)
      utimesSync(sourcePath, past, past)

      const space = { id: 'sp_lmd', name: 'Vault', icon: '📂', storageKind: 'local_markdown', localRootPath: tmp }
      const targetId = encodeLocalId(space.id, 'file', 'Target.md')
      const sourceId = encodeLocalId(space.id, 'file', 'Source.md')

      invalidateLocalSpaceCache(space.id)
      const t1 = readLocalEntry(space, 'file', 'Target.md')
      assert.equal(t1.ok, true)
      assert.deepEqual(t1.value.backlinks.map(b => b.id), [sourceId])

      const st1 = statLocalFile(space, 'Target.md')
      assert.equal(st1.ok, true)
      assert.equal(st1.value.hash, t1.value.page.localHash)

      // Save Source removing [[Target]] link -> Target backlinks update incrementally.
      const saved = saveLocalPage(space, 'Source.md', { rawMarkdown: 'No link here\n' })
      assert.equal(saved.ok, true)
      const t2 = readLocalEntry(space, 'file', 'Target.md')
      assert.equal(t2.value.backlinks.length, 0)

      // External edit with fresh content & bumped mtime is detected by statLocalFile.
      writeFileSync(targetPath, '# Target Updated Externally\n', 'utf8')
      const st2 = statLocalFile(space, 'Target.md')
      assert.equal(st2.ok, true)
      assert.notEqual(st2.value.hash, st1.value.hash)
      assert.equal(readFileSync(targetPath, 'utf8'), '# Target Updated Externally\n')
      invalidateLocalSpaceCache(space.id)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  it('serves editorChunk with ETag/304, gzip, and conditional immutable caching, and localAsset with ETag/304 + Range 206', async () => {
    const tmp = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-perf-http-'))
    const dataDir = path.join(tmp, 'data')
    const vaultDir = path.join(tmp, 'vault')
    mkdirSync(dataDir, { recursive: true })
    mkdirSync(vaultDir, { recursive: true })

    const fakeChunk = path.join(tmp, 'editor-chunk.js')
    const chunkSrc = '/* chunk */ ' + 'console.log("hello perf");\n'.repeat(100)
    writeFileSync(fakeChunk, chunkSrc, 'utf8')
    const assetBytes = Buffer.from('0123456789abcdefghijklmnopqrstuvwxyz', 'utf8')
    writeFileSync(path.join(vaultDir, 'data.txt'), assetBytes)

    const store = createNotionStore(dataDir)
    try {
      const chunkReader = createChunkReader(fakeChunk, '0.3.4')
      const service = createNotionService({ store, getChunkInfo: () => chunkReader.getInfo() })
      const byPath = new Map(createRouteDefs({ service, chunkReader }).map(d => [d.path, d]))
      const hash = chunkReader.getInfo().hash
      const chunkDef = byPath.get(ROUTES.editorChunk)

      // Unversioned -> no-store
      const resPlain = await chunkDef.fetch(new Request(`http://localhost${ROUTES.editorChunk}`))
      assert.equal(resPlain.status, 200)
      assert.equal(resPlain.headers.get('cache-control'), 'no-store')
      assert.equal(resPlain.headers.get('etag'), `"${hash}"`)
      assert.equal(await resPlain.text(), chunkSrc)

      // Versioned matching hash + gzip -> immutable + gzip
      const resGz = await chunkDef.fetch(new Request(`http://localhost${ROUTES.editorChunk}?v=${hash}`, {
        headers: { 'accept-encoding': 'gzip' },
      }))
      assert.equal(resGz.status, 200)
      assert.equal(resGz.headers.get('cache-control'), 'private, max-age=31536000, immutable')
      assert.equal(resGz.headers.get('content-encoding'), 'gzip')
      const gzBuf = Buffer.from(await resGz.arrayBuffer())
      assert.equal(gunzipSync(gzBuf).toString('utf8'), chunkSrc)

      // Matching If-None-Match -> 304
      const res304 = await chunkDef.fetch(new Request(`http://localhost${ROUTES.editorChunk}?v=${hash}`, {
        headers: { 'if-none-match': `"${hash}"` },
      }))
      assert.equal(res304.status, 304)

      // localAsset ETag/304 & Range 206
      const space = service.createSpace({ name: 'Local', storageKind: 'local_markdown', localRootPath: vaultDir }).value
      const localAssetDef = byPath.get(ROUTES.localAsset)
      const assetUrl = `http://localhost${ROUTES.localAsset}?spaceId=${encodeURIComponent(space.id)}&path=data.txt`
      const a1 = await localAssetDef.fetch(new Request(assetUrl))
      assert.equal(a1.status, 200)
      const etag = a1.headers.get('etag')
      assert.ok(etag)
      assert.deepEqual(Buffer.from(await a1.arrayBuffer()), assetBytes)

      const a304 = await localAssetDef.fetch(new Request(assetUrl, { headers: { 'if-none-match': etag } }))
      assert.equal(a304.status, 304)

      const a206 = await localAssetDef.fetch(new Request(assetUrl, { headers: { range: 'bytes=10-15' } }))
      assert.equal(a206.status, 206)
      assert.equal(a206.headers.get('content-range'), `bytes 10-15/${assetBytes.length}`)
      assert.equal(await a206.text(), 'abcdef')
    } finally {
      store.close()
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  it('stores incompressible media with METHOD_STORE and deflates compressible text in lib/zip.js', () => {
    const pngData = Buffer.alloc(1024, 0x42)
    const textData = Buffer.from('hello world '.repeat(200), 'utf8')
    const zip = createZipBuffer([
      { name: 'assets/image.png', data: pngData },
      { name: 'notes/doc.md', data: textData },
    ])
    const methods = parseZipMethods(zip)
    assert.equal(methods.get('assets/image.png'), 0, 'PNG should use METHOD_STORE (0)')
    assert.equal(methods.get('notes/doc.md'), 8, 'Markdown should use METHOD_DEFLATE (8)')

    const read = readZipBuffer(zip)
    assert.equal(read.ok, true)
    assert.deepEqual(read.value.entries.find(e => e.path === 'assets/image.png').data, pngData)
    assert.deepEqual(read.value.entries.find(e => e.path === 'notes/doc.md').data, textData)
  })
})
