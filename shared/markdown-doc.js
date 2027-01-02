/**
 * Pure, browser-safe Markdown -> TipTap JSON converter and frontmatter parser.
 * Zero Node.js built-ins so both Host modules and the lazy browser editor chunk
 * can share the exact same conversion logic.
 *
 * Supports CommonMark + GFM + Notion-flavored extensions:
 * - Headings (ATX `#` and Setext `===` / `---`)
 * - Fenced code blocks & 4-space indented code blocks
 * - Blockquotes & GitHub Callouts (`> [!NOTE]`)
 * - HTML `<details><summary>` <-> `toggle`
 * - Bullet, ordered, and task lists (nested)
 * - GFM tables (alignments, escaped `\|`, pipes in inline code, `<br>`)
 * - Inline `$...$` & block `$$...$$` LaTeX math
 * - Inline formatting: `***`, `___`, `**`, `__`, `*`, word-safe `_`, `~~`, `==`,
 *   `<u>`, `<mark>`, `<sup>`, `<sub>`, `<br>`, `` `code` ``
 * - Links: inline `[t](u)`, reference `[t][id]`/`[id][]`, autolinks `<url>` & bare URLs
 * - GFM footnotes `[^id]` & definitions
 * - Wiki-links `[[Page]]` / `[[Page|Alias]]` (when `options.resolvePageLink` matches)
 * - Hard line breaks (`  \n` and `\\\n`)
 * - Images (standalone or split cleanly out of paragraphs)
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
  const value = typeof raw === 'string' ? raw.trim() : ''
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

function shallowEqualObject(a, b) {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  const keysA = Object.keys(a)
  const keysB = Object.keys(b)
  if (keysA.length !== keysB.length) return false
  for (let i = 0; i < keysA.length; i += 1) {
    const k = keysA[i]
    if (!Object.hasOwn(b, k) || a[k] !== b[k]) return false
  }
  return true
}

function marksEqual(a, b) {
  const lenA = a ? a.length : 0
  const lenB = b ? b.length : 0
  if (lenA !== lenB) return false
  if (lenA === 0) return true
  for (let i = 0; i < lenA; i += 1) {
    const ma = a[i]
    const mb = b[i]
    if (ma === mb) continue
    if (!ma || !mb || ma.type !== mb.type) return false
    if (!shallowEqualObject(ma.attrs, mb.attrs)) return false
  }
  return true
}

function mergeTextNodes(nodes) {
  const merged = []
  for (const node of nodes) {
    if (!node || typeof node !== 'object') continue
    const previous = merged[merged.length - 1]
    if (
      node.type === 'text'
      && previous?.type === 'text'
      && marksEqual(previous.marks, node.marks)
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
      && shallowEqualObject(existing.attrs, mark.attrs)
    ))
    if (!duplicate) marks.push(mark)
    return { ...node, marks }
  })
}

const HTML_ENTITY_MAP = Object.freeze({
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00A0',
  copy: '©',
  reg: '®',
  trade: '™',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  times: '×',
  divide: '÷',
  plusmn: '±',
  rarr: '→',
  larr: '←',
  uarr: '↑',
  darr: '↓',
  deg: '°',
  middot: '·',
  bull: '•',
  laquo: '«',
  raquo: '»',
})

function decodeHtmlEntities(value) {
  if (!value || !value.includes('&')) return value
  return value.replace(/&(#x[0-9a-fA-F]+|#\d+|[A-Za-z][A-Za-z0-9]+);/g, (full, body) => {
    if (body[0] === '#') {
      const isHex = body[1] === 'x' || body[1] === 'X'
      const codePoint = Number.parseInt(isHex ? body.slice(2) : body.slice(1), isHex ? 16 : 10)
      if (!Number.isFinite(codePoint) || codePoint < 0 || codePoint > 0x10FFFF) return full
      try {
        return String.fromCodePoint(codePoint)
      } catch {
        return full
      }
    }
    const named = HTML_ENTITY_MAP[body]
    return named !== undefined ? named : full
  })
}

const EMOJI_SHORTCODES = Object.freeze({
  rocket: '🚀',
  tada: '🎉',
  warning: '⚠️',
  fire: '🔥',
  sparkles: '✨',
  bulb: '💡',
  memo: '📝',
  white_check_mark: '✅',
  heavy_check_mark: '✔️',
  x: '❌',
  star: '⭐',
  star2: '🌟',
  heart: '❤️',
  thumbsup: '👍',
  '+1': '👍',
  thumbsdown: '👎',
  '-1': '👎',
  bug: '🐛',
  wrench: '🔧',
  gear: '⚙️',
  book: '📖',
  books: '📚',
  link: '🔗',
  lock: '🔒',
  unlock: '🔓',
  key: '🔑',
  zap: '⚡',
  art: '🎨',
  package: '📦',
  calendar: '📅',
  eyes: '👀',
  thinking: '🤔',
  smile: '😄',
  grin: '😁',
  joy: '😂',
  wink: '😉',
  clap: '👏',
  pray: '🙏',
  '100': '💯',
  question: '❓',
  exclamation: '❗',
  pushpin: '📌',
  bookmark: '🔖',
  bar_chart: '📊',
  chart_with_upwards_trend: '📈',
  computer: '💻',
  mag: '🔍',
  bell: '🔔',
  shield: '🛡️',
  construction: '🚧',
  trophy: '🏆',
  gift: '🎁',
  wave: '👋',
  ok_hand: '👌',
  raised_hands: '🙌',
  muscle: '💪',
  point_right: '👉',
  point_left: '👈',
  point_up: '☝️',
  point_down: '👇',
  hourglass: '⏳',
  stopwatch: '⏱️',
  clock: '🕒',
  checkered_flag: '🏁',
  hammer: '🔨',
  toolbox: '🧰',
  clipboard: '📋',
  file_folder: '📁',
  page_facing_up: '📄',
  email: '📧',
  speech_balloon: '💬',
  mega: '📣',
  globe_with_meridians: '🌐',
  label: '🏷️',
  test_tube: '🧪',
  microscope: '🔬',
  brain: '🧠',
  robot: '🤖',
  hammer_and_wrench: '🛠️',
  no_entry: '⛔',
  sos: '🆘',
  info: 'ℹ️',
})

function unescapeInlineText(value) {
  const unescaped = value.replace(/\\([\\`*_{}[\]()#+\-.!~>|:$])/g, '$1')
  return decodeHtmlEntities(unescaped)
}

function extractDefinitions(lines) {
  const refLinks = new Map()
  const footnotes = new Map()
  const bodyLines = []

  let inFence = false
  let closingFenceRe = null
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (inFence) {
      bodyLines.push(line)
      if (closingFenceRe && closingFenceRe.test(line)) {
        inFence = false
        closingFenceRe = null
      }
      i += 1
      continue
    }

    const fence = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      inFence = true
      const fenceChar = fence[1][0] === '`' ? '`' : '~'
      closingFenceRe = new RegExp(`^ {0,3}${fenceChar}{${fence[1].length},}[ \\t]*$`)
      bodyLines.push(line)
      i += 1
      continue
    }

    const fnMatch = /^ {0,3}\[\^([^\]]+)\]:[ \t]*(.*)$/.exec(line)
    if (fnMatch) {
      const id = fnMatch[1].trim().toLowerCase()
      const parts = [fnMatch[2].trim()]
      i += 1
      while (i < lines.length && /^(?: {2,}|\t)/.test(lines[i])) {
        parts.push(lines[i].trim())
        i += 1
      }
      if (id) footnotes.set(id, parts.filter(Boolean).join(' '))
      continue
    }

    const refMatch = /^ {0,3}\[([^\]]+)\]:[ \t]*(\S+)(?:[ \t]+(?:"([^"]*)"|'([^']*)'|\(([^)]*)\)))?[ \t]*$/.exec(line)
    if (refMatch) {
      const label = refMatch[1].trim().toLowerCase()
      const href = refMatch[2].replace(/^<|>$/g, '')
      const title = refMatch[3] ?? refMatch[4] ?? refMatch[5] ?? null
      if (label && href && !refLinks.has(label)) {
        refLinks.set(label, { href, title })
      }
      i += 1
      continue
    }

    bodyLines.push(line)
    i += 1
  }

  return { bodyLines, refLinks, footnotes }
}

function createParseContext(options = {}) {
  return {
    resolveImage: typeof options.resolveImage === 'function' ? options.resolveImage : null,
    resolvePageLink: typeof options.resolvePageLink === 'function' ? options.resolvePageLink : null,
    refLinks: new Map(),
    footnotes: new Map(),
    usedFootnotes: [],
    usedFootnoteSet: new Map(),
  }
}

function registerFootnoteUsage(ctx, id) {
  const key = id.trim().toLowerCase()
  if (!ctx.footnotes.has(key)) return null
  if (ctx.usedFootnoteSet.has(key)) return ctx.usedFootnoteSet.get(key)
  const num = ctx.usedFootnotes.length + 1
  ctx.usedFootnoteSet.set(key, num)
  ctx.usedFootnotes.push({ id: key, num, text: ctx.footnotes.get(key) })
  return num
}

const OBSIDIAN_IMAGE_EXT_RE = /\.(?:png|jpe?g|webp|gif|svg|bmp|avif)$/i

function resolveImgNode(src, alt, title, ctx, href = '', obsidianEmbed = null) {
  let finalSrc = src
  if (ctx?.resolveImage && src) {
    const resolved = ctx.resolveImage(src, alt ?? '')
    if (typeof resolved === 'string' && resolved.trim()) finalSrc = resolved
  }
  const attrs = { src: finalSrc, alt: alt ?? '' }
  if (title) attrs.title = title
  if (href) attrs.href = href
  if (typeof obsidianEmbed === 'string' && obsidianEmbed.trim()) {
    attrs.obsidianEmbed = obsidianEmbed.trim()
  }
  return { type: 'image', attrs }
}

function findClosingInlineMath(source, startIndex) {
  // startIndex points at opening '$'
  if (source[startIndex + 1] === '$' || source[startIndex + 1] === undefined) return -1
  if (/\s/.test(source[startIndex + 1])) return -1

  let i = startIndex + 1
  while (i < source.length) {
    const ch = source[i]
    if (ch === '\\' && i + 1 < source.length) {
      i += 2
      continue
    }
    if (ch === '\n') return -1
    if (ch === '$') {
      const prev = source[i - 1]
      const next = source[i + 1]
      if (/\s/.test(prev)) {
        i += 1
        continue
      }
      if (next !== undefined && /\d/.test(next)) {
        i += 1
        continue
      }
      if (next === '$') return -1
      return i
    }
    i += 1
  }
  return -1
}

// Sticky module-level regexes avoid O(N^2) `source.slice(i)` allocations in parseInline.
const RE_INLINE_BR = /<br\s*\/?>/iy
const RE_INLINE_TAG = /<(u|mark|sup|sub|kbd)>([\s\S]*?)<\/\1>/iy
const RE_INLINE_AUTOLINK = /<(https?:\/\/[^\s<>]+|mailto:[^\s<>]+)>/iy
const RE_OBSIDIAN_IMG = /!\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]/y
const RE_INLINE_IMG = /!\[([^\]]*)\]\(([^)]*)\)/y
const RE_EMOJI_SHORTCODE = /:([a-z0-9_+-]{2,32}):/iy
const RE_WIKI_LINK = /\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]/y
const RE_FOOTNOTE_REF = /\[\^([^\]]+)\]/y
const RE_LINKED_IMG = /\[!\[([^\]]*)\]\(([^)]*)\)\]\(([^)]*)\)/y
const RE_INLINE_LINK = /\[([^\]]+)\]\(([^)]*)\)/y
const RE_REF_LINK = /\[([^\]]+)\]\[([^\]]*)\]/y
const RE_BARE_URL = /(https?:\/\/[^\s<>()]+)/iy
const RE_HIGHLIGHT = /==([^\n=][\s\S]*?)==/y
const RE_STRIKE = /~~([\s\S]+?)~~/y
const RE_BOLD_ITALIC_STAR = /\*\*\*([\s\S]+?)\*\*\*/y
const RE_BOLD_ITALIC_UNDER = /___([\s\S]+?)___(?![A-Za-z0-9])/y
const RE_BOLD_STAR = /\*\*([\s\S]+?)\*\*/y
const RE_BOLD_UNDER = /__([\s\S]+?)__(?![A-Za-z0-9])/y
const RE_ITALIC_STAR = /\*([^*\n]+?)\*/y
const RE_ITALIC_UNDER = /_([^_\n]+?)_(?![A-Za-z0-9_])/y

