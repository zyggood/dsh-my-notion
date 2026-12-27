import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { docToMarkdown, extractFirstImageUrl, extractPlainText } from '../lib/content.js'
import { createChunkReader, createRouteDefs, ROUTES } from '../lib/routes.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

let tmpDir
let store
let service
let byPath

function setupWorkspace(dir) {
  const fakeChunk = path.join(dir, 'editor-chunk.js')
  writeFileSync(fakeChunk, 'console.log("stub");', 'utf8')
  const s = createNotionStore(dir)
  const chunkReader = createChunkReader(fakeChunk, '0.2.0')
  const svc = createNotionService({
    store: s,
    getChunkInfo: () => chunkReader.getInfo(),
  })
  const defs = createRouteDefs({ service: svc, chunkReader })
  return { store: s, service: svc, byPath: new Map(defs.map(d => [d.path, d])) }
}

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

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-db-'))
  const ctx = setupWorkspace(tmpDir)
  store = ctx.store
  service = ctx.service
  byPath = ctx.byPath
})

afterEach(() => {
  store?.close()
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

describe('Idempotent migration from Phase 1 SQLite schema', () => {
  it('migrates a Phase 1 DB without kind/database_id columns cleanly and preserves data', () => {
    const legacyDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-legacy-'))
    const legacyDbPath = path.join(legacyDir, 'workspace.sqlite')
    try {
      // Build authentic Phase 1 database without kind, database_id, or any Phase 2 tables.
      const legacyDb = new DatabaseSync(legacyDbPath)
      legacyDb.exec(`
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;
        CREATE TABLE spaces (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          icon TEXT NOT NULL,
          sort_order REAL NOT NULL,
          bound_workspace_path TEXT,
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL
        );
        CREATE TABLE pages (
          id TEXT PRIMARY KEY,
          space_id TEXT NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
          parent_id TEXT REFERENCES pages(id) ON DELETE SET NULL,
          sort_order REAL NOT NULL,
          title TEXT NOT NULL,
          icon TEXT,
          cover TEXT,
          is_favorite INTEGER NOT NULL DEFAULT 0,
          is_full_width INTEGER NOT NULL DEFAULT 0,
          is_trashed INTEGER NOT NULL DEFAULT 0,
          trashed_at INTEGER,
          content_json TEXT NOT NULL,
          plain_text TEXT NOT NULL,
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL
        );
        CREATE TABLE page_links (
          source_page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
          target_page_id TEXT NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
          PRIMARY KEY (source_page_id, target_page_id)
        );
        CREATE VIRTUAL TABLE pages_fts
          USING fts5(page_id UNINDEXED, title, plain_text, tokenize='unicode61');
      `)
      const now = Date.now()
      legacyDb.prepare('INSERT INTO spaces VALUES (?, ?, ?, ?, NULL, ?, ?)').run('sp_leg', 'Legacy', '📦', 1000, now, now)
      legacyDb.prepare(`
        INSERT INTO pages VALUES (?, ?, NULL, ?, ?, ?, NULL, 0, 0, 0, NULL, ?, ?, ?, ?)
      `).run('pg_leg', 'sp_leg', 1000, 'Old Note', '📄', '{"type":"doc","content":[]}', 'Legacy content preserved', now, now)
      legacyDb.prepare('INSERT INTO pages_fts VALUES (?, ?, ?)').run('pg_leg', 'Old Note', 'Legacy content preserved')
      legacyDb.close()

      // First open migrates.
      const migrated1 = createNotionStore(legacyDir)
      assert.equal(migrated1.listSpaces().length, 1)
      assert.equal(migrated1.getPageRaw('pg_leg').title, 'Old Note')
      assert.equal(migrated1.getPageRaw('pg_leg').kind, 'page')
      assert.equal(migrated1.getPageRaw('pg_leg').databaseId, null)
      const created = migrated1.createDatabase({ spaceId: 'sp_leg', title: 'Migrated Tasks', template: 'tasks' })
      assert.equal(created.ok, true)
      assert.equal(migrated1.listDatabases({ spaceId: 'sp_leg' }).length, 1)
      migrated1.close()

      // Second open is strictly idempotent.
      const migrated2 = createNotionStore(legacyDir)
      assert.equal(migrated2.getPageRaw('pg_leg').title, 'Old Note')
      assert.equal(migrated2.listDatabases({ spaceId: 'sp_leg' }).length, 1)
      assert.equal(migrated2.queryDatabase({ databaseId: created.value.database.id }).value.totalCount, 3)
      migrated2.close()
    } finally {
      rmSync(legacyDir, { recursive: true, force: true })
    }
  })
})

describe('Database templates & sidebar visibility', () => {
  it('supports blank, tasks, and notes templates with expected schemas and seed rows', () => {
    const spaceId = store.listSpaces()[0].id

    const blank = service.createDatabase({ spaceId, template: 'blank' })
    assert.equal(blank.ok, true)
    assert.deepEqual(
      blank.value.database.properties.map(p => p.type),
      ['title', 'text', 'select', 'date', 'checkbox'],
    )
    assert.equal(service.getDatabase({ databaseId: blank.value.database.id }).value.totalCount, 0)

    const tasks = service.createDatabase({ spaceId, template: 'tasks', title: 'Sprint Board' })
    assert.equal(tasks.ok, true)
    assert.equal(tasks.value.database.title, 'Sprint Board')
    assert.deepEqual(
      tasks.value.database.properties.map(p => p.type),
      ['title', 'status', 'select', 'date', 'multi_select'],
    )
    const statusProp = tasks.value.database.properties.find(p => p.type === 'status')
    assert.equal(statusProp.statusGroups.length, 3)
    assert.deepEqual(statusProp.statusGroups.map(g => g.id), ['todo', 'in_progress', 'complete'])
    assert.equal(service.getDatabase({ databaseId: tasks.value.database.id }).value.totalCount, 3)

    const notes = service.createDatabase({ spaceId, template: 'notes', isInline: true })
    assert.equal(notes.ok, true)
    assert.deepEqual(
      notes.value.database.properties.map(p => p.type),
      ['title', 'select', 'number', 'url', 'created_time'],
    )
    assert.equal(service.getDatabase({ databaseId: notes.value.database.id }).value.totalCount, 2)

    // Bootstrap sidebar excludes row pages AND inline databases, keeps full-page databases.
    const boot = service.bootstrap().value
    const bootIds = new Set(boot.pages.map(p => p.id))
    assert.equal(bootIds.has(blank.value.page.id), true)
    assert.equal(bootIds.has(tasks.value.page.id), true)
    assert.equal(bootIds.has(notes.value.page.id), false)
    const tasksEntry = boot.pages.find(p => p.id === tasks.value.page.id)
    assert.equal(tasksEntry.kind, 'database')
    assert.equal(tasksEntry.isInline, false)
    // None of the seeded rows leak into the sidebar.
    assert.equal(boot.pages.some(p => p.databaseId !== null), false)

    // databases/list reports accurate rowCount for all 3.
    const listed = service.listDatabases({ spaceId }).value.databases
    assert.equal(listed.length, 3)
    assert.equal(listed.find(d => d.id === tasks.value.database.id).rowCount, 3)
    assert.equal(listed.find(d => d.id === notes.value.database.id).rowCount, 2)
    assert.equal(listed.find(d => d.id === blank.value.database.id).rowCount, 0)
  })
})

describe('All 12 active property types + ai_autofill & Page-as-Row lifecycle', () => {
  it('stores, updates, queries, searches, trashes, restores, and purges rows cleanly', () => {
    const spaceId = store.listSpaces()[0].id
    const targetDb = service.createDatabase({ spaceId, title: 'Projects', template: 'blank' }).value.database
    const projRow = service.createDatabaseRow({ databaseId: targetDb.id, title: 'Apollo', icon: '🚀' }).value.row

    const mainDb = service.createDatabase({ spaceId, title: 'Master DB', template: 'blank' }).value.database
    const updated = service.updateDatabase({
      databaseId: mainDb.id,
      description: 'Every supported property type',
      properties: [
        { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
        { id: 'summary', name: 'Summary', type: 'text', sortOrder: 1000 },
        { id: 'budget', name: 'Budget', type: 'number', sortOrder: 2000, numberFormat: 'currency' },
        {
          id: 'priority',
          name: 'Priority',
          type: 'select',
          sortOrder: 3000,
          options: [
            { id: 'p_hi', label: 'High', color: 'red' },
            { id: 'p_lo', label: 'Low', color: 'gray' },
          ],
        },
        {
          id: 'tags',
          name: 'Tags',
          type: 'multi_select',
          sortOrder: 4000,
          options: [
            { id: 't_api', label: 'API', color: 'blue' },
            { id: 't_ui', label: 'UI', color: 'purple' },
          ],
        },
        {
          id: 'status',
          name: 'Status',
          type: 'status',
          sortOrder: 5000,
          options: [
            { id: 's_todo', label: 'To do', color: 'gray' },
            { id: 's_done', label: 'Done', color: 'green' },
          ],
          statusGroups: [
            { id: 'todo', label: 'To do', optionIds: ['s_todo'] },
            { id: 'in_progress', label: 'In progress', optionIds: [] },
            { id: 'complete', label: 'Complete', optionIds: ['s_done'] },
          ],
        },
        { id: 'due', name: 'Due', type: 'date', sortOrder: 6000 },
        { id: 'shipped', name: 'Shipped', type: 'checkbox', sortOrder: 7000 },
        { id: 'link', name: 'Link', type: 'url', sortOrder: 8000 },
        { id: 'project', name: 'Project', type: 'relation', sortOrder: 9000, relationDatabaseId: targetDb.id },
        { id: 'created', name: 'Created', type: 'created_time', sortOrder: 10000 },
        { id: 'updated', name: 'Updated', type: 'updated_time', sortOrder: 11000 },
        {
          id: 'ai_note',
          name: 'AI Summary',
          type: 'ai_autofill',
          sortOrder: 12000,
          aiAutofill: {
            mode: 'extract',
            prompt: 'List 3 tags.',
            sourcePropertyIds: ['summary'],
            includePageBody: false,
          },
        },
      ],
    })
    assert.equal(updated.ok, true)
    assert.equal(updated.value.database.properties.length, 13)
    const aiProp = updated.value.database.properties.find(p => p.id === 'ai_note')
    assert.deepEqual(aiProp.aiAutofill, {
      mode: 'extract',
      prompt: 'List 3 tags.',
      sourcePropertyIds: ['summary'],
      includePageBody: false,
      model: null,
    })

    const created = service.createDatabaseRow({
      databaseId: mainDb.id,
      title: 'Quantum Sync Engine',
      icon: '⚛️',
      cover: 'gradient:ocean',
      contentJson: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: 'Detailed synchronization spec for 星际同步.' }] },
          { type: 'image', attrs: { src: '/api/dsh-my-notion/asset?id=abc.png', alt: 'Diagram' } },
        ],
      },
      properties: {
        summary: 'Zero-latency sync',
        budget: 42000,
        priority: 'p_hi',
        tags: ['t_api', 't_ui'],
        status: 's_todo',
        due: '2026-06-15',
        shipped: true,
        link: 'https://example.com/spec',
        project: [projRow.pageId],
        ai_note: 'Generated summary draft',
      },
    })
    assert.equal(created.ok, true)
    const rowId = created.value.row.pageId
    assert.equal(created.value.row.firstImageUrl, '/api/dsh-my-notion/asset?id=abc.png')
    assert.equal(created.value.row.properties.budget, 42000)
    assert.deepEqual(created.value.row.properties.tags, ['t_api', 't_ui'])
    assert.equal(created.value.row.properties.shipped, true)
    assert.equal(created.value.row.properties.ai_note, 'Generated summary draft')
    assert.ok(typeof created.value.row.properties.created === 'number')
    assert.ok(typeof created.value.row.properties.updated === 'number')

    // Open row via pages/get -> includes database metadata + rowProperties.
    const pageDetail = service.getPage({ id: rowId })
    assert.equal(pageDetail.ok, true)
    assert.equal(pageDetail.value.databaseId, mainDb.id)
    assert.equal(pageDetail.value.databaseTitle, 'Master DB')
    assert.equal(pageDetail.value.databaseProperties.length, 13)
    assert.equal(pageDetail.value.rowProperties.budget, 42000)
    assert.deepEqual(pageDetail.value.rowProperties.project, [projRow.pageId])

    // FTS5 + CJK search find row pages!
    assert.equal(service.search('Quantum').value.length, 1)
    assert.equal(service.search('星际同步').value.length, 1)

    // Relation target hydration via databases/get.
    const dbData = service.getDatabase({ databaseId: mainDb.id }).value
    assert.equal(dbData.relationTargets[projRow.pageId].title, 'Apollo')
    assert.equal(dbData.relationTargets[projRow.pageId].databaseId, targetDb.id)

    // Update props including title update & relation filtering.
    const patched = service.updateDatabaseRowProps({
      pageId: rowId,
      properties: { title: 'Quantum Sync v2', budget: 55000, status: 's_done' },
    })
    assert.equal(patched.ok, true)
    assert.equal(patched.value.row.title, 'Quantum Sync v2')
    assert.equal(patched.value.row.properties.budget, 55000)
    assert.equal(patched.value.row.properties.status, 's_done')

    // Trash row -> hidden from database query & search.
    service.trashPage(rowId)
    assert.equal(service.getDatabase({ databaseId: mainDb.id }).value.totalCount, 0)
    assert.equal(service.search('Quantum').value.length, 0)

    // Restore row -> reappears in both.
    service.restorePage(rowId)
    assert.equal(service.getDatabase({ databaseId: mainDb.id }).value.totalCount, 1)
    assert.equal(service.search('Quantum').value.length, 1)

    // Purging relation target cascades out of database_relations cleanly.
    service.purgePage(projRow.pageId)
    const afterTargetPurge = service.getDatabase({ databaseId: mainDb.id }).value
    assert.deepEqual(afterTargetPurge.rows[0].properties.project, [])
    assert.equal(afterTargetPurge.relationTargets[projRow.pageId], undefined)

    // Delete database -> deletes host page, rows, and FTS entries.
    const del = service.deleteDatabase({ databaseId: mainDb.id })
    assert.equal(del.ok, true)
    assert.equal(service.getPage(rowId).ok, false)
    assert.equal(service.search('Quantum').value.length, 0)
  })
})

