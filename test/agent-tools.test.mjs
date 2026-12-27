import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { createAgentToolDefs, registerAgentTools } from '../lib/agent-tools.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

const ALLOWED_SCHEMA_KEYS = new Set([
  'type',
  'oneOf',
  'properties',
  'required',
  'additionalProperties',
  'items',
  'enum',
  'const',
  'description',
  'title',
  'default',
  'examples',
])

const ALLOWED_TYPES = new Set(['object', 'array', 'string', 'number', 'integer', 'boolean', 'null'])

function assertDshRawSchema(node, label = 'root') {
  assert.equal(typeof node, 'object', `${label} must be an object`)
  assert.ok(node !== null && !Array.isArray(node), `${label} must be plain object`)
  for (const key of Object.keys(node)) {
    assert.ok(ALLOWED_SCHEMA_KEYS.has(key), `${label}: unsupported JSON Schema keyword "${key}"`)
  }
  if (node.type !== undefined) {
    assert.ok(ALLOWED_TYPES.has(node.type), `${label}: type must be single allowed string, got ${JSON.stringify(node.type)}`)
  }
  if (node.properties) {
    for (const [k, v] of Object.entries(node.properties)) {
      assertDshRawSchema(v, `${label}.properties.${k}`)
    }
  }
  if (node.items) assertDshRawSchema(node.items, `${label}.items`)
  if (node.oneOf) {
    assert.ok(Array.isArray(node.oneOf) && node.oneOf.length >= 2, `${label}.oneOf needs >= 2 branches`)
    node.oneOf.forEach((b, i) => assertDshRawSchema(b, `${label}.oneOf[${i}]`))
  }
}

let tmpDir
let store
let service
let toolsByName

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-tools-'))
  store = createNotionStore(tmpDir)
  service = createNotionService({ store })
  const defs = createAgentToolDefs(service)
  toolsByName = new Map(defs.map(d => [d.name, d]))
})

