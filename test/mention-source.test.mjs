import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { createAgentToolDefs } from '../lib/agent-tools.js'
import {
  extractPageIdFromRef,
  makeDatabaseReferenceInsert,
  makePageReferenceInsert,
  matchMyNotionRef,
  parseMentionRef,
  sanitizeMentionLabel,
} from '../shared/mention-utils.js'

describe('@My Notion mention helpers', () => {
  it('sanitizes brackets, parens, and newlines from labels with Untitled fallback', () => {
    assert.equal(sanitizeMentionLabel('  Plan [v1]\n(Draft)  '), 'Plan v1 Draft')
    assert.equal(sanitizeMentionLabel('   \r\n[]() '), 'Untitled')
    assert.equal(sanitizeMentionLabel(null), 'Untitled')
    assert.equal(sanitizeMentionLabel(undefined), 'Untitled')
    assert.equal(sanitizeMentionLabel('产品需求文档'), '产品需求文档')
  })

  it('builds compact ReferenceInsert payloads for pages and databases', () => {
    const pageRef = makePageReferenceInsert({ id: 'pg_123', title: 'Specs [2026]' })
    assert.deepEqual(pageRef, {
      source: 'my-notion',
      ref: 'page:pg_123',
      label: 'Specs 2026',
      appearance: 'file',
      clipboardText: '@[My Notion: Specs 2026](my-notion://page/pg_123)',
    })

    const dbRef = makeDatabaseReferenceInsert({ id: 'db_9', pageId: 'pg_db_9', title: 'Tasks (Q4)' })
    assert.deepEqual(dbRef, {
      source: 'my-notion',
      ref: 'database:db_9:pg_db_9',
      label: 'Tasks Q4',
      appearance: 'folder',
      clipboardText: '@[My Notion DB: Tasks Q4](my-notion://database/db_9?page=pg_db_9)',
    })

    const dbNoPageRef = makeDatabaseReferenceInsert({ id: 'db_10', title: 'Backlog' })
    assert.equal(dbNoPageRef.ref, 'database:db_10:')
    assert.equal(dbNoPageRef.clipboardText, '@[My Notion DB: Backlog](my-notion://database/db_10)')
  })

  it('parses refs and extracts target page IDs safely', () => {
    assert.deepEqual(parseMentionRef('page:pg_abc'), { kind: 'page', id: 'pg_abc', pageId: 'pg_abc' })
    assert.deepEqual(parseMentionRef('database:db_1:pg_2'), { kind: 'database', id: 'db_1', pageId: 'pg_2' })
    assert.deepEqual(parseMentionRef('database:db_1:'), { kind: 'database', id: 'db_1', pageId: '' })
    assert.equal(parseMentionRef('unknown:123'), null)

    assert.equal(extractPageIdFromRef('page:pg_abc'), 'pg_abc')
    assert.equal(extractPageIdFromRef('database:db_1:pg_2'), 'pg_2')
    assert.equal(extractPageIdFromRef('database:db_1:'), null)
    assert.equal(extractPageIdFromRef('page:'), null)
  })

  it('matches serialized page and database links across advancing offsets', () => {
    const text = '请对比 @[My Notion: 设计稿](my-notion://page/pg_1) 和 @[My Notion DB: 任务表](my-notion://database/db_2?page=pg_db2) 的差异'

    const first = matchMyNotionRef(text, 0)
    assert.ok(first)
    assert.equal(first.id, 'my-notion-ref')
    assert.deepEqual(first.data, { kind: 'page', id: 'pg_1', pageId: 'pg_1', label: '设计稿' })
    assert.equal(text.slice(first.start, first.end), '@[My Notion: 设计稿](my-notion://page/pg_1)')

    const second = matchMyNotionRef(text, first.end)
    assert.ok(second)
    assert.equal(second.id, 'my-notion-ref')
    assert.deepEqual(second.data, { kind: 'database', id: 'db_2', pageId: 'pg_db2', label: '任务表' })
    assert.equal(text.slice(second.start, second.end), '@[My Notion DB: 任务表](my-notion://database/db_2?page=pg_db2)')

    assert.equal(matchMyNotionRef(text, second.end), undefined)
    assert.equal(matchMyNotionRef('plain message without mention', 0), undefined)
  })

  it('guides agent tools to fetch referenced my-notion:// links', () => {
    const defs = createAgentToolDefs(/** @type {any} */ ({}))
    const getPageTool = defs.find(d => d.name === 'my_notion_get_page')
    const queryDbTool = defs.find(d => d.name === 'my_notion_query_database')
    assert.ok(getPageTool?.description.includes('my-notion://page/'))
    assert.ok(queryDbTool?.description.includes('my-notion://database/'))
  })
})