describe('Multi-filter (AND/OR), all filter ops, multi-sort, relation filters & Linked Views', () => {
  it('filters accurately across AND/OR, relation has/not_has, multi_select, number, date, checkbox, and sorts multi-level', () => {
    const spaceId = store.listSpaces()[0].id
    const relDb = service.createDatabase({ spaceId, title: 'Clients', template: 'blank' }).value.database
    const acme = service.createDatabaseRow({ databaseId: relDb.id, title: 'Acme' }).value.row
    const globex = service.createDatabaseRow({ databaseId: relDb.id, title: 'Globex' }).value.row

    const db = service.createDatabase({ spaceId, title: 'Deals', template: 'blank' }).value.database
    service.updateDatabase({
      databaseId: db.id,
      properties: [
        { id: 'title', name: 'Deal', type: 'title', sortOrder: 0 },
        { id: 'amount', name: 'Amount', type: 'number', sortOrder: 1000 },
        { id: 'stage', name: 'Stage', type: 'select', sortOrder: 2000, options: [
          { id: 'open', label: 'Open', color: 'blue' },
          { id: 'won', label: 'Won', color: 'green' },
          { id: 'lost', label: 'Lost', color: 'red' },
        ] },
        { id: 'labels', name: 'Labels', type: 'multi_select', sortOrder: 3000, options: [
          { id: 'vip', label: 'VIP', color: 'purple' },
          { id: 'eu', label: 'EU', color: 'yellow' },
        ] },
        { id: 'active', name: 'Active', type: 'checkbox', sortOrder: 4000 },
        { id: 'close_date', name: 'Close Date', type: 'date', sortOrder: 5000 },
        { id: 'client', name: 'Client', type: 'relation', sortOrder: 6000, relationDatabaseId: relDb.id },
      ],
    })

    const r1 = service.createDatabaseRow({ databaseId: db.id, title: 'Alpha', properties: { amount: 100, stage: 'open', labels: ['vip'], active: true, close_date: '2026-03-01', client: [acme.pageId] } }).value.row
    const r2 = service.createDatabaseRow({ databaseId: db.id, title: 'Beta', properties: { amount: 300, stage: 'won', labels: ['vip', 'eu'], active: false, close_date: '2026-02-01', client: [globex.pageId] } }).value.row
    const r3 = service.createDatabaseRow({ databaseId: db.id, title: 'Gamma', properties: { amount: 200, stage: 'open', labels: ['eu'], active: true, close_date: '2026-04-01' } }).value.row
    const r4 = service.createDatabaseRow({ databaseId: db.id, title: 'Delta', properties: { stage: 'lost' } }).value.row

    // AND filter: stage = open AND amount >= 150
    const fAnd = service.getDatabase({
      databaseId: db.id,
      overrideConfig: {
        filterCombinator: 'and',
        filters: [
          { id: 'f1', propertyId: 'stage', op: 'eq', value: 'open' },
          { id: 'f2', propertyId: 'amount', op: 'gte', value: 150 },
        ],
      },
    }).value
    assert.deepEqual(fAnd.rows.map(r => r.pageId), [r3.pageId])

    // OR filter: stage = won OR amount < 150
    const fOr = service.getDatabase({
      databaseId: db.id,
      overrideConfig: {
        filterCombinator: 'or',
        filters: [
          { id: 'f1', propertyId: 'stage', op: 'eq', value: 'won' },
          { id: 'f2', propertyId: 'amount', op: 'lt', value: 150 },
        ],
      },
    }).value
    assert.deepEqual(new Set(fOr.rows.map(r => r.pageId)), new Set([r1.pageId, r2.pageId]))

    // contains / not_contains on title
    assert.deepEqual(
      service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'title', op: 'contains', value: 'et' }] },
      }).value.rows.map(r => r.pageId),
      [r2.pageId],
    )
    assert.equal(
      service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'title', op: 'not_contains', value: 'a' }] },
      }).value.totalCount,
      0,
    )

    // is_empty / is_not_empty on number
    assert.deepEqual(
      service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'amount', op: 'is_empty' }] },
      }).value.rows.map(r => r.pageId),
      [r4.pageId],
    )
    assert.equal(
      service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'amount', op: 'is_not_empty' }] },
      }).value.totalCount,
      3,
    )

    // multi_select has / not_has
    assert.deepEqual(
      new Set(service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'labels', op: 'has', value: 'vip' }] },
      }).value.rows.map(r => r.pageId)),
      new Set([r1.pageId, r2.pageId]),
    )
    assert.deepEqual(
      new Set(service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'labels', op: 'not_has', value: 'vip' }] },
      }).value.rows.map(r => r.pageId)),
      new Set([r3.pageId, r4.pageId]),
    )

    // relation has / not_has
    assert.deepEqual(
      service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'client', op: 'has', value: acme.pageId }] },
      }).value.rows.map(r => r.pageId),
      [r1.pageId],
    )
    assert.equal(
      service.getDatabase({
        databaseId: db.id,
        overrideConfig: { filters: [{ id: 'f', propertyId: 'client', op: 'not_has', value: acme.pageId }] },
      }).value.totalCount,
      3,
    )

    // Multi-sort: stage ASC, then amount DESC (nulls last).
    const sorted = service.getDatabase({
      databaseId: db.id,
      overrideConfig: {
        sorts: [
          { propertyId: 'stage', direction: 'asc' },
          { propertyId: 'amount', direction: 'desc' },
        ],
      },
    }).value
    assert.deepEqual(sorted.rows.map(r => r.title), ['Delta', 'Gamma', 'Alpha', 'Beta'])

    // Linked view with independent config reading & mutating same live rows.
    const linked = service.createDatabaseView({
      databaseId: db.id,
      name: 'Open Deals Board',
      type: 'board',
      isLinked: true,
      config: {
        groupByPropertyId: 'stage',
        filters: [{ id: 'lv1', propertyId: 'stage', op: 'eq', value: 'open' }],
        sorts: [{ propertyId: 'amount', direction: 'desc' }],
      },
    })
    assert.equal(linked.ok, true)
    assert.equal(linked.value.view.isLinked, true)
    const linkedViewData = service.getDatabase({ databaseId: db.id, viewId: linked.value.view.id }).value
    assert.deepEqual(linkedViewData.rows.map(r => r.title), ['Gamma', 'Alpha'])
    assert.equal(linkedViewData.groupCounts.open, 2)
    assert.equal(linkedViewData.groupCounts.won, 0)

    // Mutate row -> reflected live in BOTH primary view and linked view.
    service.updateDatabaseRowProps({ pageId: r2.pageId, properties: { stage: 'open' } })
    const linkedAfter = service.getDatabase({ databaseId: db.id, viewId: linked.value.view.id }).value
    assert.deepEqual(linkedAfter.rows.map(r => r.title), ['Beta', 'Gamma', 'Alpha'])
    assert.equal(linkedAfter.groupCounts.open, 3)

    // Update & delete linked view, reject deleting last remaining view.
    const updView = service.updateDatabaseView({ viewId: linked.value.view.id, name: 'Active Pipeline' })
    assert.equal(updView.value.view.name, 'Active Pipeline')
    assert.equal(service.deleteDatabaseView({ viewId: linked.value.view.id }).ok, true)
    const defaultViewId = service.getDatabase({ databaseId: db.id }).value.view.id
    assert.equal(service.deleteDatabaseView({ viewId: defaultViewId }).ok, false)
  })
})

