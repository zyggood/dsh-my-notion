import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import {
  SIDEBAR_MODE_KEY,
  createSidebarModeStore,
  normalizeSidebarMode,
  readSidebarMode,
} from '../shared/sidebar-mode.js'

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial))
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => { map.set(key, String(val)) },
    dump: () => Object.fromEntries(map.entries()),
  }
}

describe('lib/sidebar-mode', () => {
  it('normalizes unknown values to default "keep"', () => {
    assert.equal(normalizeSidebarMode('replace'), 'replace')
    assert.equal(normalizeSidebarMode('keep'), 'keep')
    assert.equal(normalizeSidebarMode(undefined), 'keep')
    assert.equal(normalizeSidebarMode(null), 'keep')
    assert.equal(normalizeSidebarMode('invalid'), 'keep')
  })

  it('reads from storage safely with "keep" default', () => {
    assert.equal(readSidebarMode(null), 'keep')
    assert.equal(readSidebarMode(createMemoryStorage()), 'keep')
    assert.equal(readSidebarMode(createMemoryStorage({ [SIDEBAR_MODE_KEY]: 'replace' })), 'replace')
    assert.equal(readSidebarMode(createMemoryStorage({ [SIDEBAR_MODE_KEY]: 'garbage' })), 'keep')
    assert.equal(readSidebarMode({ getItem() { throw new Error('denied') } }), 'keep')
  })

  it('persists changes, toggles cleanly, and notifies subscribers only on change', () => {
    const storage = createMemoryStorage()
    const store = createSidebarModeStore(storage)
    const seen = []
    const unsub = store.subscribe(() => seen.push(store.get()))

    assert.equal(store.get(), 'keep')
    store.set('keep') // no-op
    assert.deepEqual(seen, [])

    store.set('replace')
    assert.equal(store.get(), 'replace')
    assert.equal(storage.getItem(SIDEBAR_MODE_KEY), 'replace')
    assert.deepEqual(seen, ['replace'])

    assert.equal(store.toggle(), 'keep')
    assert.equal(storage.getItem(SIDEBAR_MODE_KEY), 'keep')
    assert.deepEqual(seen, ['replace', 'keep'])

    assert.equal(store.toggle(), 'replace')
    assert.deepEqual(seen, ['replace', 'keep', 'replace'])

    unsub()
    store.set('keep')
    assert.equal(store.get(), 'keep')
    assert.deepEqual(seen, ['replace', 'keep', 'replace'])
  })
})
