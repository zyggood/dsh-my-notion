/**
 * Standalone data portability modal: Markdown export, one-way folder mirror,
 * Markdown import, and SQLite backup/restore inspection.
 */
import React, { useEffect, useState } from 'react'

import type { SpaceItem, TFn } from '../types'

type PortabilityTab = 'export' | 'mirror' | 'import' | 'backup'
type ExportScope = 'page' | 'space' | 'all'

interface DataPortabilityModalProps {
  spaces: SpaceItem[]
  activeSpaceId: string | null
  activePageId: string | null
  t: TFn
  onClose: () => void
  onExport: (opts: any) => Promise<any>
  onSyncMirror: (opts: any) => Promise<any>
  onImportMarkdown: (opts: any) => Promise<any>
  onCreateBackup: (opts: any) => Promise<any>
}

interface ResultView {
  ok: boolean
  title: string
  lines: string[]
}

const TAB_ORDER: PortabilityTab[] = ['export', 'mirror', 'import', 'backup']

function errorMessage(error: unknown): string {
  if (typeof error === 'string') return error
  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message
    if (typeof message === 'string' && message) return message
  }
  if (error === null || error === undefined) return 'Unknown error'
  try {
    return JSON.stringify(error)
  } catch {
    return String(error)
  }
}

export function DataPortabilityModal(props: DataPortabilityModalProps): JSX.Element {
  const {
    spaces,
    activeSpaceId,
    activePageId,
    t,
    onClose,
    onExport,
    onSyncMirror,
    onImportMarkdown,
    onCreateBackup,
  } = props

  const text = (key: string, fallback: string): string => {
    try {
      const translated = t(key)
      return translated && translated !== key ? translated : fallback
    } catch {
      return fallback
    }
  }

  const [tab, setTab] = useState<PortabilityTab>('export')
  const [scope, setScope] = useState<ExportScope>(activePageId ? 'page' : activeSpaceId ? 'space' : 'all')
  const [importSpaceId, setImportSpaceId] = useState(activeSpaceId ?? spaces[0]?.id ?? '')
  const [targetDir, setTargetDir] = useState('')
  const [sourceDir, setSourceDir] = useState('')
  const [includeAssets, setIncludeAssets] = useState(true)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<ResultView | null>(null)

  useEffect(() => {
    if (!importSpaceId && spaces.length > 0) {
      setImportSpaceId(activeSpaceId ?? spaces[0]?.id ?? '')
    }
  }, [activeSpaceId, importSpaceId, spaces])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) {
        event.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [busy, onClose])

  const selectTab = (nextTab: PortabilityTab) => {
    if (busy) return
    setTab(nextTab)
    setResult(null)
  }

  const scopeReady = scope === 'all'
    || (scope === 'page' && Boolean(activePageId))
    || (scope === 'space' && Boolean(activeSpaceId))

  const actionDisabled = busy
    || !targetDir.trim()
    || (tab === 'export' || tab === 'mirror' ? !scopeReady : false)

  const describeSuccess = (activeTab: PortabilityTab, value: any): ResultView => {
    const lines: string[] = []
    const summary = activeTab === 'export'
      ? text('port.exportSuccess', 'Export complete')
      : activeTab === 'mirror'
        ? text('port.mirrorSuccess', 'Mirror synchronized')
        : activeTab === 'import'
          ? text('port.importSuccess', 'Markdown imported')
          : text('port.backupSuccess', 'Backup created')

    if (activeTab === 'export' && value) {
      lines.push(text('port.pagesExported', 'Pages') + `: ${Number(value.pagesExported ?? 0)}`)
      lines.push(text('port.databasesExported', 'Databases') + `: ${Number(value.databasesExported ?? 0)}`)
      lines.push(text('port.assetsCopied', 'Assets') + `: ${Number(value.assetsCopied ?? 0)}`)
      lines.push(text('port.filesWritten', 'Files written') + `: ${Number(value.filesWritten ?? 0)}`)
      if (value.targetDir) lines.push(String(value.targetDir))
    } else if (activeTab === 'mirror' && value) {
      lines.push(text('port.mirrorWritten', 'Written') + `: ${Number(value.written ?? 0)}`)
      lines.push(text('port.mirrorUnchanged', 'Unchanged') + `: ${Number(value.unchanged ?? 0)}`)
      lines.push(text('port.mirrorPruned', 'Pruned') + `: ${Number(value.pruned ?? 0)}`)
      if (value.manifestPath) lines.push(String(value.manifestPath))
    } else if (activeTab === 'import' && value) {
      lines.push(text('port.pagesImported', 'Imported pages') + `: ${Number(value.importedPages ?? 0)}`)
      lines.push(text('port.assetsImported', 'Imported assets') + `: ${Number(value.assetsImported ?? 0)}`)
      if (value.skipped !== undefined) lines.push(text('port.skipped', 'Skipped') + `: ${Number(value.skipped ?? 0)}`)
    } else if (activeTab === 'backup' && value) {
      if (value.backupDir) lines.push(String(value.backupDir))
      if (value.manifest) {
        lines.push(text('port.backupPages', 'Pages') + `: ${Number(value.manifest.pageCount ?? 0)}`)
        lines.push(text('port.backupAssets', 'Assets') + `: ${Number(value.manifest.assetCount ?? 0)}`)
      }
    }
    return { ok: true, title: summary, lines }
  }

  const runAction = async () => {
    if (busy) return
    setBusy(true)
    setResult(null)
    try {
      let response: any
      if (tab === 'export') {
        response = await onExport({
          scope,
          ...(scope === 'page' ? { pageId: activePageId } : {}),
          ...(scope === 'space' ? { spaceId: activeSpaceId } : {}),
          targetDir: targetDir.trim(),
          includeAssets,
        })
      } else if (tab === 'mirror') {
        response = await onSyncMirror({
          scope,
          ...(scope === 'page' ? { pageId: activePageId } : {}),
          ...(scope === 'space' ? { spaceId: activeSpaceId } : {}),
          targetDir: targetDir.trim(),
          includeAssets,
        })
      } else if (tab === 'import') {
        response = await onImportMarkdown({
          spaceId: importSpaceId,
          sourceDir: sourceDir.trim(),
        })
      } else {
        response = await onCreateBackup({ targetDir: targetDir.trim() })
      }

      if (!response || typeof response !== 'object') {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [text('port.emptyResponse', 'The host returned an empty response.')],
        })
      } else if (response.ok === false) {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [errorMessage(response.error)],
        })
      } else {
        setResult(describeSuccess(tab, response.value))
      }
    } catch (error) {
      setResult({
        ok: false,
        title: text('port.failed', 'Operation failed'),
        lines: [errorMessage(error)],
      })
    } finally {
      setBusy(false)
    }
  }

  const tabLabel = (item: PortabilityTab): string => {
    if (item === 'export') return text('port.tabExport', '导出 Markdown')
    if (item === 'mirror') return text('port.tabMirror', '本地镜像')
    if (item === 'import') return text('port.tabImport', '导入 Markdown')
    return text('port.tabBackup', '创建备份')
  }

  const actionLabel = (): string => {
    if (busy) return text('port.working', '处理中…')
    if (tab === 'export') return text('port.exportAction', '开始导出')
    if (tab === 'mirror') return text('port.mirrorAction', '同步镜像')
    if (tab === 'import') return text('port.importAction', '导入文件夹')
    return text('port.backupAction', '创建备份')
  }

  const actionReady = tab === 'import'
    ? Boolean(sourceDir.trim() && importSpaceId)
    : tab === 'backup'
      ? Boolean(targetDir.trim())
      : actionDisabled === false

  return (
    <div
      className="mn-port-backdrop"
      onClick={() => {
        if (!busy) onClose()
      }}
    >
      <div
        className="mn-port-modal"
        role="dialog"
        aria-modal="true"
        aria-label={text('port.title', '数据与备份')}
        onClick={event => event.stopPropagation()}
      >
        <div className="mn-port-head">
          <div>
            <div className="mn-port-eyebrow">{text('port.eyebrow', 'MY NOTION')}</div>
            <h2>{text('port.title', '数据与备份')}</h2>
          </div>
          <button
            type="button"
            className="mn-port-icon"
            onClick={() => {
              if (!busy) onClose()
            }}
            disabled={busy}
            aria-label={text('common.close', '关闭')}
          >
            ✕
          </button>
        </div>

        <div className="mn-port-tabs" role="tablist" aria-label={text('port.tabs', '数据工具')}>
          {TAB_ORDER.map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              className={`mn-port-tab${tab === item ? ' mn-port-tab-active' : ''}`}
              onClick={() => selectTab(item)}
              disabled={busy}
            >
              {tabLabel(item)}
            </button>
          ))}
        </div>

        <div className="mn-port-body">
          {(tab === 'export' || tab === 'mirror') && (
            <section className="mn-port-section">
              <label className="mn-port-label">{text('port.scope', '范围')}</label>
              <div className="mn-port-scopes">
                <button
                  type="button"
                  className={`mn-port-scope${scope === 'page' ? ' mn-port-scope-active' : ''}`}
                  disabled={!activePageId || busy}
                  onClick={() => setScope('page')}
                >
                  {text('port.scopePage', '当前页面')}
                </button>
                <button
                  type="button"
                  className={`mn-port-scope${scope === 'space' ? ' mn-port-scope-active' : ''}`}
                  disabled={!activeSpaceId || busy}
                  onClick={() => setScope('space')}
                >
                  {text('port.scopeSpace', '当前空间')}
                </button>
                <button
                  type="button"
                  className={`mn-port-scope${scope === 'all' ? ' mn-port-scope-active' : ''}`}
                  disabled={busy}
                  onClick={() => setScope('all')}
                >
                  {text('port.scopeAll', '全部空间')}
                </button>
              </div>
              {!scopeReady && (
                <div className="mn-port-hint">
                  {text('port.scopeMissing', '请先打开一个页面或空间。')}
                </div>
              )}
            </section>
          )}

          {tab === 'import' && (
            <section className="mn-port-section">
              <label className="mn-port-label" htmlFor="mn-port-import-space">
                {text('port.targetSpace', '导入到空间')}
              </label>
              <select
                id="mn-port-import-space"
                className="mn-port-input"
                value={importSpaceId}
                onChange={event => setImportSpaceId(event.target.value)}
                disabled={busy || spaces.length === 0}
              >
                {spaces.length === 0 && <option value="">{text('port.noSpaces', '暂无空间')}</option>}
                {spaces.map(space => (
                  <option key={space.id} value={space.id}>
                    {space.icon} {space.name}
                  </option>
                ))}
              </select>
            </section>
          )}

          {(tab === 'export' || tab === 'mirror' || tab === 'backup') && (
            <section className="mn-port-section">
              <label className="mn-port-label" htmlFor="mn-port-target-dir">
                {text('port.targetDir', '目标文件夹')}
              </label>
              <input
                id="mn-port-target-dir"
                className="mn-port-input"
                type="text"
                value={targetDir}
                onChange={event => setTargetDir(event.target.value)}
                placeholder={text('port.targetDirPlaceholder', '例如：/Users/me/Documents/My Notion')}
                disabled={busy}
                autoFocus
              />
            </section>
          )}

          {tab === 'import' && (
            <section className="mn-port-section">
              <label className="mn-port-label" htmlFor="mn-port-source-dir">
                {text('port.sourceDir', 'Markdown 文件夹')}
              </label>
              <input
                id="mn-port-source-dir"
                className="mn-port-input"
                type="text"
                value={sourceDir}
                onChange={event => setSourceDir(event.target.value)}
                placeholder={text('port.sourceDirPlaceholder', '例如：/Users/me/Documents/Notes')}
                disabled={busy}
                autoFocus
              />
            </section>
          )}

          {(tab === 'export' || tab === 'mirror') && (
            <label className="mn-port-check">
              <input
                type="checkbox"
                checked={includeAssets}
                onChange={event => setIncludeAssets(event.target.checked)}
                disabled={busy}
              />
              <span>{text('port.includeAssets', '同时导出/镜像图片资源')}</span>
            </label>
          )}

          {tab === 'mirror' && (
            <div className="mn-port-hint">
              {text(
                'port.mirrorHint',
                '只会删除或覆盖由 My Notion 清单记录的文件；镜像目录中的其他文件不会被动。',
              )}
            </div>
          )}

          {tab === 'backup' && (
            <div className="mn-port-hint">
              {text('port.backupHint', '备份包含当前 SQLite 数据库、图片资源及完整性清单。')}
            </div>
          )}

          {result && (
            <div className={`mn-port-result ${result.ok ? 'mn-port-result-success' : 'mn-port-result-error'}`} role="status">
              <div className="mn-port-result-title">
                <span aria-hidden="true">{result.ok ? '✓' : '!'}</span>
                {result.title}
              </div>
              {result.lines.map((line, index) => (
                <div key={`${index}-${line}`} className="mn-port-result-line">{line}</div>
              ))}
            </div>
          )}
        </div>

        <div className="mn-port-foot">
          <button type="button" className="mn-port-secondary" onClick={onClose} disabled={busy}>
            {text('common.close', '关闭')}
          </button>
          <button
            type="button"
            className="mn-port-primary"
            onClick={() => { void runAction() }}
            disabled={busy || !actionReady}
          >
            {actionLabel()}
          </button>
        </div>
      </div>

      <style>{`
        .mn-port-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(20, 24, 33, 0.42);
          backdrop-filter: blur(3px);
        }
        .mn-port-modal {
          width: min(640px, 100%);
          max-height: min(760px, calc(100vh - 48px));
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
          background: var(--dsw-alias-bg-layer-1, #ffffff);
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
          color: var(--dsw-alias-text-primary, #1f2937);
        }
        .mn-port-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 22px 14px;
        }
        .mn-port-head h2 {
          margin: 2px 0 0;
          font-size: 19px;
          line-height: 1.3;
          font-weight: 650;
        }
        .mn-port-eyebrow {
          font-size: 10px;
          letter-spacing: 0.16em;
          font-weight: 700;
          opacity: 0.52;
        }
        .mn-port-icon {
          width: 30px;
          height: 30px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: inherit;
          cursor: pointer;
          font-size: 15px;
        }
        .mn-port-icon:hover:not(:disabled) {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
        }
        .mn-port-tabs {
          display: flex;
          gap: 4px;
          padding: 0 18px;
          border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          overflow-x: auto;
        }
        .mn-port-tab {
          position: relative;
          flex: 0 0 auto;
          padding: 10px 12px 11px;
          border: 0;
          background: transparent;
          color: inherit;
          opacity: 0.58;
          font-size: 13px;
          cursor: pointer;
        }
        .mn-port-tab-active {
          opacity: 1;
          font-weight: 650;
        }
        .mn-port-tab-active::after {
          content: '';
          position: absolute;
          left: 10px;
          right: 10px;
          bottom: -1px;
          height: 2px;
          border-radius: 2px 2px 0 0;
          background: var(--dsw-alias-text-primary, #1f2937);
        }
        .mn-port-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 18px 22px 20px;
          overflow-y: auto;
        }
        .mn-port-section {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .mn-port-label {
          font-size: 12px;
          font-weight: 600;
          opacity: 0.76;
        }
        .mn-port-input {
          width: 100%;
          box-sizing: border-box;
          min-height: 36px;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, 0.75));
          color: inherit;
          font: inherit;
          font-size: 13px;
          outline: none;
        }
        .mn-port-input:focus {
          border-color: var(--dsw-alias-accent, #4f6df5);
          box-shadow: 0 0 0 3px rgba(79, 109, 245, 0.12);
        }
        .mn-port-scopes {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .mn-port-scope {
          padding: 7px 11px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: transparent;
          color: inherit;
          font-size: 12.5px;
          cursor: pointer;
        }
        .mn-port-scope-active {
          border-color: var(--dsw-alias-text-primary, #1f2937);
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
          font-weight: 600;
        }
        .mn-port-check {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          cursor: pointer;
        }
        .mn-port-check input {
          width: 15px;
          height: 15px;
          margin: 0;
        }
        .mn-port-hint {
          font-size: 12px;
          line-height: 1.55;
          opacity: 0.64;
        }
        .mn-port-result {
          padding: 11px 12px;
          border-radius: 10px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          font-size: 12.5px;
          line-height: 1.55;
          overflow-wrap: anywhere;
        }
        .mn-port-result-success {
          background: rgba(22, 163, 74, 0.08);
          border-color: rgba(22, 163, 74, 0.28);
        }
        .mn-port-result-error {
          background: rgba(220, 38, 38, 0.07);
          border-color: rgba(220, 38, 38, 0.26);
        }
        .mn-port-result-title {
          display: flex;
          align-items: center;
          gap: 7px;
          font-weight: 650;
        }
        .mn-port-result-title span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          color: #fff;
          background: #16a34a;
          font-size: 11px;
          font-weight: 800;
        }
        .mn-port-result-error .mn-port-result-title span {
          background: #dc2626;
        }
        .mn-port-result-line {
          margin-top: 3px;
          opacity: 0.76;
        }
        .mn-port-foot {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          padding: 12px 22px 16px;
          border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
        }
        .mn-port-secondary,
        .mn-port-primary {
          min-height: 34px;
          padding: 7px 14px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          font: inherit;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .mn-port-secondary {
          background: transparent;
          color: inherit;
        }
        .mn-port-primary {
          min-width: 112px;
          border-color: transparent;
          background: var(--dsw-alias-text-primary, #1f2937);
          color: var(--dsw-alias-bg-layer-1, #ffffff);
        }
        .mn-port-icon:disabled,
        .mn-port-tab:disabled,
        .mn-port-scope:disabled,
        .mn-port-secondary:disabled,
        .mn-port-primary:disabled {
          cursor: not-allowed;
          opacity: 0.45;
        }
        @media (max-width: 560px) {
          .mn-port-backdrop {
            padding: 10px;
          }
          .mn-port-modal {
            max-height: calc(100vh - 20px);
            border-radius: 12px;
          }
          .mn-port-head,
          .mn-port-body {
            padding-left: 16px;
            padding-right: 16px;
          }
          .mn-port-foot {
            padding-left: 16px;
            padding-right: 16px;
          }
        }
      `}</style>
    </div>
  )
}
