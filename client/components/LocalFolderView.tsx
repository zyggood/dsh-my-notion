/**
 * Directory view for mounted local Markdown folders (`kind === 'folder'` or
 * when a `local_markdown` space is active with no file open).
 */
import { useState } from 'react'

import type { PageMeta, SpaceItem, TFn } from '../types'

interface LocalFolderViewProps {
  t: TFn
  space: SpaceItem
  folder: PageMeta | null
  childrenItems: PageMeta[]
  topbarLeading: JSX.Element | null
  topbarExtra: JSX.Element | null
  onOpenEntry: (pageId: string) => void
  onCreateFile: (spaceId: string, parentId: string | null) => void
  onCreateFolder: (spaceId: string, parentId: string | null, name: string) => Promise<void>
  onRefresh: (spaceId: string) => void
}

function formatDate(ts: number | undefined): string {
  if (!ts) return ''
  try {
    return new Date(ts).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

export function LocalFolderView(props: LocalFolderViewProps): JSX.Element {
  const {
    t,
    space,
    folder,
    childrenItems,
    topbarLeading,
    topbarExtra,
    onOpenEntry,
    onCreateFile,
    onCreateFolder,
    onRefresh,
  } = props

  const [creatingFolder, setCreatingFolder] = useState(false)
  const [folderName, setFolderName] = useState('')
  const [busy, setBusy] = useState(false)

  const submitFolder = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = folderName.trim()
    if (!trimmed || busy) return
    setBusy(true)
    try {
      await onCreateFolder(space.id, folder?.id ?? null, trimmed)
      setFolderName('')
      setCreatingFolder(false)
    } finally {
      setBusy(false)
    }
  }

  const displayTitle = folder ? folder.title : space.name
  const displayPath = folder?.localRelPath
    ? `${space.localRootPath ?? ''}${space.localRootPath?.includes('\\') ? '\\' : '/'}${folder.localRelPath}`
    : (space.localRootPath ?? '')

  return (
    <div className="mn-main">
      <header className="mn-topbar">
        <div className="mn-topbar-left">
          {topbarLeading}
          {folder && (
            <>
              <span className="mn-crumb-sep">/</span>
              <span className="mn-crumb-label" style={{ fontSize: 13 }}>{folder.localRelPath || folder.title}</span>
            </>
          )}
        </div>
        <div className="mn-topbar-right">
          {topbarExtra}
        </div>
      </header>

      <div className="mn-scroll-area">
        <div className="mn-folder-view">
          {space.localRootMissing && (
            <div className="mn-conflict-banner">
              <span>{t('local.rootMissingWarning')}</span>
              <div className="mn-conflict-actions">
                <button type="button" className="mn-shell-btn" onClick={() => onRefresh(space.id)}>
                  {t('local.refreshFolder')}
                </button>
              </div>
            </div>
          )}

          <div className="mn-folder-head">
            <div style={{ minWidth: 0 }}>
              <h1 className="mn-folder-title">
                <span>{folder ? '📁' : (space.icon || '📂')}</span>
                <span>{displayTitle}</span>
              </h1>
              {displayPath && <div className="mn-folder-sub">{displayPath}</div>}
            </div>

            <div className="mn-folder-actions">
              <button
                type="button"
                className="mn-shell-btn primary"
                onClick={() => onCreateFile(space.id, folder?.id ?? null)}
                disabled={Boolean(space.localRootMissing)}
              >
                + {t('local.newFile')}
              </button>
              <button
                type="button"
                className="mn-shell-btn"
                onClick={() => setCreatingFolder(v => !v)}
                disabled={Boolean(space.localRootMissing)}
              >
                + {t('local.newSubfolder')}
              </button>
              <button
                type="button"
                className="mn-shell-btn"
                onClick={() => onRefresh(space.id)}
              >
                ↻ {t('local.refreshFolder')}
              </button>
            </div>
          </div>

          {creatingFolder && (
            <form
              onSubmit={e => void submitFolder(e)}
              style={{ display: 'flex', gap: 8, marginBottom: 14 }}
            >
              <input
                className="mn-input"
                type="text"
                autoFocus
                placeholder={t('local.folderNamePlaceholder')}
                value={folderName}
                onChange={e => setFolderName(e.target.value)}
                style={{ maxWidth: 320 }}
              />
              <button type="submit" className="mn-shell-btn primary" disabled={!folderName.trim() || busy}>
                {t('common.create')}
              </button>
              <button type="button" className="mn-shell-btn" onClick={() => setCreatingFolder(false)}>
                {t('common.cancel')}
              </button>
            </form>
          )}

          {childrenItems.length === 0 ? (
            <div style={{ padding: '42px 20px', textAlign: 'center', opacity: 0.65, fontSize: 13.5 }}>
              {t('local.emptyFolder')}
            </div>
          ) : (
            <div className="mn-folder-list">
              {childrenItems.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="mn-folder-item"
                  onClick={() => onOpenEntry(item.id)}
                >
                  <span>{item.kind === 'folder' ? '📁' : '📝'}</span>
                  <span className="mn-folder-item-name">{item.title}</span>
                  <span className="mn-folder-item-meta">{formatDate(item.updatedAt)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
