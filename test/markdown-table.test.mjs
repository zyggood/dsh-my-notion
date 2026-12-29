import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { docToMarkdown, extractPlainText } from '../lib/content.js'
import { exportToFolder } from '../lib/export-mirror.js'
import { importMarkdownBuffer, importMarkdownFolder } from '../lib/import-markdown.js'
import { hasMarkdownTable, markdownToDoc } from '../shared/markdown-doc.js'
import { createNotionStore } from '../lib/store.js'

let tmpRoot
let store

beforeEach(() => {
  tmpRoot = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-table-'))
  store = createNotionStore(path.join(tmpRoot, 'data'))
})

afterEach(() => {
  store?.close()
  store = null
  if (tmpRoot) {
    rmSync(tmpRoot, { recursive: true, force: true })
    tmpRoot = null
  }
})

describe('GFM Markdown table parsing (shared/markdown-doc.js)', () => {
  it('parses basic GFM table with alignments, inline marks, code pipes, and escaped pipes', () => {
    const md = [
      '| Name | Align Center | Score |',
      '| :--- | :---: | ---: |',
      '| **Alice** | `a | b` | 100 |',
      '| Bob \\| Jr | [docs](https://example.com) | 95 |',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.equal(doc.content.length, 1)
    const table = doc.content[0]
    assert.equal(table.type, 'table')
    assert.equal(table.content.length, 3)

    const [header, row1, row2] = table.content
    assert.deepEqual(
      header.content.map(c => c.type),
      ['tableHeader', 'tableHeader', 'tableHeader'],
    )
    assert.deepEqual(
      header.content.map(c => c.attrs?.align),
      ['left', 'center', 'right'],
    )

    // Inline bold + code with pipe + number
    assert.equal(row1.content[0].content[0].content[0].marks[0].type, 'bold')
    assert.equal(row1.content[0].content[0].content[0].text, 'Alice')
    assert.equal(row1.content[1].content[0].content[0].marks[0].type, 'code')
    assert.equal(row1.content[1].content[0].content[0].text, 'a | b')
    assert.equal(row1.content[2].content[0].content[0].text, '100')

    // Escaped pipe + link
    assert.equal(row2.content[0].content[0].content[0].text, 'Bob | Jr')
    assert.equal(row2.content[1].content[0].content[0].marks[0].type, 'link')
    assert.equal(row2.content[1].content[0].content[0].marks[0].attrs.href, 'https://example.com')
  })

  it('pads short rows and truncates extra cells to header column count', () => {
    const md = [
      '| A | B | C |',
      '| --- | --- | --- |',
      '| only1 |',
      '| 1 | 2 | 3 | 4 |',
    ].join('\n')

    const doc = markdownToDoc(md)
    const table = doc.content[0]
    assert.equal(table.type, 'table')
    assert.equal(table.content[1].content.length, 3)
    assert.equal(table.content[1].content[0].content[0].content[0].text, 'only1')
    assert.equal(table.content[1].content[1].content[0].content, undefined)
    assert.equal(table.content[1].content[2].content[0].content, undefined)

    assert.equal(table.content[2].content.length, 3)
    assert.equal(table.content[2].content[2].content[0].content[0].text, '3')
  })

  it('stops paragraph accumulation when a table starts without a blank line', () => {
    const md = [
      'Intro paragraph',
      '| K | V |',
      '| - | - |',
      '| x | y |',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.equal(doc.content.length, 2)
    assert.equal(doc.content[0].type, 'paragraph')
    assert.equal(doc.content[1].type, 'table')
  })

  it('does not confuse horizontal rules with table delimiter rows', () => {
    const md = [
      'Above',
      '',
      '---',
      '',
      'Below',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.deepEqual(
      doc.content.map(n => n.type),
      ['paragraph', 'horizontalRule', 'paragraph'],
    )
  })

  it('parses tables inside blockquotes and callouts', () => {
    const md = [
      '> [!NOTE] Summary',
      '>',
      '> | Feature | Status |',
      '> | --- | --- |',
      '> | Table | Done |',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.equal(doc.content.length, 1)
    assert.equal(doc.content[0].type, 'callout')
    const table = doc.content[0].content.find(n => n.type === 'table')
    assert.ok(table, 'expected table inside callout')
    assert.equal(table.content.length, 2)
  })

  it('hasMarkdownTable ignores fenced code blocks and non-tables', () => {
    assert.equal(hasMarkdownTable('just text\n---\nmore'), false)
    assert.equal(hasMarkdownTable('```\n| a | b |\n| --- | --- |\n| 1 | 2 |\n```'), false)
    assert.equal(hasMarkdownTable('~~~\n| a | b |\n| --- | --- |\n~~~'), false)
    assert.equal(hasMarkdownTable('| a | b |\n| --- | --- |\n| 1 | 2 |'), true)
    assert.equal(hasMarkdownTable('a | b\n:--- | ---:'), true)
  })
})

describe('Table export, plain-text extraction & FTS search (lib/content.js)', () => {
  it('round-trips tables with alignments, pipe escaping, and multi-paragraph cells', () => {
    const doc = {
      type: 'doc',
      content: [
        {
          type: 'table',
          content: [
            {
              type: 'tableRow',
              content: [
                { type: 'tableHeader', attrs: { align: 'left' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Col A' }] }] },
                { type: 'tableHeader', attrs: { align: 'center' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Col B' }] }] },
                { type: 'tableHeader', attrs: { align: 'right' }, content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Col C' }] }] },
              ],
            },
            {
              type: 'tableRow',
              content: [
                { type: 'tableCell', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'a | b' }] }] },
                {
                  type: 'tableCell',
                  content: [
                    { type: 'paragraph', content: [{ type: 'text', text: 'Line 1' }] },
                    { type: 'paragraph', content: [{ type: 'text', text: 'Line 2' }] },
                  ],
                },
                { type: 'tableCell', content: [{ type: 'paragraph', content: [{ type: 'text', text: '42' }] }] },
              ],
            },
          ],
        },
      ],
    }

    const md = docToMarkdown(doc)
    assert.equal(
      md.trim(),
      [
        '| Col A | Col B | Col C |',
        '| :--- | :---: | ---: |',
        '| a \\| b | Line 1<br>Line 2 | 42 |',
      ].join('\n'),
    )

    const reparsed = markdownToDoc(md)
    assert.equal(reparsed.content[0].type, 'table')
    assert.equal(reparsed.content[0].content[0].content[0].attrs.align, 'left')
    assert.equal(reparsed.content[0].content[0].content[1].attrs.align, 'center')
    assert.equal(reparsed.content[0].content[0].content[2].attrs.align, 'right')
    assert.equal(reparsed.content[0].content[1].content[0].content[0].content[0].text, 'a | b')
  })

  it('extracts plain text cleanly and indexes table cells for FTS5/CJK search', () => {
    const space = store.createSpace({ name: 'Table Space', icon: '⊞' })
    const doc = markdownToDoc([
      '| 项目 | 负责人 | 状态 |',
      '| --- | --- | --- |',
      '| QuantumEngine | 张三 | 进行中 |',
    ].join('\n'))

    const plain = extractPlainText(doc)
    assert.ok(plain.includes('项目 | 负责人 | 状态'))
    assert.ok(plain.includes('QuantumEngine | 张三 | 进行中'))

    const page = store.createPage({
      spaceId: space.id,
      title: 'Roadmap Table',
      contentJson: doc,
    })

    const enHits = store.search('QuantumEngine', { spaceId: space.id })
    assert.ok(enHits.some(h => h.id === page.id))
    const zhHits = store.search('张三', { spaceId: space.id })
    assert.ok(zhHits.some(h => h.id === page.id))
  })

  it('preserves GFM tables across export/import folder and ZIP round-trips', () => {
    const space = store.createSpace({ name: 'Roundtrip Space', icon: '📦' })
    const md = [
      '| Name | Value |',
      '| :--- | ---: |',
      '| Alpha | 10 |',
      '| Beta | 20 |',
    ].join('\n')

    const page = store.createPage({
      spaceId: space.id,
      title: 'Metrics',
      contentJson: markdownToDoc(md),
    })

    const exportDir = path.join(tmpRoot, 'export-folder')
    const folderRes = exportToFolder(store, {
      scope: 'page',
      pageId: page.id,
      targetDir: exportDir,
      format: 'folder',
      includeAssets: false,
    })
    assert.equal(folderRes.ok, true)

    const targetSpace = store.createSpace({ name: 'Imported Space', icon: '📥' })
    const impFolderRes = importMarkdownFolder(store, {
      spaceId: targetSpace.id,
      sourcePath: folderRes.value.outputPath,
    })
    assert.equal(impFolderRes.ok, true)
    assert.equal(impFolderRes.value.importedPages, 1)

    const importedPages = store.listPagesMeta({ spaceId: targetSpace.id })
    const importedPage = store.getPageRaw(importedPages[0].id)
    const importedTable = importedPage.contentJson.content.find(n => n.type === 'table')
    assert.ok(importedTable, 'expected imported page from folder to retain table node')
    assert.equal(importedTable.content.length, 3)

    const zipDir = path.join(tmpRoot, 'export-zip')
    const zipRes = exportToFolder(store, {
      scope: 'page',
      pageId: page.id,
      targetDir: zipDir,
      format: 'zip',
      includeAssets: false,
    })
    assert.equal(zipRes.ok, true)

    const zipSpace = store.createSpace({ name: 'ZIP Imported', icon: '🗜️' })
    const zipBytes = readFileSync(zipRes.value.outputPath)
    const impZipRes = importMarkdownBuffer(store, {
      spaceId: zipSpace.id,
      filename: 'Metrics.zip',
      buffer: zipBytes,
    })
    assert.equal(impZipRes.ok, true)
    const zipPages = store.listPagesMeta({ spaceId: zipSpace.id })
    const zipPage = store.getPageRaw(zipPages[0].id)
    const zipTable = zipPage.contentJson.content.find(n => n.type === 'table')
    assert.ok(zipTable, 'expected imported page from ZIP to retain table node')
    assert.equal(zipTable.content.length, 3)
  })
})
