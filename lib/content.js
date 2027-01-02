/**
 * Pure TipTap JSON document helpers: plain-text extraction, inline page-link
 * extraction, and clean Markdown serialization.
 *
 * Framework-agnostic so both Host services and tests can call it directly.
 *
 * @module dsh-my-notion/lib/content
 */

/**
 * Safely parse a TipTap JSON document (object or JSON string).
 * @param {unknown} input
 * @returns {Record<string, any> | null}
 */
export function parseDoc(input) {
  if (input && typeof input === 'object' && !Array.isArray(input)) {
    return input
  }
  if (typeof input === 'string' && input.trim() !== '') {
    try {
      const parsed = JSON.parse(input)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed
      }
    } catch {
      return null
    }
  }
  return null
}

/**
 * Default empty TipTap document.
 * @returns {Record<string, any>}
 */
export function emptyDoc() {
  return { type: 'doc', content: [{ type: 'paragraph' }] }
}

const BLOCK_TYPES = new Set([
  'paragraph',
  'heading',
  'codeBlock',
  'blockquote',
  'bulletList',
  'orderedList',
  'listItem',
  'taskList',
  'taskItem',
  'callout',
  'toggle',
  'columns',
  'column',
  'table',
  'tableRow',
  'mathBlock',
  'tableOfContents',
  'definitionList',
  'definitionTerm',
  'definitionDescription',
  'horizontalRule',
  'databaseEmbed',
  'doc',
])

/**
 * Extract readable plain text from a TipTap JSON document for FTS indexing and
 * CJK substring search.
 *
 * @param {unknown} docJson - TipTap JSON object or serialized JSON string.
 * @returns {string}
 */
