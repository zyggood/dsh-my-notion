/**
 * Pure, browser-safe Markdown -> TipTap JSON converter and frontmatter parser.
 * Zero Node.js built-ins so both Host modules and the lazy browser editor chunk
 * can share the exact same conversion logic.
 *
 * @module dsh-my-notion/lib/markdown-doc
 */

function unescapeYamlQuoted(value) {
  return value.replace(/\\([nrt"\\])/g, (_, char) => {
    if (char === 'n') return '\n'
    if (char === 'r') return '\r'
    if (char === 't') return '\t'
    return char
  })
}

function parseYamlScalar(rawValue) {
  let value = typeof rawValue === 'string' ? rawValue.trim() : ''
  if (value === '') return ''
  if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
    try {
      return JSON.parse(value)
    } catch {
      return unescapeYamlQuoted(value.slice(1, -1))
    }
  }
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
    return value.slice(1, -1).replace(/''/g, "'")
  }

  const commentIndex = value.search(/\s#/)
  if (commentIndex !== -1) value = value.slice(0, commentIndex).trim()
  if (value === '') return ''
  if (value === '~' || /^null$/i.test(value)) return null
  if (/^true$/i.test(value)) return true
  if (/^false$/i.test(value)) return false
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(value)) {
    const numeric = Number(value)
    if (Number.isFinite(numeric)) return numeric
  }
  return unescapeYamlQuoted(value)
}

/**
 * Parse leading YAML-style frontmatter without evaluating arbitrary YAML.
 *
 * @param {unknown} markdown
 * @returns {{ meta: Record<string, string | number | boolean | null>, body: string }}
 */
