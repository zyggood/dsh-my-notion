/**
 * Portaled Slash Command (`/`) & Inline Page Link (`[[`) trigger popover.
 */
import { createPortal } from 'react-dom'
import type { Editor } from '@tiptap/core'
import type { SlashCommandItem } from '../../extensions/slash-commands'
import type { PageMeta, TFn } from '../../types'
import type { TriggerMenuState } from './editor-helpers'

interface EditorTriggerMenuProps {
  t: TFn
  editor: Editor
  triggerMenu: TriggerMenuState
  triggerIndex: number
  filteredSlash: SlashCommandItem[]
  filteredPages: PageMeta[]
  onHoverIndex: (idx: number) => void
  onExecuteSlash: (editor: Editor, cmd: SlashCommandItem, range: { from: number; to: number }) => void
  onExecutePageLink: (editor: Editor, target: PageMeta, range: { from: number; to: number }) => void
}

export function EditorTriggerMenu({
  t,
  editor,
  triggerMenu,
  triggerIndex,
  filteredSlash,
  filteredPages,
  onHoverIndex,
  onExecuteSlash,
  onExecutePageLink,
}: EditorTriggerMenuProps): JSX.Element | null {
  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      className="mn-popover"
      style={{
        left: Math.max(8, Math.min(triggerMenu.left, window.innerWidth - 280)),
        top: Math.max(8, Math.min(triggerMenu.top, window.innerHeight - 320)),
        width: 268,
        zIndex: 9100,
      }}
      onMouseDown={e => e.preventDefault()}
    >
      {triggerMenu.kind === 'slash' ? (
        filteredSlash.length === 0 ? (
          <div className="mn-tree-empty" style={{ paddingLeft: 8 }}>{t('slash.noResults')}</div>
        ) : (
          filteredSlash.map((cmd, idx) => (
            <button
              key={cmd.id}
              type="button"
              className={`mn-menu-item${idx === triggerIndex ? ' active' : ''}`}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={() => onExecuteSlash(editor, cmd, triggerMenu.range)}
            >
              <span className="mn-menu-icon">{cmd.icon}</span>
              <span className="mn-menu-meta">
                <span>{t(cmd.labelKey)}</span>
                <span className="mn-menu-desc">{cmd.desc}</span>
              </span>
            </button>
          ))
        )
      ) : (
        filteredPages.length === 0 ? (
          <div className="mn-tree-empty" style={{ paddingLeft: 8 }}>{t('link.noPages')}</div>
        ) : (
          filteredPages.map((target, idx) => (
            <button
              key={target.id}
              type="button"
              className={`mn-menu-item${idx === triggerIndex ? ' active' : ''}`}
              onMouseEnter={() => onHoverIndex(idx)}
              onClick={() => onExecutePageLink(editor, target, triggerMenu.range)}
            >
              <span className="mn-menu-icon">{target.icon || '📄'}</span>
              <span className="mn-tree-label">{target.title || t('page.untitled')}</span>
            </button>
          ))
        )
      )}
    </div>,
    document.body,
  )
}
