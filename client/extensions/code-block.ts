/**
 * Multi-language syntax-highlighted CodeBlock powered by `lowlight` (common
 * bundle: 35+ languages) with a pure-DOM NodeView header containing a language
 * selector and a one-click Copy button.
 */
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'

import { renderMermaidSvg } from '../../shared/mermaid-render.js'
import type { TFn } from '../types'

const lowlight = createLowlight(common)

export interface CodeLanguageOption {
  readonly value: string
  readonly label: string
}

export const CODE_LANGUAGES: readonly CodeLanguageOption[] = [
  { value: '', label: 'Plain text' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'c', label: 'C' },
  { value: 'cpp', label: 'C++' },
  { value: 'csharp', label: 'C#' },
  { value: 'sql', label: 'SQL' },
  { value: 'json', label: 'JSON' },
  { value: 'yaml', label: 'YAML' },
  { value: 'xml', label: 'HTML / XML' },
  { value: 'css', label: 'CSS' },
  { value: 'scss', label: 'SCSS' },
  { value: 'less', label: 'Less' },
  { value: 'bash', label: 'Bash' },
  { value: 'shell', label: 'Shell' },
  { value: 'markdown', label: 'Markdown' },
  { value: 'mermaid', label: 'Mermaid' },
  { value: 'diff', label: 'Diff' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'swift', label: 'Swift' },
  { value: 'objectivec', label: 'Objective-C' },
  { value: 'graphql', label: 'GraphQL' },
  { value: 'ini', label: 'INI / TOML' },
  { value: 'makefile', label: 'Makefile' },
  { value: 'lua', label: 'Lua' },
  { value: 'r', label: 'R' },
  { value: 'perl', label: 'Perl' },
  { value: 'vbnet', label: 'VB.NET' },
  { value: 'wasm', label: 'WebAssembly' },
  { value: 'arduino', label: 'Arduino' },
]

const LANGUAGE_ALIASES: Record<string, string> = {
  ts: 'typescript',
  tsx: 'typescript',
  js: 'javascript',
  jsx: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  py: 'python',
  sh: 'bash',
  zsh: 'bash',
  yml: 'yaml',
  toml: 'ini',
  html: 'xml',
  htm: 'xml',
  svg: 'xml',
  md: 'markdown',
  cs: 'csharp',
  'c++': 'cpp',
  golang: 'go',
  rs: 'rust',
  rb: 'ruby',
  kt: 'kotlin',
  objc: 'objectivec',
  text: '',
  plaintext: '',
  plain: '',
}

const KNOWN_LANG_VALUES = new Set(CODE_LANGUAGES.map(l => l.value))

function normalizeLanguage(raw: unknown): string {
  if (typeof raw !== 'string') return ''
  const lower = raw.trim().toLowerCase()
  if (!lower) return ''
  if (lower in LANGUAGE_ALIASES) return LANGUAGE_ALIASES[lower]
  return lower
}

