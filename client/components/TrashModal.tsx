/**
 * Trash drawer modal allowing restore or permanent purge of soft-deleted pages.
 */
import type { PageMeta, TFn } from '../types'

interface TrashModalProps {
  t: TFn
  items: PageMeta[]
  loading: boolean
  onClose: () => void
  onRestore: (id: string) => void
  onPurge: (id: string) => void
}

export function TrashModal(props: TrashModalProps): JSX.Element {
  const { t, items, loading, onClose, onRestore, onPurge } = props

  return (
    <div className="mn-modal-backdrop" onClick={onClose}>
      <div className="mn-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
        <div className="mn-modal-head">
          <h3>🗑️ {t('trash.title')}</h3>
          <button type="button" className="mn-icon-btn" onClick={onClose} aria-label={t('trash.close')}>✕</button>
        </div>
        <div className="mn-modal-body">
          {loading && <div className="mn-tree-empty">{t('common.loading')}</div>}
          {!loading && items.length === 0 && (
            <div className="mn-tree-empty" style={{ paddingLeft: 4 }}>{t('trash.empty')}</div>
          )}
          {items.map(page => (
            <div key={page.id} className="mn-trash-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <span>{page.icon || '📄'}</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13.5 }}>
                  {page.title || t('page.untitled')}
                </span>
              </div>
              <div className="mn-trash-row-actions">
                <button type="button" className="mn-shell-btn" onClick={() => onRestore(page.id)}>
                  {t('trash.restore')}
                </button>
                <button
                  type="button"
                  className="mn-shell-btn"
                  style={{ color: '#dc2626' }}
                  onClick={() => {
                    if (window.confirm(t('trash.purgeConfirm'))) {
                      onPurge(page.id)
                    }
                  }}
                >
                  {t('trash.purge')}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mn-modal-foot">
          <button type="button" className="mn-shell-btn" onClick={onClose}>{t('trash.close')}</button>
        </div>
      </div>
    </div>
  )
}
