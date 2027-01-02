/**
 * Floating right-edge document outline extracted from H1-H3 headings.
 */
import { useEffect, useState } from 'react'
import type { Editor } from '@tiptap/core'

import type { TFn } from '../../types'

interface HeadingEntry {
  level: number
  text: string
  pos: number
}

interface EditorOutlineProps {
  editor: Editor | null
  t: TFn
  open: boolean
  onClose: () => void
}

export function EditorOutline({ editor, t, open, onClose }: EditorOutlineProps): JSX.Element | null {
  const [headings, setHeadings] = useState<HeadingEntry[]>([])
  const [activePos, setActivePos] = useState<number | null>(null)

  useEffect(() => {
    if (!editor || !open) return
    let timer: number | null = null
    let lastSig = ''
    const extract = () => {
      const next: HeadingEntry[] = []
      let sig = ''
      editor.state.doc.descendants((node, pos) => {
        if (node.type.name === 'heading') {
          const level = Number(node.attrs.level || 1)
          const text = node.textContent.trim()
          if (level >= 1 && level <= 3 && text) {
            next.push({ level, text, pos })
            sig += `${level}:${pos}:${text}\n`
          }
        }
      })
      if (sig === lastSig) return
      lastSig = sig
      setHeadings(next)
    }
    const schedule = () => {
      if (timer !== null) window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        timer = null
        extract()
      }, 150)
    }
    extract()
    editor.on('update', schedule)
    return () => {
      if (timer !== null) window.clearTimeout(timer)
      editor.off('update', schedule)
    }
  }, [editor, open])

  if (!open) return null

  const jumpTo = (pos: number) => {
    if (!editor) return
    setActivePos(pos)
    try {
      const dom = editor.view.nodeDOM(pos)
      if (dom instanceof HTMLElement) {
        dom.scrollIntoView({ behavior: 'smooth', block: 'center' })
      } else {
        editor.chain().focus().setTextSelection(pos + 1).scrollIntoView().run()
      }
    } catch {
      // Heading position may have shifted; ignore safely.
    }
  }

  return (
    <aside className="mn-floating-outline" aria-label={t('outline.title')}>
      <div className="mn-floating-outline-head">
        <span>{t('outline.title')}</span>
        <button
          type="button"
          className="mn-icon-btn"
          style={{ width: 22, height: 22, fontSize: 12 }}
          onClick={onClose}
          title={t('common.close')}
        >
          ×
        </button>
      </div>
      {headings.length === 0 ? (
        <div className="mn-floating-outline-empty">{t('outline.empty')}</div>
      ) : (
        <nav className="mn-floating-outline-list">
          {headings.map((h, i) => (
            <button
              key={`${h.pos}-${i}`}
              type="button"
              className={`mn-floating-outline-item level-${h.level}${activePos === h.pos ? ' active' : ''}`}
              onClick={() => jumpTo(h.pos)}
              title={h.text}
            >
              {h.text}
            </button>
          ))}
        </nav>
      )}
    </aside>
  )
}
