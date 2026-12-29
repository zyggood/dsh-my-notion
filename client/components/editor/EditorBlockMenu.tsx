/**
 * Portaled 6-dot block action menu (turn into, background color, duplicate, delete).
 */
import { createPortal } from 'react-dom'
import { BLOCK_BG_COLORS } from '../../constants'
import type { TFn } from '../../types'
import type { HoveredBlock } from './editor-helpers'

interface EditorBlockMenuProps {
  t: TFn
  menu: { x: number; y: number; block: HoveredBlock }
  onApplyAction: (action: 'turn' | 'bg' | 'duplicate' | 'delete', block: HoveredBlock, value?: string) => void
}

const TURN_INTO_ITEMS = [
  ['paragraph', 'block.paragraph', '¶'],
  ['h1', 'block.h1', 'H1'],
  ['h2', 'block.h2', 'H2'],
  ['h3', 'block.h3', 'H3'],
  ['taskList', 'block.taskList', '☑'],
  ['bulletList', 'block.bulletList', '•'],
  ['quote', 'block.quote', '❝'],
  ['code', 'block.code', '</>'],
] as const

export function EditorBlockMenu({
  t,
  menu,
  onApplyAction,
}: EditorBlockMenuProps): JSX.Element | null {
  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      className="mn-popover"
      style={{
        left: Math.max(8, Math.min(menu.x, window.innerWidth - 230)),
        top: Math.max(8, Math.min(menu.y, window.innerHeight - 360)),
        width: 215,
        zIndex: 9200,
      }}
      onClick={e => e.stopPropagation()}
    >
      <div className="mn-menu-label">{t('block.turnInto')}</div>
      {TURN_INTO_ITEMS.map(([id, key, ico]) => (
        <button
          key={id}
          type="button"
          className="mn-menu-item"
          onClick={() => onApplyAction('turn', menu.block, id)}
        >
          <span className="mn-menu-icon">{ico}</span>
          <span>{t(key)}</span>
        </button>
      ))}
      <div className="mn-menu-sep" />
      <div className="mn-menu-label">{t('block.bgColor')}</div>
      <div className="mn-color-row">
        {BLOCK_BG_COLORS.map(bg => (
          <button
            key={bg.id || 'none'}
            type="button"
            className="mn-swatch"
            title={bg.label}
            style={{ background: bg.color }}
            onClick={() => onApplyAction('bg', menu.block, bg.id)}
          >
            {bg.id ? '' : '∅'}
          </button>
        ))}
      </div>
      <div className="mn-menu-sep" />
      <button
        type="button"
        className="mn-menu-item"
        onClick={() => onApplyAction('duplicate', menu.block)}
      >
        <span className="mn-menu-icon">⧉</span>
        <span>{t('block.duplicate')}</span>
      </button>
      <button
        type="button"
        className="mn-menu-item danger"
        onClick={() => onApplyAction('delete', menu.block)}
      >
        <span className="mn-menu-icon">🗑️</span>
        <span>{t('block.delete')}</span>
      </button>
    </div>,
    document.body,
  )
}