function parseInline(text, ctx) {
  const source = typeof text === 'string' ? text : ''
  const nodes = []
  let buffer = ''

  const flushBuffer = () => {
    if (!buffer) return
    const clean = unescapeInlineText(buffer)
    if (clean) nodes.push({ type: 'text', text: clean })
    buffer = ''
  }

  let i = 0
  while (i < source.length) {
    const ch = source[i]

    // Escaped character
    if (ch === '\\' && i + 1 < source.length) {
      const next = source[i + 1]
      if (next === '\n') {
        flushBuffer()
        nodes.push({ type: 'hardBreak' })
        i += 2
        continue
      }
      buffer += `\\${next}`
      i += 2
      continue
    }

    // 1. Inline code span
    if (ch === '`') {
      let tickLen = 1
      while (i + tickLen < source.length && source[i + tickLen] === '`') tickLen += 1
      const closeRe = '`'.repeat(tickLen)
      let closeIdx = source.indexOf(closeRe, i + tickLen)
      while (closeIdx !== -1) {
        if (source[closeIdx + tickLen] !== '`') break
        closeIdx = source.indexOf(closeRe, closeIdx + tickLen + 1)
      }
      if (closeIdx !== -1) {
        const inner = source.slice(i + tickLen, closeIdx)
        if (!inner.includes('\n')) {
          flushBuffer()
          nodes.push({ type: 'text', marks: [{ type: 'code' }], text: inner })
          i = closeIdx + tickLen
          continue
        }
      }
    }

    // 2. Inline math $...$
    if (ch === '$' && (i === 0 || source[i - 1] !== '$')) {
      const end = findClosingInlineMath(source, i)
      if (end !== -1 && end > i + 1) {
        const latex = source.slice(i + 1, end)
        // Guard against plain currency like "$100" or "$5 and $6"
        if (!/^\d+(?:[.,]\d+)?$/.test(latex.trim())) {
          flushBuffer()
          nodes.push({ type: 'inlineMath', attrs: { latex } })
          i = end + 1
          continue
        }
      }
    }

    // 3. Inline HTML tags: <br>, <u>, <mark>, <sup>, <sub>, and autolinks <url>
    if (ch === '<') {
      RE_INLINE_BR.lastIndex = i
      const br = RE_INLINE_BR.exec(source)
      if (br) {
        flushBuffer()
        nodes.push({ type: 'hardBreak' })
        i += br[0].length
        continue
      }

      RE_INLINE_TAG.lastIndex = i
      const tag = RE_INLINE_TAG.exec(source)
      if (tag) {
        flushBuffer()
        const tagName = tag[1].toLowerCase()
        const markType = tagName === 'u'
          ? 'underline'
          : tagName === 'mark'
            ? 'highlight'
            : tagName === 'sup'
              ? 'superscript'
              : tagName === 'sub'
                ? 'subscript'
                : 'kbd'
        nodes.push(...applyMark(parseInline(tag[2], ctx), { type: markType }))
        i += tag[0].length
        continue
      }

      RE_INLINE_AUTOLINK.lastIndex = i
      const autoLink = RE_INLINE_AUTOLINK.exec(source)
      if (autoLink) {
        flushBuffer()
        const rawHref = autoLink[1]
        const display = rawHref.startsWith('mailto:') ? rawHref.slice(7) : rawHref
        nodes.push({ type: 'text', text: display, marks: [{ type: 'link', attrs: { href: rawHref } }] })
        i += autoLink[0].length
        continue
      }
    }

    // 4. Image ![alt](src) or Obsidian image embed ![[path.png|alt]]
    if (ch === '!' && source[i + 1] === '[') {
      if (source[i + 2] === '[') {
        RE_OBSIDIAN_IMG.lastIndex = i
        const obsImg = RE_OBSIDIAN_IMG.exec(source)
        if (obsImg) {
          const targetPath = obsImg[1].trim()
          if (OBSIDIAN_IMAGE_EXT_RE.test(targetPath)) {
            const alt = (obsImg[2] ?? '').trim() || targetPath
            flushBuffer()
            nodes.push(resolveImgNode(targetPath, alt, null, ctx, '', obsImg[0]))
            i += obsImg[0].length
            continue
          }
          buffer += obsImg[0]
          i += obsImg[0].length
          continue
        }
      }
      RE_INLINE_IMG.lastIndex = i
      const img = RE_INLINE_IMG.exec(source)
      if (img) {
        flushBuffer()
        const target = parseLinkTarget(img[2])
        nodes.push(resolveImgNode(target.href, img[1] ?? '', target.title, ctx))
        i += img[0].length
        continue
      }
    }

    // 4.5. Emoji shortcodes :rocket:
    if (ch === ':') {
      RE_EMOJI_SHORTCODE.lastIndex = i
      const sc = RE_EMOJI_SHORTCODE.exec(source)
      if (sc) {
        const emoji = EMOJI_SHORTCODES[sc[1].toLowerCase()]
        if (emoji) {
          flushBuffer()
          nodes.push({ type: 'text', text: emoji })
          i += sc[0].length
          continue
        }
      }
    }

    // 5. Wiki-link [[Page]] / [[Page|Alias]]
    if (ch === '[' && source[i + 1] === '[') {
      RE_WIKI_LINK.lastIndex = i
      const wiki = RE_WIKI_LINK.exec(source)
      if (wiki) {
        const targetTitle = wiki[1].trim()
        const alias = wiki[2]?.trim() || ''
        if (ctx?.resolvePageLink && targetTitle) {
          const resolved = ctx.resolvePageLink(targetTitle, alias)
          if (resolved && resolved.pageId) {
            flushBuffer()
            nodes.push({
              type: 'pageLink',
              attrs: { pageId: resolved.pageId, title: alias || resolved.title || targetTitle },
            })
            i += wiki[0].length
            continue
          }
        }
        buffer += wiki[0]
        i += wiki[0].length
        continue
      }
    }

    // 6. Footnote reference [^id]
    if (ch === '[' && source[i + 1] === '^') {
      RE_FOOTNOTE_REF.lastIndex = i
      const fnRef = RE_FOOTNOTE_REF.exec(source)
      if (fnRef && ctx) {
        const num = registerFootnoteUsage(ctx, fnRef[1])
        if (num !== null) {
          flushBuffer()
          nodes.push({ type: 'text', text: `[${num}]`, marks: [{ type: 'superscript' }] })
          i += fnRef[0].length
          continue
        }
      }
    }

    // 7. Linked image [![alt](src)](href), inline link [text](url), or reference link [text][ref]
    if (ch === '[') {
      RE_LINKED_IMG.lastIndex = i
      const linkedImg = RE_LINKED_IMG.exec(source)
      if (linkedImg) {
        flushBuffer()
        const imgTarget = parseLinkTarget(linkedImg[2])
        const linkTarget = parseLinkTarget(linkedImg[3])
        nodes.push(resolveImgNode(imgTarget.href, linkedImg[1] ?? '', imgTarget.title, ctx, linkTarget.href))
        i += linkedImg[0].length
        continue
      }

      RE_INLINE_LINK.lastIndex = i
      const inlineLink = RE_INLINE_LINK.exec(source)
      if (inlineLink) {
        flushBuffer()
        const target = parseLinkTarget(inlineLink[2])
        const labelNodes = parseInline(inlineLink[1], ctx)
        if (target.href) {
          nodes.push(...applyMark(labelNodes, { type: 'link', attrs: { href: target.href } }))
        } else {
          nodes.push(...labelNodes)
        }
        i += inlineLink[0].length
        continue
      }

      RE_REF_LINK.lastIndex = i
      const refLink = RE_REF_LINK.exec(source)
      if (refLink && ctx?.refLinks?.size) {
        const refKey = (refLink[2] || refLink[1]).trim().toLowerCase()
        const resolved = ctx.refLinks.get(refKey)
        if (resolved?.href) {
          flushBuffer()
          nodes.push(...applyMark(parseInline(refLink[1], ctx), { type: 'link', attrs: { href: resolved.href } }))
          i += refLink[0].length
          continue
        }
      }
    }

    // 8. Bare URL autolink
    if ((ch === 'h' || ch === 'H') && (i === 0 || /[\s(]/.test(source[i - 1]))) {
      RE_BARE_URL.lastIndex = i
      const bare = RE_BARE_URL.exec(source)
      if (bare) {
        let url = bare[1]
        let trailing = ''
        while (url.length > 0 && /[.,;:!?]$/.test(url)) {
          trailing = url.slice(-1) + trailing
          url = url.slice(0, -1)
        }
        if (url) {
          flushBuffer()
          nodes.push({ type: 'text', text: url, marks: [{ type: 'link', attrs: { href: url } }] })
          if (trailing) buffer += trailing
          i += bare[0].length
          continue
        }
      }
    }

    // 9. Highlight ==...==
    if (ch === '=' && source[i + 1] === '=') {
      RE_HIGHLIGHT.lastIndex = i
      const hl = RE_HIGHLIGHT.exec(source)
      if (hl) {
        flushBuffer()
        nodes.push(...applyMark(parseInline(hl[1], ctx), { type: 'highlight' }))
        i += hl[0].length
        continue
      }
    }

    // 10. Strikethrough ~~...~~
    if (ch === '~' && source[i + 1] === '~') {
      RE_STRIKE.lastIndex = i
      const st = RE_STRIKE.exec(source)
      if (st) {
        flushBuffer()
        nodes.push(...applyMark(parseInline(st[1], ctx), { type: 'strike' }))
        i += st[0].length
        continue
      }
    }

    // 11. Bold+Italic ***...*** / ___...___
    if (ch === '*' && source[i + 1] === '*' && source[i + 2] === '*') {
      RE_BOLD_ITALIC_STAR.lastIndex = i
      const bi = RE_BOLD_ITALIC_STAR.exec(source)
      if (bi) {
        flushBuffer()
        nodes.push(...applyMark(applyMark(parseInline(bi[1], ctx), { type: 'italic' }), { type: 'bold' }))
        i += bi[0].length
        continue
      }
    }
    if (ch === '_' && source[i + 1] === '_' && source[i + 2] === '_') {
      const prevChar = i > 0 ? source[i - 1] : ''
      if (!/[A-Za-z0-9]/.test(prevChar)) {
        RE_BOLD_ITALIC_UNDER.lastIndex = i
        const bi = RE_BOLD_ITALIC_UNDER.exec(source)
        if (bi) {
          flushBuffer()
          nodes.push(...applyMark(applyMark(parseInline(bi[1], ctx), { type: 'italic' }), { type: 'bold' }))
          i += bi[0].length
          continue
        }
      }
    }

    // 12. Bold **...** / __...__
    if (ch === '*' && source[i + 1] === '*') {
      RE_BOLD_STAR.lastIndex = i
      const bold = RE_BOLD_STAR.exec(source)
      if (bold) {
        flushBuffer()
        nodes.push(...applyMark(parseInline(bold[1], ctx), { type: 'bold' }))
        i += bold[0].length
        continue
      }
    }
    if (ch === '_' && source[i + 1] === '_') {
      const prevChar = i > 0 ? source[i - 1] : ''
      if (!/[A-Za-z0-9]/.test(prevChar)) {
        RE_BOLD_UNDER.lastIndex = i
        const bold = RE_BOLD_UNDER.exec(source)
        if (bold) {
          flushBuffer()
          nodes.push(...applyMark(parseInline(bold[1], ctx), { type: 'bold' }))
          i += bold[0].length
          continue
        }
      }
    }

    // 13. Italic *...* / word-safe _..._
    if (ch === '*') {
      RE_ITALIC_STAR.lastIndex = i
      const em = RE_ITALIC_STAR.exec(source)
      if (em) {
        flushBuffer()
        nodes.push(...applyMark(parseInline(em[1], ctx), { type: 'italic' }))
        i += em[0].length
        continue
      }
    }
    if (ch === '_') {
      const prevChar = i > 0 ? source[i - 1] : ''
      if (!/[A-Za-z0-9_]/.test(prevChar)) {
        RE_ITALIC_UNDER.lastIndex = i
        const em = RE_ITALIC_UNDER.exec(source)
        if (em) {
          flushBuffer()
          nodes.push(...applyMark(parseInline(em[1], ctx), { type: 'italic' }))
          i += em[0].length
          continue
        }
      }
    }

    buffer += ch
    i += 1
  }

  flushBuffer()
  return mergeTextNodes(nodes)
}

function paragraphOrSplitImages(inlineNodes) {
  const hasImage = inlineNodes.some(n => n?.type === 'image')
  if (!hasImage) {
    return inlineNodes.length > 0
      ? [{ type: 'paragraph', content: inlineNodes }]
      : [{ type: 'paragraph' }]
  }

  const blocks = []
  let run = []
  const flushRun = () => {
    const trimmed = mergeTextNodes(run)
    if (trimmed.length > 0 && !(trimmed.length === 1 && trimmed[0].type === 'text' && !trimmed[0].text.trim())) {
      blocks.push({ type: 'paragraph', content: trimmed })
    }
    run = []
  }

  for (const node of inlineNodes) {
    if (node?.type === 'image') {
      flushRun()
      blocks.push(node)
    } else {
      run.push(node)
    }
  }
  flushRun()
  return blocks.length > 0 ? blocks : [{ type: 'paragraph' }]
}

function paragraphNode(text, ctx) {
  const content = parseInline(text, ctx)
  return content.length > 0
    ? { type: 'paragraph', content }
    : { type: 'paragraph' }
}

function paragraphBlocksFromLines(rawLines, ctx) {
  const inlineNodes = []
  for (let idx = 0; idx < rawLines.length; idx += 1) {
    const rawLine = rawLines[idx]
    const hasTrailingSpaces = / {2,}$/.test(rawLine)
    const hasTrailingSlash = /(?<!\\)\\$/.test(rawLine)
    let cleaned = rawLine.trim()
    if (hasTrailingSlash) cleaned = cleaned.slice(0, -1).trimEnd()

    const lineNodes = parseInline(cleaned, ctx)
    inlineNodes.push(...lineNodes)

    if (idx < rawLines.length - 1) {
      if (hasTrailingSpaces || hasTrailingSlash) {
        inlineNodes.push({ type: 'hardBreak' })
      } else {
        inlineNodes.push({ type: 'text', text: ' ' })
      }
    }
  }
  return paragraphOrSplitImages(mergeTextNodes(inlineNodes))
}

function leadingIndentWidth(leadingWhitespace) {
  return leadingWhitespace.replace(/\t/g, '    ').length
}

function parseListLine(line) {
  const task = /^(\s*)[-*+]\s+\[([ xX])\]\s+(.*)$/.exec(line)
  if (task) {
    return {
      kind: 'task',
      indent: leadingIndentWidth(task[1]),
      checked: task[2].toLowerCase() === 'x',
      text: task[3],
    }
  }
  const bullet = /^(\s*)[-*+]\s+(.*)$/.exec(line)
  if (bullet) {
    return {
      kind: 'bullet',
      indent: leadingIndentWidth(bullet[1]),
      text: bullet[2],
    }
  }
  const ordered = /^(\s*)(\d+)[.)]\s+(.*)$/.exec(line)
  if (ordered) {
    return {
      kind: 'ordered',
      indent: leadingIndentWidth(ordered[1]),
      start: Number(ordered[2]) || 1,
      text: ordered[3],
    }
  }
  return null
}

