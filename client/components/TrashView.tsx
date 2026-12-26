/**
 * Full-page Trash view rendered inside the main My Notion canvas.
 * Supports search filtering, space & timestamp metadata, same-batch subpage
 * badges, cascade restore, inline two-step permanent delete, and Empty Trash.
 */
import { useEffect, useMemo, useState } from 'react'

import type { PageMeta, SpaceItem, TFn } from '../types'

interface TrashViewProps {
  t: TFn
  items: PageMeta[]
  spaces: SpaceItem[]
  loading: boolean
  canGoBack: boolean
  topbarLeading: JSX.Element
  topbarActions: JSX.Element
  onBack: () => void
  onRestore: (id: string) => Promise<void>
  onPurge: (id: string) => Promise<void>
  onEmptyTrash: () => Promise<void>
}

function formatDeletedTime(ts: number | null): string {
  if (!ts) return '—'
  const d = new Date(ts)
  if (Number.isNaN(d.getTime())) return '—'
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function TrashView(props: TrashViewProps): JSX.Element {
  const {
    t,
    items,
    spaces,
    loading,
    canGoBack,
    topbarLeading,
    topbarActions,
    onBack,
    onRestore,
    onPurge,
    onEmptyTrash,
  } = props

  const [query, setQuery] = useState('')
  const [confirmPurgeId, setConfirmPurgeId] = useState<string | null>(null)
  const [confirmEmpty, setConfirmEmpty] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (confirmPurgeId || confirmEmpty) {
        e.preventDefault()
        setConfirmPurgeId(null)
        setConfirmEmpty(false)
      } else if (canGoBack) {
        e.preventDefault()
        onBack()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [confirmPurgeId, confirmEmpty, canGoBack, onBack])

  const spaceById = useMemo(() => {
    const map = new Map<string, SpaceItem>()
    for (const s of spaces) map.set(s.id, s)
    return map
  }, [spaces])

  // Count descendants that were trashed in the same batch as each page.
  const descendantCountById = useMemo(() => {
    const childrenByParent = new Map<string, PageMeta[]>()
    for (const item of items) {
      if (!item.parentId) continue
      const list = childrenByParent.get(item.parentId) ?? []
      list.push(item)
      childrenByParent.set(item.parentId, list)
    }
    const counts = new Map<string, number>()
    const countSameBatch = (root: PageMeta, visited: Set<string>): number => {
      if (root.trashedAt === null) return 0
      let total = 0
      for (const child of childrenByParent.get(root.id) ?? []) {
        if (visited.has(child.id)) continue
        if (child.trashedAt !== root.trashedAt) continue
        visited.add(child.id)
        total += 1 + countSameBatch(child, visited)
      }
      return total
    }
    for (const item of items) {
      counts.set(item.id, countSameBatch(item, new Set([item.id])))
    }
    return counts
  }, [items])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((item) => {
      const title = (item.title || t('page.untitled')).toLowerCase()
      const spaceName = (spaceById.get(item.spaceId)?.name || '').toLowerCase()
      return title.includes(q) || spaceName.includes(q)
    })
  }, [items, query, spaceById, t])

  const handleRestore = async (id: string) => {
    if (busyId) return
    setBusyId(id)
    setConfirmPurgeId(null)
    try {
      await onRestore(id)
    } finally {
      setBusyId(null)
    }
  }

  const handlePurge = async (id: string) => {
    if (busyId) return
    setBusyId(id)
    setConfirmPurgeId(null)
    try {
      await onPurge(id)
    } finally {
      setBusyId(null)
    }
  }

  const handleEmpty = async () => {
    if (busyId) return
    setBusyId('__empty__')
    setConfirmEmpty(false)
    try {
      await onEmptyTrash()
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="mn-main">
      <header className="mn-topbar">
        <div className="mn-topbar-left">
          {topbarLeading}
          <span className="mn-crumb-btn current" style={{ cursor: 'default' }}>
            <span aria-hidden="true">🗑️</span>
            <span className="mn-crumb-label">{t('trash.title')}</span>
          </span>
        </div>
        <div className="mn-topbar-right">
          {canGoBack && (
            <button type="button" className="mn-shell-btn" onClick={onBack} style={{ padding: '4px 10px', fontSize: 12.5 }}>
              ← {t('trash.back')}
            </button>
          )}
          {topbarActions}
        </div>
      </header>

      <div className="mn-scroll-area">
        <div className="mn-trash-page">
          <div className="mn-trash-header">
            <div className="mn-trash-title-group">
              <h1 className="mn-trash-title">
                <span aria-hidden="true">🗑️</span>
                <span>{t('trash.title')}</span>
                <span className="mn-trash-pill">{t('trash.count', { count: items.length })}</span>
              </h1>
              <p className="mn-trash-subtitle">{t('trash.subtitle')}</p>
            </div>
            {items.length > 0 && (
              <div className="mn-trash-header-actions">
                {confirmEmpty ? (
                  <>
                    <button
                      type="button"
                      className="mn-shell-btn mn-trash-btn-danger"
                      disabled={busyId !== null}
                      onClick={() => void handleEmpty()}
                    >
                      {t('trash.confirmEmptyAll', { count: items.length })}
                    </button>
                    <button
                      type="button"
                      className="mn-shell-btn"
                      onClick={() => setConfirmEmpty(false)}
                    >
                      {t('common.cancel')}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="mn-shell-btn mn-trash-btn-outline-danger"
                    disabled={busyId !== null}
                    onClick={() => {
                      setConfirmPurgeId(null)
                      setConfirmEmpty(true)
                    }}
                  >
                    {t('trash.emptyAll')}
                  </button>
                )}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="mn-trash-toolbar">
              <input
                type="search"
                className="mn-trash-search"
                placeholder={t('trash.searchPlaceholder')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          )}

          <div className="mn-trash-list">
            {loading && items.length === 0 && (
              <div className="mn-trash-empty">{t('common.loading')}</div>
            )}
            {!loading && items.length === 0 && (
              <div className="mn-trash-empty">{t('trash.empty')}</div>
            )}
            {!loading && items.length > 0 && filteredItems.length === 0 && (
              <div className="mn-trash-empty">{t('trash.noMatches')}</div>
            )}
            {filteredItems.map((page) => {
              const space = spaceById.get(page.spaceId)
              const childCount = descendantCountById.get(page.id) ?? 0
              const isConfirming = confirmPurgeId === page.id
              const isBusy = busyId === page.id || busyId === '__empty__'
              return (
                <div key={page.id} className="mn-trash-item">
                  <div className="mn-trash-item-main">
                    <span className="mn-trash-item-icon" aria-hidden="true">
                      {page.icon || (page.kind === 'database' ? '📊' : '📄')}
                    </span>
                    <div className="mn-trash-item-text">
                      <div className="mn-trash-item-title-row">
                        <span className="mn-trash-item-title">{page.title || t('page.untitled')}</span>
                        {page.kind === 'database' && (
                          <span className="mn-trash-pill">{t('trash.databaseBadge')}</span>
                        )}
                        {childCount > 0 && (
                          <span className="mn-trash-pill">{t('trash.withChildren', { count: childCount })}</span>
                        )}
                      </div>
                      <div className="mn-trash-meta">
                        {space && <span>{space.icon} {space.name}</span>}
                        <span>{t('trash.deletedAt', { time: formatDeletedTime(page.trashedAt) })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mn-trash-row-actions">
                    <button
                      type="button"
                      className="mn-shell-btn"
                      disabled={isBusy}
                      onClick={() => void handleRestore(page.id)}
                    >
                      {t('trash.restore')}
                    </button>
                    {isConfirming ? (
                      <>
                        <button
                          type="button"
                          className="mn-shell-btn mn-trash-btn-danger"
                          disabled={isBusy}
                          onClick={() => void handlePurge(page.id)}
                        >
                          {t('trash.confirmPurge')}
                        </button>
                        <button
                          type="button"
                          className="mn-shell-btn"
                          onClick={() => setConfirmPurgeId(null)}
                        >
                          {t('common.cancel')}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="mn-shell-btn mn-trash-btn-outline-danger"
                        disabled={isBusy}
                        onClick={() => {
                          setConfirmEmpty(false)
                          setConfirmPurgeId(page.id)
                        }}
                      >
                        {t('trash.purge')}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