describe('Board reorder & cross-group move', () => {
  it('reorders rows within a list and moves rows across groups including unassigned', () => {
    const spaceId = store.listSpaces()[0].id
    const db = service.createDatabase({ spaceId, template: 'tasks' }).value.database
    const initial = service.getDatabase({ databaseId: db.id }).value.rows
    const [a, b, c] = initial

    // Move C before A (top).
    const movedTop = service.reorderDatabaseRow({
      databaseId: db.id,
      pageId: c.pageId,
      beforePageId: a.pageId,
    })
    assert.equal(movedTop.ok, true)
    assert.deepEqual(
      service.getDatabase({ databaseId: db.id }).value.rows.map(r => r.pageId),
      [c.pageId, a.pageId, b.pageId],
    )

    // Move B between C and A while changing status to st_todo.
    const movedGroup = service.reorderDatabaseRow({
      databaseId: db.id,
      pageId: b.pageId,
      afterPageId: c.pageId,
      beforePageId: a.pageId,
      groupPropertyId: 'status',
      groupValue: 'st_todo',
    })
    assert.equal(movedGroup.ok, true)
    assert.equal(movedGroup.value.row.properties.status, 'st_todo')
    assert.deepEqual(
      service.getDatabase({ databaseId: db.id }).value.rows.map(r => r.pageId),
      [c.pageId, b.pageId, a.pageId],
    )

    // Move A to unassigned group (null).
    const movedEmpty = service.reorderDatabaseRow({
      databaseId: db.id,
      pageId: a.pageId,
      groupPropertyId: 'status',
      groupValue: null,
    })
    assert.equal(movedEmpty.value.row.properties.status, null)
    const grouped = service.getDatabase({
      databaseId: db.id,
      overrideConfig: { groupByPropertyId: 'status' },
    }).value
    assert.equal(grouped.groupCounts[''], 1)
    assert.equal(grouped.groupCounts.st_todo, 2)
  })
})

