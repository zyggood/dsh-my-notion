import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { docToMarkdown, extractPageLinks, extractPlainText } from '../lib/content.js'
import { importMarkdownFolder } from '../lib/import-markdown.js'
import { looksLikeMarkdown, markdownToDoc } from '../shared/markdown-doc.js'
import { renderMermaidSvg } from '../shared/mermaid-render.js'
import { createNotionStore } from '../lib/store.js'

let tmpRoot
let store

beforeEach(() => {
  tmpRoot = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-mdfull-'))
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

describe('Export/import symmetry & rich inline syntax', () => {
  it('round-trips <details><summary> as toggle blocks (closed & open)', () => {
    const md = [
      '<details>',
      '<summary>FAQ</summary>',
      '',
      'Answer inside toggle.',
      '',
      '</details>',
      '',
      '<details open>',
      '<summary>Open Section</summary>',
      '',
      '- item 1',
      '- item 2',
      '',
      '</details>',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.equal(doc.content.length, 2)
    assert.equal(doc.content[0].type, 'toggle')
    assert.equal(doc.content[0].attrs.title, 'FAQ')
    assert.equal(doc.content[0].attrs.open, false)
    assert.equal(doc.content[1].type, 'toggle')
    assert.equal(doc.content[1].attrs.title, 'Open Section')
    assert.equal(doc.content[1].attrs.open, true)
    assert.equal(doc.content[1].content[0].type, 'bulletList')

    const exported = docToMarkdown(doc)
    assert.ok(exported.includes('<details>\n<summary>FAQ</summary>'))
    assert.ok(exported.includes('Answer inside toggle.'))
  })

  it('round-trips <u>, <mark>, ==highlight==, <br>, <sup>, and <sub>', () => {
    const md = '<u>under</u> and ==glow== and <mark>hi</mark> and H<sub>2</sub>O and x<sup>2</sup><br>next'
    const doc = markdownToDoc(md)
    const para = doc.content[0]
    assert.equal(para.type, 'paragraph')

    const hasMark = (text, markType) => para.content.some(
      n => n.type === 'text' && n.text === text && (n.marks ?? []).some(m => m.type === markType),
    )
    assert.ok(hasMark('under', 'underline'))
    assert.ok(hasMark('glow', 'highlight'))
    assert.ok(hasMark('hi', 'highlight'))
    assert.ok(hasMark('2', 'subscript'))
    assert.ok(hasMark('2', 'superscript'))
    assert.ok(para.content.some(n => n.type === 'hardBreak'))

    const exported = docToMarkdown(doc)
    assert.ok(exported.includes('<u>under</u>'))
    assert.ok(exported.includes('==glow=='))
    assert.ok(exported.includes('<sub>2</sub>'))
    assert.ok(exported.includes('<sup>2</sup>'))
  })

  it('supports __bold__, ***bold italic***, word-safe _italic_, and autolinks', () => {
    const md = '__bold__ ***both*** foo_bar_baz _em_ <https://example.com> https://dsh.dev.'
    const doc = markdownToDoc(md)
    const nodes = doc.content[0].content

    const boldNode = nodes.find(n => n.text === 'bold')
    assert.ok(boldNode.marks.some(m => m.type === 'bold'))

    const bothNode = nodes.find(n => n.text === 'both')
    assert.ok(bothNode.marks.some(m => m.type === 'bold'))
    assert.ok(bothNode.marks.some(m => m.type === 'italic'))

    // Word-internal underscores stay plain text
    assert.ok(nodes.some(n => n.type === 'text' && n.text.includes('foo_bar_baz') && !n.marks))

    const emNode = nodes.find(n => n.text === 'em')
    assert.ok(emNode.marks.some(m => m.type === 'italic'))

    const links = nodes.filter(n => (n.marks ?? []).some(m => m.type === 'link'))
    assert.equal(links.length, 2)
    assert.equal(links[0].marks[0].attrs.href, 'https://example.com')
    assert.equal(links[1].marks[0].attrs.href, 'https://dsh.dev')
    assert.equal(links[1].text, 'https://dsh.dev')
  })
})

describe('CommonMark/GFM block & edge extensions', () => {
  it('parses hard line breaks, Setext headings, and 4-space indented code blocks', () => {
    const md = [
      'Title One',
      '===',
      '',
      'Title Two',
      '---',
      '',
      'line1  ',
      'line2\\',
      'line3',
      '',
      '    const x = 1',
      '    console.log(x)',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.equal(doc.content[0].type, 'heading')
    assert.equal(doc.content[0].attrs.level, 1)
    assert.equal(doc.content[1].type, 'heading')
    assert.equal(doc.content[1].attrs.level, 2)
    assert.equal(doc.content[2].type, 'paragraph')
    assert.equal(doc.content[2].content.filter(n => n.type === 'hardBreak').length, 2)
    assert.equal(doc.content[3].type, 'codeBlock')
    assert.equal(doc.content[3].content[0].text, 'const x = 1\nconsole.log(x)')
  })

  it('parses reference-style links and GFM footnotes', () => {
    const md = [
      'Check [Guide][g] and [Docs][], plus note[^1].',
      '',
      '[g]: https://guide.example.com "Guide"',
      '[docs]: https://docs.example.com',
      '[^1]: Footnote explanation text.',
    ].join('\n')

    const doc = markdownToDoc(md)
    const para = doc.content[0]
    const guide = para.content.find(n => n.text === 'Guide')
    const docs = para.content.find(n => n.text === 'Docs')
    const fnRef = para.content.find(n => n.text === '[1]')
    assert.equal(guide.marks[0].attrs.href, 'https://guide.example.com')
    assert.equal(docs.marks[0].attrs.href, 'https://docs.example.com')
    assert.ok(fnRef.marks.some(m => m.type === 'superscript'))

    // Footnote list appended after horizontal rule
    assert.equal(doc.content[1].type, 'horizontalRule')
    assert.equal(doc.content[2].type, 'orderedList')
    assert.equal(doc.content[2].content[0].content[0].content[0].text, 'Footnote explanation text.')
  })

  it('splits inline images out of paragraphs into block image nodes', () => {
    const doc = markdownToDoc('Before ![pic](https://example.com/a.png) after')
    assert.deepEqual(
      doc.content.map(n => n.type),
      ['paragraph', 'image', 'paragraph'],
    )
    assert.equal(doc.content[1].attrs.src, 'https://example.com/a.png')
  })
})

describe('LaTeX Math, Wiki-links & looksLikeMarkdown', () => {
  it('parses inline & block math, preserves currency text, exports & indexes formulas', () => {
    const md = [
      'Inline $E=mc^2$ and cost $100 and $200.',
      '',
      '$$',
      '\\int_0^1 x^2 dx = \\frac{1}{3}',
      '$$',
    ].join('\n')

    const doc = markdownToDoc(md)
    const inlineMath = doc.content[0].content.filter(n => n.type === 'inlineMath')
    assert.equal(inlineMath.length, 1)
    assert.equal(inlineMath[0].attrs.latex, 'E=mc^2')

    const mathBlock = doc.content[1]
    assert.equal(mathBlock.type, 'mathBlock')
    assert.equal(mathBlock.attrs.latex, '\\int_0^1 x^2 dx = \\frac{1}{3}')

    const plain = extractPlainText(doc)
    assert.ok(plain.includes('E=mc^2'))
    assert.ok(plain.includes('\\int_0^1'))

    const exported = docToMarkdown(doc)
    assert.ok(exported.includes('$E=mc^2$'))
    assert.ok(exported.includes('$$\n\\int_0^1 x^2 dx = \\frac{1}{3}\n$$'))
  })

  it('resolves cross-page [[Wiki Links]] during batch folder import', () => {
    const dir = path.join(tmpRoot, 'wiki')
    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, 'Alpha.md'), '# Alpha\n\nSee [[Beta]] for details.\n', 'utf8')
    writeFileSync(path.join(dir, 'Beta.md'), '# Beta\n\nBack to [[Alpha]].\n', 'utf8')

    const space = store.createSpace({ name: 'Wiki Space', icon: '📚' })
    const res = importMarkdownFolder(store, { spaceId: space.id, sourcePath: dir })
    assert.equal(res.ok, true)
    assert.equal(res.value.importedPages, 2)

    const metas = store.listPagesMeta({ spaceId: space.id })
    const alpha = store.getPageRaw(metas.find(m => m.title === 'Alpha').id)
    const beta = store.getPageRaw(metas.find(m => m.title === 'Beta').id)

    assert.deepEqual(extractPageLinks(alpha.contentJson), [beta.id])
    assert.deepEqual(extractPageLinks(beta.contentJson), [alpha.id])
  })

  it('looksLikeMarkdown detects Markdown accurately without false positives on plain prose', () => {
    assert.equal(looksLikeMarkdown('Just a normal sentence with no markup.'), false)
    assert.equal(looksLikeMarkdown('Price is $100 today and $200 tomorrow.'), false)
    assert.equal(looksLikeMarkdown('# Heading'), true)
    assert.equal(looksLikeMarkdown('Some **bold** text'), true)
    assert.equal(looksLikeMarkdown('- item 1\n- item 2'), true)
    assert.equal(looksLikeMarkdown('inline `code` here'), true)
    assert.equal(looksLikeMarkdown('Formula $a^2+b^2=c^2$'), true)
    assert.equal(looksLikeMarkdown('| A | B |\n| - | - |\n| 1 | 2 |'), true)
  })
})

describe('Built-in Mermaid SVG renderer (shared/mermaid-render.js)', () => {
  it('renders flowchart TD and LR with escaped XML labels', () => {
    const res = renderMermaidSvg('flowchart LR\n  A[Start <1>] -->|ok| B{Check & Go}\n  B --> C((Done))')
    assert.equal(res.ok, true)
    assert.ok(res.svg.startsWith('<svg'))
    assert.ok(res.svg.includes('Start &lt;1&gt;'))
    assert.ok(res.svg.includes('Check &amp; Go'))
    assert.ok(!res.svg.includes('<script'))
  })

  it('renders sequenceDiagram, stateDiagram-v2, and pie charts', () => {
    const seq = renderMermaidSvg('sequenceDiagram\n  User->>API: Request\n  API-->>User: Response')
    assert.equal(seq.ok, true)
    assert.ok(seq.svg.includes('Request'))

    const st = renderMermaidSvg('stateDiagram-v2\n  [*] --> Idle\n  Idle --> Running : start\n  Running --> [*]')
    assert.equal(st.ok, true)
    assert.ok(st.svg.includes('Running'))

    const pie = renderMermaidSvg('pie title Traffic\n  "Web" : 60\n  "Mobile" : 40')
    assert.equal(pie.ok, true)
    assert.ok(pie.svg.includes('Traffic'))
    assert.ok(pie.svg.includes('60.0%'))
  })

  it('returns structured error for empty or unsupported diagrams', () => {
    assert.equal(renderMermaidSvg('').ok, false)
    assert.equal(renderMermaidSvg('gantt\n  title nope').ok, false)
  })
})
