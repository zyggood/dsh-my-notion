/**
 * Modal for creating or editing a Space (SQLite Notion space or direct local Markdown folder).
 */
import { useState } from 'react'

import { notionApi } from '../api'
import { CURATED_EMOJIS } from '../constants'
import type { SpaceItem, TFn, WorkspaceEntry } from '../types'
import { FolderPickerDialog } from './FolderPickerDialog'

export interface SpaceModalSubmitData {
  name: string
  icon: string
  boundWorkspacePath: string | null
  storageKind: 'sqlite' | 'local_markdown'
  localRootPath: string | null
}

interface SpaceModalProps {
  t: TFn
  mode: 'create' | 'edit'
  initial?: SpaceItem | null
  initialStorageKind?: 'sqlite' | 'local_markdown'
  workspaces: WorkspaceEntry[]
  onClose: () => void
  onSubmit: (data: SpaceModalSubmitData) => void
}

function folderBasename(p: string): string {
  const cleaned = p.trim().replace(/[\\/]+$/, '')
  const idx = Math.max(cleaned.lastIndexOf('/'), cleaned.lastIndexOf('\\'))
  return idx >= 0 ? cleaned.slice(idx + 1) : cleaned
}

export function SpaceModal(props: SpaceModalProps): JSX.Element {
  const { t, mode, initial, initialStorageKind, workspaces, onClose, onSubmit } = props
  const resolvedInitialKind: 'sqlite' | 'local_markdown' = mode === 'edit'
    ? (initial?.storageKind === 'local_markdown' ? 'local_markdown' : 'sqlite')
    : (initialStorageKind === 'local_markdown' ? 'local_markdown' : 'sqlite')

  const [storageKind, setStorageKind] = useState<'sqlite' | 'local_markdown'>(resolvedInitialKind)
  const [name, setName] = useState(initial?.name ?? '')
  const [icon, setIcon] = useState(initial?.icon ?? (resolvedInitialKind === 'local_markdown' ? '📂' : '📁'))
  const [iconTouched, setIconTouched] = useState(Boolean(initial?.icon))
  const [bound, setBound] = useState<string>(initial?.boundWorkspacePath ?? '')
  const [localRootPath, setLocalRootPath] = useState<string>(initial?.localRootPath ?? '')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [browsing, setBrowsing] = useState(false)

  const isLocal = storageKind === 'local_markdown'
  const canSubmit = name.trim().length > 0 && (!isLocal || localRootPath.trim().length > 0)

  const switchStorageKind = (next: 'sqlite' | 'local_markdown') => {
    setStorageKind(next)
    if (!iconTouched) {
      setIcon(next === 'local_markdown' ? '📂' : '📁')
    }
  }

  const applyLocalFolder = (folderPath: string, suggestedName?: string) => {
    const clean = folderPath.trim()
    setLocalRootPath(clean)
    if (!name.trim()) {
      setName(suggestedName?.trim() || folderBasename(clean))
    }
  }

  const handleBrowseFolder = async () => {
    if (browsing) return
    setBrowsing(true)
    try {
      const res = await notionApi.openNativeDialog({
        mode: 'folder',
        title: t('local.pickFolderTitle'),
        initialDir: localRootPath.trim() || undefined,
      })
      if (res.ok) {
        if (!res.value.cancelled && res.value.path) {
          applyLocalFolder(res.value.path)
        }
        return
      }
      if (res.error.code === 'dialog-unavailable') {
        setPickerOpen(true)
      }
    } catch {
      setPickerOpen(true)
    } finally {
      setBrowsing(false)
    }
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) return
    if (isLocal && !localRootPath.trim()) return
    onSubmit({
      name: trimmedName,
      icon: icon || (isLocal ? '📂' : '📁'),
      boundWorkspacePath: isLocal ? null : (bound || null),
      storageKind,
      localRootPath: isLocal ? localRootPath.trim() : null,
    })
  }

  return (
    <>
      <div className="mn-modal-backdrop" onClick={onClose}>
        <form className="mn-modal" onSubmit={handleSubmit} onClick={e => e.stopPropagation()} style={{ maxWidth: 480 }}>
          <div className="mn-modal-head">
            <h3>
              {mode === 'create'
                ? (isLocal ? t('local.mountModalTitle') : t('space.modalTitle'))
                : t('space.editTitle')}
            </h3>
            <button type="button" className="mn-icon-btn" onClick={onClose} aria-label={t('common.close')}>✕</button>
          </div>
          <div className="mn-modal-body">
            {mode === 'create' && (
              <div>
                <label className="mn-field-label">{t('local.storageKindLabel')}</label>
                <div className="mn-storage-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isLocal}
                    className={`mn-storage-tab${!isLocal ? ' active' : ''}`}
                    onClick={() => switchStorageKind('sqlite')}
                  >
                    {t('local.kindSqlite')}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isLocal}
                    className={`mn-storage-tab${isLocal ? ' active' : ''}`}
                    onClick={() => switchStorageKind('local_markdown')}
                  >
                    {t('local.kindLocalMarkdown')}
                  </button>
                </div>
              </div>
            )}

            {isLocal && (
              <div>
                <label className="mn-field-label">{t('local.folderPathLabel')}</label>
                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    className="mn-input"
                    type="text"
                    value={localRootPath}
                    autoFocus={mode === 'create' && isLocal}
                    placeholder={t('local.folderPathPlaceholder')}
                    onChange={e => setLocalRootPath(e.target.value)}
                    style={{ flex: 1, minWidth: 0 }}
                  />
                  <button
                    type="button"
                    className="mn-shell-btn"
                    onClick={() => void handleBrowseFolder()}
                    disabled={browsing}
                    style={{ flexShrink: 0 }}
                  >
                    {t('local.browseFolder')}
                  </button>
                </div>
                {workspaces.length > 0 && (
                  <div className="mn-ws-chips">
                    {workspaces.map(ws => (
                      <button
                        key={ws.path}
                        type="button"
                        className="mn-ws-chip"
                        title={ws.path}
                        onClick={() => applyLocalFolder(ws.path, ws.name)}
                      >
                        📁 {ws.name}
                      </button>
                    ))}
                  </div>
                )}
                <div style={{ marginTop: 6, fontSize: 11.5, opacity: 0.72, lineHeight: 1.45 }}>
                  {t('local.folderHint')}
                </div>
              </div>
            )}

            <div>
              <label className="mn-field-label">{t('space.nameLabel')}</label>
              <input
                className="mn-input"
                type="text"
                value={name}
                autoFocus={!(mode === 'create' && isLocal)}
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
                    onClick={() => {
                      setIconTouched(true)
                      setIcon(em)
                    }}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>

            {!isLocal && (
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
            )}
          </div>
          <div className="mn-modal-foot">
            <button type="button" className="mn-shell-btn" onClick={onClose}>{t('common.cancel')}</button>
            <button type="submit" className="mn-shell-btn primary" disabled={!canSubmit}>
              {mode === 'create' ? (isLocal ? t('local.mountAction') : t('common.create')) : t('common.save')}
            </button>
          </div>
        </form>
      </div>

      {pickerOpen && (
        <FolderPickerDialog
          t={t}
          title={t('local.pickFolderTitle')}
          initialDir={localRootPath.trim() || undefined}
          allowCreate={false}
          rejectRoot
          onSelect={(selected) => {
            setPickerOpen(false)
            applyLocalFolder(selected)
          }}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </>
  )
}
