import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { describe, it } from 'node:test'

import { computeColumnAggregation, VALID_AGGREGATIONS } from '../shared/db-aggregations.js'
import { evaluateFormula, parseFormula, validateFormula } from '../lib/formula.js'
import { computeRollupValues, VALID_ROLLUP_FUNCTIONS } from '../shared/rollup.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'

const PROPERTIES = [
  { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
  { id: 'p_name', name: 'Name Text', type: 'text', sortOrder: 1000 },
  { id: 'p_score', name: 'Score', type: 'number', sortOrder: 2000 },
  { id: 'p_done', name: 'Done', type: 'checkbox', sortOrder: 3000 },
  { id: 'p_due', name: 'Due Date', type: 'date', sortOrder: 4000 },
  { id: 'p_tags', name: 'Tags', type: 'multi_select', sortOrder: 5000 },
  { id: 'created_time', name: 'Created', type: 'created_time', sortOrder: 6000 },
  { id: 'updated_time', name: 'Updated', type: 'updated_time', sortOrder: 7000 },
]

const ROW_CONTEXT = {
  title: 'Task Alpha',
  createdAt: Date.UTC(2024, 0, 1),
  updatedAt: Date.UTC(2024, 0, 2),
  properties: {
    p_name: 'Ada',
    p_score: 5,
    p_done: true,
    p_due: '2024-01-02',
    p_tags: ['api', 'ui'],
  },
}

function evaluated(expression, rowContext = ROW_CONTEXT, properties = PROPERTIES, options = undefined) {
  const result = evaluateFormula(expression, rowContext, properties, options)
  assert.equal(result.ok, true, result.ok ? '' : result.error)
  return result.value
}

function failed(expression, rowContext = ROW_CONTEXT, properties = PROPERTIES, options = undefined) {
  const result = evaluateFormula(expression, rowContext, properties, options)
  assert.equal(result.ok, false, `Expected formula failure: ${expression}`)
  return result.error
}

describe('lib/formula.js — tokenizer, parser and validateFormula', () => {
  it('parses literals, records deduplicated property references and exposes an AST', () => {
    const parsed = parseFormula('prop("Score") + prop(\'Due Date\') + prop("Score")')
    assert.equal(parsed.ok, true)
    assert.ok(parsed.ast && typeof parsed.ast === 'object')
    assert.deepEqual(parsed.referencedProps, ['Score', 'Due Date'])
  })

  it('validates exact ids, exact names, and case-insensitive name fallback', () => {
    assert.deepEqual(validateFormula('prop("p_score")', PROPERTIES), {
      ok: true,
      referencedProps: ['p_score'],
    })
    assert.deepEqual(validateFormula('prop("Score")', PROPERTIES), {
      ok: true,
      referencedProps: ['Score'],
    })
    assert.deepEqual(validateFormula('prop("score")', PROPERTIES), {
      ok: true,
      referencedProps: ['score'],
    })
    assert.equal(validateFormula('prop("SCORE")', PROPERTIES).ok, true)
  })

  it('rejects unknown functions, missing properties, wrong arity and malformed syntax', () => {
    assert.match(validateFormula('mystery(1)', PROPERTIES).error, /Unknown function: mystery/)
    assert.match(validateFormula('prop("Nope")', PROPERTIES).error, /Unknown property: "Nope"/)
    assert.match(validateFormula('round(1, 2, 3)', PROPERTIES).error, /expects 1-2 arguments/)
    assert.match(validateFormula('prop(1)', PROPERTIES).error, /exactly one string literal/)
    assert.match(validateFormula('1 +', PROPERTIES).error, /Unexpected end of formula/)
    assert.match(validateFormula('"unterminated', PROPERTIES).error, /Unterminated string/)
  })

  it('supports every literal type and string escape', () => {
    assert.equal(evaluated('"a\\nb\\t\\\\c\\"d\\\'e\\r"'), 'a\nb\t\\c"d\'e\r')
    assert.equal(evaluated("'single quoted'"), 'single quoted')
    assert.equal(evaluated('42'), 42)
    assert.equal(evaluated('1.5e2'), 150)
    assert.equal(evaluated('0.25'), 0.25)
    assert.equal(evaluated('true'), true)
    assert.equal(evaluated('false'), false)
    assert.equal(evaluated('null'), null)
    assert.equal(evaluateFormula('null', {}, []).valueType, 'null')
    assert.equal(evaluateFormula('"x"', {}, []).valueType, 'string')
    assert.equal(evaluateFormula('1', {}, []).valueType, 'number')
    assert.equal(evaluateFormula('false', {}, []).valueType, 'boolean')
    assert.equal(evaluateFormula('prop("p_tags")', ROW_CONTEXT, PROPERTIES).valueType, 'array')
  })
})

describe('lib/formula.js — operators and control flow', () => {
  it('applies standard arithmetic precedence and grouping', () => {
    assert.equal(evaluated('1 + 2 * 3'), 7)
    assert.equal(evaluated('(1 + 2) * 3'), 9)
    assert.equal(evaluated('20 / 5 - 2'), 2)
    assert.equal(evaluated('7 % 4'), 3)
    assert.equal(evaluated('-2 * 3 + 10'), 4)
  })

  it('supports property lookup by name, id and case-insensitive fallback', () => {
    assert.equal(evaluated('prop("Score")'), 5)
    assert.equal(evaluated('prop("p_score")'), 5)
    assert.equal(evaluated('prop("score")'), 5)
    assert.equal(evaluated('prop("Due Date")'), '2024-01-02')
    assert.equal(evaluated('prop("Name")'), 'Task Alpha')
    assert.equal(evaluated('prop("Created")'), Date.UTC(2024, 0, 1))
    assert.equal(evaluated('prop("Updated")'), Date.UTC(2024, 0, 2))
  })

  it('falls back correctly between rowContext.properties, rowContext and built-in fields', () => {
    const context = {
      title: 'Built-in title',
      createdAt: 111,
      updatedAt: 222,
      p_score: 9,
      properties: { 'p_name': 'From properties' },
    }
    assert.equal(evaluated('prop("p_score")', context), 9)
    assert.equal(evaluated('prop("Name Text")', context), 'From properties')
    assert.equal(evaluated('prop("Name")', context), 'Built-in title')
    assert.equal(evaluated('prop("Created")', context), 111)
    assert.equal(evaluated('prop("Updated")', context), 222)
  })

  it('supports unary operators and every binary operator family', () => {
    assert.equal(evaluated('-5'), -5)
    assert.equal(evaluated('!false'), true)
    assert.equal(evaluated('not true'), false)
    assert.equal(evaluated('2 + 3'), 5)
    assert.equal(evaluated('"2" + 3'), '23')
    assert.equal(evaluated('7 - 2'), 5)
    assert.equal(evaluated('3 * 4'), 12)
    assert.equal(evaluated('8 / 2'), 4)
    assert.equal(evaluated('8 % 3'), 2)
    assert.equal(evaluated('2 == 2'), true)
    assert.equal(evaluated('2 != 2'), false)
    assert.equal(evaluated('3 > 2'), true)
    assert.equal(evaluated('3 >= 3'), true)
    assert.equal(evaluated('2 < 3'), true)
    assert.equal(evaluated('2 <= 2'), true)
    assert.equal(evaluated('true && true'), true)
    assert.equal(evaluated('false || true'), true)
    assert.equal(evaluated('true and true'), true)
    assert.equal(evaluated('false or true'), true)
    assert.equal(evaluated('1 < 2 && 2 < 3'), true)
    assert.equal(evaluated('1 > 2 || 2 > 1'), true)
  })

  it('evaluates ternaries right-associatively and short-circuits branches', () => {
    assert.equal(evaluated('true ? 1 : 2'), 1)
    assert.equal(evaluated('false ? 1 : 2'), 2)
    assert.equal(evaluated('false ? 1 : true ? 2 : 3'), 2)
    assert.equal(evaluated('true ? 1 : prop("Missing")'), 1)
    assert.equal(evaluated('false ? prop("Missing") : 2'), 2)
    assert.equal(evaluated('false && prop("Missing")'), false)
    assert.equal(evaluated('true || prop("Missing")'), true)
  })

  it('supports short-circuiting if(cond, then, else)', () => {
    assert.equal(evaluated('if(true, 10, 20)'), 10)
    assert.equal(evaluated('if(false, 10, 20)'), 20)
    assert.equal(evaluated('if(1 > 2, prop("Missing"), "safe")'), 'safe')
    assert.equal(evaluated('if(true, "ok", prop("Missing"))'), 'ok')
    assert.match(failed('if(true, 1)'), /expects 3 arguments/)
  })

  it('returns null for division and modulo by zero', () => {
    assert.equal(evaluated('10 / 0'), null)
    assert.equal(evaluated('10 % 0'), null)
    assert.equal(evaluated('0 / 0'), null)
  })
})

describe('lib/formula.js — built-in functions', () => {
  it('concat and length', () => {
    assert.equal(evaluated('concat("a", 1, true)'), 'a1true')
    assert.equal(evaluated('concat()'), '')
    assert.equal(evaluated('length("hello")'), 5)
    assert.equal(evaluated('length(prop("p_tags"))'), 2)
    assert.equal(evaluated('length(null)'), 0)
  })

  it('round, floor, ceil and abs', () => {
    assert.equal(evaluated('round(1.2345, 2)'), 1.23)
    assert.equal(evaluated('round(1.6)'), 2)
    assert.equal(evaluated('floor(1.9)'), 1)
    assert.equal(evaluated('ceil(1.1)'), 2)
    assert.equal(evaluated('abs(-4)'), 4)
  })

  it('min, max and empty', () => {
    assert.equal(evaluated('min(3, 1, 2)'), 1)
    assert.equal(evaluated('max(3, 1, 2)'), 3)
    assert.equal(evaluated('min(prop("p_tags"))'), null)
    assert.equal(evaluated('empty(null)'), true)
    assert.equal(evaluated('empty("")'), true)
    assert.equal(evaluated('empty("x")'), false)
    assert.equal(evaluated('empty(0)'), false)
    assert.equal(evaluated('empty(toNumber("not-a-number"))'), true)
  })

  it('now returns an ISO timestamp usable by date functions', () => {
    const now = evaluated('now()')
    assert.match(now, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/)
    assert.equal(evaluated('dateBetween(now(), now(), "seconds")'), 0)
  })

  it('dateBetween supports singular and plural units', () => {
    assert.equal(evaluated('dateBetween("2024-01-03", "2024-01-01", "days")'), 2)
    assert.equal(evaluated('dateBetween("2024-01-03", "2024-01-01", "day")'), 2)
    assert.equal(evaluated('dateBetween("2024-01-01", "2024-01-03", "days")'), -2)
    assert.equal(evaluated('dateBetween("2024-02-01", "2024-01-01", "months")'), 1)
    assert.equal(evaluated('dateBetween("2025-01-01", "2024-01-01", "years")'), 1)
    assert.equal(evaluated('dateBetween("2024-01-08", "2024-01-01", "weeks")'), 1)
    assert.equal(evaluated('dateBetween("2024-01-01T01:00:00Z", "2024-01-01T00:00:00Z", "hours")'), 1)
    assert.equal(evaluated('dateBetween("2024-01-01T00:01:00Z", "2024-01-01T00:00:00Z", "minutes")'), 1)
    assert.equal(evaluated('dateBetween("2024-01-01T00:00:02Z", "2024-01-01T00:00:00Z", "seconds")'), 2)
    assert.equal(evaluated('dateBetween("2024-01-01T00:00:00.250Z", "2024-01-01T00:00:00.000Z", "milliseconds")'), 250)
    assert.match(failed('dateBetween("2024-01-01", "2024-01-02", "fortnights")'), /Unsupported date unit/)
  })

  it('formatDate supports YYYY, YY, MM, DD, HH, mm and ss tokens', () => {
    assert.equal(evaluated('formatDate("2024-05-06", "YYYY-MM-DD")'), '2024-05-06')
    assert.equal(evaluated('formatDate("2024-05-06T07:08:09", "YY/MM/DD HH:mm:ss")'), '24/05/06 07:08:09')
    assert.match(failed('formatDate("not-a-date", "YYYY")'), /valid date/)
  })

  it('toNumber, format, contains, lower, upper and trim', () => {
    assert.equal(evaluated('toNumber("42.5")'), 42.5)
    assert.equal(evaluated('toNumber(true)'), 1)
    assert.equal(evaluated('format(1234.5)'), '1,234.5')
    assert.equal(evaluated('contains("Hello world", "world")'), true)
    assert.equal(evaluated('contains("Hello", "bye")'), false)
    assert.equal(evaluated('lower("HeLLo")'), 'hello')
    assert.equal(evaluated('upper("hello")'), 'HELLO')
    assert.equal(evaluated('trim("  hi  ")'), 'hi')
  })
})

describe('lib/formula.js — errors and formula-property recursion guards', () => {
  it('reports clear syntax, unknown function, missing property and arity errors', () => {
    assert.match(failed('1 +'), /Unexpected end of formula/)
    assert.match(failed('@'), /Unexpected character/)
    assert.match(failed('"abc'), /Unterminated string/)
    assert.match(failed('mystery(1)'), /Unknown function: mystery/)
    assert.match(failed('prop("Missing")'), /Unknown property: "Missing"/)
    assert.match(failed('round(1, 2, 3)'), /expects 1-2 arguments/)
    assert.match(failed('dateBetween("2024-01-01", "2024-01-02", "weeks", 1)'), /expects 3 arguments/)
  })

  it('evaluates nested formula properties and detects cycles', () => {
    const properties = [
      { id: 'a', name: 'A', type: 'formula', formula: 'prop("B") + 1' },
      { id: 'b', name: 'B', type: 'formula', formula: '10' },
    ]
    assert.equal(evaluated('prop("A")', {}, properties), 11)

    const cyclic = [
      { id: 'a', name: 'A', type: 'formula', formula: 'prop("B") + 1' },
      { id: 'b', name: 'B', type: 'formula', formula: 'prop("A") + 1' },
    ]
    assert.match(failed('prop("A")', {}, cyclic), /Circular formula reference/)
  })

  it('supports the expression alias and a caller-visible visited set', () => {
    const properties = [
      { id: 'a', name: 'A', type: 'formula', expression: 'prop("B") * 2' },
      { id: 'b', name: 'B', type: 'formula', formula: '3' },
    ]
    assert.equal(evaluated('prop("A")', {}, properties), 6)

    const visited = new Set()
    assert.equal(evaluated('prop("A")', {}, properties, { visited }), 6)
    assert.equal(visited.size, 0)
  })

  it('rejects formula nesting beyond maxDepth', () => {
    const properties = [
      { id: 'a', name: 'A', type: 'formula', formula: 'prop("B")' },
      { id: 'b', name: 'B', type: 'formula', formula: 'prop("C")' },
      { id: 'c', name: 'C', type: 'formula', formula: '1' },
    ]
    assert.equal(evaluated('prop("A")', {}, properties, { maxDepth: 3 }), 1)
    assert.match(failed('prop("A")', {}, properties, { maxDepth: 2 }), /maximum depth/)
  })
})

function createRollupFixture() {
  const db = new DatabaseSync(':memory:')
  db.exec(`
    CREATE TABLE pages (
      id TEXT PRIMARY KEY,
      title TEXT,
      icon TEXT,
      is_trashed INTEGER NOT NULL DEFAULT 0,
      sort_order REAL,
      created_at INTEGER,
      updated_at INTEGER
    );
    CREATE TABLE page_properties (
      page_id TEXT NOT NULL,
      property_id TEXT NOT NULL,
      value_json TEXT,
      sort_number REAL,
      PRIMARY KEY (page_id, property_id)
    );
    CREATE TABLE database_relations (
      source_page_id TEXT NOT NULL,
      property_id TEXT NOT NULL,
      target_page_id TEXT NOT NULL,
      PRIMARY KEY (source_page_id, property_id, target_page_id)
    );
  `)

  const insertPage = db.prepare(`
    INSERT INTO pages (id, title, icon, is_trashed, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  insertPage.run('s1', 'Source 1', null, 0, 1000, 1, 1)
  insertPage.run('s2', 'Source 2', null, 0, 2000, 1, 1)
  insertPage.run('s3', 'Source 3', null, 0, 3000, 1, 1)

  const targets = [
    ['t1', 'Target A', '🅰️', 0, 1000, 10, 1700000001000],
    ['t2', 'Target B', '🅱️', 0, 2000, 20, 1700000002000],
    ['t3', 'Target C', null, 0, 3000, 20, 1700000003000],
    ['t4', 'Target D', null, 0, 4000, null, 1700000004000],
    ['t5', 'Trashed Target', null, 1, 5000, 100, 1700000005000],
  ]
  const insertTarget = db.prepare(`
    INSERT INTO pages (id, title, icon, is_trashed, sort_order, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  const insertProperty = db.prepare(`
    INSERT INTO page_properties (page_id, property_id, value_json, sort_number)
    VALUES (?, ?, ?, ?)
  `)
  for (const [id, title, icon, trashed, order, score, updatedAt] of targets) {
    insertTarget.run(id, title, icon, trashed, order, 1700000000000, updatedAt)
    if (score !== null) {
      insertProperty.run(id, 'score', JSON.stringify(score), score)
    }
  }
  insertProperty.run('t1', 'labels', JSON.stringify(['one', 'two']), null)
  insertProperty.run('t2', 'labels', JSON.stringify(['two']), null)
  insertProperty.run('t3', 'labels', JSON.stringify([]), null)
  insertProperty.run('t4', 'labels', null, null)

  const relation = db.prepare(`
    INSERT INTO database_relations (source_page_id, property_id, target_page_id)
    VALUES (?, ?, ?)
  `)
  for (const targetId of ['t1', 't2', 't3', 't4', 't5']) relation.run('s1', 'rel_projects', targetId)
  for (const targetId of ['t2', 't3']) relation.run('s2', 'rel_projects', targetId)

  const functions = [...VALID_ROLLUP_FUNCTIONS]
  const properties = [
    { id: 'rel_projects', name: 'Projects', type: 'relation', sortOrder: 0 },
    ...functions.map((fn, index) => ({
      id: `rollup_${fn}`,
      name: `Rollup ${fn}`,
      type: 'rollup',
      sortOrder: (index + 1) * 1000,
      relationPropertyId: 'rel_projects',
      targetPropertyId: 'score',
      rollupFunction: fn,
    })),
    {
      id: 'rollup_title',
      name: 'Titles',
      type: 'rollup',
      sortOrder: 20000,
      relationPropertyId: 'rel_projects',
      targetPropertyId: 'title',
      rollupFunction: 'show_original',
    },
  ]

  return { db, properties }
}

function countQueries(db) {
  const stats = { prepare: 0, all: 0 }
  const wrapper = {
    prepare(sql) {
      stats.prepare += 1
      const statement = db.prepare(sql)
      return {
        all(...params) {
          stats.all += 1
          return statement.all(...params)
        },
        get(...params) {
          stats.all += 1
          return statement.get(...params)
        },
        run(...params) {
          stats.all += 1
          return statement.run(...params)
        },
      }
    },
    exec(sql) {
      return db.exec(sql)
    },
  }
  return { wrapper, stats }
}

describe('shared/rollup.js — all functions and batched querying', () => {
  it('exposes exactly the supported rollup functions', () => {
    assert.deepEqual(VALID_ROLLUP_FUNCTIONS, [
      'count_all',
      'count_values',
      'count_unique',
      'count_empty',
      'count_not_empty',
      'percent_empty',
      'percent_not_empty',
      'sum',
      'average',
      'min',
      'max',
      'show_original',
      'show_unique',
    ])
    assert.equal(Object.isFrozen(VALID_ROLLUP_FUNCTIONS), true)
  })

  it('computes every rollup function, excludes trashed targets and batches two queries', () => {
    const { db, properties } = createRollupFixture()
    const { wrapper, stats } = countQueries(db)
    const values = computeRollupValues(wrapper, { properties }, ['s1', 's2', 's3'])

    assert.equal(stats.prepare, 2)
    assert.equal(stats.all, 2)
    assert.equal(values.size, 3)

    const s1 = values.get('s1')
    assert.equal(s1.rollup_count_all, 4)
    assert.equal(s1.rollup_count_values, 3)
    assert.equal(s1.rollup_count_unique, 2)
    assert.equal(s1.rollup_count_empty, 1)
    assert.equal(s1.rollup_count_not_empty, 3)
    assert.equal(s1.rollup_percent_empty, 25)
    assert.equal(s1.rollup_percent_not_empty, 75)
    assert.equal(s1.rollup_sum, 50)
    assert.equal(s1.rollup_average, 50 / 3)
    assert.equal(s1.rollup_min, 10)
    assert.equal(s1.rollup_max, 20)
    assert.deepEqual(s1.rollup_show_original, [10, 20, 20, null])
    assert.deepEqual(s1.rollup_show_unique, [10, 20])
    assert.deepEqual(s1.rollup_title, ['Target A', 'Target B', 'Target C', 'Target D'])

    const s2 = values.get('s2')
    assert.equal(s2.rollup_count_all, 2)
    assert.equal(s2.rollup_sum, 40)
    assert.equal(s2.rollup_average, 20)

    const s3 = values.get('s3')
    assert.equal(s3.rollup_count_all, 0)
    assert.equal(s3.rollup_count_values, 0)
    assert.equal(s3.rollup_percent_empty, 0)
    assert.equal(s3.rollup_sum, 0)
    assert.equal(s3.rollup_average, null)
    assert.deepEqual(s3.rollup_show_original, [])
    assert.deepEqual(s3.rollup_show_unique, [])

    assert.equal(s1.rollup_count_all, 4, 'the trashed t5 target must not be counted')
    db.close()
  })

  it('handles empty pageIds and schemas without rollup properties with zero queries', () => {
    const { db, properties } = createRollupFixture()
    const first = countQueries(db)
    const empty = computeRollupValues(first.wrapper, { properties }, [])
    assert.equal(empty.size, 0)
    assert.equal(first.stats.prepare, 0)
    assert.equal(first.stats.all, 0)

    const second = countQueries(db)
    const noRollups = computeRollupValues(second.wrapper, {
      properties: [{ id: 'title', name: 'Name', type: 'title' }],
    }, ['s1'])
    assert.equal(noRollups.size, 1)
    assert.deepEqual(noRollups.get('s1'), {})
    assert.equal(second.stats.prepare, 0)
    assert.equal(second.stats.all, 0)
    db.close()
  })

  it('sets invalid rollup definitions to null instead of throwing', () => {
    const { db } = createRollupFixture()
    const properties = [
      {
        id: 'bad_function',
        name: 'Bad function',
        type: 'rollup',
        relationPropertyId: 'rel_projects',
        targetPropertyId: 'score',
        rollupFunction: 'not_a_function',
      },
      {
        id: 'missing_relation',
        name: 'Missing relation',
        type: 'rollup',
        targetPropertyId: 'score',
        rollupFunction: 'sum',
      },
    ]
    const { wrapper } = countQueries(db)
    const values = computeRollupValues(wrapper, { properties }, ['s1'])
    assert.equal(values.get('s1').bad_function, null)
    assert.equal(values.get('s1').missing_relation, null)
    db.close()
  })

  it('flattens array values for count_unique/show_unique and keeps empty rows clear', () => {
    const { db } = createRollupFixture()
    const properties = [
      {
        id: 'labels_unique',
        name: 'Unique labels',
        type: 'rollup',
        relationPropertyId: 'rel_projects',
        targetPropertyId: 'labels',
        rollupFunction: 'show_unique',
      },
      {
        id: 'labels_not_empty',
        name: 'Labels not empty',
        type: 'rollup',
        relationPropertyId: 'rel_projects',
        targetPropertyId: 'labels',
        rollupFunction: 'count_not_empty',
      },
    ]
    const { wrapper } = countQueries(db)
    const values = computeRollupValues(wrapper, { properties }, ['s1'])
    assert.deepEqual(values.get('s1').labels_unique, ['one', 'two'])
    assert.equal(values.get('s1').labels_not_empty, 2)
    db.close()
  })
})

const AGG_PROPERTIES = {
  title: { id: 'title', name: 'Name', type: 'title' },
  score: { id: 'score', name: 'Score', type: 'number', numberFormat: 'plain' },
  percent: { id: 'percent', name: 'Rate', type: 'number', numberFormat: 'percent' },
  currency: { id: 'currency', name: 'Budget', type: 'number', numberFormat: 'currency' },
  text: { id: 'text', name: 'Text', type: 'text' },
  checkbox: { id: 'checkbox', name: 'Done', type: 'checkbox' },
  date: { id: 'date', name: 'Due', type: 'date' },
  select: {
    id: 'select',
    name: 'Stage',
    type: 'select',
    options: [
      { id: 'o_todo', label: 'To do', color: 'gray' },
      { id: 'o_done', label: 'Done', color: 'green' },
    ],
  },
  multi: {
    id: 'multi',
    name: 'Tags',
    type: 'multi_select',
    options: [
      { id: 't_api', label: 'API', color: 'blue' },
      { id: 't_ui', label: 'UI', color: 'purple' },
    ],
  },
  created: { id: 'created', name: 'Created', type: 'created_time' },
  updated: { id: 'updated', name: 'Updated', type: 'updated_time' },
}

const AGG_ROWS = [
  {
    title: 'Alpha',
    createdAt: 1000,
    updatedAt: 5000,
    properties: {
      score: 10,
      percent: 0.25,
      currency: 1000,
      text: 'A',
      checkbox: true,
      date: '2024-01-03',
      select: 'o_todo',
      multi: ['t_api', 't_ui'],
    },
  },
  {
    title: 'Beta',
    createdAt: 2000,
    updatedAt: 6000,
    properties: {
      score: 20,
      percent: 0.75,
      currency: 234.5,
      text: '',
      checkbox: false,
      date: '2024-01-01',
      select: 'o_done',
      multi: ['t_ui'],
    },
  },
  {
    title: 'Gamma',
    createdAt: 3000,
    updatedAt: 7000,
    properties: {
      score: 30,
      percent: 0,
      currency: 0,
      text: 'A',
      checkbox: true,
      date: '2024-01-05',
      select: 'o_todo',
      multi: ['t_api'],
    },
  },
  {
    title: 'Delta',
    createdAt: 4000,
    updatedAt: 8000,
    properties: {
      score: 40,
      percent: 0,
      currency: 0,
      text: 'B',
      checkbox: false,
      date: null,
      select: null,
      multi: [],
    },
  },
]

describe('shared/db-aggregations.js — footer aggregation values', () => {
  it('exposes exactly the supported aggregation names', () => {
    assert.deepEqual(VALID_AGGREGATIONS, [
      'none',
      'count_all',
      'count_values',
      'count_unique',
      'count_empty',
      'count_not_empty',
      'percent_empty',
      'percent_not_empty',
      'sum',
      'average',
      'median',
      'min',
      'max',
      'range',
      'checked',
      'unchecked',
      'percent_checked',
      'earliest',
      'latest',
    ])
    assert.equal(Object.isFrozen(VALID_AGGREGATIONS), true)
  })

  it('handles none and every count/percent aggregation', () => {
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.title, AGG_ROWS, 'none'), {
      value: null,
      formatted: '',
    })
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.title, AGG_ROWS, 'count_all').value, 4)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.text, AGG_ROWS, 'count_values').value, 3)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.text, AGG_ROWS, 'count_unique').value, 2)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.text, AGG_ROWS, 'count_empty').value, 1)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.text, AGG_ROWS, 'count_not_empty').value, 3)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.text, AGG_ROWS, 'percent_empty').value, 25)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.text, AGG_ROWS, 'percent_not_empty').value, 75)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.text, AGG_ROWS, 'percent_empty').formatted, '25%')
  })

  it('computes sum, average, median (odd and even), min, max and range', () => {
    const sum = computeColumnAggregation(AGG_PROPERTIES.score, AGG_ROWS, 'sum')
    const average = computeColumnAggregation(AGG_PROPERTIES.score, AGG_ROWS, 'average')
    const median = computeColumnAggregation(AGG_PROPERTIES.score, AGG_ROWS, 'median')
    const min = computeColumnAggregation(AGG_PROPERTIES.score, AGG_ROWS, 'min')
    const max = computeColumnAggregation(AGG_PROPERTIES.score, AGG_ROWS, 'max')
    const range = computeColumnAggregation(AGG_PROPERTIES.score, AGG_ROWS, 'range')

    assert.deepEqual(sum, { value: 100, formatted: '100' })
    assert.deepEqual(average, { value: 25, formatted: '25' })
    assert.deepEqual(median, { value: 25, formatted: '25' })
    assert.deepEqual(min, { value: 10, formatted: '10' })
    assert.deepEqual(max, { value: 40, formatted: '40' })
    assert.deepEqual(range, { value: 30, formatted: '30' })

    const oddMedian = computeColumnAggregation(
      AGG_PROPERTIES.score,
      AGG_ROWS.slice(0, 3),
      'median',
    )
    assert.equal(oddMedian.value, 20)
  })

  it('respects plain, percent and currency number formats', () => {
    assert.equal(
      computeColumnAggregation(AGG_PROPERTIES.score, AGG_ROWS, 'sum').formatted,
      '100',
    )
    assert.equal(
      computeColumnAggregation(AGG_PROPERTIES.percent, AGG_ROWS, 'sum').formatted,
      '100%',
    )
    assert.equal(
      computeColumnAggregation(AGG_PROPERTIES.percent, AGG_ROWS, 'average').formatted,
      '25%',
    )
    assert.equal(
      computeColumnAggregation(AGG_PROPERTIES.currency, AGG_ROWS, 'sum').formatted,
      '$1,234.50',
    )
  })

  it('computes checkbox checked/unchecked/percent_checked', () => {
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.checkbox, AGG_ROWS, 'checked'), {
      value: 2,
      formatted: '2',
    })
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.checkbox, AGG_ROWS, 'unchecked'), {
      value: 2,
      formatted: '2',
    })
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.checkbox, AGG_ROWS, 'percent_checked'), {
      value: 50,
      formatted: '50%',
    })
  })

  it('computes date earliest/latest and title/created/updated sources', () => {
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.date, AGG_ROWS, 'earliest'), {
      value: '2024-01-01',
      formatted: '2024-01-01',
    })
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.date, AGG_ROWS, 'latest'), {
      value: '2024-01-05',
      formatted: '2024-01-05',
    })
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.title, AGG_ROWS, 'count_unique').value, 4)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.created, AGG_ROWS, 'min').value, 1000)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.updated, AGG_ROWS, 'max').value, 8000)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.created, AGG_ROWS, 'earliest').value, '1970-01-01T00:00:01.000Z')
  })

  it('resolves select/multi-select labels and counts distinct leaves', () => {
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.select, AGG_ROWS, 'count_unique').value, 2)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.multi, AGG_ROWS, 'count_unique').value, 2)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.multi, AGG_ROWS, 'count_not_empty').value, 3)
    assert.equal(computeColumnAggregation(AGG_PROPERTIES.multi, AGG_ROWS, 'count_empty').value, 1)
  })

  it('never produces NaN/Infinity for empty rows', () => {
    for (const aggregation of VALID_AGGREGATIONS) {
      const result = computeColumnAggregation(AGG_PROPERTIES.score, [], aggregation)
      assert.equal(Number.isNaN(result.value), false, `${aggregation} produced NaN`)
      assert.equal(result.value === Infinity || result.value === -Infinity, false, `${aggregation} produced Infinity`)
    }
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.score, [], 'sum'), { value: 0, formatted: '0' })
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.score, [], 'average'), { value: null, formatted: '' })
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.score, [], 'percent_empty'), { value: 0, formatted: '0%' })
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.checkbox, [], 'unchecked'), { value: 0, formatted: '0' })
    assert.deepEqual(computeColumnAggregation(AGG_PROPERTIES.date, [], 'earliest'), { value: null, formatted: '' })
  })
})

