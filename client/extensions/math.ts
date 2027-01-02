/**
 * Inline (`$...$`) and Block (`$$...$$`) LaTeX Math extensions powered by KaTeX
 * using `output: 'mathml'` so zero external font assets are required and math
 * renders crisply in Electron/Chromium light & dark themes.
 */
import { InputRule, Node, mergeAttributes } from '@tiptap/core'
import katex from 'katex'

function renderKatexMathML(latex: string, displayMode: boolean): string {
  const src = String(latex ?? '').trim()
  if (!src) return ''
  return katex.renderToString(src, {
    throwOnError: false,
    displayMode,
    output: 'mathml',
    strict: 'ignore',
  })
}

export const InlineMath = Node.create({
  name: 'inlineMath',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,

  addAttributes() {
    return {
      latex: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-latex') || el.textContent || '',
        renderHTML: (attrs) => ({ 'data-latex': attrs.latex || '' }),
      },
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-type="inline-math"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'span',
      mergeAttributes(HTMLAttributes, { 'data-type': 'inline-math', class: 'mn-math-inline' }),
      `$${HTMLAttributes['data-latex'] || ''}$`,
    ]
  },

  addInputRules() {
    return [
      new InputRule({
        find: /(?:^|([^$\\]))\$([^\s$](?:[^$]*[^\s$])?)\$(?!\d)$/,
        handler: ({ state, range, match }) => {
          const leading = match[1] ?? ''
          const latex = match[2] ?? ''
          if (!latex.trim() || /^\d+(?:[.,]\d+)?$/.test(latex.trim())) return null
          const from = range.from + leading.length
          const to = range.to
          state.tr.replaceWith(from, to, this.type.create({ latex }))
        },
      }),
    ]
  },

  addNodeView() {
    return ({ node, editor, getPos }) => {
      let currentLatex = String(node.attrs.latex || '')
      let editing = false

      const dom = document.createElement('span')
      dom.dataset.type = 'inline-math'
      dom.className = 'mn-math-inline'
      dom.contentEditable = 'false'

      const renderPreview = () => {
        dom.innerHTML = ''
        dom.classList.remove('editing')
        dom.dataset.latex = currentLatex
        if (!currentLatex.trim()) {
          dom.textContent = '∑'
          dom.classList.add('empty')
          return
        }
        dom.classList.remove('empty')
        dom.innerHTML = renderKatexMathML(currentLatex, false)
      }

      const openEditor = () => {
        if (editing) return
        editing = true
        dom.classList.add('editing')
        dom.innerHTML = ''

        const input = document.createElement('input')
        input.type = 'text'
        input.className = 'mn-math-inline-input'
        input.value = currentLatex
        input.placeholder = 'E=mc^2'
        input.size = Math.max(6, currentLatex.length + 2)

        const commit = (save: boolean) => {
          if (!editing) return
          editing = false
          const next = input.value.trim()
          if (save && next !== currentLatex) {
            currentLatex = next
            const pos = typeof getPos === 'function' ? getPos() : undefined
            if (typeof pos === 'number') {
              const curNode = editor.state.doc.nodeAt(pos)
              if (curNode) {
                editor.view.dispatch(
                  editor.state.tr.setNodeMarkup(pos, undefined, { ...curNode.attrs, latex: next }),
                )
              }
            }
          }
          renderPreview()
        }

        input.addEventListener('input', () => {
          input.size = Math.max(6, input.value.length + 2)
        })
        input.addEventListener('keydown', (e) => {
          e.stopPropagation()
          if (e.key === 'Enter') {
            e.preventDefault()
            commit(true)
            editor.commands.focus()
          } else if (e.key === 'Escape') {
            e.preventDefault()
            commit(false)
            editor.commands.focus()
          }
        })
        input.addEventListener('blur', () => commit(true))

        dom.appendChild(input)
        window.requestAnimationFrame(() => {
          input.focus()
          input.select()
        })
      }

      dom.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        openEditor()
      })

      renderPreview()

      return {
        dom,
        update(updatedNode) {
          if (updatedNode.type.name !== 'inlineMath') return false
          const nextLatex = String(updatedNode.attrs.latex || '')
          if (nextLatex === currentLatex) return true
          currentLatex = nextLatex
          if (!editing) renderPreview()
          return true
        },
        stopEvent(event) {
          return editing || event.type === 'click'
        },
        ignoreMutation() {
          return true
        },
      }
    }
  },
})