export function extractPlainText(docJson) {
  const doc = parseDoc(docJson)
  if (!doc) return ''
  const parts = []

  const walk = (node) => {
    if (!node || typeof node !== 'object') return
    if (node.type === 'text' && typeof node.text === 'string') {
      parts.push(node.text)
      return
    }
    if (node.type === 'hardBreak') {
      parts.push('\n')
      return
    }
    if (node.type === 'pageLink') {
      const label = typeof node.attrs?.title === 'string' ? node.attrs.title : ''
      if (label) parts.push(label)
      return
    }
    if (node.type === 'inlineMath') {
      const latex = typeof node.attrs?.latex === 'string' ? node.attrs.latex.trim() : ''
      if (latex) parts.push(latex)
      return
    }
    if (node.type === 'mathBlock') {
      const latex = typeof node.attrs?.latex === 'string' ? node.attrs.latex.trim() : ''
      if (latex) {
        parts.push(latex)
        parts.push('\n')
      }
      return
    }
    if (node.type === 'toggle' && typeof node.attrs?.title === 'string' && node.attrs.title) {
      parts.push(node.attrs.title)
      parts.push('\n')
    }
    if (node.type === 'image' && typeof node.attrs?.alt === 'string' && node.attrs.alt) {
      parts.push(node.attrs.alt)
    }
    if (node.type === 'databaseEmbed') {
      const title = typeof node.attrs?.title === 'string' ? node.attrs.title.trim() : ''
      if (title) {
        parts.push(title)
        parts.push('\n')
      }
      return
    }
    if (node.type === 'tableRow' && Array.isArray(node.content)) {
      const cellTexts = node.content.map((cell) => {
        const cellParts = []
        const walkCell = (n) => {
          if (!n || typeof n !== 'object') return
          if (n.type === 'text' && typeof n.text === 'string') {
            cellParts.push(n.text)
            return
          }
          if (n.type === 'hardBreak') {
            cellParts.push(' ')
            return
          }
          if (n.type === 'pageLink') {
            const label = typeof n.attrs?.title === 'string' ? n.attrs.title : ''
            if (label) cellParts.push(label)
            return
          }
          if (n.type === 'image' && typeof n.attrs?.alt === 'string' && n.attrs.alt) {
            cellParts.push(n.attrs.alt)
            return
          }
          if (Array.isArray(n.content)) {
            for (const c of n.content) walkCell(c)
          }
          if (n.type === 'paragraph' || n.type === 'heading') {
            cellParts.push(' ')
          }
        }
        walkCell(cell)
        return cellParts.join('').replace(/\s+/g, ' ').trim()
      }).filter(Boolean)
      if (cellTexts.length > 0) {
        parts.push(cellTexts.join(' | '))
      }
      parts.push('\n')
      return
    }
    if (Array.isArray(node.content)) {
      for (const child of node.content) {
        walk(child)
      }
    }
    if (BLOCK_TYPES.has(node.type)) {
      parts.push('\n')
    }
  }

  walk(doc)
  return parts
    .join('')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * Extract unique target page IDs from inline `pageLink` nodes (`[[...]]`).
 *
 * @param {unknown} docJson - TipTap JSON object or serialized JSON string.
 * @returns {string[]}
 */
export function extractPageLinks(docJson) {
  const doc = parseDoc(docJson)
  if (!doc) return []
  const seen = new Set()

  const walk = (node) => {
    if (!node || typeof node !== 'object') return
    if (node.type === 'pageLink') {
      const id = typeof node.attrs?.pageId === 'string' ? node.attrs.pageId.trim() : ''
      if (id) seen.add(id)
      return
    }
    if (Array.isArray(node.content)) {
      for (const child of node.content) {
        walk(child)
      }
    }
  }

  walk(doc)
  return [...seen]
}

/**
 * Extract the URL (`attrs.src`) of the first `image` node in a TipTap document.
 * Used by Gallery views configured with `cardCoverSource: 'first_image'`.
 *
 * @param {unknown} docJson - TipTap JSON object or serialized JSON string.
 * @returns {string | null}
 */
export function extractFirstImageUrl(docJson) {
  const doc = parseDoc(docJson)
  if (!doc) return null

  const walk = (node) => {
    if (!node || typeof node !== 'object') return null
    if (node.type === 'image') {
      const src = typeof node.attrs?.src === 'string' ? node.attrs.src.trim() : ''
      if (src) return src
    }
    if (Array.isArray(node.content)) {
      for (const child of node.content) {
        const found = walk(child)
        if (found) return found
      }
    }
    return null
  }

  return walk(doc)
}

/**
 * Serialize inline children of a TipTap node to Markdown.
 * @param {any[] | undefined} nodes
 * @param {{ rewriteImageSrc?: (src: string) => string }} [options]
 * @returns {string}
 */
function renderInline(nodes, options = {}) {
  if (!Array.isArray(nodes)) return ''
  const rewriteSrc = typeof options?.rewriteImageSrc === 'function' ? options.rewriteImageSrc : null
  return nodes.map((node) => {
    if (!node || typeof node !== 'object') return ''
    if (node.type === 'hardBreak') return '  \n'
    if (node.type === 'inlineMath') {
      const latex = typeof node.attrs?.latex === 'string' ? node.attrs.latex : ''
      return `$${latex}$`
    }
    if (node.type === 'pageLink') {
      const label = typeof node.attrs?.title === 'string' && node.attrs.title.trim() !== ''
        ? node.attrs.title.trim()
        : (typeof node.attrs?.pageId === 'string' ? node.attrs.pageId : 'Untitled')
      return `[[${label}]]`
    }
    if (node.type === 'fileAttachment') {
      const name = typeof node.attrs?.name === 'string' && node.attrs.name.trim() !== ''
        ? node.attrs.name.trim()
        : 'file'
      const rawUrl = typeof node.attrs?.url === 'string' ? node.attrs.url : ''
      const url = rewriteSrc && rawUrl ? rewriteSrc(rawUrl) : rawUrl
      return `[${name}](${url})`
    }
    if (node.type === 'image') {
      const obsidianEmbed = typeof node.attrs?.obsidianEmbed === 'string' ? node.attrs.obsidianEmbed.trim() : ''
      if (obsidianEmbed) return obsidianEmbed
      const alt = typeof node.attrs?.alt === 'string' ? node.attrs.alt : ''
      const rawSrc = typeof node.attrs?.src === 'string' ? node.attrs.src : ''
      const src = rewriteSrc && rawSrc ? rewriteSrc(rawSrc) : rawSrc
      const href = typeof node.attrs?.href === 'string' ? node.attrs.href.trim() : ''
      return href ? `[![${alt}](${src})](${href})` : `![${alt}](${src})`
    }
    if (node.type !== 'text' || typeof node.text !== 'string') {
      return Array.isArray(node.content) ? renderInline(node.content, options) : ''
    }
    let out = node.text
    const marks = Array.isArray(node.marks) ? node.marks : []
    // Apply code first so other marks don't wrap inside backticks awkwardly.
    const hasCode = marks.some(m => m?.type === 'code')
    if (hasCode) {
      out = `\`${out.replace(/`/g, '\\`')}\``
    }
    for (const mark of marks) {
      if (!mark || mark.type === 'code') continue
      if (mark.type === 'bold') out = `**${out}**`
      else if (mark.type === 'italic') out = `*${out}*`
      else if (mark.type === 'strike') out = `~~${out}~~`
      else if (mark.type === 'underline') out = `<u>${out}</u>`
      else if (mark.type === 'highlight') out = `==${out}==`
      else if (mark.type === 'superscript') out = `<sup>${out}</sup>`
      else if (mark.type === 'subscript') out = `<sub>${out}</sub>`
      else if (mark.type === 'kbd') out = `<kbd>${out}</kbd>`
      else if (mark.type === 'link' && typeof mark.attrs?.href === 'string' && mark.attrs.href) {
        out = `[${out}](${mark.attrs.href})`
      }
    }
    return out
  }).join('')
}