function parseList(lines, startIndex, baseIndent, ctx) {
  const first = parseListLine(lines[startIndex])
  const kind = first.kind
  const listType = kind === 'task' ? 'taskList' : kind === 'ordered' ? 'orderedList' : 'bulletList'
  const itemType = kind === 'task' ? 'taskItem' : 'listItem'
  const items = []
  let i = startIndex

  while (i < lines.length) {
    const current = parseListLine(lines[i])
    if (!current || current.indent !== baseIndent || current.kind !== kind) break

    const rawCont = []
    let hasBlank = false
    i += 1

    while (i < lines.length) {
      if (!lines[i].trim()) {
        // Peek ahead past consecutive blank lines to see if this list continues
        let peek = i
        while (peek < lines.length && !lines[peek].trim()) peek += 1
        if (peek >= lines.length) break

        const peekList = parseListLine(lines[peek])
        const peekIndent = leadingIndentWidth((/^(\s*)/.exec(lines[peek])?.[1] ?? ''))
        if (peekList && peekList.indent === baseIndent && peekList.kind === kind) {
          // Loose list: next sibling item continues the same list
          i = peek
          break
        }
        if (peekIndent >= baseIndent + 2) {
          // Indented multi-block content inside the current list item
          hasBlank = true
          while (i < peek) {
            rawCont.push('')
            i += 1
          }
          continue
        }
        break
      }

      const next = parseListLine(lines[i])
      if (next && next.indent === baseIndent && next.kind === kind) break

      const indentation = /^(\s*)/.exec(lines[i])?.[1] ?? ''
      const lineIndent = leadingIndentWidth(indentation)
      if (next && next.indent > baseIndent) {
        rawCont.push(lines[i])
        i += 1
        continue
      }
      if (next) break
      if (lineIndent > baseIndent) {
        rawCont.push(lines[i])
        i += 1
        continue
      }
      break
    }

    while (rawCont.length > 0 && !rawCont[rawCont.length - 1].trim()) rawCont.pop()

    let itemContent
    if (rawCont.length === 0) {
      itemContent = paragraphOrSplitImages(parseInline(current.text, ctx))
    } else {
      // Determine minimum indent of non-empty continuation lines to dedent cleanly
      const indents = rawCont
        .filter(l => l.trim() !== '')
        .map(l => leadingIndentWidth((/^(\s*)/.exec(l)?.[1] ?? '')))
      const minIndent = indents.length > 0 ? Math.min(...indents) : baseIndent + 2
      const dedented = rawCont.map(l => {
        if (!l.trim()) return ''
        const expanded = l.replace(/\t/g, '    ')
        return expanded.slice(Math.min(minIndent, expanded.length))
      })
      const hasBlockCont = hasBlank || dedented.some(l => isBlockStart(l) || parseListLine(l) !== null)
      if (hasBlockCont) {
        itemContent = parseBlocks([current.text, ...(hasBlank ? [''] : []), ...dedented], ctx)
      } else {
        const joinedText = [current.text, ...dedented.map(l => l.trim())].join(' ')
        itemContent = paragraphOrSplitImages(parseInline(joinedText, ctx))
      }
    }

    if (!itemContent || itemContent.length === 0) itemContent = [{ type: 'paragraph' }]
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
  if (/^\s*(?:\[!\[([^\]]*)\]\(([^)]*)\)\]\(([^)]*)\)|!\[([^\]]*)\]\(([^)]*)\))\s*$/.test(line)) {
    return true
  }
  const obs = /^\s*!\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]\s*$/.exec(line)
  return Boolean(obs && OBSIDIAN_IMAGE_EXT_RE.test(obs[1].trim()))
}