export function parseFrontmatter(markdown) {
  let source = typeof markdown === 'string' ? markdown : ''
  if (source.charCodeAt(0) === 0xFEFF) source = source.slice(1)
  const match = /^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/.exec(source)
  if (!match) return { meta: {}, body: source }

  /** @type {Record<string, string | number | boolean | null>} */
  const meta = {}
  for (const line of (match[1] ?? '').split(/\r?\n/)) {
    if (!line.trim() || /^\s*#/.test(line)) continue
    const entry = /^([A-Za-z0-9_.-]+)\s*:\s*(.*)$/.exec(line)
    if (!entry) continue
    meta[entry[1]] = parseYamlScalar(entry[2])
  }
  return { meta, body: source.slice(match[0].length) }
}

function parseLinkTarget(raw) {
  let value = typeof raw === 'string' ? raw.trim() : ''
  if (!value) return { href: '', title: null }

  if (value.startsWith('<')) {
    const end = value.indexOf('>')
    if (end !== -1) {
      return {
        href: value.slice(1, end).trim(),
        title: value.slice(end + 1).trim() || null,
      }
    }
  }

  const titleMatch = /^(\S+?)(?:\s+(?:"([^"]*)"|'([^']*)'|\(([^)]*)\)))?$/.exec(value)
  if (titleMatch) {
    return {
      href: titleMatch[1],
      title: titleMatch[2] ?? titleMatch[3] ?? titleMatch[4] ?? null,
    }
  }
  return { href: value.split(/\s+/)[0], title: null }
}

function mergeTextNodes(nodes) {
  const merged = []
  for (const node of nodes) {
    if (!node || typeof node !== 'object') continue
    const previous = merged[merged.length - 1]
    if (
      node.type === 'text'
      && previous?.type === 'text'
      && JSON.stringify(previous.marks ?? []) === JSON.stringify(node.marks ?? [])
    ) {
      previous.text += node.text
      continue
    }
    merged.push(node)
  }
  return merged
}

function applyMark(nodes, mark) {
  return (nodes ?? []).map((node) => {
    if (!node || typeof node !== 'object' || node.type !== 'text') return node
    const marks = Array.isArray(node.marks) ? [...node.marks] : []
    const duplicate = marks.some(existing => (
      existing?.type === mark.type
      && JSON.stringify(existing.attrs ?? {}) === JSON.stringify(mark.attrs ?? {})
    ))
    if (!duplicate) marks.push(mark)
    return { ...node, marks }
  })
}

function unescapeInlineText(value) {
  return value.replace(/\\([\\`*_{}\[\]()#+\-.!~>])/g, '$1')
}

const INLINE_PATTERN = /(`([^`\n]+)`)|(!\[([^\]]*)\]\(([^)]*)\))|(\[([^\]]+)\]\(([^)]*)\))|(\*\*([\s\S]+?)\*\*)|(~~([\s\S]+?)~~)|(\*([^*\n]+?)\*)|(_([^_\n]+?)_)/g

function parseInline(text, options) {
  const source = typeof text === 'string' ? text : ''
  const nodes = []
  let cursor = 0
  const pattern = new RegExp(INLINE_PATTERN.source, 'g')
  let match

  const pushText = (value) => {
    if (!value) return
    const clean = unescapeInlineText(value)
    if (clean) nodes.push({ type: 'text', text: clean })
  }

  while ((match = pattern.exec(source)) !== null) {
    if (match.index > cursor) pushText(source.slice(cursor, match.index))
    const token = match[0]

    if (match[2] !== undefined) {
      nodes.push({
        type: 'text',
        marks: [{ type: 'code' }],
        text: match[2],
      })
    } else if (match[3] !== undefined) {
      const target = parseLinkTarget(match[5])
      let finalSrc = target.href
      if (typeof options?.resolveImage === 'function' && target.href) {
        const resolved = options.resolveImage(target.href, match[4] ?? '')
        if (typeof resolved === 'string' && resolved.trim()) finalSrc = resolved
      }
      const attrs = { src: finalSrc, alt: match[4] ?? '' }
      if (target.title) attrs.title = target.title
      nodes.push({ type: 'image', attrs })
    } else if (match[6] !== undefined) {
      const target = parseLinkTarget(match[8])
      const labelNodes = parseInline(match[7] ?? '', options)
      if (target.href) {
        nodes.push(...applyMark(labelNodes, { type: 'link', attrs: { href: target.href } }))
      } else {
        nodes.push(...labelNodes)
      }
    } else if (match[9] !== undefined) {
      nodes.push(...applyMark(parseInline(match[10] ?? '', options), { type: 'bold' }))
    } else if (match[11] !== undefined) {
      nodes.push(...applyMark(parseInline(match[12] ?? '', options), { type: 'strike' }))
    } else if (match[13] !== undefined) {
      nodes.push(...applyMark(parseInline(match[14] ?? '', options), { type: 'italic' }))
    } else if (match[15] !== undefined) {
      nodes.push(...applyMark(parseInline(match[16] ?? '', options), { type: 'italic' }))
    }

    cursor = match.index + token.length
  }

  if (cursor < source.length) pushText(source.slice(cursor))
  return mergeTextNodes(nodes)
}

function paragraphNode(text, options) {
  const content = parseInline(text, options)
  return content.length > 0
    ? { type: 'paragraph', content }
    : { type: 'paragraph' }
}

function leadingIndentWidth(line, leadingWhitespace) {
  return leadingWhitespace.replace(/\t/g, '    ').length
}

function parseListLine(line) {
  const task = /^(\s*)[-*+]\s+\[([ xX])\]\s+(.*)$/.exec(line)
  if (task) {
    return {
      kind: 'task',
      indent: leadingIndentWidth(line, task[1]),
      checked: task[2].toLowerCase() === 'x',
      text: task[3],
    }
  }
  const bullet = /^(\s*)[-*+]\s+(.*)$/.exec(line)
  if (bullet) {
    return {
      kind: 'bullet',
      indent: leadingIndentWidth(line, bullet[1]),
      text: bullet[2],
    }
  }
  const ordered = /^(\s*)(\d+)[.)]\s+(.*)$/.exec(line)
  if (ordered) {
    return {
      kind: 'ordered',
      indent: leadingIndentWidth(line, ordered[1]),
      start: Number(ordered[2]) || 1,
      text: ordered[3],
    }
  }
  return null
}

function parseList(lines, startIndex, baseIndent, options) {
  const first = parseListLine(lines[startIndex])
  const kind = first.kind
  const listType = kind === 'task' ? 'taskList' : kind === 'ordered' ? 'orderedList' : 'bulletList'
  const itemType = kind === 'task' ? 'taskItem' : 'listItem'
  const items = []
  let i = startIndex

  while (i < lines.length) {
    const current = parseListLine(lines[i])
    if (!current || current.indent !== baseIndent || current.kind !== kind) break

    let text = current.text
    const childNodes = []
    i += 1
    while (i < lines.length) {
      if (!lines[i].trim()) break
      const next = parseListLine(lines[i])
      if (next && next.indent > baseIndent) {
        const child = parseList(lines, i, next.indent, options)
        childNodes.push(child.node)
        i = child.next
        continue
      }
      if (next) break

      const indentation = /^(\s*)/.exec(lines[i])?.[1] ?? ''
      if (leadingIndentWidth(lines[i], indentation) > baseIndent) {
        text = `${text} ${lines[i].trim()}`
        i += 1
        continue
      }
      break
    }

    const itemContent = [paragraphNode(text, options), ...childNodes]
    const item = { type: itemType, content: itemContent }
    if (kind === 'task') item.attrs = { checked: current.checked }
    items.push(item)
  }

  const node = { type: listType, content: items }
  if (kind === 'ordered') node.attrs = { start: first.start ?? 1 }
  return { node, next: i }
}

export function isFenceStart(line) {
  return /^ {0,3}(`{3,}|~{3,})(.*)$/.test(line)
}

function isHorizontalRule(line) {
  return /^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/.test(line)
}

function isHeadingStart(line) {
  return /^ {0,3}(#{1,6})(?:[ \t]+|$)/.test(line)
}

function isBlockquoteStart(line) {
  return /^ {0,3}>/.test(line)
}

function isImageLine(line) {
  return /^\s*!\[([^\]]*)\]\(([^)]*)\)\s*$/.test(line)
}

function isBlockStart(line) {
  return isFenceStart(line)
    || isHeadingStart(line)
    || isHorizontalRule(line)
    || isBlockquoteStart(line)
    || isImageLine(line)
    || parseListLine(line) !== null
}

const CALLOUT_STYLES = {
  NOTE: { emoji: '💡', color: 'blue' },
  TIP: { emoji: '💡', color: 'green' },
  WARNING: { emoji: '⚠️', color: 'yellow' },
  IMPORTANT: { emoji: '❗', color: 'red' },
  CAUTION: { emoji: '🛑', color: 'red' },
}

function parseBlocks(lines, options) {
  const content = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i += 1
      continue
    }

    const fence = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      const fenceChar = fence[1][0]
      const fenceLength = fence[1].length
      const info = fence[2].trim()
      const language = info ? info.split(/\s+/)[0] : null
      const code = []
      i += 1
      while (i < lines.length) {
        const closing = new RegExp(`^ {0,3}${fenceChar === '`' ? '`' : '~'}{${fenceLength},}[ \\t]*$`)
        if (closing.test(lines[i])) {
          i += 1
          break
        }
        code.push(lines[i])
        i += 1
      }
      content.push({
        type: 'codeBlock',
        attrs: { language },
        content: code.length > 0 ? [{ type: 'text', text: code.join('\n') }] : [],
      })
      continue
    }

    const heading = /^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec(line)
    if (heading) {
      let text = heading[2] ?? ''
      text = text.replace(/[ \t]+#+[ \t]*$/, '')
      content.push({
        type: 'heading',
        attrs: { level: Math.min(3, heading[1].length) },
        content: parseInline(text, options),
      })
      i += 1
      continue
    }

    if (isHorizontalRule(line)) {
      content.push({ type: 'horizontalRule' })
      i += 1
      continue
    }

    if (isBlockquoteStart(line)) {
      const quoteLines = []
      while (i < lines.length && isBlockquoteStart(lines[i])) {
        quoteLines.push(lines[i].replace(/^ {0,3}>[ \t]?/, ''))
        i += 1
      }

      const marker = /^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\]\s*(.*)$/i.exec((quoteLines[0] ?? '').trim())
      if (marker) {
        const style = CALLOUT_STYLES[marker[1].toUpperCase()]
        const bodyLines = []
        if (marker[2]?.trim()) bodyLines.push(marker[2])
        bodyLines.push(...quoteLines.slice(1))
        const children = parseBlocks(bodyLines, options)
        content.push({
          type: 'callout',
          attrs: { emoji: style.emoji, color: style.color },
          content: children.length > 0 ? children : [{ type: 'paragraph' }],
        })
      } else {
        const children = parseBlocks(quoteLines, options)
        content.push({
          type: 'blockquote',
          content: children.length > 0 ? children : [{ type: 'paragraph' }],
        })
      }
      continue
    }

    const imageMatch = /^\s*!\[([^\]]*)\]\(([^)]*)\)\s*$/.exec(line)
    if (imageMatch) {
      const target = parseLinkTarget(imageMatch[2])
      let finalSrc = target.href
      if (typeof options?.resolveImage === 'function' && target.href) {
        const resolved = options.resolveImage(target.href, imageMatch[1] ?? '')
        if (typeof resolved === 'string' && resolved.trim()) finalSrc = resolved
      }
      const attrs = { src: finalSrc, alt: imageMatch[1] ?? '' }
      if (target.title) attrs.title = target.title
      content.push({ type: 'image', attrs })
      i += 1
      continue
    }

    const listLine = parseListLine(line)
    if (listLine) {
      const list = parseList(lines, i, listLine.indent, options)
      content.push(list.node)
      i = list.next
      continue
    }

    const paragraphLines = [line]
    i += 1
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      paragraphLines.push(lines[i])
      i += 1
    }
    content.push(paragraphNode(paragraphLines.map(item => item.trim()).join(' '), options))
  }

  return content
}

/**
 * Convert a Markdown document to a TipTap-compatible JSON document.
 *
 * @param {unknown} markdown
 * @param {{ resolveImage?: (src: string, alt: string) => string | undefined | null }} [options]
 * @returns {{ type: 'doc', content: any[] }}
 */
export function markdownToDoc(markdown, options = {}) {
  const source = typeof markdown === 'string' ? markdown : ''
  const { body } = parseFrontmatter(source)
  const normalized = body.replace(/\r\n?/g, '\n')
  const content = parseBlocks(normalized.split('\n'), options)
  return {
    type: 'doc',
    content: content.length > 0 ? content : [{ type: 'paragraph' }],
  }
}
