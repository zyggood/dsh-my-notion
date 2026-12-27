/**
 * Visual host directory picker dialog used by `DataPortabilityModal`.
 * Works seamlessly in both DSH Web and Desktop without typing raw paths.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { notionApi, type DirectoryEntry, type DirectoryShortcut } from '../api'
import type { TFn } from '../types'

interface FolderPickerDialogProps {
  title: string
  initialDir?: string
  allowCreate?: boolean
  rejectRoot?: boolean
  t: TFn
  onSelect: (dirPath: string) => void
  onClose: () => void
}

interface BreadcrumbSegment {
  label: string
  path: string
}

function buildSegments(dirPath: string): BreadcrumbSegment[] {
  if (!dirPath) return []
  // Windows path: C:\Users\name\Documents
  const winMatch = /^([A-Za-z]:[\\/])(.*)$/.exec(dirPath)
  if (winMatch) {
    const root = winMatch[1].replace(/\//g, '\\')
    const rest = winMatch[2].split(/[\\/]+/).filter(Boolean)
    const segs: BreadcrumbSegment[] = [{ label: root, path: root }]
    let acc = root
    for (const part of rest) {
      acc = acc.endsWith('\\') ? `${acc}${part}` : `${acc}\\${part}`
      segs.push({ label: part, path: acc })
    }
    return segs
  }
  // POSIX path: /Users/name/Documents
  const parts = dirPath.split('/').filter(Boolean)
  const segs: BreadcrumbSegment[] = [{ label: '/', path: '/' }]
  let acc = ''
  for (const part of parts) {
    acc = `${acc}/${part}`
    segs.push({ label: part, path: acc })
  }
  return segs
}

function FolderSvg(): JSX.Element {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 4.5A1 1 0 0 1 3 3.5h3.2l1.2 1.5H13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
    </svg>
  )
}

export function FolderPickerDialog(props: FolderPickerDialogProps): JSX.Element {
  const {
    title,
    initialDir,
    allowCreate = true,
    rejectRoot = false,
    t,
    onSelect,
    onClose,
  } = props

  const text = (key: string, fallback: string): string => {
    try {
      const translated = t(key)
      return translated && translated !== key ? translated : fallback
    } catch {
      return fallback
    }
  }

  const [currentDir, setCurrentDir] = useState('')
  const [parentDir, setParentDir] = useState<string | null>(null)
  const [isRoot, setIsRoot] = useState(false)
  const [shortcuts, setShortcuts] = useState<DirectoryShortcut[]>([])
  const [drives, setDrives] = useState<string[]>([])
  const [entries, setEntries] = useState<DirectoryEntry[]>([])
  const [truncated, setTruncated] = useState(false)
  const [showHidden, setShowHidden] = useState(false)
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [creating, setCreating] = useState(false)
  const [newFolderName, setNewFolderName] = useState('')
  const [createBusy, setCreateBusy] = useState(false)
  const newFolderInputRef = useRef<HTMLInputElement | null>(null)
  const reqSeqRef = useRef(0)

  const loadDir = useCallback(async (dir: string | undefined, hidden: boolean, allowFallback = false) => {
    const seq = ++reqSeqRef.current
    setLoading(true)
    setError(null)
    const res = await notionApi.listDirectories({ dir: dir?.trim() || undefined, showHidden: hidden })
    if (seq !== reqSeqRef.current) return

    if (!res.ok) {
      if (allowFallback && dir) {
        // Stale saved folder no longer exists; fall back gracefully to home directory.
        const fallback = await notionApi.listDirectories({ showHidden: hidden })
        if (seq !== reqSeqRef.current) return
        if (fallback.ok) {
          setCurrentDir(fallback.value.currentDir)
          setParentDir(fallback.value.parentDir)
          setIsRoot(fallback.value.isRoot)
          setShortcuts(fallback.value.shortcuts)
          setDrives(fallback.value.drives)
          setEntries(fallback.value.entries)
          setTruncated(fallback.value.truncated)
          setFilter('')
          setLoading(false)
          return
        }
      }
      setError(res.error.message)
      setLoading(false)
      return
    }

    setCurrentDir(res.value.currentDir)
    setParentDir(res.value.parentDir)
    setIsRoot(res.value.isRoot)
    setShortcuts(res.value.shortcuts)
    setDrives(res.value.drives)
    setEntries(res.value.entries)
    setTruncated(res.value.truncated)
    setFilter('')
    setLoading(false)
  }, [])

  useEffect(() => {
    void loadDir(initialDir, showHidden, true)
  }, [initialDir]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        if (creating) {
          setCreating(false)
          setNewFolderName('')
        } else {
          onClose()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [creating, onClose])

  useEffect(() => {
    if (creating) {
      newFolderInputRef.current?.focus()
    }
  }, [creating])

  const segments = useMemo(() => buildSegments(currentDir), [currentDir])
  const filteredEntries = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return entries
    return entries.filter(item => item.name.toLowerCase().includes(q))
  }, [entries, filter])

  const shortcutLabel = (kind: DirectoryShortcut['kind']): string => {
    if (kind === 'home') return text('port.shortcutHome', '主目录')
    if (kind === 'desktop') return text('port.shortcutDesktop', '桌面')
    if (kind === 'documents') return text('port.shortcutDocuments', '文档')
    return text('port.shortcutDownloads', '下载')
  }

  const handleCreateFolder = async () => {
    const name = newFolderName.trim()
    if (!name || !currentDir || createBusy) return
    setCreateBusy(true)
    setError(null)
    const res = await notionApi.createDirectory({ parentDir: currentDir, name })
    setCreateBusy(false)
    if (!res.ok) {
      setError(res.error.message)
      return
    }
    setCreating(false)
    setNewFolderName('')
    void loadDir(res.value.path, showHidden, false)
  }

  const rootBlocked = rejectRoot && isRoot

  return (
    <div
      className="mn-fp-backdrop"
      onMouseDown={(e) => e.stopPropagation()}
      onDoubleClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
      }}
      onClick={(e) => {
        e.stopPropagation()
        onClose()
      }}
    >
      <div
        className="mn-fp-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onDoubleClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mn-fp-head">
          <h3>{title}</h3>
          <button
            type="button"
            className="mn-port-icon"
            onClick={onClose}
            aria-label={text('common.close', '关闭')}
          >
            ✕
          </button>
        </div>

        {(shortcuts.length > 0 || drives.length > 0) && (
          <div className="mn-fp-shortcuts">
            {shortcuts.map(sc => {
              const active = currentDir.toLowerCase() === sc.path.toLowerCase()
              return (
                <button
                  key={sc.kind}
                  type="button"
                  className={`mn-fp-chip${active ? ' active' : ''}`}
                  onClick={() => void loadDir(sc.path, showHidden, false)}
                >
                  {shortcutLabel(sc.kind)}
                </button>
              )
            })}
            {drives.length > 0 && <span className="mn-fp-chip-sep" aria-hidden="true" />}
            {drives.map(drive => {
              const active = currentDir.toLowerCase() === drive.toLowerCase()
              return (
                <button
                  key={drive}
                  type="button"
                  className={`mn-fp-chip drive${active ? ' active' : ''}`}
                  onClick={() => void loadDir(drive, showHidden, false)}
                >
                  {drive}
                </button>
              )
            })}
          </div>
        )}

        <div className="mn-fp-nav">
          <button
            type="button"
            className="mn-fp-btn"
            disabled={loading || !parentDir}
            onClick={() => { if (parentDir) void loadDir(parentDir, showHidden, false) }}
            title={text('port.pickerUp', '上一级')}
          >
            ↑
          </button>
          <div className="mn-fp-crumbs" role="navigation" aria-label="path">
            {segments.map((seg, idx) => (
              <React.Fragment key={seg.path}>
                {idx > 0 && <span className="mn-fp-crumb-sep">/</span>}
                <button
                  type="button"
                  className={`mn-fp-crumb${idx === segments.length - 1 ? ' active' : ''}`}
                  onClick={() => void loadDir(seg.path, showHidden, false)}
                >
                  {seg.label.replace(/\\$/, '') || seg.label}
                </button>
              </React.Fragment>
            ))}
          </div>
          {allowCreate && (
            <button
              type="button"
              className="mn-fp-btn"
              disabled={loading || !currentDir}
              onClick={() => {
                setError(null)
                setCreating(v => !v)
              }}
            >
              + {text('port.pickerNewFolder', '新建文件夹')}
            </button>
          )}
        </div>

        <div className="mn-fp-tools">
          <input
            type="text"
            className="mn-fp-filter"
            placeholder={text('port.pickerFilterPlaceholder', '筛选当前文件夹…')}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <label className="mn-fp-hidden-toggle">
            <input
              type="checkbox"
              checked={showHidden}
              onChange={(e) => {
                const next = e.target.checked
                setShowHidden(next)
                void loadDir(currentDir || initialDir, next, false)
              }}
            />
            <span>{text('port.pickerShowHidden', '显示隐藏文件夹')}</span>
          </label>
        </div>

        {creating && allowCreate && (
          <div className="mn-fp-mkdir-row">
            <input
              ref={newFolderInputRef}
              type="text"
              className="mn-fp-filter"
              placeholder={text('port.pickerNewFolderPlaceholder', '输入新文件夹名称…')}
              value={newFolderName}
              disabled={createBusy}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  void handleCreateFolder()
                }
              }}
            />
            <button
              type="button"
              className="mn-port-primary"
              style={{ minWidth: 72, minHeight: 30, padding: '4px 12px' }}
              disabled={createBusy || !newFolderName.trim()}
              onClick={() => { void handleCreateFolder() }}
            >
              {text('port.pickerCreate', '创建')}
            </button>
          </div>
        )}

        {error && <div className="mn-fp-error">{error}</div>}
        {rootBlocked && (
          <div className="mn-fp-warn">{text('port.pickerRootBlocked', '不能直接选择磁盘根目录，请进入或新建一个子文件夹。')}</div>
        )}

        <div className="mn-fp-list">
          {loading ? (
            <div className="mn-fp-empty">{text('common.loading', '加载中…')}</div>
          ) : filteredEntries.length === 0 ? (
            <div className="mn-fp-empty">{text('port.pickerEmpty', '此目录下没有子文件夹')}</div>
          ) : (
            filteredEntries.map(entry => (
              <button
                key={entry.path}
                type="button"
                className="mn-fp-item"
                onClick={() => void loadDir(entry.path, showHidden, false)}
                title={entry.path}
              >
                <span className="mn-fp-item-icon"><FolderSvg /></span>
                <span className="mn-fp-item-name">{entry.name}</span>
              </button>
            ))
          )}
          {truncated && (
            <div className="mn-fp-truncated">仅显示前 500 个文件夹，可使用上方筛选缩小范围。</div>
          )}
        </div>

        <div className="mn-fp-foot">
          <div className="mn-fp-current" title={currentDir}>{currentDir}</div>
          <div className="mn-fp-foot-actions">
            <button type="button" className="mn-port-secondary" onClick={onClose}>
              {text('common.cancel', '取消')}
            </button>
            <button
              type="button"
              className="mn-port-primary"
              disabled={loading || !currentDir || rootBlocked}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onSelect(currentDir)
              }}
            >
              {text('port.pickerSelectCurrent', '选择此文件夹')}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .mn-fp-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1050;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 23, 42, 0.36);
        }
        .mn-fp-modal {
          width: min(600px, 100%);
          max-height: min(620px, calc(100vh - 40px));
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 14px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #ffffff));
          box-shadow: 0 24px 64px rgba(15, 23, 42, 0.28);
          color: var(--dsw-alias-label-primary, #1f2329);
        }
        .mn-fp-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px 10px;
          border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
        }
        .mn-fp-head h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 650;
        }
        .mn-fp-shortcuts {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          padding: 10px 18px 0;
        }
        .mn-fp-chip {
          height: 26px;
          padding: 0 10px;
          border-radius: 999px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
        }
        .mn-fp-chip:hover {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
        }
        .mn-fp-chip.active {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
          color: var(--dsw-alias-state-business-primary, #4f46e5);
          font-weight: 600;
        }
        .mn-fp-chip-sep {
          width: 1px;
          height: 16px;
          background: var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          margin: 0 2px;
        }
        .mn-fp-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px 6px;
        }
        .mn-fp-btn {
          flex-shrink: 0;
          height: 30px;
          padding: 0 10px;
          border-radius: 7px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 12px;
          cursor: pointer;
          white-space: nowrap;
        }
        .mn-fp-btn:hover:not(:disabled) {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
        }
        .mn-fp-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .mn-fp-crumbs {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 2px;
          overflow-x: auto;
          padding: 3px 8px;
          border-radius: 7px;
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.04));
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
          scrollbar-width: none;
        }
        .mn-fp-crumbs::-webkit-scrollbar {
          display: none;
        }
        .mn-fp-crumb {
          flex-shrink: 0;
          border: 0;
          background: transparent;
          color: var(--dsw-alias-label-secondary, #646a73);
          font: inherit;
          font-size: 12px;
          padding: 2px 4px;
          border-radius: 4px;
          cursor: pointer;
        }
        .mn-fp-crumb:hover {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.08));
          color: var(--dsw-alias-label-primary, #1f2329);
        }
        .mn-fp-crumb.active {
          color: var(--dsw-alias-label-primary, #1f2329);
          font-weight: 600;
        }
        .mn-fp-crumb-sep {
          opacity: 0.4;
          font-size: 11px;
        }
        .mn-fp-tools {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 4px 18px 8px;
        }
        .mn-fp-filter {
          flex: 1;
          min-width: 0;
          height: 30px;
          padding: 0 9px;
          border-radius: 7px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: var(--dsw-alias-bg-base, #ffffff);
          color: inherit;
          font: inherit;
          font-size: 12.5px;
          outline: none;
        }
        .mn-fp-filter:focus {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
        }
        .mn-fp-hidden-toggle {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          opacity: 0.72;
          cursor: pointer;
          user-select: none;
        }
        .mn-fp-mkdir-row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 18px 8px;
        }
        .mn-fp-error {
          margin: 0 18px 8px;
          padding: 6px 10px;
          border-radius: 7px;
          font-size: 12px;
          color: #dc2626;
          background: rgba(220, 38, 38, 0.08);
          border: 1px solid rgba(220, 38, 38, 0.24);
        }
        .mn-fp-warn {
          margin: 0 18px 8px;
          padding: 6px 10px;
          border-radius: 7px;
          font-size: 12px;
          color: #b45309;
          background: rgba(217, 119, 6, 0.09);
          border: 1px solid rgba(217, 119, 6, 0.25);
        }
        .mn-fp-list {
          flex: 1;
          min-height: 200px;
          max-height: 300px;
          overflow-y: auto;
          margin: 0 18px 10px;
          padding: 4px;
          border-radius: 9px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          background: var(--dsw-alias-bg-base, #ffffff);
          display: flex;
          flex-direction: column;
          gap: 1px;
        }
        .mn-fp-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 10px;
          border: 0;
          border-radius: 6px;
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 13px;
          text-align: left;
          cursor: pointer;
        }
        .mn-fp-item:hover {
          background: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.06));
        }
        .mn-fp-item-icon {
          flex-shrink: 0;
          display: inline-flex;
          color: var(--dsw-alias-label-tertiary, #81858c);
        }
        .mn-fp-item-name {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .mn-fp-empty,
        .mn-fp-truncated {
          padding: 20px 12px;
          text-align: center;
          font-size: 12px;
          opacity: 0.58;
        }
        .mn-fp-truncated {
          padding: 8px 10px;
        }
        .mn-fp-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 18px 14px;
          border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
        }
        .mn-fp-current {
          flex: 1;
          min-width: 0;
          font-size: 12px;
          opacity: 0.68;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .mn-fp-foot-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
      `}</style>
    </div>
  )
}