function isTocLine(line) {
  return /^ {0,3}(?:\[TOC\]|\[\[_TOC_\]\])[ \t]*$/i.test(line)
}

function isDefinitionLine(line) {
  return /^ {0,3}:[ \t]+(.+)$/.test(line)
}

function isDefinitionListStart(lines, index) {
  if (!Array.isArray(lines) || index + 1 >= lines.length) return false
  const term = lines[index]
  if (!term.trim() || term.trimStart().startsWith(':')) return false
  if (isFenceStart(term) || isHeadingStart(term) || isHorizontalRule(term) || isBlockquoteStart(term) || isImageLine(term) || isDetailsStart(term) || isMathBlockStart(term) || isTocLine(term) || parseListLine(term) !== null) {
    return false
  }
  return isDefinitionLine(lines[index + 1])
}

function parseDefinitionList(lines, startIndex, ctx) {
  const content = []
  let i = startIndex

  while (i < lines.length && isDefinitionListStart(lines, i)) {
    const termText = lines[i].trim()
    content.push({
      type: 'definitionTerm',
      content: parseInline(termText, ctx),
    })
    i += 1
    while (i < lines.length) {
      const defMatch = /^ {0,3}:[ \t]+(.+)$/.exec(lines[i])
      if (!defMatch) break
      content.push({
        type: 'definitionDescription',
        content: [paragraphNode(defMatch[1].trim(), ctx)],
      })
      i += 1
    }
    if (i < lines.length && !lines[i].trim() && i + 1 < lines.length && isDefinitionListStart(lines, i + 1)) {
      i += 1
    }
  }

  return {
    node: { type: 'definitionList', content },
    next: i,
  }
}