/**
 * Prefix every line of a multi-line string.
 * @param {string} text
 * @param {string} prefix
 * @returns {string}
 */
function prefixLines(text, prefix) {
  return text.split('\n').map(line => (line === '' ? prefix.trimEnd() : `${prefix}${line}`)).join('\n')
}

function escapeTablePipes(text) {
  return String(text ?? '').replace(/(?<!\\)\|/g, '\\|')
}

function renderTableCell(cell, options = {}) {
  const blocks = Array.isArray(cell?.content) ? cell.content : []
  const segments = []
  for (const block of blocks) {
    if (!block || typeof block !== 'object') continue
    if (block.type === 'paragraph' || block.type === 'heading') {
      segments.push(renderInline(block.content, options))
    } else {
      const rendered = renderBlocks([block], '', options).trim()
      if (rendered) segments.push(rendered)
    }
  }
  const joined = segments.join('<br>').replace(/\r?\n/g, '<br>').trim()
  return escapeTablePipes(joined)
}

function tableAlignDelimiter(align) {
  if (align === 'left') return ':---'
  if (align === 'center') return ':---:'
  if (align === 'right') return '---:'
  return '---'
}

/**
 * Serialize a list of block nodes to Markdown.
 * @param {any[] | undefined} nodes
 * @param {string} indent
 * @param {{ rewriteImageSrc?: (src: string) => string }} [options]
 * @returns {string}
 */