describe('Phase 2.5 integration with createNotionStore', () => {
  function setupWorkspace() {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-phase25-'))
    const store = createNotionStore(tmpDir)
    const spaceId = store.listSpaces()[0].id

    const targetDb = store.createDatabase({
      spaceId,
      title: 'Projects',
      template: 'blank',
    }).value.database
    store.updateDatabase(targetDb.id, {
      properties: [
        { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
        { id: 'cost', name: 'Cost', type: 'number', sortOrder: 1000 },
      ],
    })
    const apollo = store.createDatabaseRow({
      databaseId: targetDb.id,
      title: 'Apollo',
      properties: { cost: 100 },
    }).value.row
    const borealis = store.createDatabaseRow({
      databaseId: targetDb.id,
      title: 'Borealis',
      properties: { cost: 250 },
    }).value.row

    const mainDb = store.createDatabase({
      spaceId,
      title: 'Missions',
      template: 'blank',
    }).value.database
    const properties = [
      { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
      { id: 'qty', name: 'Qty', type: 'number', sortOrder: 1000 },
      { id: 'due', name: 'Due', type: 'date', sortOrder: 2000 },
      {
        id: 'project',
        name: 'Project',
        type: 'relation',
        sortOrder: 3000,
        relationDatabaseId: targetDb.id,
      },
      {
        id: 'rollCost',
        name: 'Roll Cost',
        type: 'rollup',
        sortOrder: 4000,
        relationPropertyId: 'project',
        targetPropertyId: 'cost',
        rollupFunction: 'sum',
      },
      {
        id: 'rollCount',
        name: 'Roll Count',
        type: 'rollup',
        sortOrder: 5000,
        relationPropertyId: 'project',
        targetPropertyId: 'title',
        rollupFunction: 'count_all',
      },
      {
        id: 'formulaTotal',
        name: 'Formula Total',
        type: 'formula',
        sortOrder: 6000,
        formulaExpression: 'prop("Qty") * prop("Roll Cost")',
      },
      {
        id: 'formulaEmpty',
        name: 'Formula Empty',
        type: 'formula',
        sortOrder: 7000,
        formulaExpression: '',
      },
      {
        id: 'formulaError',
        name: 'Formula Error',
        type: 'formula',
        sortOrder: 8000,
        formulaExpression: 'prop("Missing property")',
      },
    ]
    const updatedMain = store.updateDatabase(mainDb.id, { properties })
    assert.equal(updatedMain.ok, true)

    const alpha = store.createDatabaseRow({
      databaseId: mainDb.id,
      title: 'Alpha',
      properties: { qty: 2, due: '2026-03-04', project: [apollo.pageId] },
    }).value.row
    const beta = store.createDatabaseRow({
      databaseId: mainDb.id,
      title: 'Beta',
      properties: { qty: 3, due: '2026-03-10', project: [apollo.pageId, borealis.pageId] },
    }).value.row
    const injected = store.createDatabaseRow({
      databaseId: mainDb.id,
      title: 'Injected',
      properties: {
        qty: 4,
        due: '2026-04-01',
        project: [borealis.pageId],
        rollCost: 999,
        rollCount: 99,
        formulaTotal: 999,
      },
    }).value.row

    return { tmpDir, store, spaceId, targetDb, mainDb, alpha, beta, injected }
  }

  it('computes rollups once per query and evaluates formulas with computed rollups', () => {
    const ctx = setupWorkspace()
    const { store, tmpDir } = ctx
    try {
      const result = store.queryDatabase({ databaseId: ctx.mainDb.id })
      assert.equal(result.ok, true)
      assert.equal(result.value.database.properties.find(p => p.id === 'rollCost').rollupFunction, 'sum')
      assert.equal(
        result.value.database.properties.find(p => p.id === 'formulaTotal').formulaExpression,
        'prop("Qty") * prop("Roll Cost")',
      )

      const byTitle = new Map(result.value.rows.map(row => [row.title, row]))
      const alpha = byTitle.get('Alpha')
      const beta = byTitle.get('Beta')
      const injected = byTitle.get('Injected')

      assert.equal(alpha.properties.rollCost, 100)
      assert.equal(alpha.properties.rollCount, 1)
      assert.equal(alpha.properties.formulaTotal, 200)
      assert.equal(alpha.properties.formulaEmpty, null)
      assert.match(alpha.properties.formulaError, /^#ERR: /)

      assert.equal(beta.properties.rollCost, 350)
      assert.equal(beta.properties.rollCount, 2)
      assert.equal(beta.properties.formulaTotal, 1050)

      // Raw formula/rollup inputs are ignored; computed values win.
      assert.equal(injected.properties.rollCost, 250)
      assert.equal(injected.properties.rollCount, 1)
      assert.equal(injected.properties.formulaTotal, 1000)

      // Computed values must never be written to page_properties.
      store.close()
      const raw = new DatabaseSync(path.join(tmpDir, 'workspace.sqlite'))
      try {
        const persistedIds = raw
          .prepare('SELECT property_id FROM page_properties WHERE page_id = ?')
          .all(ctx.alpha.pageId)
          .map(row => row.property_id)
        assert.equal(persistedIds.includes('qty'), true)
        assert.equal(persistedIds.includes('rollCost'), false)
        assert.equal(persistedIds.includes('rollCount'), false)
        assert.equal(persistedIds.includes('formulaTotal'), false)
        assert.equal(persistedIds.includes('formulaEmpty'), false)
        assert.equal(persistedIds.includes('formulaError'), false)
      } finally {
        raw.close()
      }
    } finally {
      store.close()
      rmSync(tmpDir, { recursive: true, force: true })
    }
  })

  it('creates a calendar view with datePropertyId and columnAggregations persisted', () => {
    const ctx = setupWorkspace()
    const { store, tmpDir } = ctx
    try {
      const created = store.createDatabaseView({
        databaseId: ctx.mainDb.id,
        name: 'Timeline',
        type: 'calendar',
        config: {
          datePropertyId: 'due',
          columnAggregations: { qty: 'sum', formulaTotal: 'average', bogus: 'not-an-aggregation' },
        },
      })
      assert.equal(created.ok, true)
      assert.equal(created.value.view.type, 'calendar')
      assert.equal(created.value.view.config.datePropertyId, 'due')
      assert.deepEqual(created.value.view.config.columnAggregations, {
        qty: 'sum',
        formulaTotal: 'average',
      })

      // Defaults auto-select the first date property for calendar views.
      const auto = store.createDatabaseView({
        databaseId: ctx.mainDb.id,
        type: 'calendar',
      })
      assert.equal(auto.ok, true)
      assert.equal(auto.value.view.config.datePropertyId, 'due')

      const fetched = store.queryDatabase({
        databaseId: ctx.mainDb.id,
        viewId: created.value.view.id,
      })
      assert.equal(fetched.ok, true)
      assert.equal(fetched.value.view.config.datePropertyId, 'due')
      assert.deepEqual(fetched.value.view.config.columnAggregations, {
        qty: 'sum',
        formulaTotal: 'average',
      })

      const updated = store.updateDatabaseView(created.value.view.id, {
        config: { columnAggregations: { qty: 'average' } },
      })
      assert.equal(updated.ok, true)
      assert.equal(updated.value.view.config.datePropertyId, 'due')
      assert.deepEqual(updated.value.view.config.columnAggregations, { qty: 'average' })
    } finally {
      store.close()
      rmSync(tmpDir, { recursive: true, force: true })
    }
  })

  it('evaluates nested formulaExpression references and hydrates rollups/formulas in getPage & mutations', () => {
    const ctx = setupWorkspace()
    const { store, tmpDir } = ctx
    try {
      const currentMain = store.getDatabase(ctx.mainDb.id)
      const updatedDb = store.updateDatabase(ctx.mainDb.id, {
        properties: [
          ...currentMain.properties,
          {
            id: 'formulaNested',
            name: 'Nested Total',
            type: 'formula',
            sortOrder: 9000,
            formulaExpression: 'prop("Formula Total") + 100',
          },
        ],
      })
      assert.equal(updatedDb.ok, true)

      const queried = store.queryDatabase({ databaseId: ctx.mainDb.id })
      assert.equal(queried.ok, true)
      const alpha = queried.value.rows.find(r => r.pageId === ctx.alpha.pageId)
      assert.equal(alpha.properties.formulaTotal, 200)
      assert.equal(alpha.properties.formulaNested, 300)

      // Single-row lookup via store.getRowProperties & service.getPage includes computed values.
      const rowProps = store.getRowProperties(ctx.alpha.pageId, updatedDb.value.database.properties)
      assert.equal(rowProps.rollCost, 100)
      assert.equal(rowProps.formulaTotal, 200)
      assert.equal(rowProps.formulaNested, 300)

      const service = createNotionService({ store })
      const pageRes = service.getPage({ id: ctx.alpha.pageId })
      assert.equal(pageRes.ok, true)
      assert.equal(pageRes.value.rowProperties.rollCost, 100)
      assert.equal(pageRes.value.rowProperties.formulaTotal, 200)
      assert.equal(pageRes.value.rowProperties.formulaNested, 300)

      // updateDatabaseRowProps returns refreshed computed properties.
      const mut = store.updateDatabaseRowProps({
        pageId: ctx.alpha.pageId,
        properties: { qty: 6 },
      })
      assert.equal(mut.ok, true)
      assert.equal(mut.value.row.properties.rollCost, 100)
      assert.equal(mut.value.row.properties.formulaTotal, 600)
      assert.equal(mut.value.row.properties.formulaNested, 700)
    } finally {
      store.close()
      rmSync(tmpDir, { recursive: true, force: true })
    }
  })

  it('resolves rollup target meta fields when the target DB uses custom property IDs', () => {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-rollup-meta-'))
    const store = createNotionStore(tmpDir)
    try {
      const space = store.createSpace({ name: 'Meta Space', icon: '🔗' })
      const targetCreated = store.createDatabase({ spaceId: space.id, title: 'Targets' })
      assert.equal(targetCreated.ok, true)
      const targetDbId = targetCreated.value.database.id

      const targetUpdated = store.updateDatabase(targetDbId, {
        properties: [
          { id: 'custom_target_title', name: 'Target Name', type: 'title', sortOrder: 0 },
          { id: 'custom_target_created', name: 'Created At', type: 'created_time', sortOrder: 1000 },
        ],
      })
      assert.equal(targetUpdated.ok, true)

      const t1 = store.createDatabaseRow({ databaseId: targetDbId, title: 'Item One' })
      const t2 = store.createDatabaseRow({ databaseId: targetDbId, title: 'Item Two' })
      assert.equal(t1.ok && t2.ok, true)

      const sourceCreated = store.createDatabase({ spaceId: space.id, title: 'Sources' })
      assert.equal(sourceCreated.ok, true)
      const sourceDbId = sourceCreated.value.database.id

      const sourceUpdated = store.updateDatabase(sourceDbId, {
        properties: [
          { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
          { id: 'rel', name: 'Targets', type: 'relation', sortOrder: 1000, relationDatabaseId: targetDbId },
          {
            id: 'rollTitles',
            name: 'Target Titles',
            type: 'rollup',
            sortOrder: 2000,
            relationPropertyId: 'rel',
            targetPropertyId: 'custom_target_title',
            rollupFunction: 'show_original',
          },
          {
            id: 'rollCreatedCount',
            name: 'Created Count',
            type: 'rollup',
            sortOrder: 3000,
            relationPropertyId: 'rel',
            targetPropertyId: 'custom_target_created',
            rollupFunction: 'count_values',
          },
        ],
      })
      assert.equal(sourceUpdated.ok, true)

      const src = store.createDatabaseRow({
        databaseId: sourceDbId,
        title: 'Parent',
        properties: { rel: [t1.value.row.pageId, t2.value.row.pageId] },
      })
      assert.equal(src.ok, true)
      assert.deepEqual(src.value.row.properties.rollTitles, ['Item One', 'Item Two'])
      assert.equal(src.value.row.properties.rollCreatedCount, 2)
    } finally {
      store.close()
      rmSync(tmpDir, { recursive: true, force: true })
    }
  })

  it('normalizes -0 to +0 for dateBetween sub-unit negative deltas, floor, and ceil', () => {
    const d1 = evaluated('dateBetween("2024-01-01T00:00:00.000Z", "2024-01-01T00:00:00.001Z", "seconds")')
    const d2 = evaluated('dateBetween("2024-01-01T00:00:00.000Z", "2024-01-01T00:00:00.001Z", "days")')
    const d3 = evaluated('dateBetween("2024-01-01T00:00:00.000Z", "2024-01-01T00:00:00.001Z", "minutes")')
    assert.equal(Object.is(d1, 0), true)
    assert.equal(Object.is(d2, 0), true)
    assert.equal(Object.is(d3, 0), true)
    assert.equal(Object.is(evaluated('floor(-0)'), 0), true)
    assert.equal(Object.is(evaluated('ceil(-0.5)'), 0), true)
  })

  it('chunks rollup queries safely when linked target count exceeds 500', () => {
    const db = new DatabaseSync(':memory:')
    db.exec(`
      CREATE TABLE pages (
        id TEXT PRIMARY KEY,
        title TEXT,
        icon TEXT,
        is_trashed INTEGER NOT NULL DEFAULT 0,
        sort_order REAL,
        created_at INTEGER,
        updated_at INTEGER
      );
      CREATE TABLE page_properties (
        page_id TEXT NOT NULL,
        property_id TEXT NOT NULL,
        value_json TEXT,
        sort_number REAL,
        PRIMARY KEY (page_id, property_id)
      );
      CREATE TABLE database_relations (
        source_page_id TEXT NOT NULL,
        property_id TEXT NOT NULL,
        target_page_id TEXT NOT NULL,
        PRIMARY KEY (source_page_id, property_id, target_page_id)
      );
    `)
    try {
      const insertPage = db.prepare(`
        INSERT INTO pages (id, title, icon, is_trashed, sort_order, created_at, updated_at)
        VALUES (?, ?, NULL, 0, ?, 1000, 1000)
      `)
      const insertProp = db.prepare(`
        INSERT INTO page_properties (page_id, property_id, value_json, sort_number)
        VALUES (?, ?, ?, ?)
      `)
      const insertRel = db.prepare(`
        INSERT INTO database_relations (source_page_id, property_id, target_page_id)
        VALUES (?, ?, ?)
      `)

      insertPage.run('src_big', 'Big Source', 0)
      const count = 550
      for (let i = 1; i <= count; i += 1) {
        const tid = `tgt_${i}`
        insertPage.run(tid, `Target ${i}`, i)
        insertProp.run(tid, 'cost', JSON.stringify(i), i)
        insertRel.run('src_big', 'rel', tid)
      }

      const schema = {
        properties: [
          { id: 'rel', name: 'Rel', type: 'relation' },
          {
            id: 'sumCost',
            name: 'Sum Cost',
            type: 'rollup',
            relationPropertyId: 'rel',
            targetPropertyId: 'cost',
            rollupFunction: 'sum',
          },
          {
            id: 'cnt',
            name: 'Count',
            type: 'rollup',
            relationPropertyId: 'rel',
            targetPropertyId: 'cost',
            rollupFunction: 'count_values',
          },
        ],
      }

      const result = computeRollupValues(db, schema, ['src_big'])
      const expectedSum = (count * (count + 1)) / 2
      assert.equal(result.get('src_big').sumCost, expectedSum)
      assert.equal(result.get('src_big').cnt, count)
    } finally {
      db.close()
    }
  })

  it('inherits target numberFormat for numeric rollups dynamically without persisting stale format', () => {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-rollup-fmt-'))
    const store = createNotionStore(tmpDir)
    try {
      const spaceId = store.listSpaces()[0].id
      const targetDb = store.createDatabase({ spaceId, title: 'Tasks', template: 'blank' }).value.database
      store.updateDatabase(targetDb.id, {
        properties: [
          { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
          { id: 'budget', name: 'Budget', type: 'number', numberFormat: 'currency', sortOrder: 1000 },
          { id: 'progress', name: 'Progress', type: 'number', numberFormat: 'percent', sortOrder: 2000 },
          { id: 'effort', name: 'Effort', type: 'number', numberFormat: 'plain', sortOrder: 3000 },
        ],
      })
      const t1 = store.createDatabaseRow({
        databaseId: targetDb.id,
        title: 'T1',
        properties: { budget: 1000, progress: 0.4, effort: 5 },
      }).value.row
      const t2 = store.createDatabaseRow({
        databaseId: targetDb.id,
        title: 'T2',
        properties: { budget: 2500, progress: 0.8, effort: 10 },
      }).value.row

      const srcDb = store.createDatabase({ spaceId, title: 'Projects', template: 'blank' }).value.database
      store.updateDatabase(srcDb.id, {
        properties: [
          { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
          { id: 'tasks', name: 'Tasks', type: 'relation', relationDatabaseId: targetDb.id, sortOrder: 1000 },
          {
            id: 'roll_budget',
            name: 'Total Budget',
            type: 'rollup',
            relationPropertyId: 'tasks',
            targetPropertyId: 'budget',
            rollupFunction: 'sum',
            sortOrder: 2000,
          },
          {
            id: 'roll_progress',
            name: 'Avg Progress',
            type: 'rollup',
            relationPropertyId: 'tasks',
            targetPropertyId: 'progress',
            rollupFunction: 'average',
            sortOrder: 3000,
          },
          {
            id: 'roll_count',
            name: 'Task Count',
            type: 'rollup',
            relationPropertyId: 'tasks',
            targetPropertyId: 'budget',
            rollupFunction: 'count_all',
            sortOrder: 4000,
          },
          {
            id: 'roll_effort',
            name: 'Total Effort',
            type: 'rollup',
            relationPropertyId: 'tasks',
            targetPropertyId: 'effort',
            rollupFunction: 'sum',
            numberFormat: 'currency', // should be ignored by normalizeProperties and inherited from target
            sortOrder: 5000,
          },
        ],
      })
      store.createDatabaseRow({
        databaseId: srcDb.id,
        title: 'Alpha',
        properties: { tasks: [t1.pageId, t2.pageId] },
      })

      const schema = store.getDatabase(srcDb.id)
      const byId = Object.fromEntries(schema.properties.map(p => [p.id, p]))
      assert.equal(byId.roll_budget.numberFormat, 'currency')
      assert.equal(byId.roll_progress.numberFormat, 'percent')
      assert.equal(byId.roll_count.numberFormat, undefined)
      assert.equal(byId.roll_effort.numberFormat, 'plain')

      const q = store.queryDatabase({ databaseId: srcDb.id }).value
      const qById = Object.fromEntries(q.database.properties.map(p => [p.id, p]))
      assert.equal(qById.roll_budget.numberFormat, 'currency')
      assert.equal(qById.roll_progress.numberFormat, 'percent')
      assert.equal(computeColumnAggregation(qById.roll_progress, q.rows, 'average').formatted, '60%')

      // Changing target DB format dynamically updates rollup format without editing source DB.
      store.updateDatabase(targetDb.id, {
        properties: [
          { id: 'title', name: 'Name', type: 'title', sortOrder: 0 },
          { id: 'budget', name: 'Budget', type: 'number', numberFormat: 'currency', sortOrder: 1000 },
          { id: 'progress', name: 'Progress', type: 'number', numberFormat: 'percent', sortOrder: 2000 },
          { id: 'effort', name: 'Effort', type: 'number', numberFormat: 'currency', sortOrder: 3000 },
        ],
      })
      const refreshed = store.getDatabase(srcDb.id)
      const refEffort = refreshed.properties.find(p => p.id === 'roll_effort')
      assert.equal(refEffort.numberFormat, 'currency')
    } finally {
      store.close()
      rmSync(tmpDir, { recursive: true, force: true })
    }
  })
})