export function createMathBlockExtension(getT?: () => (key: string) => string) {
  const tr = (key: string, fallback: string) => {
    const fn = getT?.()
    if (!fn) return fallback
    const val = fn(key)
    return val && val !== key ? val : fallback
  }

  return Node.create({
    name: 'mathBlock',
    group: 'block',
    atom: true,
    selectable: true,

    addAttributes() {
      return {
        latex: {
          default: '',
          parseHTML: (el) => el.getAttribute('data-latex') || el.textContent || '',
          renderHTML: (attrs) => ({ 'data-latex': attrs.latex || '' }),
        },
      }
    },

    parseHTML() {
      return [{ tag: 'div[data-type="math-block"]' }]
    },

    renderHTML({ HTMLAttributes }) {
      return [
        'div',
        mergeAttributes(HTMLAttributes, { 'data-type': 'math-block', class: 'mn-math-block' }),
        `$$${HTMLAttributes['data-latex'] || ''}$$`,
      ]
    },

    addNodeView() {
      return ({ node, editor, getPos }) => {
        let currentLatex = String(node.attrs.latex || '')
        let editing = !currentLatex.trim()
        let previewTimer: number | null = null

        const dom = document.createElement('div')
        dom.dataset.type = 'math-block'
        dom.className = 'mn-math-block'
        dom.contentEditable = 'false'

        const preview = document.createElement('div')
        preview.className = 'mn-math-block-preview'

        const editorWrap = document.createElement('div')
        editorWrap.className = 'mn-math-block-editor'

        const textarea = document.createElement('textarea')
        textarea.className = 'mn-math-textarea'
        textarea.placeholder = tr('math.placeholder', 'Enter LaTeX equation…')
        textarea.rows = 2

        const doneBtn = document.createElement('button')
        doneBtn.type = 'button'
        doneBtn.className = 'mn-math-done-btn'
        doneBtn.textContent = tr('math.done', 'Done')

        const renderPreview = (value: string) => {
          if (!value.trim()) {
            const ph = document.createElement('span')
            ph.className = 'mn-math-placeholder'
            ph.textContent = `∑ ${tr('math.placeholder', 'Enter LaTeX equation…')}`
            preview.innerHTML = ''
            preview.appendChild(ph)
            return
          }
          preview.innerHTML = renderKatexMathML(value, true)
        }

        const commitLatex = (next: string) => {
          currentLatex = next
          dom.dataset.latex = next
          const pos = typeof getPos === 'function' ? getPos() : undefined
          if (typeof pos === 'number') {
            const curNode = editor.state.doc.nodeAt(pos)
            if (curNode && curNode.attrs.latex !== next) {
              editor.view.dispatch(
                editor.state.tr.setNodeMarkup(pos, undefined, { ...curNode.attrs, latex: next }),
              )
            }
          }
        }

        const syncMode = () => {
          dom.classList.toggle('editing', editing)
          editorWrap.style.display = editing ? 'flex' : 'none'
          if (editing) {
            textarea.value = currentLatex
            renderPreview(currentLatex)
            window.requestAnimationFrame(() => textarea.focus())
          } else {
            renderPreview(currentLatex)
          }
        }

        textarea.addEventListener('input', () => {
          const val = textarea.value
          if (previewTimer !== null) window.clearTimeout(previewTimer)
          previewTimer = window.setTimeout(() => {
            previewTimer = null
            renderPreview(val)
          }, 120)
        })

        textarea.addEventListener('keydown', (e) => {
          e.stopPropagation()
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault()
            commitLatex(textarea.value.trim())
            editing = false
            syncMode()
            editor.commands.focus()
          } else if (e.key === 'Escape') {
            e.preventDefault()
            editing = false
            syncMode()
            editor.commands.focus()
          }
        })

        textarea.addEventListener('blur', (e) => {
          if (e.relatedTarget === doneBtn) return
          commitLatex(textarea.value.trim())
          editing = false
          syncMode()
        })

        doneBtn.addEventListener('mousedown', (e) => {
          e.preventDefault()
          e.stopPropagation()
        })
        doneBtn.addEventListener('click', (e) => {
          e.preventDefault()
          e.stopPropagation()
          commitLatex(textarea.value.trim())
          editing = false
          syncMode()
          editor.commands.focus()
        })

        preview.addEventListener('click', (e) => {
          e.preventDefault()
          e.stopPropagation()
          if (!editing) {
            editing = true
            syncMode()
          }
        })

        editorWrap.appendChild(textarea)
        editorWrap.appendChild(doneBtn)
        dom.appendChild(editorWrap)
        dom.appendChild(preview)
        syncMode()

        return {
          dom,
          update(updatedNode) {
            if (updatedNode.type.name !== 'mathBlock') return false
            const nextLatex = String(updatedNode.attrs.latex || '')
            if (nextLatex === currentLatex) return true
            currentLatex = nextLatex
            dom.dataset.latex = currentLatex
            if (!editing) renderPreview(currentLatex)
            return true
          },
          stopEvent(event) {
            return event.target instanceof globalThis.Node && dom.contains(event.target)
          },
          ignoreMutation() {
            return true
          },
          destroy() {
            if (previewTimer !== null) {
              window.clearTimeout(previewTimer)
              previewTimer = null
            }
          },
        }
      }
    },
  })
}

export const MathBlock = createMathBlockExtension()