function renderBlocks(nodes, indent = '', options = {}) {
  if (!Array.isArray(nodes)) return ''
  const rewriteSrc = typeof options?.rewriteImageSrc === 'function' ? options.rewriteImageSrc : null
  const out = []

  for (const node of nodes) {
    if (!node || typeof node !== 'object') continue
    switch (node.type) {
      case 'paragraph': {
        const line = renderInline(node.content, options)
        out.push(line ? `${indent}${line}` : '')
        break
      }
      case 'heading': {
        const level = Math.min(6, Math.max(1, Number(node.attrs?.level) || 1))
        out.push(`${indent}${'#'.repeat(level)} ${renderInline(node.content, options)}`)
        break
      }
      case 'horizontalRule': {
        out.push(`${indent}---`)
        break
      }
      case 'mathBlock': {
        const latex = typeof node.attrs?.latex === 'string' ? node.attrs.latex.trim() : ''
        out.push(`${indent}$$\n${latex}\n${indent}$$`)
        break
      }
      case 'codeBlock': {
        const lang = typeof node.attrs?.language === 'string' ? node.attrs.language : ''
        const code = Array.isArray(node.content)
          ? node.content.map(c => (typeof c?.text === 'string' ? c.text : '')).join('')
          : ''
        out.push(`${indent}\`\`\`${lang}\n${code}\n${indent}\`\`\``)
        break
      }
      case 'blockquote': {
        const inner = renderBlocks(node.content, '', options)
        out.push(prefixLines(inner, `${indent}> `))
        break
      }
      case 'callout': {
        const emoji = typeof node.attrs?.emoji === 'string' && node.attrs.emoji ? `${node.attrs.emoji} ` : ''
        const inner = renderBlocks(node.content, '', options).trim()
        const body = inner ? `${emoji}${inner}` : emoji.trim()
        out.push(prefixLines(body, `${indent}> `))
        break
      }
      case 'toggle': {
        const summary = typeof node.attrs?.title === 'string' && node.attrs.title.trim() !== ''
          ? node.attrs.title.trim()
          : 'Toggle'
        const inner = renderBlocks(node.content, '', options).trim()
        out.push(`${indent}<details>\n${indent}<summary>${summary}</summary>\n\n${inner}\n\n${indent}</details>`)
        break
      }
      case 'bulletList': {
        const items = (node.content ?? []).map((item) => {
          const blocks = Array.isArray(item?.content) ? item.content : []
          const rendered = renderListItem(blocks, indent, '- ', options)
          return rendered
        })
        out.push(items.join('\n'))
        break
      }
      case 'orderedList': {
        const start = Number(node.attrs?.start) || 1
        const items = (node.content ?? []).map((item, idx) => {
          const blocks = Array.isArray(item?.content) ? item.content : []
          return renderListItem(blocks, indent, `${start + idx}. `, options)
        })
        out.push(items.join('\n'))
        break
      }
      case 'taskList': {
        const items = (node.content ?? []).map((item) => {
          const checked = item?.attrs?.checked === true ? 'x' : ' '
          const blocks = Array.isArray(item?.content) ? item.content : []
          return renderListItem(blocks, indent, `- [${checked}] `, options)
        })
        out.push(items.join('\n'))
        break
      }
      case 'image': {
        const obsidianEmbed = typeof node.attrs?.obsidianEmbed === 'string' ? node.attrs.obsidianEmbed.trim() : ''
        if (obsidianEmbed) {
          out.push(`${indent}${obsidianEmbed}`)
          break
        }
        const alt = typeof node.attrs?.alt === 'string' ? node.attrs.alt : ''
        const rawSrc = typeof node.attrs?.src === 'string' ? node.attrs.src : ''
        const src = rewriteSrc && rawSrc ? rewriteSrc(rawSrc) : rawSrc
        const href = typeof node.attrs?.href === 'string' ? node.attrs.href.trim() : ''
        out.push(`${indent}${href ? `[![${alt}](${src})](${href})` : `![${alt}](${src})`}`)
        break
      }
      case 'fileAttachment': {
        const name = typeof node.attrs?.name === 'string' && node.attrs.name.trim() !== ''
          ? node.attrs.name.trim()
          : 'file'
        const rawUrl = typeof node.attrs?.url === 'string' ? node.attrs.url : ''
        const url = rewriteSrc && rawUrl ? rewriteSrc(rawUrl) : rawUrl
        out.push(`${indent}[${name}](${url})`)
        break
      }
      case 'tableOfContents': {
        out.push(`${indent}[TOC]`)
        break
      }
      case 'definitionList': {
        const items = Array.isArray(node.content) ? node.content : []
        const groups = []
        let cur = []
        for (const child of items) {
          if (child?.type === 'definitionTerm') {
            if (cur.length > 0) groups.push(cur.join('\n'))
            cur = [`${indent}${renderInline(child.content, options)}`]
          } else if (child?.type === 'definitionDescription') {
            const inner = renderBlocks(child.content, '', options).trim()
            cur.push(`${indent}: ${inner}`)
          }
        }
        if (cur.length > 0) groups.push(cur.join('\n'))
        if (groups.length > 0) out.push(groups.join('\n\n'))
        break
      }
      case 'databaseEmbed': {
        const title = typeof node.attrs?.title === 'string' && node.attrs.title.trim() !== ''
          ? node.attrs.title.trim()
          : 'Database'
        out.push(`${indent}> 🗃️ ${title}`)
        break
      }
      case 'columns': {
        const cols = (node.content ?? [])
          .filter(c => c?.type === 'column')
          .map(c => renderBlocks(c.content, indent, options).trim())
          .filter(Boolean)
        out.push(cols.join(`\n\n${indent}<!-- column -->\n\n`))
        break
      }
      case 'column': {
        out.push(renderBlocks(node.content, indent, options))
        break
      }
      case 'table': {
        const rows = (node.content ?? []).filter(r => r?.type === 'tableRow')
        if (rows.length === 0) break
        const colCount = Math.max(1, ...rows.map(r => (Array.isArray(r.content) ? r.content.length : 0)))
        const headerCells = Array.isArray(rows[0].content) ? rows[0].content : []
        const formatRow = (rowCells) => {
          const padded = []
          for (let colIdx = 0; colIdx < colCount; colIdx += 1) {
            padded.push(colIdx < rowCells.length ? renderTableCell(rowCells[colIdx], options) : '')
          }
          return `| ${padded.join(' | ')} |`
        }
        const delimiter = []
        for (let colIdx = 0; colIdx < colCount; colIdx += 1) {
          delimiter.push(tableAlignDelimiter(headerCells[colIdx]?.attrs?.align))
        }
        const lines = [
          formatRow(headerCells),
          `| ${delimiter.join(' | ')} |`,
          ...rows.slice(1).map(r => formatRow(Array.isArray(r.content) ? r.content : [])),
        ]
        out.push(indent ? prefixLines(lines.join('\n'), indent) : lines.join('\n'))
        break
      }
      default: {
        if (Array.isArray(node.content)) {
          const nested = renderBlocks(node.content, indent, options)
          if (nested) out.push(nested)
        }
        break
      }
    }
  }

  return out.filter((segment, i, arr) => !(segment === '' && (i === 0 || i === arr.length - 1))).join('\n\n')
}

