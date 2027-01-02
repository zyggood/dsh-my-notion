/**
 * Portaled compact two-level Table Floating Toolbar (Notion/Feishu style).
 */
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Editor } from '@tiptap/core'
import type { TFn } from '../../types'

const TABLE_CELL_SWATCHES: Record<string, string> = {
  '': 'transparent',
  gray: 'rgba(148, 163, 184, 0.28)',
  blue: 'rgba(59, 130, 246, 0.26)',
  green: 'rgba(16, 185, 129, 0.26)',
  amber: 'rgba(245, 158, 11, 0.28)',
  red: 'rgba(239, 68, 68, 0.25)',
}

interface EditorTableToolbarProps {
  t: TFn
  editor: Editor
  position: { left: number; top: number }
  submenu: 'color' | 'more' | null
  onSetSubmenu: (next: 'color' | 'more' | null) => void
  onScheduleSave: (patch: Record<string, unknown>) => void
  onEqualizeColumns: (editor: Editor) => void
  onDeleteTable: () => void
}

export function EditorTableToolbar({
  t,
  editor,
  position,
  submenu,
  onSetSubmenu,
  onScheduleSave,
  onEqualizeColumns,
  onDeleteTable,
}: EditorTableToolbarProps): JSX.Element | null {
  const [, setTick] = useState(0)

  useEffect(() => {
    const onTx = () => setTick(n => (n + 1) & 0x3fffffff)
    editor.on('transaction', onTx)
    return () => {
      editor.off('transaction', onTx)
    }
  }, [editor])

  if (typeof document === 'undefined') return null

  const currentBg = String(
    editor.getAttributes('tableHeader').bgColor || editor.getAttributes('tableCell').bgColor || '',
  )
  const canMerge = editor.can().mergeCells()
  const canSplit = editor.can().splitCell()

  return createPortal(
    <div
      className="mn-table-toolbar"
      style={{ left: position.left, top: position.top }}
      onMouseDown={e => e.preventDefault()}
      onClick={e => e.stopPropagation()}
    >
      <button
        type="button"
        className="mn-table-toolbar-btn"
        title={t('table.addRowAfter')}
        onClick={() => {
          editor.chain().focus().addRowAfter().run()
          onScheduleSave({ contentJson: editor.getJSON() })
        }}
      >
        {t('table.addRow')}
      </button>
      <button
        type="button"
        className="mn-table-toolbar-btn"
        title={t('table.addColAfter')}
        onClick={() => {
          editor.chain().focus().addColumnAfter().run()
          onScheduleSave({ contentJson: editor.getJSON() })
        }}
      >
        {t('table.addCol')}
      </button>
      <div className="mn-table-toolbar-sep" />
      {([
        ['left', '◧', 'table.alignLeft'],
        ['center', '◫', 'table.alignCenter'],
        ['right', '◨', 'table.alignRight'],
      ] as const).map(([align, icon, labelKey]) => {
        const active = (editor.getAttributes('tableHeader').align || editor.getAttributes('tableCell').align) === align
        return (
          <button
            key={align}
            type="button"
            className={`mn-table-toolbar-btn${active ? ' active' : ''}`}
            title={t(labelKey)}
            onClick={() => {
              editor.chain().focus().setCellAttribute('align', align).run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            {icon}
          </button>
        )
      })}
      {(canMerge || canSplit) && <div className="mn-table-toolbar-sep" />}
      {canMerge && (
        <button
          type="button"
          className="mn-table-toolbar-btn"
          title={t('table.mergeCells')}
          onClick={() => {
            editor.chain().focus().mergeCells().run()
            onScheduleSave({ contentJson: editor.getJSON() })
          }}
        >
          ⊞
        </button>
      )}
      {canSplit && (
        <button
          type="button"
          className="mn-table-toolbar-btn"
          title={t('table.splitCell')}
          onClick={() => {
            editor.chain().focus().splitCell().run()
            onScheduleSave({ contentJson: editor.getJSON() })
          }}
        >
          ⊟
        </button>
      )}
      <div className="mn-table-toolbar-sep" />
      <button
        type="button"
        className={`mn-table-toolbar-btn mn-table-color-trigger${submenu === 'color' ? ' active' : ''}`}
        title={t('table.cellBg')}
        onClick={() => onSetSubmenu(submenu === 'color' ? null : 'color')}
      >
        <span className="mn-table-color-dot" style={{ background: TABLE_CELL_SWATCHES[currentBg] ?? 'transparent' }} />
        <span className="mn-bubble-caret" aria-hidden="true">▾</span>
      </button>
      <button
        type="button"
        className={`mn-table-toolbar-btn${submenu === 'more' ? ' active' : ''}`}
        title={t('table.more')}
        aria-label={t('table.more')}
        onClick={() => onSetSubmenu(submenu === 'more' ? null : 'more')}
      >
        ⋯
      </button>

      {submenu === 'color' && (
        <div className="mn-table-subpop" onClick={e => e.stopPropagation()}>
          <div className="mn-table-swatches">
            {Object.entries(TABLE_CELL_SWATCHES).map(([id, swatchColor]) => (
              <button
                key={id || 'none'}
                type="button"
                className={`mn-table-swatch${currentBg === id ? ' active' : ''}`}
                style={{ background: swatchColor }}
                title={id || t('block.bgNone')}
                onClick={() => {
                  editor.chain().focus().setCellAttribute('bgColor', id || null).run()
                  onScheduleSave({ contentJson: editor.getJSON() })
                }}
              >
                {id ? '' : '∅'}
              </button>
            ))}
          </div>
        </div>
      )}

      {submenu === 'more' && (
        <div className="mn-table-subpop more" onClick={e => e.stopPropagation()}>
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().addRowBefore().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">↑</span>
            <span>{t('table.addRowBefore')}</span>
          </button>
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().addRowAfter().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">↓</span>
            <span>{t('table.addRowAfter')}</span>
          </button>
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().addColumnBefore().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">←</span>
            <span>{t('table.addColBefore')}</span>
          </button>
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().addColumnAfter().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">→</span>
            <span>{t('table.addColAfter')}</span>
          </button>
          <div className="mn-menu-sep" />
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().deleteRow().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">−</span>
            <span>{t('table.deleteRow')}</span>
          </button>
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().deleteColumn().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">−</span>
            <span>{t('table.deleteCol')}</span>
          </button>
          <div className="mn-menu-sep" />
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().toggleHeaderRow().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">▤</span>
            <span>{t('table.toggleHeader')}</span>
          </button>
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().toggleHeaderColumn().run()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">▥</span>
            <span>{t('table.toggleHeaderCol')}</span>
          </button>
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => {
              onSetSubmenu(null)
              onEqualizeColumns(editor)
            }}
          >
            <span className="mn-menu-icon">⇆</span>
            <span>{t('table.equalizeCols')}</span>
          </button>
          <div className="mn-menu-sep" />
          <button
            type="button"
            className="mn-menu-item danger"
            onClick={() => {
              onSetSubmenu(null)
              editor.chain().focus().deleteTable().run()
              onDeleteTable()
              onScheduleSave({ contentJson: editor.getJSON() })
            }}
          >
            <span className="mn-menu-icon">🗑️</span>
            <span>{t('table.deleteTable')}</span>
          </button>
        </div>
      )}
    </div>,
    document.body,
  )
}
