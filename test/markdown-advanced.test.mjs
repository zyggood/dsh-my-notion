import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { docToMarkdown } from '../lib/content.js'
import { looksLikeMarkdown, markdownToDoc } from '../shared/markdown-doc.js'
import { renderMermaidSvg } from '../shared/mermaid-render.js'

describe('Advanced Markdown features (8 items)', () => {
  it('1. parses loose lists with multi-paragraph and fenced code block inside list items', () => {
    const md = [
      '1. Step one',
      '',
      '   Second paragraph inside step one.',
      '',
      '   ```bash',
      '   npm install',
      '   ```',
      '',
      '2. Step two',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.equal(doc.content.length, 1)
    assert.equal(doc.content[0].type, 'orderedList')
    assert.equal(doc.content[0].content.length, 2)

    const firstItem = doc.content[0].content[0]
    assert.deepEqual(
      firstItem.content.map(n => n.type),
      ['paragraph', 'paragraph', 'codeBlock'],
    )
    assert.equal(firstItem.content[2].attrs.language, 'bash')
    assert.equal(firstItem.content[2].content[0].text, 'npm install')
  })

  it('2. preserves outer href on linked images / badges round-trip', () => {
    const md = '[![Build Badge](https://example.com/badge.svg)](https://github.com/zyggood/dsh-my-notion)'
    const doc = markdownToDoc(md)
    assert.equal(doc.content.length, 1)
    assert.equal(doc.content[0].type, 'image')
    assert.equal(doc.content[0].attrs.src, 'https://example.com/badge.svg')
    assert.equal(doc.content[0].attrs.alt, 'Build Badge')
    assert.equal(doc.content[0].attrs.href, 'https://github.com/zyggood/dsh-my-notion')

    const exported = docToMarkdown(doc).trim()
    assert.equal(exported, md)
  })

  it('3. decodes HTML entities and round-trips <kbd> tags (without decoding code spans)', () => {
    const md = 'A &amp; B &lt; C &copy; 2026 &#x1F600; press <kbd>Ctrl</kbd> + <kbd>K</kbd> and keep `&amp;`'
    const doc = markdownToDoc(md)
    const nodes = doc.content[0].content
    const fullText = nodes.map(n => n.text ?? '').join('')
    assert.ok(fullText.includes('A & B < C © 2026 😀'))
    assert.ok(nodes.some(n => n.text === 'Ctrl' && (n.marks ?? []).some(m => m.type === 'kbd')))
    assert.ok(nodes.some(n => n.text === '&amp;' && (n.marks ?? []).some(m => m.type === 'code')))

    const exported = docToMarkdown(doc)
    assert.ok(exported.includes('<kbd>Ctrl</kbd>'))
    assert.ok(exported.includes('<kbd>K</kbd>'))
    assert.equal(looksLikeMarkdown('Press <kbd>Enter</kbd>'), true)
  })

  it('4. converts Emoji shortcodes to Unicode emojis', () => {
    const doc = markdownToDoc('Shipped :rocket: congrats :tada: watch out :warning: :unknown_code:')
    const text = doc.content[0].content.map(n => n.text ?? '').join('')
    assert.ok(text.includes('🚀'))
    assert.ok(text.includes('🎉'))
    assert.ok(text.includes('⚠️'))
    assert.ok(text.includes(':unknown_code:'))
  })

  it('5. parses and exports [TOC] table of contents blocks', () => {
    const doc = markdownToDoc('[TOC]\n\n# Heading 1')
    assert.deepEqual(doc.content.map(n => n.type), ['tableOfContents', 'heading'])
    const exported = docToMarkdown(doc)
    assert.ok(exported.startsWith('[TOC]\n\n# Heading 1'))
    assert.equal(looksLikeMarkdown('[TOC]'), true)
  })

  it('6. parses and exports definition lists', () => {
    const md = [
      'FTS5',
      ': SQLite full-text search engine.',
      '',
      'KaTeX',
      ': Fast math typesetting.',
    ].join('\n')

    const doc = markdownToDoc(md)
    assert.equal(doc.content.length, 1)
    assert.equal(doc.content[0].type, 'definitionList')
    assert.deepEqual(
      doc.content[0].content.map(n => n.type),
      ['definitionTerm', 'definitionDescription', 'definitionTerm', 'definitionDescription'],
    )
    const exported = docToMarkdown(doc).trim()
    assert.equal(exported, md)
  })

  it('8. renders Mermaid subgraph, classDiagram, erDiagram, gantt, and mindmap to SVG', () => {
    const sg = renderMermaidSvg([
      'flowchart LR',
      '  subgraph Client[Frontend]',
      '    A[Editor] --> B[Parser]',
      '  end',
      '  subgraph Host[Backend]',
      '    C[SQLite]',
      '  end',
      '  B --> C',
    ].join('\n'))
    assert.equal(sg.ok, true)
    assert.ok(sg.svg.includes('Frontend'))
    assert.ok(sg.svg.includes('Backend'))

    const cls = renderMermaidSvg([
      'classDiagram',
      '  class Page {',
      '    +string id',
      '    +save()',
      '  }',
      '  class Space {',
      '    +string name',
      '  }',
      '  Space "1" --> "*" Page',
    ].join('\n'))
    assert.equal(cls.ok, true)
    assert.ok(cls.svg.includes('+string id'))

    const er = renderMermaidSvg([
      'erDiagram',
      '  SPACE ||--o{ PAGE : contains',
      '  PAGE ||--o{ PAGE_LINK : references',
    ].join('\n'))
    assert.equal(er.ok, true)
    assert.ok(er.svg.includes('contains'))

    const gantt = renderMermaidSvg([
      'gantt',
      '  title Release Plan',
      '  section Core',
      '  Tables :done, 2026-12-28, 1d',
      '  Polish :active, 2026-12-29, 2d',
    ].join('\n'))
    assert.equal(gantt.ok, true)
    assert.ok(gantt.svg.includes('Release Plan'))
    assert.ok(gantt.svg.includes('Polish'))

    const mm = renderMermaidSvg([
      'mindmap',
      '  root((My Notion))',
      '    Editor',
      '      Tables',
      '      Math',
      '    Database',
      '      Board',
    ].join('\n'))
    assert.equal(mm.ok, true)
    assert.ok(mm.svg.includes('My Notion'))
    assert.ok(mm.svg.includes('Tables'))
  })
})