/**
 * Render one list item (bullet, ordered, or task) supporting nested lists.
 * @param {any[]} blocks
 * @param {string} indent
 * @param {string} marker
 * @param {{ rewriteImageSrc?: (src: string) => string }} [options]
 * @returns {string}
 */
function renderListItem(blocks, indent, marker, options = {}) {
  if (blocks.length === 0) return `${indent}${marker}`
  const first = blocks[0]
  const firstLine = first?.type === 'paragraph'
    ? renderInline(first.content, options)
    : renderBlocks([first], '', options).trim()
  const rest = blocks.slice(1)
  if (rest.length === 0) return `${indent}${marker}${firstLine}`
  const childIndent = `${indent}  `
  const restRendered = renderBlocks(rest, childIndent, options)
  return restRendered ? `${indent}${marker}${firstLine}\n${restRendered}` : `${indent}${marker}${firstLine}`
}

/**
 * Convert a TipTap JSON document and optional title into clean Markdown.
 *
 * @param {unknown} docJson - TipTap JSON object or serialized JSON string.
 * @param {string} [title] - Optional page title rendered as top H1.
 * @param {{ rewriteImageSrc?: (src: string) => string }} [options] - Optional serialization options.
 * @returns {string}
 */
export function docToMarkdown(docJson, title, options = {}) {
  const doc = parseDoc(docJson)
  const sections = []
  if (typeof title === 'string' && title.trim() !== '') {
    sections.push(`# ${title.trim()}`)
  }
  if (doc && Array.isArray(doc.content)) {
    const body = renderBlocks(doc.content, '', options).trim()
    if (body) sections.push(body)
  }
  return sections.join('\n\n') + (sections.length > 0 ? '\n' : '')
}