describe('content.js Phase 2 helpers', () => {
  it('extracts first image URL and handles databaseEmbed in plain text & Markdown', () => {
    const doc = {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'Intro paragraph' }] },
        { type: 'databaseEmbed', attrs: { databaseId: 'db_123', title: 'Sprint Tasks' } },
        { type: 'image', attrs: { src: '/api/dsh-my-notion/asset?id=first.png', alt: 'First' } },
        { type: 'image', attrs: { src: '/api/dsh-my-notion/asset?id=second.png', alt: 'Second' } },
      ],
    }

    assert.equal(extractFirstImageUrl(doc), '/api/dsh-my-notion/asset?id=first.png')
    assert.equal(extractFirstImageUrl({ type: 'doc', content: [{ type: 'paragraph' }] }), null)
    assert.ok(extractPlainText(doc).includes('Sprint Tasks'))
    const md = docToMarkdown(doc, 'Home')
    assert.ok(md.includes('Sprint Tasks'))
    assert.ok(md.includes('🗃️ Sprint Tasks'))
  })
})

describe('HTTP routes contract for databases/*', () => {
  it('handles every Phase 2 POST route with standard envelope', async () => {
    const boot = await post(ROUTES.bootstrap)
    const spaceId = boot.json.value.spaces[0].id

    const created = await post(ROUTES.databasesCreate, { spaceId, title: 'HTTP DB', template: 'tasks' })
    assert.equal(created.res.status, 200)
    assert.equal(created.json.ok, true)
    const databaseId = created.json.value.database.id

    const list = await post(ROUTES.databasesList, { spaceId })
    assert.equal(list.json.ok, true)
    assert.equal(list.json.value.databases.length, 1)

    const upd = await post(ROUTES.databasesUpdate, { databaseId, title: 'HTTP DB v2' })
    assert.equal(upd.json.value.database.title, 'HTTP DB v2')

    const row = await post(ROUTES.databasesRowsCreate, { databaseId, title: 'HTTP Task', properties: { status: 'st_todo' } })
    assert.equal(row.json.ok, true)
    const rowPageId = row.json.value.row.pageId

    const props = await post(ROUTES.databasesRowsUpdateProps, { pageId: rowPageId, properties: { status: 'st_done' } })
    assert.equal(props.json.value.row.properties.status, 'st_done')

    const view = await post(ROUTES.databasesViewsCreate, { databaseId, name: 'Board', type: 'board', isLinked: true })
    assert.equal(view.json.ok, true)
    const viewId = view.json.value.view.id

    const viewUpd = await post(ROUTES.databasesViewsUpdate, { viewId, name: 'Sprint Board' })
    assert.equal(viewUpd.json.value.view.name, 'Sprint Board')

    const got = await post(ROUTES.databasesGet, { databaseId, viewId, search: 'HTTP' })
    assert.equal(got.json.ok, true)
    assert.equal(got.json.value.rows.length, 1)
    assert.equal(got.json.value.groupCounts.st_done, 1)

    const reord = await post(ROUTES.databasesRowsReorder, { databaseId, pageId: rowPageId, groupPropertyId: 'status', groupValue: 'st_in_progress' })
    assert.equal(reord.json.value.row.properties.status, 'st_in_progress')

    const viewDel = await post(ROUTES.databasesViewsDelete, { viewId })
    assert.equal(viewDel.json.value.deleted, true)

    const dbDel = await post(ROUTES.databasesDelete, { databaseId })
    assert.equal(dbDel.json.value.deleted, true)
  })
})