function isDetailsStart(line) {
  return /^ {0,3}<details(?:\s[^>]*)?>[ \t]*$/i.test(line)
}

function isMathBlockStart(line) {
  return /^ {0,3}\$\$/.test(line)
}

function isSetextUnderline(line) {
  const m = /^ {0,3}(=+|-+)[ \t]*$/.exec(line)
  if (!m) return null
  return m[1][0] === '=' ? 1 : 2
}

function scanTablePipes(line) {
  const source = typeof line === 'string' ? line : ''
  const pipeIndices = []
  let inCodeTicks = 0
  let i = 0

  while (i < source.length) {
    const ch = source[i]
    if (ch === '\\' && inCodeTicks === 0 && i + 1 < source.length) {
      i += 2
      continue
    }
    if (ch === '`') {
      let run = 1
      while (i + run < source.length && source[i + run] === '`') run += 1
      if (inCodeTicks === 0) {
        inCodeTicks = run
      } else if (inCodeTicks === run) {
        inCodeTicks = 0
      }
      i += run
      continue
    }
    if (ch === '|' && inCodeTicks === 0) {
      pipeIndices.push(i)
    }
    i += 1
  }

  return pipeIndices
}

function hasUnescapedPipe(line) {
  return scanTablePipes(line).length > 0
}