/**
 * Build the default welcome document showcasing Notion blocks.
 * @returns {Record<string, any>}
 */
export function welcomeDoc() {
  return {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          { type: 'text', text: 'Your local-first knowledge workspace inside DeepSeek Harness. Type ' },
          { type: 'text', marks: [{ type: 'code' }], text: '/' },
          { type: 'text', text: ' to insert any block, or ' },
          { type: 'text', marks: [{ type: 'code' }], text: '[[' },
          { type: 'text', text: ' to link another page.' },
        ],
      },
      {
        type: 'callout',
        attrs: { emoji: '💡', color: 'blue' },
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', marks: [{ type: 'bold' }], text: 'Private by default: ' },
              { type: 'text', text: 'All spaces, pages, images, and search indices live locally in SQLite (WAL + FTS5) inside your DSH home directory.' },
            ],
          },
        ],
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Quick checklist' }],
      },
      {
        type: 'taskList',
        content: [
          {
            type: 'taskItem',
            attrs: { checked: true },
            content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Install dsh-my-notion with lazy editor loading' }] }],
          },
          {
            type: 'taskItem',
            attrs: { checked: false },
            content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Try Cmd/Ctrl+K to search across all spaces' }] }],
          },
          {
            type: 'taskItem',
            attrs: { checked: false },
            content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Create a second page and link it with [[Page name]]' }] }],
          },
        ],
      },
      {
        type: 'toggle',
        attrs: { title: 'Keyboard & Markdown shortcuts', open: false },
        content: [
          {
            type: 'bulletList',
            content: [
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', marks: [{ type: 'code' }], text: '# / ## / ###' }, { type: 'text', text: ' — Headings' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', marks: [{ type: 'code' }], text: '[] ' }, { type: 'text', text: ' — To-do item' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', marks: [{ type: 'code' }], text: '> ' }, { type: 'text', text: ' — Quote' }] }],
              },
              {
                type: 'listItem',
                content: [{ type: 'paragraph', content: [{ type: 'text', marks: [{ type: 'code' }], text: '---' }, { type: 'text', text: ' — Divider' }] }],
              },
            ],
          },
        ],
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Two-column layout' }],
      },
      {
        type: 'columns',
        attrs: { count: 2 },
        content: [
          {
            type: 'column',
            content: [
              { type: 'heading', attrs: { level: 3 }, content: [{ type: 'text', text: 'Organize' }] },
              { type: 'paragraph', content: [{ type: 'text', text: 'Group pages into Spaces, nest them indefinitely, drag to reorder, and bind any Space to a DSH project workspace.' }] },
            ],
          },
          {
            type: 'column',
            content: [
              { type: 'heading', attrs: { level: 3 }, content: [{ type: 'text', text: 'Connect' }] },
              { type: 'paragraph', content: [{ type: 'text', text: 'Drop images for SHA-256 deduplicated storage, reference notes with inline links, and inspect backlinks at the bottom of every page.' }] },
            ],
          },
        ],
      },
      {
        type: 'codeBlock',
        attrs: { language: 'javascript' },
        content: [
          {
            type: 'text',
            text: '// Export any page to Markdown via the top-right menu\nconsole.log("Welcome to My Notion!")',
          },
        ],
      },
    ],
  }
}
