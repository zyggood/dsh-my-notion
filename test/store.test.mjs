import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { docToMarkdown, extractPageLinks, extractPlainText } from '../lib/content.js'
import { createNotionService } from '../lib/service.js'
import { MAX_ASSET_BYTES, createNotionStore } from '../lib/store.js'

let tmpDir
let store
let service

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-store-'))
  store = createNotionStore(tmpDir)
  service = createNotionService({ store })
})

afterEach(() => {
  store?.close()
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

describe('SQLite store initialization & seed', () => {
  it('enables WAL mode and seeds one Personal space + welcome page', () => {
    assert.equal(store.getJournalMode().toLowerCase(), 'wal')
    const spaces = store.listSpaces()
    assert.equal(spaces.length, 1)
    assert.equal(spaces[0].name, 'Personal')
    const pages = store.listPagesMeta()
    assert.equal(pages.length, 1)
    assert.equal(pages[0].isFavorite, true)
    const full = store.getPageRaw(pages[0].id)
    assert.ok(full.plainText.includes('Quick checklist'))
    assert.ok(full.plainText.includes('Two-column layout'))
  })

  it('does not re-seed when reopened', () => {
    const spacesBefore = store.listSpaces()
    store.close()
    store = createNotionStore(tmpDir)
    assert.equal(store.listSpaces().length, spacesBefore.length)
  })
})

describe('Space CRUD', () => {
  it('creates, updates, binds workspace, and deletes space', () => {
    const created = service.createSpace({ name: 'Work', icon: '💼', boundWorkspacePath: '/repo/demo' })
    assert.equal(created.ok, true)
    assert.equal(created.value.boundWorkspacePath, '/repo/demo')

    const updated = service.updateSpace({ id: created.value.id, name: 'Engineering', icon: '🛠️', boundWorkspacePath: null })
    assert.equal(updated.ok, true)
    assert.equal(updated.value.name, 'Engineering')
    assert.equal(updated.value.boundWorkspacePath, null)

    const page = service.createPage({ spaceId: created.value.id, title: 'Spec doc' })
    assert.equal(page.ok, true)

    const deleted = service.deleteSpace({ id: created.value.id })
    assert.equal(deleted.ok, true)
    assert.equal(store.getPageRaw(page.value.page.id), null)
    // Search must not return orphaned FTS entries.
    assert.equal(store.search('Spec doc').length, 0)
  })
})

describe('Page hierarchy, cycle prevention, trash cascade & restore', () => {
  it('supports infinite nesting, breadcrumbs, move & cycle rejection', () => {
    const spaceId = store.listSpaces()[0].id
    const a = service.createPage({ spaceId, title: 'Root A' }).value.page
    const b = service.createPage({ spaceId, parentId: a.id, title: 'Child B' }).value.page
    const c = service.createPage({ spaceId, parentId: b.id, title: 'Grandchild C' }).value.page
    const d = service.createPage({ spaceId, title: 'Root D' }).value.page

    const detail = service.getPage(c.id).value
    assert.deepEqual(detail.breadcrumbs.map(x => x.id), [a.id, b.id, c.id])

    // Self-parent rejected.
    const selfMove = service.movePage({ id: a.id, targetParentId: a.id })
    assert.equal(selfMove.ok, false)
    assert.equal(selfMove.error.code, 'cycle-detected')

    // Descendant parent rejected.
    const cycleMove = service.movePage({ id: a.id, targetParentId: c.id })
    assert.equal(cycleMove.ok, false)
    assert.equal(cycleMove.error.code, 'cycle-detected')

    // Valid move succeeds.
    const okMove = service.movePage({ id: c.id, targetParentId: d.id })
    assert.equal(okMove.ok, true)
    assert.equal(okMove.value.parentId, d.id)
    assert.deepEqual(service.getPage(c.id).value.breadcrumbs.map(x => x.id), [d.id, c.id])
  })

  it('cascades trash to descendants, hides from search, restores orphan cleanly, and purges', () => {
    const spaceId = store.listSpaces()[0].id
    const parent = service.createPage({ spaceId, title: 'AlphaParent' }).value.page
    const child = service.createPage({ spaceId, parentId: parent.id, title: 'BetaChild' }).value.page

    const trashed = service.trashPage(parent.id)
    assert.equal(trashed.ok, true)
    assert.equal(trashed.value.trashedIds.length, 2)
    assert.equal(store.search('AlphaParent').length, 0)
    assert.equal(store.search('BetaChild').length, 0)
    assert.equal(service.listTrash().value.length, 2)

    // Restore child while parent is still trashed -> parentId cleared cleanly.
    const restoredChild = service.restorePage(child.id)
    assert.equal(restoredChild.ok, true)
    assert.equal(restoredChild.value.parentId, null)
    assert.equal(store.search('BetaChild').length, 1)

    // Purge parent permanently.
    const purged = service.purgePage(parent.id)
    assert.equal(purged.ok, true)
    assert.equal(store.getPageRaw(parent.id), null)
    assert.equal(service.listTrash().value.length, 0)
  })
})

describe('FTS5 + CJK substring search', () => {
  it('finds English prefix tokens and Chinese substrings without spaces', () => {
    const spaceId = store.listSpaces()[0].id
    service.createPage({
      spaceId,
      title: 'Architecture Notes',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: 'Designing a resilient synchronization protocol for notes.' }] },
        ],
      },
    })
    service.createPage({
      spaceId,
      title: '研发周报',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: '本周完成了本地知识库和全文检索模块。' }] },
        ],
      },
    })

    const enHits = store.search('synchroniz')
    assert.equal(enHits.length, 1)
    assert.equal(enHits[0].title, 'Architecture Notes')
    assert.ok(enHits[0].snippetSegments.some(s => s.match))

    const zhHits = store.search('全文检索')
    assert.equal(zhHits.length, 1)
    assert.equal(zhHits[0].title, '研发周报')
    assert.ok(zhHits[0].snippetSegments.some(s => s.match && s.text === '全文检索'))
  })
})