function splitTableRow(line) {
  const source = typeof line === 'string' ? line : ''
  const pipeIndices = scanTablePipes(source)
  if (pipeIndices.length === 0) return [source.trim().replace(/\\\|/g, '|')]

  const rawCells = []
  let start = 0
  for (const pipeIdx of pipeIndices) {
    rawCells.push(source.slice(start, pipeIdx))
    start = pipeIdx + 1
  }
  rawCells.push(source.slice(start))

  if (rawCells.length > 0 && rawCells[0].trim() === '') rawCells.shift()
  if (rawCells.length > 0 && rawCells[rawCells.length - 1].trim() === '') rawCells.pop()

  return rawCells.map(cell => cell.trim().replace(/\\\|/g, '|'))
}

function parseTableDelimiterRow(line) {
  const trimmed = typeof line === 'string' ? line.trim() : ''
  if (!trimmed.includes('|') || !hasUnescapedPipe(trimmed)) return null
  const cells = splitTableRow(trimmed)
  if (cells.length === 0) return null

  const alignments = []
  for (const cell of cells) {
    if (!/^:?-{1,}:?$/.test(cell)) return null
    const left = cell.startsWith(':')
    const right = cell.endsWith(':')
    if (left && right) alignments.push('center')
    else if (left) alignments.push('left')
    else if (right) alignments.push('right')
    else alignments.push(null)
  }
  return alignments
}

function isTableStart(lines, index) {
  if (!Array.isArray(lines) || index + 1 >= lines.length) return false
  const headerLine = lines[index]
  const delimiterLine = lines[index + 1]
  if (!hasUnescapedPipe(headerLine)) return false
  const alignments = parseTableDelimiterRow(delimiterLine)
  if (!alignments || alignments.length === 0) return false
  const headerCells = splitTableRow(headerLine)
  return headerCells.length === alignments.length
}

function buildTableCellNode(type, text, align, ctx) {
  const node = {
    type,
    content: [paragraphNode(text, ctx)],
  }
  if (align) node.attrs = { align }
  return node
}

function parseTable(lines, startIndex, ctx) {
  const headerCells = splitTableRow(lines[startIndex])
  const alignments = parseTableDelimiterRow(lines[startIndex + 1]) ?? []
  const colCount = headerCells.length

  const headerRow = {
    type: 'tableRow',
    content: headerCells.map((cell, colIdx) => (
      buildTableCellNode('tableHeader', cell, alignments[colIdx] ?? null, ctx)
    )),
  }

  const rows = [headerRow]
  let i = startIndex + 2
  while (i < lines.length) {
    const rowLine = lines[i]
    if (!rowLine.trim()) break
    if (
      isFenceStart(rowLine)
      || isHeadingStart(rowLine)
      || isHorizontalRule(rowLine)
      || isBlockquoteStart(rowLine)
    ) {
      break
    }
    if (!hasUnescapedPipe(rowLine)) break

    const rawCells = splitTableRow(rowLine)
    const cells = []
    for (let colIdx = 0; colIdx < colCount; colIdx += 1) {
      const value = colIdx < rawCells.length ? rawCells[colIdx] : ''
      cells.push(buildTableCellNode('tableCell', value, alignments[colIdx] ?? null, ctx))
    }
    rows.push({ type: 'tableRow', content: cells })
    i += 1
  }

  return {
    node: { type: 'table', content: rows },
    next: i,
  }
}

