import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import { derivePropertyStorage, normalizeViewConfig, VALID_PROPERTY_TYPES, VALID_VIEW_TYPES } from '../lib/db-query.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

function makeEnv() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'mn-tfg-'))
  const store = createNotionStore(dir)
  const service = createNotionService({ store })
  const cleanup = () => {
    store.close()
    rmSync(dir, { recursive: true, force: true })
  }
  return { store, service, cleanup }
}

test('templates: create from page, list, apply to page, and delete', () => {
  const { store, service, cleanup } = makeEnv()
  try {
    const space = store.listSpaces()[0]
    const page = store.createPage({
      spaceId: space.id,
      title: 'Weekly Review',
      icon: '📋',
      contentJson: { type: 'doc', content: [{ type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Wins' }] }] },
    })

    const tplRes = service.createTemplate({ fromPageId: page.id, title: 'Weekly Template' })
    assert.equal(tplRes.ok, true)
    assert.equal(tplRes.value.kind, 'page')

    const listed = service.listTemplates({ spaceId: space.id, kind: 'page' })
    assert.equal(listed.ok, true)
    assert.equal(listed.value.templates.length, 1)

    const applied = service.applyTemplate({ id: tplRes.value.id, spaceId: space.id, title: 'Week 1' })
    assert.equal(applied.ok, true)
    assert.equal(applied.value.page.title, 'Week 1')
    assert.equal(applied.value.page.icon, '📋')
    assert.equal(applied.value.page.contentJson.content[0].type, 'heading')

    const del = service.deleteTemplate({ id: tplRes.value.id })
    assert.equal(del.ok, true)
    assert.equal(service.listTemplates({ kind: 'page' }).value.templates.length, 0)
  } finally {
    cleanup()
  }
})

test('files & pdf assets: MIME allowlist, inline flag, and files DB property derivation', () => {
  const { store, cleanup } = makeEnv()
  try {
    const pdfRes = store.saveFileAsset(Buffer.from('%PDF-1.4 fake pdf'), 'application/pdf')
    assert.equal(pdfRes.ok, true)
    assert.equal(pdfRes.value.ext, 'pdf')
    const pdfRead = store.readAsset(pdfRes.value.assetId)
    assert.equal(pdfRead.ok, true)
    assert.equal(pdfRead.value.inline, true)

    const zipRes = store.saveFileAsset(Buffer.from('PK\x03\x04fake'), 'application/zip')
    assert.equal(zipRes.ok, true)
    const zipRead = store.readAsset(zipRes.value.assetId)
    assert.equal(zipRead.ok, true)
    assert.equal(zipRead.value.inline, false)

    // Executable MIME types remain rejected.
    const bad = store.saveFileAsset(Buffer.from('MZ'), 'application/x-msdownload')
    assert.equal(bad.ok, false)
    assert.equal(bad.error.code, 'unsupported-mime')

    assert.equal(VALID_PROPERTY_TYPES.has('files'), true)
    const stored = derivePropertyStorage('files', [
      { assetId: pdfRes.value.assetId, name: 'Spec.pdf', mimeType: 'application/pdf', size: 17, url: pdfRes.value.url },
    ])
    assert.equal(stored.isEmpty, false)
    assert.equal(stored.sort_text, 'spec.pdf')
    assert.equal(stored.sort_number, 1)
  } finally {
    cleanup()
  }
})

test('chart view & conditionalRules normalization', () => {
  assert.equal(VALID_VIEW_TYPES.has('chart'), true)
  const cfg = normalizeViewConfig({
    chartConfig: { chartType: 'donut', xPropertyId: 'p1', yAggregation: 'sum', yPropertyId: 'p2' },
    conditionalRules: [
      { id: 'r1', propertyId: 'p1', op: 'eq', value: 'Done', color: 'green' },
      {
        id: 'r2',
        combinator: 'or',
        conditions: [
          { propertyId: 'p1', op: 'eq', value: 'High' },
          { propertyId: 'p2', op: 'gt', value: '100' },
        ],
        color: 'red',
      },
    ],
  }, {})
  assert.equal(cfg.chartConfig.chartType, 'donut')
  assert.equal(cfg.chartConfig.yAggregation, 'sum')
  assert.equal(cfg.conditionalRules.length, 2)
  // Legacy single-condition rule stays backward compatible and populates conditions[].
  assert.equal(cfg.conditionalRules[0].color, 'green')
  assert.equal(cfg.conditionalRules[0].combinator, 'and')
  assert.equal(cfg.conditionalRules[0].conditions.length, 1)
  // Multi-condition rule preserves combinator and mirrors first condition.
  assert.equal(cfg.conditionalRules[1].combinator, 'or')
  assert.equal(cfg.conditionalRules[1].conditions.length, 2)
  assert.equal(cfg.conditionalRules[1].propertyId, 'p1')
  assert.equal(cfg.conditionalRules[1].color, 'red')
})

test('graph: returns nodes and page_link edges', () => {
  const { store, cleanup } = makeEnv()
  try {
    const space = store.listSpaces()[0]
    const b = store.createPage({ spaceId: space.id, title: 'Target B' })
    const a = store.createPage({
      spaceId: space.id,
      title: 'Source A',
      contentJson: {
        type: 'doc',
        content: [{
          type: 'paragraph',
          content: [{ type: 'pageLink', attrs: { pageId: b.id, title: 'Target B' } }],
        }],
      },
    })
    const graph = store.getGraph({ spaceId: space.id })
    assert.ok(graph.nodes.some(n => n.id === a.id))
    assert.ok(graph.nodes.some(n => n.id === b.id))
    assert.ok(graph.edges.some(e => e.source === a.id && e.target === b.id && e.kind === 'page_link'))
  } finally {
    cleanup()
  }
})