function copyTextFallback(text: string): boolean {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    ta.style.pointerEvents = 'none'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

export function createNotionCodeBlock(getT: () => TFn) {
  return CodeBlockLowlight.extend({
    addKeyboardShortcuts() {
      return {
        ...this.parent?.(),
        Tab: () => {
          if (!this.editor.isActive('codeBlock')) return false
          return this.editor.commands.insertContent('  ')
        },
      }
    },

    addNodeView() {
      return ({ node, editor, getPos }) => {
        let latestNode = node
        let copyTimer: number | null = null
        let mermaidTimer: number | null = null
        let lastRawLang: unknown = '__init__'
        let lastMermaidText: string | null = null
        let lastMermaidMode: 'preview' | 'split' | 'code' | null = null
        let mermaidMode: 'preview' | 'split' | 'code' = node.textContent.trim() ? 'preview' : 'split'

        const dom = document.createElement('div')
        dom.className = 'mn-codeblock'
        if (node.attrs.bgColor) dom.dataset.bgColor = String(node.attrs.bgColor)

        const bar = document.createElement('div')
        bar.className = 'mn-codeblock-bar'
        bar.contentEditable = 'false'

        const barLeft = document.createElement('div')
        barLeft.className = 'mn-codeblock-bar-left'

        const barRight = document.createElement('div')
        barRight.className = 'mn-codeblock-bar-right'

        const select = document.createElement('select')
        select.className = 'mn-codeblock-lang'
        select.setAttribute('aria-label', getT()('codeBlock.language'))

        for (const lang of CODE_LANGUAGES) {
          const opt = document.createElement('option')
          opt.value = lang.value
          opt.textContent = lang.value === '' ? getT()('codeBlock.plainText') : lang.label
          select.appendChild(opt)
        }

        const modeWrap = document.createElement('div')
        modeWrap.className = 'mn-codeblock-modes'
        const modeButtons: Record<'preview' | 'split' | 'code', HTMLButtonElement> = {
          preview: document.createElement('button'),
          split: document.createElement('button'),
          code: document.createElement('button'),
        }
        const modeLabels: Array<{ id: 'preview' | 'split' | 'code'; key: string }> = [
          { id: 'preview', key: 'codeBlock.preview' },
          { id: 'split', key: 'codeBlock.split' },
          { id: 'code', key: 'codeBlock.code' },
        ]
        for (const m of modeLabels) {
          const btn = modeButtons[m.id]
          btn.type = 'button'
          btn.className = 'mn-codeblock-mode-btn'
          btn.textContent = getT()(m.key)
          btn.addEventListener('mousedown', (e) => {
            e.preventDefault()
            e.stopPropagation()
          })
          btn.addEventListener('click', (e) => {
            e.preventDefault()
            e.stopPropagation()
            mermaidMode = m.id
            syncMermaidView()
          })
          modeWrap.appendChild(btn)
        }

        let customOption: HTMLOptionElement | null = null
        const syncSelectValue = (rawLang: unknown) => {
          const normalized = normalizeLanguage(rawLang)
          if (KNOWN_LANG_VALUES.has(normalized)) {
            if (customOption) {
              customOption.remove()
              customOption = null
            }
            select.value = normalized
          } else {
            if (!customOption) {
              customOption = document.createElement('option')
              select.appendChild(customOption)
            }
            customOption.value = normalized
            customOption.textContent = String(rawLang || normalized)
            select.value = normalized
          }
          dom.dataset.language = normalized
        }

        const copyBtn = document.createElement('button')
        copyBtn.type = 'button'
        copyBtn.className = 'mn-codeblock-copy'
        copyBtn.textContent = getT()('codeBlock.copy')

        const pre = document.createElement('pre')
        pre.className = 'mn-codeblock-pre'

        const code = document.createElement('code')
        const syncCodeClass = (rawLang: unknown) => {
          const normalized = normalizeLanguage(rawLang)
          code.className = normalized ? `hljs language-${normalized}` : 'hljs'
        }

        const mermaidPreview = document.createElement('div')
        mermaidPreview.className = 'mn-mermaid-preview'
        mermaidPreview.contentEditable = 'false'
        mermaidPreview.addEventListener('dblclick', (e) => {
          e.preventDefault()
          e.stopPropagation()
          if (mermaidMode === 'preview') {
            mermaidMode = 'split'
            syncMermaidView()
          }
        })

        const renderMermaidNow = () => {
          const text = latestNode.textContent
          if (text === lastMermaidText) return
          lastMermaidText = text
          const res = renderMermaidSvg(text)
          if (res.ok) {
            mermaidPreview.classList.remove('error')
            mermaidPreview.innerHTML = res.svg
          } else {
            mermaidPreview.classList.add('error')
            mermaidPreview.textContent = res.error
          }
        }

        const syncMermaidView = (debounce = false) => {
          const isMermaid = normalizeLanguage(latestNode.attrs.language) === 'mermaid'
          modeWrap.style.display = isMermaid ? 'inline-flex' : 'none'
          dom.classList.toggle('is-mermaid', isMermaid)
          dom.dataset.mermaidMode = isMermaid ? mermaidMode : ''
          if (!isMermaid) {
            if (mermaidTimer !== null) {
              window.clearTimeout(mermaidTimer)
              mermaidTimer = null
            }
            mermaidPreview.style.display = 'none'
            pre.style.display = ''
            lastMermaidMode = null
            return
          }
          for (const id of ['preview', 'split', 'code'] as const) {
            modeButtons[id].classList.toggle('active', mermaidMode === id)
          }
          pre.style.display = mermaidMode === 'preview' ? 'none' : ''
          mermaidPreview.style.display = mermaidMode === 'code' ? 'none' : 'flex'
          const modeChanged = mermaidMode !== lastMermaidMode
          lastMermaidMode = mermaidMode
          if (mermaidMode !== 'code') {
            if (debounce && !modeChanged && latestNode.textContent !== lastMermaidText) {
              if (mermaidTimer !== null) window.clearTimeout(mermaidTimer)
              mermaidTimer = window.setTimeout(() => {
                mermaidTimer = null
                renderMermaidNow()
              }, 150)
            } else {
              if (mermaidTimer !== null) {
                window.clearTimeout(mermaidTimer)
                mermaidTimer = null
              }
              renderMermaidNow()
            }
          }
        }

        lastRawLang = node.attrs.language
        syncSelectValue(node.attrs.language)
        syncCodeClass(node.attrs.language)
        syncMermaidView(false)

        select.addEventListener('change', (event) => {
          event.stopPropagation()
          const pos = typeof getPos === 'function' ? getPos() : undefined
          if (typeof pos !== 'number') return
          const currentNode = editor.state.doc.nodeAt(pos)
          if (!currentNode) return
          const nextLang = select.value || null
          editor.view.dispatch(
            editor.state.tr.setNodeMarkup(pos, undefined, { ...currentNode.attrs, language: nextLang }),
          )
        })

        copyBtn.addEventListener('mousedown', (event) => {
          event.preventDefault()
          event.stopPropagation()
        })

        copyBtn.addEventListener('click', (event) => {
          event.preventDefault()
          event.stopPropagation()
          const text = latestNode.textContent
          const showCopied = () => {
            if (copyTimer !== null) window.clearTimeout(copyTimer)
            copyBtn.classList.add('copied')
            copyBtn.textContent = `✓ ${getT()('codeBlock.copied')}`
            copyTimer = window.setTimeout(() => {
              copyTimer = null
              copyBtn.classList.remove('copied')
              copyBtn.textContent = getT()('codeBlock.copy')
            }, 1500)
          }

          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).then(showCopied).catch(() => {
              if (copyTextFallback(text)) showCopied()
            })
          } else if (copyTextFallback(text)) {
            showCopied()
          }
        })

        pre.appendChild(code)
        barLeft.appendChild(select)
        barRight.appendChild(modeWrap)
        barRight.appendChild(copyBtn)
        bar.appendChild(barLeft)
        bar.appendChild(barRight)
        dom.appendChild(bar)
        dom.appendChild(mermaidPreview)
        dom.appendChild(pre)

        return {
          dom,
          contentDOM: code,
          update(updatedNode) {
            if (updatedNode.type.name !== 'codeBlock') return false
            const prevLang = lastRawLang
            const nextLang = updatedNode.attrs.language
            latestNode = updatedNode
            if (nextLang !== prevLang) {
              lastRawLang = nextLang
              syncSelectValue(nextLang)
              syncCodeClass(nextLang)
              syncMermaidView(false)
            } else if (normalizeLanguage(nextLang) === 'mermaid') {
              syncMermaidView(true)
            }
            if (updatedNode.attrs.bgColor) dom.dataset.bgColor = String(updatedNode.attrs.bgColor)
            else delete dom.dataset.bgColor
            return true
          },
          stopEvent(event) {
            return event.target instanceof Node && (bar.contains(event.target) || mermaidPreview.contains(event.target))
          },
          ignoreMutation(mutation) {
            if (bar.contains(mutation.target) || mermaidPreview.contains(mutation.target)) return true
            if (mutation.type === 'attributes' && (mutation.target === dom || mutation.target === pre || mutation.target === code)) {
              return true
            }
            return false
          },
          destroy() {
            if (copyTimer !== null) {
              window.clearTimeout(copyTimer)
              copyTimer = null
            }
            if (mermaidTimer !== null) {
              window.clearTimeout(mermaidTimer)
              mermaidTimer = null
            }
          },
        }
      }
    },
  }).configure({
    lowlight,
    defaultLanguage: null,
  })
}
