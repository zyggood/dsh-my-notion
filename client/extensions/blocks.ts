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
        const span = document.createElement('span')
        span.dataset.type = 'page-link'
        span.dataset.pageId = String(node.attrs.pageId || '')
        span.dataset.title = String(node.attrs.title || 'Untitled')
        span.className = 'mn-page-link'
        span.contentEditable = 'false'
        span.textContent = `📄 ${node.attrs.title || 'Untitled'}`

        span.addEventListener('click', (event) => {
          event.preventDefault()
          event.stopPropagation()
          const targetId = String(node.attrs.pageId || '')
          if (targetId) onNavigate(targetId)
        })

        return {
          dom: span,
          update(updatedNode) {
            if (updatedNode.type.name !== 'pageLink') return false
            span.dataset.pageId = String(updatedNode.attrs.pageId || '')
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
      frame.appendChild(controls)
      wrap.appendChild(frame)

      return {
        dom: wrap,
        update(updatedNode) {
          if (updatedNode.type.name !== 'image') return false
          img.src = String(updatedNode.attrs.src || '')
          img.alt = String(updatedNode.attrs.alt || '')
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
