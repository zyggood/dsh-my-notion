/**
 * Custom TipTap Notion blocks implemented with lightweight pure ProseMirror
 * NodeViews (zero React-per-block wrapper overhead for 60fps typing).
 */
import { Extension, Mark, Node, mergeAttributes, wrappingInputRule } from '@tiptap/core'
import Image from '@tiptap/extension-image'
import TaskItem from '@tiptap/extension-task-item'

import { CALLOUT_COLORS, CURATED_EMOJIS } from '../constants'

export const Superscript = Mark.create({
  name: 'superscript',
  parseHTML() {
    return [{ tag: 'sup' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['sup', mergeAttributes(HTMLAttributes), 0]
  },
})

export const Subscript = Mark.create({
  name: 'subscript',
  parseHTML() {
    return [{ tag: 'sub' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['sub', mergeAttributes(HTMLAttributes), 0]
  },
})

export const Kbd = Mark.create({
  name: 'kbd',
  parseHTML() {
    return [{ tag: 'kbd' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['kbd', mergeAttributes(HTMLAttributes, { class: 'mn-kbd' }), 0]
  },
})

export const DefinitionList = Node.create({
  name: 'definitionList',
  group: 'block',
  content: '(definitionTerm definitionDescription+)+',
  defining: true,
  parseHTML() {
    return [{ tag: 'dl' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['dl', mergeAttributes(HTMLAttributes, { class: 'mn-dl' }), 0]
  },
})

export const DefinitionTerm = Node.create({
  name: 'definitionTerm',
  content: 'inline*',
  defining: true,
  parseHTML() {
    return [{ tag: 'dt' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['dt', mergeAttributes(HTMLAttributes, { class: 'mn-dt' }), 0]
  },
})

export const DefinitionDescription = Node.create({
  name: 'definitionDescription',
  content: 'block+',
  defining: true,
  parseHTML() {
    return [{ tag: 'dd' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['dd', mergeAttributes(HTMLAttributes, { class: 'mn-dd' }), 0]
  },
})

export function createTableOfContentsExtension(getT: () => (key: string) => string) {
  return Node.create({
    name: 'tableOfContents',
    group: 'block',
    atom: true,
    selectable: true,

    parseHTML() {
      return [{ tag: 'div[data-type="toc"]' }]
    },

    renderHTML({ HTMLAttributes }) {
      return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'toc', class: 'mn-toc' }), '[TOC]']
    },

    addNodeView() {
      return ({ editor }) => {
        const dom = document.createElement('div')
        dom.dataset.type = 'toc'
        dom.className = 'mn-toc'
        dom.contentEditable = 'false'

        const header = document.createElement('div')
        header.className = 'mn-toc-title'

        const list = document.createElement('div')
        list.className = 'mn-toc-list'

        dom.appendChild(header)
        dom.appendChild(list)

        let refreshTimer: number | null = null
        let lastSig = '__init__'

        const refresh = () => {
          const t = getT()
          header.textContent = t('toc.title')
          const headings: Array<{ level: number; text: string; pos: number }> = []
          let sig = `${t('toc.title')}\n`
          editor.state.doc.descendants((node, pos) => {
            if (node.type.name === 'heading') {
              const text = node.textContent.trim()
              if (text) {
                const level = Math.min(3, Math.max(1, Number(node.attrs.level) || 1))
                headings.push({ level, text, pos })
                sig += `${level}:${pos}:${text}\n`
              }
            }
          })
          if (sig === lastSig) return
          lastSig = sig
          list.innerHTML = ''
          if (headings.length === 0) {
            const empty = document.createElement('div')
            empty.className = 'mn-toc-empty'
            empty.textContent = t('toc.empty')
            list.appendChild(empty)
            return
          }
          for (const h of headings) {
            const btn = document.createElement('button')
            btn.type = 'button'
            btn.className = `mn-toc-item level-${h.level}`
            btn.textContent = h.text
            btn.addEventListener('mousedown', (e) => {
              e.preventDefault()
              e.stopPropagation()
            })
            btn.addEventListener('click', (e) => {
              e.preventDefault()
              e.stopPropagation()
              try {
                const targetDom = editor.view.nodeDOM(h.pos)
                if (targetDom instanceof HTMLElement) {
                  targetDom.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
                editor.chain().focus(h.pos + 1).run()
              } catch {
                // Ignore stale pos.
              }
            })
            list.appendChild(btn)
          }
        }

        const onTx = ({ transaction }: { transaction: { docChanged: boolean } }) => {
          if (!transaction.docChanged) return
          if (refreshTimer !== null) window.clearTimeout(refreshTimer)
          refreshTimer = window.setTimeout(() => {
            refreshTimer = null
            refresh()
          }, 150)
        }
        editor.on('transaction', onTx)
        refresh()

        return {
          dom,
          stopEvent(event) {
            return event.target instanceof globalThis.Node && dom.contains(event.target)
          },
          ignoreMutation() {
            return true
          },
          destroy() {
            if (refreshTimer !== null) {
              window.clearTimeout(refreshTimer)
              refreshTimer = null
            }
            editor.off('transaction', onTx)
          },
        }
      }
    },
  })
}

/**
 * Adds a `bgColor` global attribute to top-level text/container blocks so the
 * 6-dot block menu can tint any block.
 */
export const BlockBackground = Extension.create({
  name: 'blockBackground',
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading', 'blockquote', 'callout', 'toggle', 'bulletList', 'orderedList', 'taskList', 'codeBlock'],
        attributes: {
          bgColor: {
            default: null,
            parseHTML: element => element.getAttribute('data-bg-color') || null,
            renderHTML: attributes => {
              if (!attributes.bgColor) return {}
              return { 'data-bg-color': attributes.bgColor }
            },
          },
        },
      },
    ]
  },
})

/**
 * Extend TaskItem so both `[ ] ` AND `[] ` trigger a to-do item input rule.
 */
export const NotionTaskItem = TaskItem.extend({
  addInputRules() {
    return [
      ...(this.parent?.() ?? []),
      wrappingInputRule({
        find: /^\s*\[\]\s$/,
        type: this.type,
        getAttributes: () => ({ checked: false }),
      }),
    ]
  },
})

/**
 * Callout block: emoji icon (click to cycle/pick) + tint background + nested block content.
 */
export const Callout = Node.create({
  name: 'callout',
  group: 'block',
  content: 'block+',
  defining: true,

  addAttributes() {
    return {
      emoji: {
        default: '💡',
        parseHTML: el => el.getAttribute('data-emoji') || '💡',
        renderHTML: attrs => ({ 'data-emoji': attrs.emoji || '💡' }),
      },
      color: {
        default: 'blue',
        parseHTML: el => el.getAttribute('data-color') || 'blue',
        renderHTML: attrs => ({ 'data-color': attrs.color || 'blue' }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="callout"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'callout', class: 'mn-callout' }), 0]
  },

  addNodeView() {
    return ({ node, editor, getPos }) => {
      const dom = document.createElement('div')
      dom.dataset.type = 'callout'
      dom.className = 'mn-callout'
      dom.dataset.color = String(node.attrs.color || 'blue')
      dom.dataset.emoji = String(node.attrs.emoji || '💡')
      if (node.attrs.bgColor) dom.dataset.bgColor = String(node.attrs.bgColor)

      const emojiBtn = document.createElement('button')
      emojiBtn.type = 'button'
      emojiBtn.className = 'mn-callout-emoji'
      emojiBtn.contentEditable = 'false'
      emojiBtn.textContent = String(node.attrs.emoji || '💡')
      emojiBtn.title = 'Click to change icon (Shift+click for color)'

      emojiBtn.addEventListener('mousedown', (event) => {
        event.preventDefault()
        event.stopPropagation()
      })
      emojiBtn.addEventListener('click', (event) => {
        event.preventDefault()
        event.stopPropagation()
        const pos = typeof getPos === 'function' ? getPos() : undefined
        if (typeof pos !== 'number') return
        const currentNode = editor.state.doc.nodeAt(pos)
        if (!currentNode) return
        if (event.shiftKey) {
          const idx = CALLOUT_COLORS.findIndex(c => c.id === currentNode.attrs.color)
          const next = CALLOUT_COLORS[(idx + 1) % CALLOUT_COLORS.length].id
          editor.view.dispatch(
            editor.state.tr.setNodeMarkup(pos, undefined, { ...currentNode.attrs, color: next }),
          )
        } else {
          const palette = ['💡', '⚠️', '✅', '🔥', '📌', '❓', '🧠', ...CURATED_EMOJIS.slice(0, 6)]
          const idx = palette.indexOf(String(currentNode.attrs.emoji || '💡'))
          const next = palette[(idx + 1) % palette.length]
          editor.view.dispatch(
            editor.state.tr.setNodeMarkup(pos, undefined, { ...currentNode.attrs, emoji: next }),
          )
        }
      })

      const contentDOM = document.createElement('div')
      contentDOM.className = 'mn-callout-body'

      dom.appendChild(emojiBtn)
      dom.appendChild(contentDOM)

      return {
        dom,
        contentDOM,
        update(updatedNode) {
          if (updatedNode.type.name !== 'callout') return false
          const emoji = String(updatedNode.attrs.emoji || '💡')
          const color = String(updatedNode.attrs.color || 'blue')
          emojiBtn.textContent = emoji
          dom.dataset.emoji = emoji
          dom.dataset.color = color
          if (updatedNode.attrs.bgColor) dom.dataset.bgColor = String(updatedNode.attrs.bgColor)
          else delete dom.dataset.bgColor
          return true
        },
        ignoreMutation(mutation) {
          return mutation.target === emojiBtn || emojiBtn.contains(mutation.target)
        },
      }
    }
  },
})

/**
 * Toggle / Collapsible block: clickable disclosure triangle + editable title
 * input + collapsible nested block content.
 */
export const Toggle = Node.create({
  name: 'toggle',
  group: 'block',
  content: 'block+',
  defining: true,

  addAttributes() {
    return {
      title: {
        default: '',
        parseHTML: el => el.getAttribute('data-title') || '',
        renderHTML: attrs => ({ 'data-title': attrs.title || '' }),
      },
      open: {
        default: true,
        parseHTML: el => el.getAttribute('data-open') !== 'false',
        renderHTML: attrs => ({ 'data-open': attrs.open ? 'true' : 'false' }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="toggle"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'toggle', class: 'mn-toggle' }), 0]
  },

  addNodeView() {
    return ({ node, editor, getPos }) => {
      const dom = document.createElement('div')
      dom.dataset.type = 'toggle'
      dom.className = 'mn-toggle'
      dom.dataset.open = node.attrs.open ? 'true' : 'false'
      if (node.attrs.bgColor) dom.dataset.bgColor = String(node.attrs.bgColor)

      const head = document.createElement('div')
      head.className = 'mn-toggle-head'
      head.contentEditable = 'false'

      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = `mn-toggle-btn${node.attrs.open ? ' open' : ''}`
      btn.textContent = '▶'
      btn.setAttribute('aria-label', 'Toggle section')

      const titleInput = document.createElement('input')
      titleInput.type = 'text'
      titleInput.className = 'mn-toggle-title'
      titleInput.placeholder = 'Toggle heading'
      titleInput.value = String(node.attrs.title || '')

      const contentDOM = document.createElement('div')
      contentDOM.className = `mn-toggle-body${node.attrs.open ? '' : ' collapsed'}`

      btn.addEventListener('mousedown', (event) => {
        event.preventDefault()
        event.stopPropagation()
      })
      btn.addEventListener('click', (event) => {
        event.preventDefault()
        event.stopPropagation()
        const pos = typeof getPos === 'function' ? getPos() : undefined
        if (typeof pos !== 'number') return
        const currentNode = editor.state.doc.nodeAt(pos)
        if (!currentNode) return
        editor.view.dispatch(
          editor.state.tr.setNodeMarkup(pos, undefined, { ...currentNode.attrs, open: !currentNode.attrs.open }),
        )
      })

      titleInput.addEventListener('input', () => {
        const pos = typeof getPos === 'function' ? getPos() : undefined
        if (typeof pos !== 'number') return
        const currentNode = editor.state.doc.nodeAt(pos)
        if (!currentNode) return
        editor.view.dispatch(
          editor.state.tr.setNodeMarkup(pos, undefined, { ...currentNode.attrs, title: titleInput.value }),
        )
      })
      titleInput.addEventListener('keydown', (event) => {
        event.stopPropagation()
        if (event.key === 'Enter') {
          event.preventDefault()
          const pos = typeof getPos === 'function' ? getPos() : undefined
          if (typeof pos !== 'number') return
          const currentNode = editor.state.doc.nodeAt(pos)
          if (!currentNode) return
          if (!currentNode.attrs.open) {
            editor.view.dispatch(
              editor.state.tr.setNodeMarkup(pos, undefined, { ...currentNode.attrs, open: true }),
            )
          }
          editor.commands.focus(pos + 2)
        }
      })

      head.appendChild(btn)
      head.appendChild(titleInput)
      dom.appendChild(head)
      dom.appendChild(contentDOM)

      return {
        dom,
        contentDOM,
        update(updatedNode) {
          if (updatedNode.type.name !== 'toggle') return false
          const isOpen = updatedNode.attrs.open !== false
          dom.dataset.open = isOpen ? 'true' : 'false'
          btn.className = `mn-toggle-btn${isOpen ? ' open' : ''}`
          contentDOM.className = `mn-toggle-body${isOpen ? '' : ' collapsed'}`
          const nextTitle = String(updatedNode.attrs.title || '')
          if (document.activeElement !== titleInput && titleInput.value !== nextTitle) {
            titleInput.value = nextTitle
          }
          if (updatedNode.attrs.bgColor) dom.dataset.bgColor = String(updatedNode.attrs.bgColor)
          else delete dom.dataset.bgColor
          return true
        },
        stopEvent(event) {
          return event.target === titleInput || event.target === btn
        },
        ignoreMutation(mutation) {
          return head.contains(mutation.target)
        },
      }
    }
  },
})

/**
 * Column child node inside `columns`.
 */
export const Column = Node.create({
  name: 'column',
  content: 'block+',
  isolating: true,
  defining: true,

  parseHTML() {
    return [{ tag: 'div[data-type="column"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'column', class: 'mn-column' }), 0]
  },
})

/**
 * Multi-column layout container (`/2col`, `/3col`).
 */
export const Columns = Node.create({
  name: 'columns',
  group: 'block',
  content: 'column+',
  defining: true,

  addAttributes() {
    return {
      count: {
        default: 2,
        parseHTML: el => Number(el.getAttribute('data-count')) || 2,
        renderHTML: attrs => ({ 'data-count': String(attrs.count || 2) }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="columns"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'columns', class: 'mn-columns' }), 0]
  },
})

/**
 * Inline Page Link (`[[Page]]`): stores `{ pageId, title }`, click navigates.
 */
export function createPageLinkExtension(onNavigate: (pageId: string) => void) {
  return Node.create({
    name: 'pageLink',
    group: 'inline',
    inline: true,
    atom: true,
    selectable: true,

    addAttributes() {
      return {
        pageId: {
          default: '',
          parseHTML: el => el.getAttribute('data-page-id') || '',
          renderHTML: attrs => ({ 'data-page-id': attrs.pageId || '' }),
        },
        title: {
          default: 'Untitled',
          parseHTML: el => el.getAttribute('data-title') || el.textContent || 'Untitled',
          renderHTML: attrs => ({ 'data-title': attrs.title || 'Untitled' }),
        },
      }
    },

    parseHTML() {
      return [{ tag: 'span[data-type="page-link"]' }]
    },

    renderHTML({ HTMLAttributes }) {
      return [
        'span',
        mergeAttributes(HTMLAttributes, { 'data-type': 'page-link', class: 'mn-page-link' }),
        `📄 ${HTMLAttributes['data-title'] || 'Untitled'}`,
      ]
    },

    addNodeView() {
      return ({ node }) => {
        let currentPageId = String(node.attrs.pageId || '')
        const span = document.createElement('span')
        span.dataset.type = 'page-link'
        span.dataset.pageId = currentPageId
        span.dataset.title = String(node.attrs.title || 'Untitled')
        span.className = 'mn-page-link'
        span.style.cursor = 'pointer'
        span.contentEditable = 'false'
        span.textContent = `📄 ${node.attrs.title || 'Untitled'}`

        span.addEventListener('mousedown', (event) => {
          if (event.button === 0) {
            event.preventDefault()
            event.stopPropagation()
          }
        })

        span.addEventListener('click', (event) => {
          event.preventDefault()
          event.stopPropagation()
          if (currentPageId) onNavigate(currentPageId)
        })

        return {
          dom: span,
          stopEvent(event) {
            if (event.type === 'click') return true
            if (event instanceof MouseEvent && event.type === 'mousedown' && event.button === 0) return true
            return false
          },
          update(updatedNode) {
            if (updatedNode.type.name !== 'pageLink') return false
            currentPageId = String(updatedNode.attrs.pageId || '')
            span.dataset.pageId = currentPageId
            span.dataset.title = String(updatedNode.attrs.title || 'Untitled')
            span.textContent = `📄 ${updatedNode.attrs.title || 'Untitled'}`
            return true
          },
        }
      }
    },
  })
}

/**
 * Resizable image block backed by `/api/dsh-my-notion/asset?id=...`.
 */
export const ResizableImage = Image.extend({
  name: 'image',
  group: 'block',
  inline: false,
  draggable: true,

  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: '100%',
        parseHTML: el => el.getAttribute('data-width') || '100%',
        renderHTML: attrs => ({ 'data-width': attrs.width || '100%' }),
      },
      href: {
        default: null,
        parseHTML: el => el.getAttribute('data-href') || null,
        renderHTML: attrs => (attrs.href ? { 'data-href': attrs.href } : {}),
      },
      obsidianEmbed: {
        default: null,
        parseHTML: el => el.getAttribute('data-obsidian-embed') || null,
        renderHTML: attrs => (attrs.obsidianEmbed ? { 'data-obsidian-embed': attrs.obsidianEmbed } : {}),
      },
    }
  },

  addNodeView() {
    const widths = [
      { label: 'S', value: '35%' },
      { label: 'M', value: '60%' },
      { label: 'L', value: '82%' },
      { label: 'Full', value: '100%' },
    ]
    return ({ node, editor, getPos }) => {
      const wrap = document.createElement('div')
      wrap.className = 'mn-image-block'
      wrap.contentEditable = 'false'

      const frame = document.createElement('div')
      frame.className = 'mn-image-frame'
      frame.style.width = String(node.attrs.width || '100%')

      const img = document.createElement('img')
      img.src = String(node.attrs.src || '')
      img.alt = String(node.attrs.alt || '')
      img.loading = 'lazy'

      const linkBadge = document.createElement('a')
      linkBadge.className = 'mn-image-link-badge'
      linkBadge.target = '_blank'
      linkBadge.rel = 'noopener noreferrer'
      linkBadge.textContent = '↗'
      const syncHref = (rawHref: unknown) => {
        const href = typeof rawHref === 'string' ? rawHref.trim() : ''
        if (href && /^https?:\/\//i.test(href)) {
          linkBadge.href = href
          linkBadge.title = href
          linkBadge.style.display = 'inline-flex'
          img.style.cursor = 'pointer'
          wrap.dataset.linked = 'true'
        } else {
          linkBadge.removeAttribute('href')
          linkBadge.style.display = 'none'
          img.style.cursor = ''
          delete wrap.dataset.linked
        }
      }
      syncHref(node.attrs.href)
      img.addEventListener('click', (e) => {
        const href = linkBadge.getAttribute('href')
        if (href && (e.ctrlKey || e.metaKey || linkBadge.style.display === 'inline-flex')) {
          e.stopPropagation()
          window.open(href, '_blank', 'noopener,noreferrer')
        }
      })

      const controls = document.createElement('div')
      controls.className = 'mn-image-controls'

      const buttons = widths.map(({ label, value }) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.textContent = label
        if ((node.attrs.width || '100%') === value) b.classList.add('active')
        b.addEventListener('mousedown', (e) => {
          e.preventDefault()
          e.stopPropagation()
        })
        b.addEventListener('click', (e) => {
          e.preventDefault()
          e.stopPropagation()
          const pos = typeof getPos === 'function' ? getPos() : undefined
          if (typeof pos !== 'number') return
          const cur = editor.state.doc.nodeAt(pos)
          if (!cur) return
          editor.view.dispatch(
            editor.state.tr.setNodeMarkup(pos, undefined, { ...cur.attrs, width: value }),
          )
        })
        controls.appendChild(b)
        return { b, value }
      })

      frame.appendChild(img)
      frame.appendChild(linkBadge)
      frame.appendChild(controls)
      wrap.appendChild(frame)

      return {
        dom: wrap,
        update(updatedNode) {
          if (updatedNode.type.name !== 'image') return false
          img.src = String(updatedNode.attrs.src || '')
          img.alt = String(updatedNode.attrs.alt || '')
          syncHref(updatedNode.attrs.href)
          const w = String(updatedNode.attrs.width || '100%')
          frame.style.width = w
          for (const { b, value } of buttons) {
            b.classList.toggle('active', value === w)
          }
          return true
        },
        selectNode() {
          wrap.classList.add('selected')
        },
        deselectNode() {
          wrap.classList.remove('selected')
        },
      }
    }
  },
})

function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function fileBadgeIcon(mimeType: string, name: string): string {
  const m = (mimeType || '').toLowerCase()
  const lower = (name || '').toLowerCase()
  if (m === 'application/pdf' || lower.endsWith('.pdf')) return '📕'
  if (m.startsWith('audio/')) return '🎧'
  if (m.startsWith('video/')) return '🎬'
  if (m.includes('zip') || lower.endsWith('.zip')) return '🗜️'
  if (m.includes('spreadsheet') || lower.endsWith('.xlsx') || lower.endsWith('.csv')) return '📊'
  if (m.includes('presentation') || lower.endsWith('.pptx')) return '📽️'
  if (m.includes('word') || lower.endsWith('.docx')) return '📘'
  return '📎'
}

/**
 * File / PDF attachment block with pure-DOM NodeView and toggleable PDF preview.
 */
export const FileAttachment = Node.create({
  name: 'fileAttachment',
  group: 'block',
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return {
      assetId: { default: '' },
      url: { default: '' },
      name: { default: 'file' },
      mimeType: { default: 'application/octet-stream' },
      size: { default: 0 },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="file-attachment"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'file-attachment', class: 'mn-file-card' })]
  },

  addNodeView() {
    return ({ node }) => {
      const dom = document.createElement('div')
      dom.dataset.type = 'file-attachment'
      dom.className = 'mn-file-card-wrap'
      dom.contentEditable = 'false'

      let previewOpen = false
      let previewEl: HTMLIFrameElement | null = null

      const card = document.createElement('div')
      card.className = 'mn-file-card'

      const iconEl = document.createElement('span')
      iconEl.className = 'mn-file-icon'

      const info = document.createElement('div')
      info.className = 'mn-file-info'
      const nameEl = document.createElement('div')
      nameEl.className = 'mn-file-name'
      const metaEl = document.createElement('div')
      metaEl.className = 'mn-file-meta'
      info.appendChild(nameEl)
      info.appendChild(metaEl)

      const actions = document.createElement('div')
      actions.className = 'mn-file-actions'

      const previewBtn = document.createElement('button')
      previewBtn.type = 'button'
      previewBtn.className = 'mn-file-btn'
      previewBtn.textContent = 'PDF'

      const dlLink = document.createElement('a')
      dlLink.className = 'mn-file-btn'
      dlLink.textContent = '↓'
      dlLink.title = 'Download'
      dlLink.target = '_blank'
      dlLink.rel = 'noopener noreferrer'

      const sync = (attrs: Record<string, unknown>) => {
        const url = String(attrs.url || '')
        const name = String(attrs.name || 'file')
        const mimeType = String(attrs.mimeType || 'application/octet-stream')
        const size = Number(attrs.size || 0)
        const isPdf = mimeType.toLowerCase() === 'application/pdf' || name.toLowerCase().endsWith('.pdf')

        iconEl.textContent = fileBadgeIcon(mimeType, name)
        nameEl.textContent = name
        metaEl.textContent = [formatFileSize(size), mimeType.split(';')[0]].filter(Boolean).join(' · ')
        dlLink.href = url
        dlLink.download = name
        previewBtn.style.display = isPdf ? '' : 'none'
        previewBtn.textContent = previewOpen ? 'Hide PDF' : 'Preview PDF'
        if (isPdf && previewOpen && !previewEl && url) {
          previewEl = document.createElement('iframe')
          previewEl.className = 'mn-pdf-preview'
          previewEl.src = url
          previewEl.title = name
          dom.appendChild(previewEl)
        } else if ((!isPdf || !previewOpen) && previewEl) {
          previewEl.remove()
          previewEl = null
        }
      }

      previewBtn.addEventListener('mousedown', (e) => {
        e.preventDefault()
        e.stopPropagation()
      })
      previewBtn.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        previewOpen = !previewOpen
        sync(node.attrs)
      })

      actions.appendChild(previewBtn)
      actions.appendChild(dlLink)
      card.appendChild(iconEl)
      card.appendChild(info)
      card.appendChild(actions)
      dom.appendChild(card)
      sync(node.attrs)

      return {
        dom,
        update(updatedNode) {
          if (updatedNode.type.name !== 'fileAttachment') return false
          sync(updatedNode.attrs)
          return true
        },
        ignoreMutation() {
          return true
        },
      }
    }
  },
})