describe('5,000-row query performance benchmark', () => {
  it('filters, sorts, paginates, and computes groupCounts over 5,000 rows in < 150 ms', () => {
    const spaceId = store.listSpaces()[0].id
    const db = service.createDatabase({ spaceId, title: 'Benchmark DB', template: 'blank' }).value.database
    service.updateDatabase({
      databaseId: db.id,
      properties: [
        { id: 'title', name: 'Title', type: 'title', sortOrder: 0 },
        {
          id: 'status',
          name: 'Status',
          type: 'status',
          sortOrder: 1000,
          options: [
            { id: 'todo', label: 'To do', color: 'gray' },
            { id: 'prog', label: 'In progress', color: 'blue' },
            { id: 'done', label: 'Done', color: 'green' },
          ],
          statusGroups: [
            { id: 'todo', label: 'To do', optionIds: ['todo'] },
            { id: 'in_progress', label: 'In progress', optionIds: ['prog'] },
            { id: 'complete', label: 'Complete', optionIds: ['done'] },
          ],
        },
        { id: 'score', name: 'Score', type: 'number', sortOrder: 2000 },
        { id: 'done', name: 'Done', type: 'checkbox', sortOrder: 3000 },
      ],
    })

    // Bulk insert 5,000 rows in a single SQLite transaction.
    const bulkDb = new DatabaseSync(store.dbPath)
    bulkDb.exec('PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; BEGIN IMMEDIATE;')
    const insertPage = bulkDb.prepare(`
      INSERT INTO pages (
        id, space_id, parent_id, sort_order, title, icon, cover,
        is_favorite, is_full_width, is_trashed, trashed_at,
        kind, database_id, content_json, plain_text, created_at, updated_at
      ) VALUES (?, ?, NULL, ?, ?, NULL, NULL, 0, 0, 0, NULL, 'page', ?, '{"type":"doc","content":[]}', '', ?, ?)
    `)
    const insertProp = bulkDb.prepare(`
      INSERT INTO page_properties (page_id, property_id, value_json, sort_text, sort_number, sort_bool)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    const statuses = ['todo', 'prog', 'done']
    const now = Date.now()
    for (let i = 0; i < 5000; i++) {
      const pid = `pg_bm_${i}`
      const st = statuses[i % 3]
      const score = (i * 37) % 1000
      const done = i % 3 === 2 ? 1 : 0
      insertPage.run(pid, spaceId, (i + 1) * 1000, `Row item #${i}`, db.id, now + i, now + i)
      insertProp.run(pid, 'status', JSON.stringify(st), st, null, null)
      insertProp.run(pid, 'score', JSON.stringify(score), String(score), score, null)
      insertProp.run(pid, 'done', JSON.stringify(Boolean(done)), done ? '1' : '0', done, done)
    }
    bulkDb.exec('COMMIT;')
    bulkDb.close()

    const t0 = performance.now()
    const res = service.getDatabase({
      databaseId: db.id,
      offset: 0,
      limit: 50,
      overrideConfig: {
        filterCombinator: 'and',
        filters: [
          { id: 'f1', propertyId: 'status', op: 'eq', value: 'prog' },
          { id: 'f2', propertyId: 'score', op: 'gte', value: 500 },
        ],
        sorts: [
          { propertyId: 'score', direction: 'desc' },
          { propertyId: 'title', direction: 'asc' },
        ],
        groupByPropertyId: 'status',
      },
    })
    const elapsedMs = performance.now() - t0

    assert.equal(res.ok, true)
    assert.equal(res.value.rows.length, 50)
    assert.equal(res.value.hasMore, true)
    assert.ok(res.value.totalCount > 700 && res.value.totalCount < 900)
    assert.equal(res.value.groupCounts.prog, res.value.totalCount)
    assert.equal(res.value.groupCounts.todo, 0)
    assert.equal(res.value.groupCounts.done, 0)
    // Verify descending score sort.
    for (let i = 1; i < res.value.rows.length; i++) {
      assert.ok(res.value.rows[i - 1].properties.score >= res.value.rows[i].properties.score)
    }

    console.log(`[benchmark] 5,000-row filtered + sorted + paged + groupCounts databases/get: ${elapsedMs.toFixed(2)} ms (totalCount=${res.value.totalCount})`)
    assert.ok(elapsedMs < 150, `query took ${elapsedMs.toFixed(2)} ms, expected < 150 ms`)
  })
})
