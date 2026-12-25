/**
 * Markdown import helpers: a small, dependency-free Markdown -> TipTap
 * converter plus a recursive folder importer for My Notion.
 *
 * @module dsh-my-notion/lib/import-markdown
 */

import {
  lstatSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statSync,
} from 'node:fs'
import path from 'node:path'

const EMPTY_DOC = () => ({ type: 'doc', content: [{ type: 'paragraph' }] })

const IMAGE_MIME_BY_EXT = Object.freeze({
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
})

function failure(code, message) {
  return { ok: false, error: { code, message } }
}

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

function isFenceStart(line) {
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

function plainHeadingText(value) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/[*_~]{1,3}/g, '')
    .replace(/\\(.)/g, '$1')
    .trim()
}

function firstH1Title(markdown) {
  let inFence = false
  for (const line of String(markdown ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    if (isFenceStart(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const heading = /^ {0,3}#(?:\s+(.*?))?\s*$/.exec(line)
    if (heading) {
      const title = plainHeadingText(heading[1] ?? '')
      if (title) return title
    }
  }
  return ''
}

function isInsideRoot(root, candidate) {
  const relative = path.relative(root, candidate)
  return relative !== ''
    && relative !== '..'
    && !relative.startsWith(`..${path.sep}`)
    && !path.isAbsolute(relative)
}

function decodeLocalReference(src) {
  const withoutSuffix = src.split(/[?#]/, 1)[0]
  try {
    return decodeURIComponent(withoutSuffix)
  } catch {
    return withoutSuffix
  }
}

function listEntries(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * Recursively import a Markdown folder into a space.
 *
 * @param {any} store
 * @param {{ spaceId: string, parentId?: string | null, sourceDir: string }} options
 */
export function importMarkdownFolder(store, { spaceId, parentId = null, sourceDir } = {}) {
  if (typeof sourceDir !== 'string' || sourceDir.trim() === '') {
    return failure('invalid-source-dir', 'sourceDir must be a non-empty directory path')
  }
  if (typeof spaceId !== 'string' || spaceId.trim() === '') {
    return failure('missing-space-id', 'spaceId is required')
  }

  const resolvedSource = path.resolve(sourceDir.trim())
  let sourceStat
  try {
    sourceStat = statSync(resolvedSource)
  } catch {
    return failure('source-not-found', `source directory not found: ${resolvedSource}`)
  }
  if (!sourceStat.isDirectory()) {
    return failure('source-not-directory', `sourceDir is not a directory: ${resolvedSource}`)
  }

  const space = typeof store?.getSpace === 'function'
    ? store.getSpace(spaceId.trim())
    : store?.listSpaces?.().find(item => item.id === spaceId.trim())
  if (!space) return failure('space-not-found', `space not found: ${spaceId}`)

  const normalizedParentId = parentId === null || parentId === undefined || parentId === ''
    ? null
    : String(parentId)
  if (normalizedParentId) {
    const parent = store.getPageMeta(normalizedParentId)
    if (!parent) return failure('parent-not-found', `parent page not found: ${normalizedParentId}`)
    if (parent.spaceId !== space.id) {
      return failure('invalid-parent', 'parent page belongs to a different space')
    }
  }

  const sourceRoot = realpathSync(resolvedSource)
  const imageCache = new Map()
  const importedAssetIds = new Set()
  const failedImages = new Set()
  const stats = { importedPages: 0, skipped: 0 }

  const createPageForMarkdown = (markdownPath, targetParentId) => {
    let raw
    try {
      raw = readFileSync(markdownPath, 'utf8')
    } catch {
      stats.skipped += 1
      return null
    }
    const { meta, body } = parseFrontmatter(raw)
    const filename = path.basename(markdownPath, path.extname(markdownPath))
    let title = typeof meta.title === 'string' || typeof meta.title === 'number'
      ? String(meta.title).trim()
      : ''
    if (!title) title = firstH1Title(body)
    if (!title) title = filename
    const icon = typeof meta.icon === 'string' && meta.icon.trim() ? meta.icon.trim() : null

    const resolveImage = (src, alt) => {
      if (typeof src !== 'string' || !src.trim()) return undefined
      if (/^(?:[a-zA-Z][a-zA-Z\d+.-]*:|\/\/|\/)/.test(src.trim())) return undefined

      const decoded = decodeLocalReference(src.trim())
      if (!decoded) return undefined
      const lexicalTarget = path.resolve(path.dirname(markdownPath), decoded)
      if (!isInsideRoot(sourceRoot, lexicalTarget)) {
        stats.skipped += 1
        return undefined
      }

      let canonical
      try {
        canonical = realpathSync(lexicalTarget)
      } catch {
        stats.skipped += 1
        return undefined
      }
      if (!isInsideRoot(sourceRoot, canonical)) {
        stats.skipped += 1
        return undefined
      }
      if (imageCache.has(canonical)) return imageCache.get(canonical)
      if (failedImages.has(canonical)) return undefined

      const ext = path.extname(canonical).toLowerCase()
      const mimeType = IMAGE_MIME_BY_EXT[ext]
      if (!mimeType) {
        failedImages.add(canonical)
        stats.skipped += 1
        return undefined
      }

      try {
        if (!statSync(canonical).isFile()) {
          failedImages.add(canonical)
          stats.skipped += 1
          return undefined
        }
      } catch {
        failedImages.add(canonical)
        stats.skipped += 1
        return undefined
      }

      let bytes
      try {
        bytes = readFileSync(canonical)
      } catch {
        failedImages.add(canonical)
        stats.skipped += 1
        return undefined
      }

      const saved = store.saveAsset(bytes, mimeType)
      if (!saved?.ok) {
        failedImages.add(canonical)
        stats.skipped += 1
        return undefined
      }
      importedAssetIds.add(saved.value.assetId)
      imageCache.set(canonical, saved.value.url)
      return saved.value.url
    }

    const created = store.createPage({
      spaceId: space.id,
      parentId: targetParentId,
      title,
      icon,
      contentJson: EMPTY_DOC(),
    })
    if (!created?.id) {
      stats.skipped += 1
      return null
    }
    const document = markdownToDoc(body, { resolveImage })
    store.savePage(created.id, { title, icon, contentJson: document })
    stats.importedPages += 1
    return created
  }

  const importDirectory = (directory, targetParentId) => {
    let entries
    try {
      entries = listEntries(directory)
    } catch {
      stats.skipped += 1
      return targetParentId
    }

    const usable = []
    for (const entry of entries) {
      const lowerName = entry.name.toLowerCase()
      if (lowerName.startsWith('.') || lowerName === 'assets') {
        stats.skipped += 1
        continue
      }
      if (entry.isSymbolicLink()) {
        stats.skipped += 1
        continue
      }
      if (entry.isDirectory() || (entry.isFile() && lowerName.endsWith('.md'))) {
        usable.push(entry)
      } else {
        stats.skipped += 1
      }
    }

    const markdownEntries = usable.filter(entry => entry.isFile() && entry.name.toLowerCase().endsWith('.md'))
    const picked = markdownEntries.find(entry => entry.name.toLowerCase() === 'index.md')
      ?? markdownEntries.find(entry => entry.name.toLowerCase() === 'readme.md')
      ?? null

    let nextParentId = targetParentId
    if (picked) {
      const page = createPageForMarkdown(path.join(directory, picked.name), targetParentId)
      if (page?.id) nextParentId = page.id
    } else if (path.resolve(directory) !== sourceRoot) {
      const container = store.createPage({
        spaceId: space.id,
        parentId: targetParentId,
        title: path.basename(directory),
        icon: null,
        contentJson: EMPTY_DOC(),
      })
      if (container?.id) {
        nextParentId = container.id
        stats.importedPages += 1
      }
    }

    for (const entry of usable) {
      if (picked && entry.name === picked.name) continue
      const entryPath = path.join(directory, entry.name)
      if (entry.isDirectory()) {
        importDirectory(entryPath, nextParentId)
      } else {
        createPageForMarkdown(entryPath, nextParentId)
      }
    }
    return nextParentId
  }

  try {
    importDirectory(sourceRoot, normalizedParentId)
  } catch (error) {
    return failure('import-failed', error instanceof Error ? error.message : String(error))
  }

  return {
    ok: true,
    value: {
      importedPages: stats.importedPages,
      assetsImported: importedAssetIds.size,
      skipped: stats.skipped,
    },
  }
}
