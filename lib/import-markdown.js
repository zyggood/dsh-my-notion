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

import { readZipBuffer } from './zip.js'

const MAX_ZIP_FILE_BYTES = 128 * 1024 * 1024
const NOTION_UUID_SUFFIX_RE = /\s+[0-9a-f]{32}$/i
const NOTION_EXPORT_WRAPPER_RE = /^Export-[0-9a-f-]{8,}$/i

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

function isMarkdownName(name) {
  const lower = String(name ?? '').toLowerCase()
  return lower.endsWith('.md') || lower.endsWith('.markdown')
}

function stripMarkdownExt(name) {
  return String(name ?? '').replace(/\.(?:md|markdown)$/i, '')
}

function stripNotionUuid(name) {
  const raw = String(name ?? '').trim()
  const cleaned = raw.replace(NOTION_UUID_SUFFIX_RE, '').trim()
  return cleaned || raw
}

function unwrapNotionExportWrapper(entries) {
  if (!Array.isArray(entries) || entries.length === 0) return entries
  let wrapper = null
  for (const entry of entries) {
    const slash = entry.path.indexOf('/')
    if (slash === -1) return entries
    const top = entry.path.slice(0, slash)
    if (!NOTION_EXPORT_WRAPPER_RE.test(top)) return entries
    if (wrapper === null) wrapper = top
    else if (wrapper !== top) return entries
  }
  if (!wrapper) return entries
  const prefix = `${wrapper}/`
  return entries
    .map(entry => ({ path: entry.path.slice(prefix.length), data: entry.data }))
    .filter(entry => entry.path.length > 0)
}

function buildVirtualTree(entries) {
  const root = { name: '', relPath: '', dirs: new Map(), files: new Map() }
  const fileMap = new Map()
  for (const entry of entries) {
    const parts = entry.path.split('/').filter(Boolean)
    if (parts.length === 0) continue
    let node = root
    for (let i = 0; i < parts.length - 1; i += 1) {
      const seg = parts[i]
      let next = node.dirs.get(seg)
      if (!next) {
        const relPath = node.relPath ? `${node.relPath}/${seg}` : seg
        next = { name: seg, relPath, dirs: new Map(), files: new Map() }
        node.dirs.set(seg, next)
      }
      node = next
    }
    const fileName = parts[parts.length - 1]
    node.files.set(fileName, { name: fileName, relPath: entry.path, data: entry.data })
    fileMap.set(entry.path, entry.data)
  }
  return { root, fileMap }
}

function virtualHasMarkdown(node) {
  for (const [name] of node.files) {
    if (!name.startsWith('.') && isMarkdownName(name)) return true
  }
  for (const [name, child] of node.dirs) {
    const lower = name.toLowerCase()
    if (lower.startsWith('.') || lower === 'assets') continue
    if (virtualHasMarkdown(child)) return true
  }
  return false
}

function diskHasMarkdown(directory, stats) {
  let entries
  try {
    entries = listEntries(directory)
  } catch {
    return false
  }
  for (const entry of entries) {
    const lower = entry.name.toLowerCase()
    if (lower.startsWith('.') || lower === 'assets' || entry.isSymbolicLink()) continue
    if (entry.isFile() && isMarkdownName(entry.name)) return true
    if (entry.isDirectory() && diskHasMarkdown(path.join(directory, entry.name), stats)) return true
  }
  return false
}

/**
 * Import a single Markdown file, a Markdown folder, or a `.zip` archive
 * (including My Notion and Notion export bundles) into a space.
 *
 * Accepts `sourcePath` or legacy `sourceDir`.
 *
 * @param {any} store
 * @param {{ spaceId: string, parentId?: string | null, sourcePath?: string, sourceDir?: string }} options
 */
