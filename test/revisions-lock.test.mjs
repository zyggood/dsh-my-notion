import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

function makeEnv() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'mn-rev-'))
  const store = createNotionStore(dir)
  const service = createNotionService({ store })
  const cleanup = () => {
    store.close()
    rmSync(dir, { recursive: true, force: true })
  }
  return { dir, store, service, cleanup }
}

test('revisions: manual snapshot, auto-throttle, restore creates before_restore snapshot', () => {
  const { store, service, cleanup } = makeEnv()
  try {
    const space = store.listSpaces()[0]
    const page = store.createPage({
      spaceId: space.id,
      title: 'v1',
      contentJson: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'first' }] }] },
    })

    // First save triggers throttled auto revision of v1.
    const saved2 = service.savePage({
      id: page.id,
      title: 'v2',
      contentJson: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'second' }] }] },
    })
    assert.equal(saved2.ok, true)

    // Immediate second save within 5 min window should NOT add another auto revision.
    const saved3 = service.savePage({
      id: page.id,
      title: 'v3',
      contentJson: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'third' }] }] },
    })
    assert.equal(saved3.ok, true)
    assert.equal(store.listRevisions(page.id).length, 1)
    assert.equal(store.listRevisions(page.id)[0].title, 'v1')

    // Explicit revisionReason (like Agent tool) forces snapshot of v3.
    const saved4 = service.savePage({
      id: page.id,
      title: 'v4',
      contentJson: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'fourth' }] }] },
      revisionReason: 'agent_before_edit',
    })
    assert.equal(saved4.ok, true)
    const listAfterAgent = store.listRevisions(page.id)
    assert.equal(listAfterAgent.length, 2)
    assert.equal(listAfterAgent[0].reason, 'agent_before_edit')
    assert.equal(listAfterAgent[0].title, 'v3')

    // Restore v1 creates a before_restore snapshot of v4.
    const v1Rev = listAfterAgent.find(r => r.title === 'v1')
    assert.ok(v1Rev)
    const restored = service.restorePageRevision({ id: v1Rev.id })
    assert.equal(restored.ok, true)
    assert.equal(restored.value.page.title, 'v1')

    const listAfterRestore = store.listRevisions(page.id)
    assert.equal(listAfterRestore[0].reason, 'before_restore')
    assert.equal(listAfterRestore[0].title, 'v4')
  } finally {
    cleanup()
  }
})

test('revisions: pruning cap retains only maxPerPage newest snapshots', () => {
  const { store, cleanup } = makeEnv()
  try {
    const space = store.listSpaces()[0]
    const page = store.createPage({ spaceId: space.id, title: 'seed' })
    for (let i = 0; i < 6; i++) {
      store.savePage(page.id, { title: `t-${i}` })
      store.createRevision(page.id, { reason: 'manual', force: true, maxPerPage: 3 })
    }
    const revs = store.listRevisions(page.id)
    assert.equal(revs.length, 3)
    assert.equal(revs[0].title, 't-5')
  } finally {
    cleanup()
  }
})

test('page lock: blocks title/content edits while locked and allows unlock', () => {
  const { store, service, cleanup } = makeEnv()
  try {
    const space = store.listSpaces()[0]
    const page = store.createPage({ spaceId: space.id, title: 'Original' })

    const locked = service.savePage({ id: page.id, isLocked: true })
    assert.equal(locked.ok, true)
    assert.equal(locked.value.page.isLocked, true)

    const blocked = service.savePage({ id: page.id, title: 'Tampered' })
    assert.equal(blocked.ok, false)
    assert.equal(blocked.error.code, 'page-locked')
    assert.equal(store.getPageRaw(page.id).title, 'Original')

    const unlocked = service.savePage({ id: page.id, isLocked: false })
    assert.equal(unlocked.ok, true)
    assert.equal(unlocked.value.page.isLocked, false)

    const edited = service.savePage({ id: page.id, title: 'Updated' })
    assert.equal(edited.ok, true)
    assert.equal(edited.value.page.title, 'Updated')
  } finally {
    cleanup()
  }
})
