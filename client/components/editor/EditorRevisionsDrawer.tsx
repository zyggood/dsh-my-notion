/**
 * Slide-over page revision history drawer with simple line diff and one-click restore.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'

import { notionApi } from '../../api'
import type { BacklinkItem, PageBundle, PageRevisionFull, PageRevisionMeta, TFn } from '../../types'

interface EditorRevisionsDrawerProps {
  open: boolean
  pageId: string
  currentTitle: string
  currentPlainText: string
  t: TFn
  onClose: () => void
  onRestored: (page: PageBundle['page'], backlinks: BacklinkItem[]) => void
  onToast: (message: string) => void
}

interface DiffLine {
  kind: 'same' | 'add' | 'del'
  text: string
}

function computeLineDiff(oldText: string, newText: string): DiffLine[] {
  const a = oldText.split(/\r?\n/)
  const b = newText.split(/\r?\n/)
  if (a.length + b.length > 400) {
    return [
      ...a.slice(0, 60).map(text => ({ kind: 'del' as const, text })),
      ...b.slice(0, 60).map(text => ({ kind: 'add' as const, text })),
    ]
  }
  const m = a.length
  const n = b.length
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const out: DiffLine[] = []
  let i = 0
  let j = 0
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ kind: 'same', text: a[i] })
      i += 1
      j += 1
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ kind: 'del', text: a[i] })
      i += 1
    } else {
      out.push({ kind: 'add', text: b[j] })
      j += 1
    }
  }
  while (i < m) out.push({ kind: 'del', text: a[i++] })
  while (j < n) out.push({ kind: 'add', text: b[j++] })
  return out
}

function reasonLabel(reason: string, t: TFn): string {
  if (reason === 'manual') return t('rev.reason.manual')
  if (reason === 'auto') return t('rev.reason.auto')
  if (reason === 'agent_before_edit') return t('rev.reason.agent')
  if (reason === 'before_restore') return t('rev.reason.beforeRestore')
  return reason
}

export function EditorRevisionsDrawer({
  open,
  pageId,
  currentTitle,
  currentPlainText,
  t,
  onClose,
  onRestored,
  onToast,
}: EditorRevisionsDrawerProps): JSX.Element | null {
  const [items, setItems] = useState<PageRevisionMeta[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [restoring, setRestoring] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selected, setSelected] = useState<PageRevisionFull | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const res = await notionApi.listPageRevisions(pageId)
      setItems(res.revisions)
      if (res.revisions.length > 0 && !selectedId) {
        setSelectedId(res.revisions[0].id)
      }
    } catch (err) {
      onToast(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [pageId, selectedId, onToast])

  useEffect(() => {
    if (!open) return
    setSelectedId(null)
    setSelected(null)
    void refresh()
  }, [open, pageId])

  useEffect(() => {
    if (!open || !selectedId) {
      setSelected(null)
      return
    }
    let cancelled = false
    notionApi.getPageRevision(selectedId)
      .then(rev => {
        if (!cancelled) setSelected(rev)
      })
      .catch(() => {
        if (!cancelled) setSelected(null)
      })
    return () => {
      cancelled = true
    }
  }, [open, selectedId])

  const diffLines = useMemo(() => {
    if (!selected) return []
    return computeLineDiff(selected.plainText || '', currentPlainText || '')
  }, [selected, currentPlainText])

  if (!open) return null

  const handleSaveSnapshot = async () => {
    setSaving(true)
    try {
      const rev = await notionApi.createPageRevision(pageId, 'manual')
      await refresh()
      setSelectedId(rev.id)
      onToast(t('rev.snapshotSaved'))
    } catch (err) {
      onToast(err instanceof Error ? err.message : String(err))
    } finally {
      setSaving(false)
    }
  }

  const handleRestore = async () => {
    if (!selected) return
    setRestoring(true)
    try {
      const res = await notionApi.restorePageRevision(selected.id)
      onRestored(res.page, res.backlinks)
      onToast(t('rev.restored'))
      await refresh()
    } catch (err) {
      onToast(err instanceof Error ? err.message : String(err))
    } finally {
      setRestoring(false)
    }
  }

  return (
    <div className="mn-rev-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="mn-rev-drawer" role="dialog" aria-label={t('rev.title')}>
        <div className="mn-rev-head">
          <strong>{t('rev.title')}</strong>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button
              type="button"
              className="mn-btn"
              disabled={saving}
              onClick={() => { void handleSaveSnapshot() }}
            >
              {saving ? '...' : t('rev.saveSnapshot')}
            </button>
            <button type="button" className="mn-icon-btn" onClick={onClose} title={t('common.close')}>×</button>
          </div>
        </div>
        <div className="mn-rev-body">
          <div className="mn-rev-list">
            {loading && <div className="mn-rev-empty">...</div>}
            {!loading && items.length === 0 && (
              <div className="mn-rev-empty">{t('rev.empty')}</div>
            )}
            {items.map(item => (
              <button
                key={item.id}
                type="button"
                className={`mn-rev-item${selectedId === item.id ? ' active' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="mn-rev-item-time">{new Date(item.createdAt).toLocaleString()}</div>
                <div className="mn-rev-item-meta">
                  <span className="mn-rev-badge">{reasonLabel(item.reason, t)}</span>
                  <span>{item.charCount} chars</span>
                </div>
              </button>
            ))}
          </div>
          <div className="mn-rev-preview">
            {!selected ? (
              <div className="mn-rev-empty">{t('rev.selectHint')}</div>
            ) : (
              <>
                <div className="mn-rev-preview-head">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 650, fontSize: 13 }}>{selected.title || t('page.untitled')}</div>
                    {selected.title !== currentTitle && (
                      <div style={{ fontSize: 11.5, opacity: 0.7 }}>
                        {t('rev.currentTitle')}: {currentTitle || t('page.untitled')}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    className="mn-btn primary"
                    disabled={restoring}
                    onClick={() => { void handleRestore() }}
                  >
                    {restoring ? '...' : t('rev.restore')}
                  </button>
                </div>
                <div className="mn-rev-diff">
                  {diffLines.map((line, idx) => (
                    <div key={`${idx}-${line.kind}`} className={`mn-rev-diff-line ${line.kind}`}>
                      <span className="mn-rev-diff-sign">
                        {line.kind === 'add' ? '+' : line.kind === 'del' ? '−' : ' '}
                      </span>
                      <span>{line.text || ' '}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
