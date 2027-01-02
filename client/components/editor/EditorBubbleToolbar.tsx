/**
 * Portaled selection bubble toolbar and its secondary Link / Color popover.
 */
import { useEffect, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { Editor } from '@tiptap/core'
import { HIGHLIGHT_COLORS, TEXT_COLORS, normalizeLinkUrl } from '../../constants'
import type { TFn } from '../../types'
import type { BubbleState, RecentColorEntry } from './editor-helpers'

interface EditorBubbleToolbarProps {
  t: TFn
  editor: Editor
  title: string
  bubble: BubbleState
  bubbleSubmenu: 'link' | 'color' | null
  linkInput: string
  linkError: string | null
  linkInputRef: RefObject<HTMLInputElement>
  recentColors: RecentColorEntry[]
  onOpenAi: (payload: {
    mode: 'selection'
    anchor: { left: number; top: number }
    selectionRange: { from: number; to: number }
    selectedText: string
    pageContext: string
  }) => void
  onCaptureSelection: () => void
  onSetBubbleSubmenu: (next: 'link' | 'color' | null) => void
  onSetLinkInput: (val: string) => void
  onSetLinkError: (err: string | null) => void
  onLinkSubmit: () => void
  onWithSavedSelection: (fn: (chain: ReturnType<Editor['chain']>) => ReturnType<Editor['chain']>) => void
  onApplyTextColor: (color: string, recordRecent?: boolean) => void
  onApplyBgColor: (color: string, recordRecent?: boolean) => void
}

export function EditorBubbleToolbar({
  t,
  editor,
  title,
  bubble,
  bubbleSubmenu,
  linkInput,
  linkError,
  linkInputRef,
  recentColors,
  onOpenAi,
  onCaptureSelection,
  onSetBubbleSubmenu,
  onSetLinkInput,
  onSetLinkError,
  onLinkSubmit,
  onWithSavedSelection,
  onApplyTextColor,
  onApplyBgColor,
}: EditorBubbleToolbarProps): JSX.Element | null {
  const [, setTick] = useState(0)

  useEffect(() => {
    const onTx = () => setTick(n => (n + 1) & 0x3fffffff)
    editor.on('transaction', onTx)
    return () => {
      editor.off('transaction', onTx)
    }
  }, [editor])

  if (typeof document === 'undefined') return null

  const popWidth = bubbleSubmenu === 'link' ? 320 : 260
  const estHeight = bubbleSubmenu === 'link' ? 104 : 248
  const subLeft = Math.max(12, Math.min(bubble.left, window.innerWidth - popWidth - 12))
  const subTop = bubble.top + 42 + estHeight > window.innerHeight - 12 && bubble.top - estHeight - 8 >= 12
    ? bubble.top - estHeight - 8
    : Math.min(bubble.top + 42, Math.max(12, window.innerHeight - estHeight - 12))
  const activeTextColor = String(editor.getAttributes('textStyle').color || '').toLowerCase()
  const activeBgColor = String(editor.getAttributes('highlight').color || '').toLowerCase()
  const activeHref = String(editor.getAttributes('link').href || '')

  return (
    <>
      {createPortal(
        <div
          className="mn-bubble"
          style={{ left: bubble.left, top: bubble.top }}
          onClick={e => e.stopPropagation()}
        >
          <button
            type="button"
            className="mn-bubble-btn ai"
            title={t('ai.bubbleTooltip')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              const { from, to } = editor.state.selection
              const selected = editor.state.doc.textBetween(from, to, '\n')
              const pageText = editor.getText({ blockSeparator: '\n\n' }).slice(0, 6000)
              onOpenAi({
                mode: 'selection',
                anchor: { left: bubble.left, top: bubble.top + 42 },
                selectionRange: { from, to },
                selectedText: selected,
                pageContext: `${title ? `# ${title}\n\n` : ''}${pageText}`,
              })
            }}
          >
            <span aria-hidden="true">✦</span>
            <span>{t('ai.bubbleLabel')}</span>
          </button>
          <div className="mn-bubble-sep" />
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('bold') ? ' active' : ''}`}
            title={t('bubble.bold')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <b>B</b>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('italic') ? ' active' : ''}`}
            title={t('bubble.italic')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <i>I</i>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('underline') ? ' active' : ''}`}
            title={t('bubble.underline')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <u>U</u>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('strike') ? ' active' : ''}`}
            title={t('bubble.strike')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <s>S</s>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('code') ? ' active' : ''}`}
            title={t('bubble.code')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleCode().run()}
          >
            {'</>'}
          </button>
          <div className="mn-bubble-sep" />
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('link') || bubbleSubmenu === 'link' ? ' active' : ''}`}
            title={t('bubble.link')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              onCaptureSelection()
              const currentHref = String(editor.getAttributes('link').href || '')
              onSetLinkInput(currentHref)
              onSetLinkError(null)
              onSetBubbleSubmenu(bubbleSubmenu === 'link' ? null : 'link')
            }}
          >
            🔗
          </button>
          <button
            type="button"
            className={`mn-bubble-btn mn-bubble-color-btn${bubbleSubmenu === 'color' ? ' active' : ''}`}
            title={t('bubble.color')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              onCaptureSelection()
              onSetLinkError(null)
              onSetBubbleSubmenu(bubbleSubmenu === 'color' ? null : 'color')
            }}
          >
            <span
              className="mn-bubble-color-glyph"
              style={{
                color: (editor.getAttributes('textStyle').color as string | undefined) || undefined,
                background: (editor.getAttributes('highlight').color as string | undefined) || undefined,
              }}
            >
              A
            </span>
            <span className="mn-bubble-caret" aria-hidden="true">▾</span>
          </button>
          <button
            type="button"
            className="mn-bubble-btn"
            title={t('bubble.clearFormat')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              onSetBubbleSubmenu(null)
              editor.chain().focus().unsetAllMarks().run()
            }}
          >
            Tx
          </button>
          <div className="mn-bubble-sep" />
          <select
            className="mn-bubble-btn"
            style={{ fontSize: 12, paddingRight: 2 }}
            value={
              editor.isActive('heading', { level: 1 }) ? 'h1'
                : editor.isActive('heading', { level: 2 }) ? 'h2'
                  : editor.isActive('heading', { level: 3 }) ? 'h3'
                    : 'paragraph'
            }
            onChange={(e) => {
              const v = e.target.value
              if (v === 'paragraph') editor.chain().focus().setParagraph().run()
              else if (v === 'h1') editor.chain().focus().setHeading({ level: 1 }).run()
              else if (v === 'h2') editor.chain().focus().setHeading({ level: 2 }).run()
              else if (v === 'h3') editor.chain().focus().setHeading({ level: 3 }).run()
            }}
          >
            <option value="paragraph">{t('block.paragraph')}</option>
            <option value="h1">{t('block.h1')}</option>
            <option value="h2">{t('block.h2')}</option>
            <option value="h3">{t('block.h3')}</option>
          </select>
        </div>,
        document.body,
      )}

      {bubbleSubmenu && createPortal(
        <div
          className="mn-bubble-subpop"
          style={{ left: subLeft, top: subTop }}
          onClick={e => e.stopPropagation()}
        >
          {bubbleSubmenu === 'link' ? (
            <form
              className="mn-link-pop"
              onSubmit={(e) => {
                e.preventDefault()
                onLinkSubmit()
              }}
            >
              <div className="mn-link-row">
                <input
                  ref={linkInputRef}
                  type="text"
                  className="mn-link-input"
                  placeholder={t('bubble.linkPlaceholder')}
                  value={linkInput}
                  onChange={(e) => {
                    onSetLinkInput(e.target.value)
                    if (linkError) onSetLinkError(null)
                  }}
                />
                <button type="submit" className="mn-link-apply">
                  {t('bubble.linkApply')}
                </button>
              </div>
              {linkError && <div className="mn-subpop-err">{linkError}</div>}
              {activeHref && (
                <div className="mn-link-actions">
                  <button
                    type="button"
                    className="mn-link-action-btn"
                    onClick={() => {
                      const safe = normalizeLinkUrl(activeHref)
                      if (safe) window.open(safe, '_blank', 'noopener,noreferrer')
                    }}
                  >
                    <span aria-hidden="true">↗</span>
                    <span>{t('bubble.linkOpen')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-link-action-btn danger"
                    onClick={() => {
                      onWithSavedSelection(c => c.extendMarkRange('link').unsetLink())
                      onSetLinkInput('')
                      onSetLinkError(null)
                      onSetBubbleSubmenu(null)
                    }}
                  >
                    <span aria-hidden="true">×</span>
                    <span>{t('bubble.linkRemove')}</span>
                  </button>
                </div>
              )}
            </form>
          ) : (
            <div className="mn-color-pop">
              {recentColors.length > 0 && (
                <div className="mn-color-section">
                  <div className="mn-color-section-title">{t('bubble.recentColors')}</div>
                  <div className="mn-color-recent-row">
                    {recentColors.map((entry, idx) => (
                      <button
                        key={`${entry.kind}:${entry.value}:${idx}`}
                        type="button"
                        className="mn-color-chip"
                        title={`${entry.kind === 'text' ? t('bubble.textColor') : t('bubble.bgColor')}: ${entry.value}`}
                        style={entry.kind === 'text' ? { color: entry.value } : { background: entry.value }}
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => {
                          if (entry.kind === 'text') onApplyTextColor(entry.value, true)
                          else onApplyBgColor(entry.value, true)
                        }}
                      >
                        A
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mn-color-section">
                <div className="mn-color-section-title">{t('bubble.textColor')}</div>
                <div className="mn-color-grid">
                  {TEXT_COLORS.map((c) => {
                    const isSelected = c.value
                      ? activeTextColor === c.value.toLowerCase()
                      : !activeTextColor
                    return (
                      <button
                        key={`tc_${c.id || 'default'}`}
                        type="button"
                        className={`mn-color-chip${isSelected ? ' active' : ''}`}
                        title={c.label}
                        style={{ color: c.value || undefined }}
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => onApplyTextColor(c.value, Boolean(c.value))}
                      >
                        A
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mn-color-section">
                <div className="mn-color-section-title">{t('bubble.bgColor')}</div>
                <div className="mn-color-grid">
                  {HIGHLIGHT_COLORS.map((h) => {
                    const isSelected = h.value
                      ? activeBgColor === h.value.toLowerCase()
                      : !activeBgColor
                    return (
                      <button
                        key={`bg_${h.id || 'default'}`}
                        type="button"
                        className={`mn-color-chip${isSelected ? ' active' : ''}`}
                        title={h.label}
                        style={{ background: h.value || undefined }}
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => onApplyBgColor(h.value, Boolean(h.value))}
                      >
                        A
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>,
        document.body,
      )}
    </>
  )
}
