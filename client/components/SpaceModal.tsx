/**
 * Modal for creating or editing a Space (name, emoji icon, optional DSH workspace binding).
 */
import { useState } from 'react'

import { CURATED_EMOJIS } from '../constants'
import type { SpaceItem, TFn, WorkspaceEntry } from '../types'

interface SpaceModalProps {
  t: TFn
  mode: 'create' | 'edit'
  initial?: SpaceItem | null
  workspaces: WorkspaceEntry[]
  onClose: () => void
  onSubmit: (data: { name: string; icon: string; boundWorkspacePath: string | null }) => void
}

export function SpaceModal(props: SpaceModalProps): JSX.Element {
  const { t, mode, initial, workspaces, onClose, onSubmit } = props
  const [name, setName] = useState(initial?.name ?? '')
  const [icon, setIcon] = useState(initial?.icon ?? '📁')
  const [bound, setBound] = useState<string>(initial?.boundWorkspacePath ?? '')

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onSubmit({ name: trimmed, icon: icon || '📁', boundWorkspacePath: bound || null })
  }

  return (
    <div className="mn-modal-backdrop" onClick={onClose}>
      <form className="mn-modal" onSubmit={handleSubmit} onClick={e => e.stopPropagation()} style={{ maxWidth: 440 }}>
        <div className="mn-modal-head">
          <h3>{mode === 'create' ? t('space.modalTitle') : t('space.editTitle')}</h3>
          <button type="button" className="mn-icon-btn" onClick={onClose} aria-label={t('common.close')}>✕</button>
        </div>
        <div className="mn-modal-body">
          <div>
            <label className="mn-field-label">{t('space.nameLabel')}</label>
            <input
              className="mn-input"
              type="text"
              value={name}
              autoFocus
              placeholder={t('sidebar.spaceNamePlaceholder')}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="mn-field-label">{t('space.iconLabel')}</label>
            <div className="mn-emoji-grid" style={{ border: '1px solid var(--dsw-alias-line-l1, rgba(0,0,0,0.1))', borderRadius: 8 }}>
              {CURATED_EMOJIS.slice(0, 16).map(em => (
                <button
                  key={em}
                  type="button"
                  className="mn-emoji-btn"
                  style={icon === em ? { background: 'var(--dsw-alias-bg-layer-2, rgba(0,0,0,0.1))' } : undefined}
                  onClick={() => setIcon(em)}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mn-field-label">{t('space.bindingLabel')}</label>
            <select className="mn-select" value={bound} onChange={e => setBound(e.target.value)}>
              <option value="">{t('sidebar.workspaceNone')}</option>
              {workspaces.map(ws => (
                <option key={ws.path} value={ws.path}>
                  {ws.name} ({ws.path})
                </option>
              ))}
              {bound && !workspaces.some(w => w.path === bound) && (
                <option value={bound}>{bound}</option>
              )}
            </select>
          </div>
        </div>
        <div className="mn-modal-foot">
          <button type="button" className="mn-shell-btn" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" className="mn-shell-btn primary" disabled={!name.trim()}>
            {mode === 'create' ? t('common.create') : t('common.save')}
          </button>
        </div>
      </form>
    </div>
  )
}