describe('Inline page links & backlinks cleanup', () => {
  it('extracts [[pageId]] links, populates backlinks, and cleans up on save/trash', () => {
    const spaceId = store.listSpaces()[0].id
    const target = service.createPage({ spaceId, title: 'Target Page' }).value.page
    const source = service.createPage({
      spaceId,
      title: 'Source Page',
      contentJson: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'See ' },
              { type: 'pageLink', attrs: { pageId: target.id, title: 'Target Page' } },
              { type: 'pageLink', attrs: { pageId: target.id, title: 'Target Page' } },
              { type: 'pageLink', attrs: { pageId: 'nonexistent_id', title: 'Ghost' } },
            ],
          },
        ],
      },
    }).value.page

    assert.deepEqual(extractPageLinks(source.contentJson), [target.id, 'nonexistent_id'])
    assert.equal(service.getPage(target.id).value.backlinks.length, 1)
    assert.equal(service.getPage(target.id).value.backlinks[0].id, source.id)

    // Trashing source removes it from active backlinks.
    service.trashPage(source.id)
    assert.equal(service.getPage(target.id).value.backlinks.length, 0)

    // Restore and remove link via save -> backlinks empty.
    service.restorePage(source.id)
    assert.equal(service.getPage(target.id).value.backlinks.length, 1)
    service.savePage({ id: source.id, contentJson: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'No links now' }] }] } })
    assert.equal(service.getPage(target.id).value.backlinks.length, 0)
  })
})

describe('Assets storage (SHA-256 dedup, MIME allowlist, size cap, path traversal)', () => {
  it('deduplicates identical bytes and serves cleanly', () => {
    const pngBytes = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 1, 2, 3, 4])
    const first = store.saveAsset(pngBytes, 'image/png')
    assert.equal(first.ok, true)
    assert.equal(first.value.deduplicated, false)

    const second = store.saveAsset(pngBytes, 'image/png; charset=binary')
    assert.equal(second.ok, true)
    assert.equal(second.value.deduplicated, true)
    assert.equal(second.value.assetId, first.value.assetId)

    const read = store.readAsset(first.value.assetId)
    assert.equal(read.ok, true)
    assert.equal(read.value.mimeType, 'image/png')
    assert.deepEqual(read.value.bytes, pngBytes)
  })

  it('rejects disallowed MIME types, oversized payloads, and path traversal IDs', () => {
    assert.equal(store.saveAsset(Buffer.from('hi'), 'text/html').ok, false)
    assert.equal(store.saveAsset(Buffer.from('hi'), 'application/javascript').ok, false)
    assert.equal(store.saveAsset(Buffer.alloc(0), 'image/png').ok, false)
    assert.equal(store.saveAsset(Buffer.alloc(MAX_ASSET_BYTES + 1), 'image/png').ok, false)

    assert.equal(store.readAsset('../workspace.sqlite').ok, false)
    assert.equal(store.readAsset('..\\workspace.sqlite').ok, false)
    assert.equal(store.readAsset('not-a-hash.png').ok, false)
  })
})

describe('content.js helpers', () => {
  it('extracts plain text and converts blocks cleanly to Markdown', () => {
    const doc = {
      type: 'doc',
      content: [
        { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Plan' }] },
        {
          type: 'callout',
          attrs: { emoji: '💡', color: 'blue' },
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Important note' }] }],
        },
        {
          type: 'taskList',
          content: [
            { type: 'taskItem', attrs: { checked: true }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Done task' }] }] },
            { type: 'taskItem', attrs: { checked: false }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Open task' }] }] },
          ],
        },
        {
          type: 'toggle',
          attrs: { title: 'Details', open: false },
          content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hidden text' }] }],
        },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Link to ' },
            { type: 'pageLink', attrs: { pageId: 'pg_1', title: 'Roadmap' } },
          ],
        },
        {
          type: 'codeBlock',
          attrs: { language: 'js' },
          content: [{ type: 'text', text: 'const x = 1' }],
        },
      ],
    }

    const plain = extractPlainText(doc)
    assert.ok(plain.includes('Important note'))
    assert.ok(plain.includes('Roadmap'))
    assert.ok(plain.includes('Details'))

    const md = docToMarkdown(doc, 'My Page')
    assert.ok(md.startsWith('# My Page'))
    assert.ok(md.includes('## Plan'))
    assert.ok(md.includes('> 💡 Important note'))
    assert.ok(md.includes('- [x] Done task'))
    assert.ok(md.includes('- [ ] Open task'))
    assert.ok(md.includes('<details>'))
    assert.ok(md.includes('[[Roadmap]]'))
    assert.ok(md.includes('```js\nconst x = 1\n```'))
  })
})