afterEach(() => {
  store?.close()
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

describe('lib/agent-tools', () => {
  it('registers all 8 tools with valid DSH 0.4.0-rc.1 raw schemas and host=independent', () => {
    const expected = [
      'my_notion_list_spaces',
      'my_notion_search',
      'my_notion_get_page',
      'my_notion_create_page',
      'my_notion_append_page',
      'my_notion_trash_page',
      'my_notion_query_database',
      'my_notion_upsert_database_row',
    ]
    assert.equal(toolsByName.size, 8)
    for (const name of expected) {
      const def = toolsByName.get(name)
      assert.ok(def, `missing tool ${name}`)
      assert.equal(def.host, 'independent')
      assert.ok(def.timeoutMs > 0)
      assert.equal(typeof def.output.render, 'function')
      assert.equal(typeof def.isConcurrencySafe, 'function')
      assertDshRawSchema(def.parameters, `${name}.parameters`)
      assertDshRawSchema(def.output.schema, `${name}.output.schema`)
    }
    assert.equal(toolsByName.get('my_notion_list_spaces').isConcurrencySafe({}), true)
    assert.equal(toolsByName.get('my_notion_search').isConcurrencySafe({}), true)
    assert.equal(toolsByName.get('my_notion_get_page').isConcurrencySafe({}), true)
    assert.equal(toolsByName.get('my_notion_query_database').isConcurrencySafe({}), true)
    assert.equal(toolsByName.get('my_notion_create_page').isConcurrencySafe({}), false)
    assert.equal(toolsByName.get('my_notion_append_page').isConcurrencySafe({}), false)
    assert.equal(toolsByName.get('my_notion_trash_page').isConcurrencySafe({}), false)
    assert.equal(toolsByName.get('my_notion_upsert_database_row').isConcurrencySafe({}), false)
  })

  it('executes full read/create/append/replace/trash/search/database lifecycle', async () => {
    const spacesRes = await toolsByName.get('my_notion_list_spaces').execute({})
    assert.equal(spacesRes.spaces.length, 1)
    const spaceId = spacesRes.spaces[0].id

    const created = await toolsByName.get('my_notion_create_page').execute({
      spaceId,
      title: 'Agent Note',
      markdown: 'First paragraph\n\n- [ ] Task one',
    })
    assert.ok(created.id)
    assert.equal(created.title, 'Agent Note')

    const appended = await toolsByName.get('my_notion_append_page').execute({
      pageId: created.id,
      markdown: '## Added section\n\nMore details',
      mode: 'append',
    })
    assert.equal(appended.mode, 'append')
    assert.ok(appended.blockCount >= 3)

    const fetched = await toolsByName.get('my_notion_get_page').execute({ pageId: created.id })
    assert.ok(fetched.markdown.includes('First paragraph'))
    assert.ok(fetched.markdown.includes('Added section'))
    assert.equal(fetched.truncated, false)

    const replaced = await toolsByName.get('my_notion_append_page').execute({
      pageId: created.id,
      markdown: 'Replaced content only',
      mode: 'replace',
    })
    assert.equal(replaced.blockCount, 1)

    const search = await toolsByName.get('my_notion_search').execute({ query: 'Replaced content' })
    assert.equal(search.count, 1)
    assert.equal(search.results[0].id, created.id)

    const rendered = toolsByName.get('my_notion_search').output.render({ query: 'Replaced' }, search)
    assert.equal(rendered[0].type, 'text')
    assert.ok(rendered[0].text.includes('Agent Note'))

    // Database list -> create row -> query -> update row
    const dbCreated = service.createDatabase({ spaceId, title: 'Tasks', template: 'tasks' })
    const dbId = dbCreated.value.database.id

    const listed = await toolsByName.get('my_notion_query_database').execute({})
    assert.equal(listed.mode, 'list')
    assert.ok(listed.databases.some(d => d.id === dbId))

    const inserted = await toolsByName.get('my_notion_upsert_database_row').execute({
      databaseId: dbId,
      title: 'Agent Task',
      markdown: 'Do the thing',
    })
    assert.equal(inserted.action, 'created')
    const rowPageId = inserted.row.pageId

    const updated = await toolsByName.get('my_notion_upsert_database_row').execute({
      pageId: rowPageId,
      title: 'Agent Task v2',
      markdown: 'Updated body',
    })
    assert.equal(updated.action, 'updated')
    assert.equal(updated.row.title, 'Agent Task v2')

    const queried = await toolsByName.get('my_notion_query_database').execute({ databaseId: dbId, search: 'Agent Task v2' })
    assert.equal(queried.mode, 'query')
    assert.equal(queried.totalCount, 1)

    // Soft-delete (recoverable trash)
    const trashed = await toolsByName.get('my_notion_trash_page').execute({ pageId: created.id })
    assert.equal(trashed.recoverable, true)
    assert.ok(trashed.trashedIds.includes(created.id))
    assert.equal(service.listTrash().value.some(p => p.id === created.id), true)
  })

  it('rejects invalid args and honors AbortSignal', async () => {
    await assert.rejects(
      () => toolsByName.get('my_notion_search').execute({ query: '   ' }),
      (err) => err.code === 'INVALID_ARGS',
    )
    await assert.rejects(
      () => toolsByName.get('my_notion_upsert_database_row').execute({}),
      (err) => err.code === 'INVALID_ARGS',
    )

    const ac = new AbortController()
    ac.abort(new Error('stopped'))
    await assert.rejects(
      () => toolsByName.get('my_notion_list_spaces').execute({}, { signal: ac.signal }),
    )
  })

  it('registers and cleanly disposes via Cordis inject/effect', () => {
    const registered = []
    const disposers = []
    const ctx = {
      inject(names, cb) {
        assert.deepEqual(names, ['tools'])
        cb({
          tools: {
            register(def) {
              registered.push(def.name)
              return () => { registered.splice(registered.indexOf(def.name), 1) }
            },
          },
          effect(fn) {
            disposers.push(fn())
          },
        })
      },
    }
    registerAgentTools(ctx, service)
    assert.equal(registered.length, 8)
    for (const d of disposers) d()
    assert.equal(registered.length, 0)
  })
})