export function importMarkdownFolder(store, { spaceId, parentId = null, sourcePath, sourceDir } = {}) {
  const rawSource = typeof sourcePath === 'string' && sourcePath.trim()
    ? sourcePath.trim()
    : (typeof sourceDir === 'string' && sourceDir.trim() ? sourceDir.trim() : '')
  if (!rawSource) {
    return failure('invalid-source-dir', 'sourcePath must be a non-empty file or directory path')
  }
  if (typeof spaceId !== 'string' || spaceId.trim() === '') {
    return failure('missing-space-id', 'spaceId is required')
  }

  const resolvedSource = path.resolve(rawSource)
  let sourceStat
  try {
    sourceStat = statSync(resolvedSource)
  } catch {
    return failure('source-not-found', `source not found: ${resolvedSource}`)
  }

  let sourceKind = 'folder'
  if (sourceStat.isFile()) {
    const lower = path.extname(resolvedSource).toLowerCase()
    if (lower === '.zip') sourceKind = 'zip'
    else if (lower === '.md' || lower === '.markdown') sourceKind = 'file'
    else {
      return failure('unsupported-source', 'Source must be a folder, a .md file, or a .zip archive')
    }
  } else if (!sourceStat.isDirectory()) {
    return failure('unsupported-source', 'Source must be a folder, a .md file, or a .zip archive')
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

  const imageCache = new Map()
  const importedAssetIds = new Set()
  const failedImages = new Set()
  const stats = { importedPages: 0, skipped: 0 }

  const ingestImageBytes = (cacheKey, ext, readBytes) => {
    if (imageCache.has(cacheKey)) return imageCache.get(cacheKey)
    if (failedImages.has(cacheKey)) return undefined
    const mimeType = IMAGE_MIME_BY_EXT[ext.toLowerCase()]
    if (!mimeType) {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    let bytes
    try {
      bytes = readBytes()
    } catch {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    if (!bytes) {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    const saved = store.saveAsset(bytes, mimeType)
    if (!saved?.ok) {
      failedImages.add(cacheKey)
      stats.skipped += 1
      return undefined
    }
    importedAssetIds.add(saved.value.assetId)
    imageCache.set(cacheKey, saved.value.url)
    return saved.value.url
  }

  const createPageFromMarkdown = (raw, fallbackStem, targetParentId, resolveImage) => {
    const { meta, body } = parseFrontmatter(raw)
    let title = typeof meta.title === 'string' || typeof meta.title === 'number'
      ? String(meta.title).trim()
      : ''
    if (!title) title = firstH1Title(body)
    if (!title) title = stripNotionUuid(fallbackStem)
    const icon = typeof meta.icon === 'string' && meta.icon.trim() ? meta.icon.trim() : null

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

  const makeDiskImageResolver = (sourceRoot, markdownPath) => (src) => {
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

    return ingestImageBytes(canonical, path.extname(canonical), () => {
      if (!statSync(canonical).isFile()) return null
      return readFileSync(canonical)
    })
  }

  const createPageFromDiskFile = (sourceRoot, markdownPath, targetParentId) => {
    let raw
    try {
      raw = readFileSync(markdownPath, 'utf8')
    } catch {
      stats.skipped += 1
      return null
    }
    const stem = stripMarkdownExt(path.basename(markdownPath))
    return createPageFromMarkdown(
      raw,
      stem,
      targetParentId,
      makeDiskImageResolver(sourceRoot, markdownPath),
    )
  }

  const importDiskDirectory = (sourceRoot, directory, targetParentId, { isRoot = false, skipContainer = false } = {}) => {
    let entries
    try {
      entries = listEntries(directory)
    } catch {
      stats.skipped += 1
      return targetParentId
    }

    const mdEntries = []
    const dirEntries = []
    for (const entry of entries) {
      const lowerName = entry.name.toLowerCase()
      if (lowerName.startsWith('.') || lowerName === 'assets' || entry.isSymbolicLink()) {
        stats.skipped += 1
        continue
      }
      if (entry.isDirectory()) {
        dirEntries.push(entry)
      } else if (entry.isFile() && isMarkdownName(entry.name)) {
        mdEntries.push(entry)
      } else {
        stats.skipped += 1
      }
    }

    const picked = skipContainer
      ? null
      : (mdEntries.find(entry => entry.name.toLowerCase() === 'index.md')
        ?? mdEntries.find(entry => entry.name.toLowerCase() === 'readme.md')
        ?? null)

    let nextParentId = targetParentId
    if (picked) {
      const page = createPageFromDiskFile(sourceRoot, path.join(directory, picked.name), targetParentId)
      if (page?.id) nextParentId = page.id
    } else if (!isRoot && !skipContainer) {
      if (!diskHasMarkdown(directory, stats)) {
        stats.skipped += 1
        return targetParentId
      }
      const container = store.createPage({
        spaceId: space.id,
        parentId: targetParentId,
        title: stripNotionUuid(path.basename(directory)),
        icon: null,
        contentJson: EMPTY_DOC(),
      })
      if (container?.id) {
        nextParentId = container.id
        stats.importedPages += 1
      }
    }

    const dirByLower = new Map(dirEntries.map(entry => [entry.name.toLowerCase(), entry]))
    const remainingMd = mdEntries.filter(entry => !picked || entry.name !== picked.name)
    const mdStems = new Set(remainingMd.map(entry => stripMarkdownExt(entry.name).toLowerCase()))
    const combined = [
      ...remainingMd,
      ...dirEntries,
    ].sort((a, b) => a.name.localeCompare(b.name))

    for (const entry of combined) {
      if (entry.isDirectory()) {
        if (mdStems.has(entry.name.toLowerCase())) continue
        importDiskDirectory(sourceRoot, path.join(directory, entry.name), nextParentId, { isRoot: false, skipContainer: false })
        continue
      }
      const page = createPageFromDiskFile(sourceRoot, path.join(directory, entry.name), nextParentId)
      const stemKey = stripMarkdownExt(entry.name).toLowerCase()
      const siblingDir = dirByLower.get(stemKey)
      if (siblingDir) {
        importDiskDirectory(
          sourceRoot,
          path.join(directory, siblingDir.name),
          page?.id ?? nextParentId,
          { isRoot: false, skipContainer: true },
        )
      }
    }
    return nextParentId
  }

  const makeZipImageResolver = (fileMap, markdownZipPath) => (src) => {
    if (typeof src !== 'string' || !src.trim()) return undefined
    if (/^(?:[a-zA-Z][a-zA-Z\d+.-]*:|\/\/|\/)/.test(src.trim())) return undefined

    const decoded = decodeLocalReference(src.trim()).replace(/\\/g, '/')
    if (!decoded) return undefined
    const baseDir = path.posix.dirname(markdownZipPath)
    const joined = baseDir === '.' ? decoded : path.posix.join(baseDir, decoded)
    const normalized = path.posix.normalize(joined)
    if (
      !normalized
      || normalized === '.'
      || normalized === '..'
      || normalized.startsWith('../')
      || normalized.startsWith('/')
    ) {
      stats.skipped += 1
      return undefined
    }
    if (!fileMap.has(normalized)) {
      stats.skipped += 1
      return undefined
    }
    return ingestImageBytes(`zip:${normalized}`, path.posix.extname(normalized), () => fileMap.get(normalized))
  }

  const createPageFromZipEntry = (fileMap, entry, targetParentId) => {
    const raw = entry.data.toString('utf8')
    const stem = stripMarkdownExt(entry.name)
    return createPageFromMarkdown(
      raw,
      stem,
      targetParentId,
      makeZipImageResolver(fileMap, entry.relPath),
    )
  }

  const importVirtualDir = (fileMap, node, targetParentId, { isRoot = false, skipContainer = false } = {}) => {
    const mdEntries = []
    for (const entry of node.files.values()) {
      const lower = entry.name.toLowerCase()
      if (lower.startsWith('.')) {
        stats.skipped += 1
        continue
      }
      if (isMarkdownName(entry.name)) mdEntries.push(entry)
      else stats.skipped += 1
    }
    mdEntries.sort((a, b) => a.name.localeCompare(b.name))

    const dirEntries = []
    for (const child of node.dirs.values()) {
      const lower = child.name.toLowerCase()
      if (lower.startsWith('.') || lower === 'assets') {
        stats.skipped += 1
        continue
      }
      dirEntries.push(child)
    }
    dirEntries.sort((a, b) => a.name.localeCompare(b.name))

    const picked = skipContainer
      ? null
      : (mdEntries.find(entry => entry.name.toLowerCase() === 'index.md')
        ?? mdEntries.find(entry => entry.name.toLowerCase() === 'readme.md')
        ?? null)

    let nextParentId = targetParentId
    if (picked) {
      const page = createPageFromZipEntry(fileMap, picked, targetParentId)
      if (page?.id) nextParentId = page.id
    } else if (!isRoot && !skipContainer) {
      if (!virtualHasMarkdown(node)) {
        stats.skipped += 1
        return targetParentId
      }
      const container = store.createPage({
        spaceId: space.id,
        parentId: targetParentId,
        title: stripNotionUuid(node.name),
        icon: null,
        contentJson: EMPTY_DOC(),
      })
      if (container?.id) {
        nextParentId = container.id
        stats.importedPages += 1
      }
    }

    const dirByLower = new Map(dirEntries.map(entry => [entry.name.toLowerCase(), entry]))
    const remainingMd = mdEntries.filter(entry => !picked || entry.name !== picked.name)
    const mdStems = new Set(remainingMd.map(entry => stripMarkdownExt(entry.name).toLowerCase()))
    const combined = [
      ...remainingMd.map(entry => ({ kind: 'file', name: entry.name, entry })),
      ...dirEntries.map(entry => ({ kind: 'dir', name: entry.name, entry })),
    ].sort((a, b) => a.name.localeCompare(b.name))

    for (const item of combined) {
      if (item.kind === 'dir') {
        if (mdStems.has(item.name.toLowerCase())) continue
        importVirtualDir(fileMap, item.entry, nextParentId, { isRoot: false, skipContainer: false })
        continue
      }
      const page = createPageFromZipEntry(fileMap, item.entry, nextParentId)
      const stemKey = stripMarkdownExt(item.name).toLowerCase()
      const siblingDir = dirByLower.get(stemKey)
      if (siblingDir) {
        importVirtualDir(
          fileMap,
          siblingDir,
          page?.id ?? nextParentId,
          { isRoot: false, skipContainer: true },
        )
      }
    }
    return nextParentId
  }

  try {
    if (sourceKind === 'file') {
      const sourceRoot = realpathSync(path.dirname(resolvedSource))
      createPageFromDiskFile(sourceRoot, resolvedSource, normalizedParentId)
    } else if (sourceKind === 'zip') {
      if (sourceStat.size > MAX_ZIP_FILE_BYTES) {
        return failure('zip-limit-exceeded', 'ZIP archive exceeds the 128 MiB limit')
      }
      const archiveBytes = readFileSync(resolvedSource)
      let parsed = readZipBuffer(archiveBytes)
      if (!parsed.ok) return parsed
      let entries = parsed.value.entries
      // Unwrap Notion's nested single-ZIP wrapper once if present.
      if (entries.length === 1 && entries[0].path.toLowerCase().endsWith('.zip')) {
        const inner = readZipBuffer(entries[0].data)
        if (!inner.ok) return inner
        entries = inner.value.entries
      }
      entries = unwrapNotionExportWrapper(entries)
      const { root, fileMap } = buildVirtualTree(entries)
      importVirtualDir(fileMap, root, normalizedParentId, { isRoot: true, skipContainer: false })
    } else {
      const sourceRoot = realpathSync(resolvedSource)
      importDiskDirectory(sourceRoot, sourceRoot, normalizedParentId, { isRoot: true, skipContainer: false })
    }
  } catch (error) {
    return failure('import-failed', error instanceof Error ? error.message : String(error))
  }

  return {
    ok: true,
    value: {
      sourceKind,
      importedPages: stats.importedPages,
      assetsImported: importedAssetIds.size,
      skipped: stats.skipped,
    },
  }
}

export const importMarkdown = importMarkdownFolder