/**
 * Detect whether a Markdown string contains at least one GFM table outside
 * fenced code blocks.
 *
 * @param {unknown} markdown
 * @returns {boolean}
 */
export function hasMarkdownTable(markdown) {
  const source = typeof markdown === 'string' ? markdown : ''
  if (!source.includes('|')) return false
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  let inFence = false
  let closingFenceRe = null

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    if (inFence) {
      if (closingFenceRe && closingFenceRe.test(line)) {
        inFence = false
        closingFenceRe = null
      }
      continue
    }
    const fence = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      inFence = true
      const fenceChar = fence[1][0] === '`' ? '`' : '~'
      closingFenceRe = new RegExp(`^ {0,3}${fenceChar}{${fence[1].length},}[ \\t]*$`)
      continue
    }
    if (isTableStart(lines, i)) return true
  }
  return false
}

/**
 * Fast heuristic checking whether pasted plain text contains Markdown syntax
 * worth converting via `markdownToDoc`.
 *
 * @param {unknown} text
 * @returns {boolean}
 */
export function looksLikeMarkdown(text) {
  const source = typeof text === 'string' ? text : ''
  if (!source.trim()) return false
  if (hasMarkdownTable(source)) return true

  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    if (isFenceStart(line)) return true
    if (/^ {0,3}#{1,6}[ \t]+/.test(line)) return true
    if (/^ {0,3}>[ \t]+/.test(line)) return true
    if (/^ {0,3}[-*+][ \t]+\[[ xX]\][ \t]+/.test(line)) return true
    if (/^ {0,3}[-*+][ \t]+\S/.test(line)) return true
    if (/^ {0,3}\d+[.)][ \t]+\S/.test(line)) return true
    if (isHorizontalRule(line) && lines.length > 1) return true
    if (isDetailsStart(line)) return true
    if (/^ {0,3}\$\$/.test(line)) return true
    if (/^ {0,3}\[\^[^\]]+\]:/.test(line)) return true
    if (/^ {0,3}\[[^\]]+\]:\s*\S+/.test(line)) return true
    if (i > 0 && lines[i - 1].trim() && isSetextUnderline(line) !== null) return true
  }

  // Strong inline Markdown signals
  if (/\*\*[^*\n]+\*\*/.test(source)) return true
  if (/__[^_\n]+__/.test(source)) return true
  if (/~~[^~\n]+~~/.test(source)) return true
  if (/==[^=\n]+==/.test(source)) return true
  if (/`[^`\n]+`/.test(source)) return true
  if (/!\[[^\]]*\]\([^)]+\)/.test(source)) return true
  if (/\[[^\]]+\]\([^)]+\)/.test(source)) return true
  if (/<u>[\s\S]+?<\/u>/i.test(source)) return true
  if (/<mark>[\s\S]+?<\/mark>/i.test(source)) return true
  if (/<kbd>[\s\S]+?<\/kbd>/i.test(source)) return true
  if (/(?:^|\n) {0,3}(?:\[TOC\]|\[\[_TOC_\]\])[ \t]*(?:\n|$)/i.test(source)) return true
  if (/(?:^|\n)[^\n]+\n {0,3}:[ \t]+\S/.test(source)) return true
  if (/\$(?!\s)[^$\n]+(?<!\s)\$(?!\d)/.test(source)) {
    const match = /\$(?!\s)([^$\n]+)(?<!\s)\$(?!\d)/.exec(source)
    if (match && !/^\d+(?:[.,]\d+)?$/.test(match[1].trim())) return true
  }

  return false
}

function isBlockStart(line) {
  return isFenceStart(line)
    || isHeadingStart(line)
    || isHorizontalRule(line)
    || isBlockquoteStart(line)
    || isImageLine(line)
    || isTocLine(line)
    || isDetailsStart(line)
    || isMathBlockStart(line)
    || parseListLine(line) !== null
}

const CALLOUT_STYLES = {
  NOTE: { emoji: '💡', color: 'blue' },
  TIP: { emoji: '💡', color: 'green' },
  WARNING: { emoji: '⚠️', color: 'yellow' },
  IMPORTANT: { emoji: '❗', color: 'red' },
  CAUTION: { emoji: '🛑', color: 'red' },
}

function parseBlocks(lines, ctx) {
  const content = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i += 1
      continue
    }

    // 1. Fenced code block
    const fence = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (fence) {
      const fenceChar = fence[1][0] === '`' ? '`' : '~'
      const closing = new RegExp(`^ {0,3}${fenceChar}{${fence[1].length},}[ \\t]*$`)
      const info = fence[2].trim()
      const language = info ? info.split(/\s+/)[0] : null
      const code = []
      i += 1
      while (i < lines.length) {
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

    // 2. Indented code block (4 spaces or tab)
    if (/^(?: {4}|\t)/.test(line)) {
      const code = []
      while (i < lines.length) {
        if (/^(?: {4}|\t)/.test(lines[i])) {
          code.push(lines[i].replace(/^(?: {4}|\t)/, ''))
          i += 1
        } else if (!lines[i].trim()) {
          code.push('')
          i += 1
        } else {
          break
        }
      }
      while (code.length > 0 && code[code.length - 1] === '') code.pop()
      content.push({
        type: 'codeBlock',
        attrs: { language: null },
        content: code.length > 0 ? [{ type: 'text', text: code.join('\n') }] : [],
      })
      continue
    }

    // 3. Block math $$...$$
    const singleMath = /^ {0,3}\$\$(.+?)\$\$[ \t]*$/.exec(line)
    if (singleMath) {
      content.push({
        type: 'mathBlock',
        attrs: { latex: singleMath[1].trim() },
      })
      i += 1
      continue
    }
    if (/^ {0,3}\$\$[ \t]*$/.test(line)) {
      const mathLines = []
      i += 1
      while (i < lines.length) {
        if (/^ {0,3}\$\$[ \t]*$/.test(lines[i])) {
          i += 1
          break
        }
        mathLines.push(lines[i])
        i += 1
      }
      content.push({
        type: 'mathBlock',
        attrs: { latex: mathLines.join('\n').trim() },
      })
      continue
    }

    // 4. HTML <details><summary>...</summary>...</details> -> toggle
    if (isDetailsStart(line)) {
      const isOpen = /\bopen\b/i.test(line)
      let depth = 1
      const innerLines = []
      i += 1
      while (i < lines.length) {
        const cur = lines[i]
        if (isDetailsStart(cur)) depth += 1
        else if (/^ {0,3}<\/details>[ \t]*$/i.test(cur)) {
          depth -= 1
          if (depth === 0) {
            i += 1
            break
          }
        }
        innerLines.push(cur)
        i += 1
      }
      let title = 'Toggle'
      let bodyLines = innerLines
      const firstNonEmpty = innerLines.findIndex(l => l.trim() !== '')
      if (firstNonEmpty !== -1) {
        const summaryMatch = /^ {0,3}<summary>([\s\S]*?)<\/summary>[ \t]*$/i.exec(innerLines[firstNonEmpty])
        if (summaryMatch) {
          title = summaryMatch[1].trim() || 'Toggle'
          bodyLines = innerLines.slice(firstNonEmpty + 1)
        }
      }
      const children = parseBlocks(bodyLines, ctx)
      content.push({
        type: 'toggle',
        attrs: { title, open: isOpen },
        content: children.length > 0 ? children : [{ type: 'paragraph' }],
      })
      continue
    }

    // 5. ATX Heading
    const heading = /^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec(line)
    if (heading) {
      let text = heading[2] ?? ''
      text = text.replace(/[ \t]+#+[ \t]*$/, '')
      content.push({
        type: 'heading',
        attrs: { level: Math.min(3, heading[1].length) },
        content: parseInline(text, ctx),
      })
      i += 1
      continue
    }

    // 6. Horizontal rule
    if (isHorizontalRule(line)) {
      content.push({ type: 'horizontalRule' })
      i += 1
      continue
    }

    // 7. Blockquote / Callout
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
        const children = parseBlocks(bodyLines, ctx)
        content.push({
          type: 'callout',
          attrs: { emoji: style.emoji, color: style.color },
          content: children.length > 0 ? children : [{ type: 'paragraph' }],
        })
      } else {
        const children = parseBlocks(quoteLines, ctx)
        content.push({
          type: 'blockquote',
          content: children.length > 0 ? children : [{ type: 'paragraph' }],
        })
      }
      continue
    }

    // 8. Standalone image or linked-image line
    const linkedImageMatch = /^\s*\[!\[([^\]]*)\]\(([^)]*)\)\]\(([^)]*)\)\s*$/.exec(line)
    if (linkedImageMatch) {
      const imgTarget = parseLinkTarget(linkedImageMatch[2])
      const linkTarget = parseLinkTarget(linkedImageMatch[3])
      content.push(resolveImgNode(imgTarget.href, linkedImageMatch[1] ?? '', imgTarget.title, ctx, linkTarget.href))
      i += 1
      continue
    }
    const imageMatch = /^\s*!\[([^\]]*)\]\(([^)]*)\)\s*$/.exec(line)
    if (imageMatch) {
      const target = parseLinkTarget(imageMatch[2])
      content.push(resolveImgNode(target.href, imageMatch[1] ?? '', target.title, ctx))
      i += 1
      continue
    }
    const obsImageMatch = /^\s*!\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]\s*$/.exec(line)
    if (obsImageMatch && OBSIDIAN_IMAGE_EXT_RE.test(obsImageMatch[1].trim())) {
      const targetPath = obsImageMatch[1].trim()
      const alt = (obsImageMatch[2] ?? '').trim() || targetPath
      content.push(resolveImgNode(targetPath, alt, null, ctx, '', obsImageMatch[0].trim()))
      i += 1
      continue
    }

    // 8.5. Table of contents [TOC]
    if (isTocLine(line)) {
      content.push({ type: 'tableOfContents' })
      i += 1
      continue
    }

    // 9. Lists
    const listLine = parseListLine(line)
    if (listLine) {
      const list = parseList(lines, i, listLine.indent, ctx)
      content.push(list.node)
      i = list.next
      continue
    }

    // 10. GFM Table
    if (isTableStart(lines, i)) {
      const table = parseTable(lines, i, ctx)
      content.push(table.node)
      i = table.next
      continue
    }

    // 10.5. Definition list
    if (isDefinitionListStart(lines, i)) {
      const dl = parseDefinitionList(lines, i, ctx)
      content.push(dl.node)
      i = dl.next
      continue
    }

    // 11. Setext heading (single line followed by === or ---)
    if (i + 1 < lines.length) {
      const setextLevel = isSetextUnderline(lines[i + 1])
      if (setextLevel !== null && line.trim()) {
        content.push({
          type: 'heading',
          attrs: { level: setextLevel },
          content: parseInline(line.trim(), ctx),
        })
        i += 2
        continue
      }
    }

    // 12. Paragraph (with hard line breaks & inline image splitting)
    const paragraphLines = [line]
    i += 1
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i]) && !isTableStart(lines, i) && !isDefinitionListStart(lines, i)) {
      if (isSetextUnderline(lines[i]) !== null) break
      paragraphLines.push(lines[i])
      i += 1
    }
    content.push(...paragraphBlocksFromLines(paragraphLines, ctx))
  }

  return content
}

/**
 * Convert a Markdown document to a TipTap-compatible JSON document.
 *
 * @param {unknown} markdown
 * @param {{
 *   resolveImage?: (src: string, alt: string) => string | undefined | null,
 *   resolvePageLink?: (title: string, alias: string) => { pageId: string, title?: string } | null | undefined,
 * }} [options]
 * @returns {{ type: 'doc', content: any[] }}
 */
export function markdownToDoc(markdown, options = {}) {
  const source = typeof markdown === 'string' ? markdown : ''
  const { body } = parseFrontmatter(source)
  const normalized = body.replace(/\r\n?/g, '\n')
  const { bodyLines, refLinks, footnotes } = extractDefinitions(normalized.split('\n'))

  const ctx = createParseContext(options)
  ctx.refLinks = refLinks
  ctx.footnotes = footnotes

  const content = parseBlocks(bodyLines, ctx)

  if (ctx.usedFootnotes.length > 0) {
    content.push({ type: 'horizontalRule' })
    content.push({
      type: 'orderedList',
      attrs: { start: 1 },
      content: ctx.usedFootnotes.map(fn => ({
        type: 'listItem',
        content: [paragraphNode(fn.text, ctx)],
      })),
    })
  }

  return {
    type: 'doc',
    content: content.length > 0 ? content : [{ type: 'paragraph' }],
  }
}
