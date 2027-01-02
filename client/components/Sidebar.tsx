/**
 * Resizable/collapsible left workspace sidebar:
 * - Quick search trigger (Cmd/Ctrl+K)
 * - Favorites list
 * - Spaces with workspace binding badge & create/edit/delete actions
 * - Infinite nested page tree with drag-and-drop reorder/reparent
 * - Hover `+` to add child page & context menu
 * - Trash trigger
 */
import { memo, useEffect, useMemo, useRef, useState } from 'react'

import type { DatabaseTemplate } from '../db-types'
import type { ActiveWorkspaceHint, PageMeta, SpaceItem, TFn } from '../types'

interface SidebarProps {
  t: TFn
  mode?: 'drawer' | 'pinned'
  pinned?: boolean
  width: number
  onWidthChange: (width: number) => void
  onCollapse: () => void
  onTogglePin?: () => void
  spaces: SpaceItem[]
  pages: PageMeta[]
  activeWorkspaceHints: ActiveWorkspaceHint[]
  selectedPageId: string | null
  onSelectPage: (pageId: string) => void
  onOpenSearch: () => void
  onOpenTrash: () => void
  onCreateSpace: () => void
  onEditSpace: (space: SpaceItem) => void
  onDeleteSpace: (space: SpaceItem) => void
  onCreatePage: (spaceId: string, parentId: string | null) => void
  onCreateFolder?: (spaceId: string, parentId: string | null) => void
  onRefreshLocalSpace?: (spaceId: string) => void
  onCreateDatabase?: (spaceId: string, parentId: string | null, template: DatabaseTemplate) => void
  onMovePage: (id: string, targetSpaceId: string, targetParentId: string | null, sortOrder?: number) => void
  onToggleFavorite: (page: PageMeta) => void
  onDuplicatePage: (page: PageMeta) => void
  onTrashPage: (page: PageMeta) => void
}

type DropZone = 'before' | 'into' | 'after'

export const Sidebar = memo(function Sidebar(props: SidebarProps): JSX.Element {
  const {
    t, mode = 'pinned', pinned = mode === 'pinned', width, onWidthChange, onCollapse, onTogglePin,
    spaces, pages, activeWorkspaceHints, selectedPageId,
    onSelectPage, onOpenSearch, onOpenTrash,
    onCreateSpace, onEditSpace, onDeleteSpace,
    onCreatePage, onCreateFolder, onRefreshLocalSpace, onCreateDatabase, onMovePage, onToggleFavorite, onDuplicatePage, onTrashPage,
  } = props

  const matchedSpaceIds = useMemo(
    () => new Set(activeWorkspaceHints.map(h => h.spaceId)),
    [activeWorkspaceHints],
  )

  const [expandedSpaces, setExpandedSpaces] = useState<Set<string>>(() => {
    const init = new Set<string>()
    for (const s of spaces) {
      if (init.size === 0 || matchedSpaceIds.has(s.id)) init.add(s.id)
    }
    return init
  })
  const [expandedPages, setExpandedPages] = useState<Set<string>>(() => new Set())
  const [draggedPageId, setDraggedPageId] = useState<string | null>(null)
  const [dropTarget, setDropTarget] = useState<{ kind: 'page'; id: string; zone: DropZone } | { kind: 'space'; id: string } | null>(null)
  const [contextMenu, setContextMenu] = useState<{ kind: 'page'; page: PageMeta; x: number; y: number } | { kind: 'space'; space: SpaceItem; x: number; y: number } | null>(null)
  const [templateMenu, setTemplateMenu] = useState<{ spaceId: string; parentId: string | null; x: number; y: number } | null>(null)
  const [resizing, setResizing] = useState(false)
  const sidebarRef = useRef<HTMLElement | null>(null)

  const pageIcon = (p: PageMeta) => p.icon || (p.kind === 'folder' ? '📁' : (p.kind === 'database' ? '📊' : (p.storageKind === 'local_markdown' ? '📝' : '📄')))

  // Auto-expand newly created spaces or spaces matching active DSH workspaces.
  useEffect(() => {
    setExpandedSpaces((prev) => {
      let changed = false
      const next = new Set(prev)
      for (const s of spaces) {
        if (next.size === 0 || matchedSpaceIds.has(s.id)) {
          if (!next.has(s.id)) {
            next.add(s.id)
            changed = true
          }
        }
      }
      return changed ? next : prev
    })
  }, [spaces, matchedSpaceIds])

  // Close context/template menus on outside click / escape.
  useEffect(() => {
    if (!contextMenu && !templateMenu) return
    const close = () => {
      setContextMenu(null)
      setTemplateMenu(null)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('click', close)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('click', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [contextMenu, templateMenu])

  // Resize drag handling (mutate DOM directly via RAF, commit React state once on mouseup).
  useEffect(() => {
    if (!resizing) return
    let latestWidth = width
    let rafId: number | null = null
    const left = sidebarRef.current?.getBoundingClientRect().left ?? 0
    const onMove = (e: MouseEvent) => {
      latestWidth = Math.min(440, Math.max(200, e.clientX - left))
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        if (sidebarRef.current) sidebarRef.current.style.width = `${latestWidth}px`
      })
    }
    const onUp = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
      setResizing(false)
      onWidthChange(latestWidth)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
  }, [resizing, onWidthChange, width])

  const pagesById = useMemo(() => new Map(pages.map(p => [p.id, p])), [pages])
  const favorites = useMemo(() => pages.filter(p => p.isFavorite), [pages])

  const childrenMap = useMemo(() => {
    const map = new Map<string, PageMeta[]>()
    for (const p of pages) {
      const key = `${p.spaceId}::${p.parentId ?? '__root__'}`
      const list = map.get(key)
      if (list) list.push(p)
      else map.set(key, [p])
    }
    for (const list of map.values()) {
      list.sort((a, b) => a.sortOrder - b.sortOrder || a.createdAt - b.createdAt)
    }
    return map
  }, [pages])

  const isDescendant = (ancestorId: string, candidateId: string): boolean => {
    const visited = new Set<string>()
    let cur: PageMeta | undefined = pagesById.get(candidateId)
    while (cur && cur.parentId && !visited.has(cur.id)) {
      visited.add(cur.id)
      if (cur.parentId === ancestorId) return true
      cur = pagesById.get(cur.parentId)
    }
    return false
  }

  const toggleSpace = (spaceId: string) => {
    setExpandedSpaces((prev) => {
      const next = new Set(prev)
      if (next.has(spaceId)) next.delete(spaceId)
      else next.add(spaceId)
      return next
    })
  }

  const togglePage = (pageId: string) => {
    setExpandedPages((prev) => {
      const next = new Set(prev)
      if (next.has(pageId)) next.delete(pageId)
      else next.add(pageId)
      return next
    })
  }

  const handleDropOnPage = (target: PageMeta, zone: DropZone) => {
    const sourceId = draggedPageId
    setDraggedPageId(null)
    setDropTarget(null)
    if (!sourceId || sourceId === target.id) return
    if (isDescendant(sourceId, target.id)) return

    if (zone === 'into') {
      setExpandedPages(prev => new Set(prev).add(target.id))
      onMovePage(sourceId, target.spaceId, target.id)
      return
    }

    const siblings = (childrenMap.get(`${target.spaceId}::${target.parentId ?? '__root__'}`) ?? [])
      .filter(p => p.id !== sourceId)
    const idx = siblings.findIndex(p => p.id === target.id)
    let sortOrder: number
    if (zone === 'before') {
      const prev = idx > 0 ? siblings[idx - 1].sortOrder : target.sortOrder - 1000
      sortOrder = (prev + target.sortOrder) / 2
    } else {
      const next = idx < siblings.length - 1 ? siblings[idx + 1].sortOrder : target.sortOrder + 1000
      sortOrder = (target.sortOrder + next) / 2
    }
    onMovePage(sourceId, target.spaceId, target.parentId, sortOrder)
  }

  const renderPageNode = (page: PageMeta, depth: number): JSX.Element => {
    const kids = childrenMap.get(`${page.spaceId}::${page.id}`) ?? []
    const isExpanded = expandedPages.has(page.id)
    const isSelected = selectedPageId === page.id
    const dropClass = dropTarget?.kind === 'page' && dropTarget.id === page.id
      ? ` drop-${dropTarget.zone}`
      : ''

    return (
      <div key={page.id}>
        <div
          className={`mn-tree-row${isSelected ? ' selected' : ''}${dropClass}`}
          style={{ paddingLeft: 8 + depth * 16 }}
          draggable
          onDragStart={(e) => {
            setDraggedPageId(page.id)
            e.dataTransfer.effectAllowed = 'move'
            e.dataTransfer.setData('text/plain', page.id)
          }}
          onDragEnd={() => {
            setDraggedPageId(null)
            setDropTarget(null)
          }}
          onDragOver={(e) => {
            if (!draggedPageId || draggedPageId === page.id) return
            e.preventDefault()
            const rect = e.currentTarget.getBoundingClientRect()
            const relY = (e.clientY - rect.top) / rect.height
            const zone: DropZone = relY < 0.25 ? 'before' : (relY > 0.75 ? 'after' : 'into')
            setDropTarget(prev => (prev?.kind === 'page' && prev.id === page.id && prev.zone === zone ? prev : { kind: 'page', id: page.id, zone }))
          }}
          onDragLeave={() => {
            setDropTarget(prev => (prev?.kind === 'page' && prev.id === page.id ? null : prev))
          }}
          onDrop={(e) => {
            e.preventDefault()
            const zone = dropTarget?.kind === 'page' && dropTarget.id === page.id ? dropTarget.zone : 'into'
            handleDropOnPage(page, zone)
          }}
          onClick={() => onSelectPage(page.id)}
          onContextMenu={(e) => {
            e.preventDefault()
            setContextMenu({ kind: 'page', page, x: e.clientX, y: e.clientY })
          }}
        >
          <button
            type="button"
            className="mn-tree-toggle"
            style={{ visibility: kids.length > 0 ? 'visible' : 'hidden' }}
            onClick={(e) => {
              e.stopPropagation()
              togglePage(page.id)
            }}
            aria-label="Toggle children"
          >
            {isExpanded ? '▾' : '▸'}
          </button>
          <span style={{ flexShrink: 0, fontSize: 13 }}>{pageIcon(page)}</span>
          <span className="mn-tree-label">{page.title || t('page.untitled')}</span>
          <div className="mn-row-actions">
            <button
              type="button"
              className="mn-icon-btn sm"
              title={t('sidebar.addChild')}
              onClick={(e) => {
                e.stopPropagation()
                setExpandedPages(prev => new Set(prev).add(page.id))
                onCreatePage(page.spaceId, page.id)
              }}
            >
              +
            </button>
            <button
              type="button"
              className="mn-icon-btn sm"
              title={t('sidebar.more')}
              onClick={(e) => {
                e.stopPropagation()
                const rect = e.currentTarget.getBoundingClientRect()
                setContextMenu({ kind: 'page', page, x: rect.left, y: rect.bottom + 4 })
              }}
            >
              ⋯
            </button>
          </div>
        </div>
        {isExpanded && kids.map(child => renderPageNode(child, depth + 1))}
      </div>
    )
  }

  return (
    <aside ref={sidebarRef} className={`mn-sidebar${mode === 'drawer' ? ' drawer' : ''}`} style={{ width }}>
      <div className="mn-sidebar-top">
        <button type="button" className="mn-search-btn" onClick={onOpenSearch}>
          <span>🔍 {t('sidebar.search')}</span>
          <kbd>{t('sidebar.searchShortcut')}</kbd>
        </button>
        {onTogglePin && (
          <button
            type="button"
            className={`mn-icon-btn${pinned ? ' active' : ''}`}
            title={pinned ? t('drawer.unpin') : t('drawer.pin')}
            aria-label={pinned ? t('drawer.unpin') : t('drawer.pin')}
            aria-pressed={pinned}
            onClick={onTogglePin}
          >
            📌
          </button>
        )}
        <button
          type="button"
          className="mn-icon-btn"
          title={pinned ? t('sidebar.collapse') : t('drawer.close')}
          onClick={onCollapse}
          aria-label={pinned ? t('sidebar.collapse') : t('drawer.close')}
        >
          {pinned ? '«' : '✕'}
        </button>
      </div>

      <div className="mn-sidebar-scroll">
        {favorites.length > 0 && (
          <div>
            <div className="mn-section-header">
              <span>{t('sidebar.favorites')}</span>
            </div>
            {favorites.map(fav => (
              <div
                key={`fav_${fav.id}`}
                className={`mn-tree-row${selectedPageId === fav.id ? ' selected' : ''}`}
                style={{ paddingLeft: 10 }}
                onClick={() => onSelectPage(fav.id)}
                onContextMenu={(e) => {
                  e.preventDefault()
                  setContextMenu({ kind: 'page', page: fav, x: e.clientX, y: e.clientY })
                }}
              >
                <span style={{ flexShrink: 0, fontSize: 13 }}>{pageIcon(fav)}</span>
                <span className="mn-tree-label">{fav.title || t('page.untitled')}</span>
                <div className="mn-row-actions">
                  <button
                    type="button"
                    className="mn-icon-btn sm"
                    title={t('sidebar.more')}
                    onClick={(e) => {
                      e.stopPropagation()
                      const rect = e.currentTarget.getBoundingClientRect()
                      setContextMenu({ kind: 'page', page: fav, x: rect.left, y: rect.bottom + 4 })
                    }}
                  >
                    ⋯
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div>
          <div className="mn-section-header">
            <span>{t('sidebar.spaces')}</span>
            <button
              type="button"
              className="mn-icon-btn sm"
              title={t('sidebar.newSpace')}
              onClick={onCreateSpace}
            >
              +
            </button>
          </div>

          {spaces.map((space) => {
            const roots = childrenMap.get(`${space.id}::__root__`) ?? []
            const isOpen = expandedSpaces.has(space.id)
            const isMatched = matchedSpaceIds.has(space.id)
            const dropInto = dropTarget?.kind === 'space' && dropTarget.id === space.id
            return (
              <div key={space.id} className="mn-space-group">
                <div
                  className={`mn-space-row${dropInto ? ' drop-into' : ''}`}
                  onClick={() => toggleSpace(space.id)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    setContextMenu({ kind: 'space', space, x: e.clientX, y: e.clientY })
                  }}
                  onDragOver={(e) => {
                    if (!draggedPageId) return
                    e.preventDefault()
                    setDropTarget({ kind: 'space', id: space.id })
                  }}
                  onDragLeave={() => {
                    setDropTarget(prev => (prev?.kind === 'space' && prev.id === space.id ? null : prev))
                  }}
                  onDrop={(e) => {
                    e.preventDefault()
                    const sourceId = draggedPageId
                    setDraggedPageId(null)
                    setDropTarget(null)
                    if (sourceId) {
                      setExpandedSpaces(prev => new Set(prev).add(space.id))
                      onMovePage(sourceId, space.id, null)
                    }
                  }}
                >
                  <span style={{ fontSize: 10, opacity: 0.65, width: 12, textAlign: 'center' }}>
                    {isOpen ? '▾' : '▸'}
                  </span>
                  <span style={{ fontSize: 14 }}>{space.icon}</span>
                  <span className="mn-tree-label">{space.name}</span>
                  {space.storageKind === 'local_markdown' && (
                    <span className="mn-space-badge md" title={space.localRootPath || undefined}>
                      MD
                    </span>
                  )}
                  {space.storageKind !== 'local_markdown' && (space.boundWorkspacePath || isMatched) && (
                    <span className="mn-space-badge" title={space.boundWorkspacePath || undefined}>
                      {t('sidebar.workspaceBound')}
                    </span>
                  )}
                  <div className="mn-row-actions">
                    {space.storageKind === 'local_markdown' && onRefreshLocalSpace && (
                      <button
                        type="button"
                        className="mn-icon-btn sm"
                        title={t('local.refreshFolder')}
                        onClick={(e) => {
                          e.stopPropagation()
                          onRefreshLocalSpace(space.id)
                        }}
                      >
                        ↻
                      </button>
                    )}
                    {space.storageKind !== 'local_markdown' && onCreateDatabase && (
                      <button
                        type="button"
                        className="mn-icon-btn sm"
                        title={t('sidebar.newDatabase')}
                        onClick={(e) => {
                          e.stopPropagation()
                          setExpandedSpaces(prev => new Set(prev).add(space.id))
                          const rect = e.currentTarget.getBoundingClientRect()
                          setTemplateMenu({ spaceId: space.id, parentId: null, x: rect.left, y: rect.bottom + 4 })
                        }}
                      >
                        📊
                      </button>
                    )}
                    <button
                      type="button"
                      className="mn-icon-btn sm"
                      title={t('sidebar.newPage')}
                      onClick={(e) => {
                        e.stopPropagation()
                        setExpandedSpaces(prev => new Set(prev).add(space.id))
                        onCreatePage(space.id, null)
                      }}
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="mn-icon-btn sm"
                      title={t('sidebar.more')}
                      onClick={(e) => {
                        e.stopPropagation()
                        const rect = e.currentTarget.getBoundingClientRect()
                        setContextMenu({ kind: 'space', space, x: rect.left, y: rect.bottom + 4 })
                      }}
                    >
                      ⋯
                    </button>
                  </div>
                </div>
                {isOpen && (
                  roots.length > 0
                    ? roots.map(p => renderPageNode(p, 0))
                    : <div className="mn-tree-empty">{t('sidebar.emptySpace')}</div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="mn-sidebar-footer">
        <button type="button" className="mn-trash-btn" onClick={onOpenTrash}>
          <span>🗑️</span>
          <span>{t('sidebar.trash')}</span>
        </button>
        <button
          type="button"
          className="mn-icon-btn"
          title={t('sidebar.newSpace')}
          onClick={onCreateSpace}
        >
          +
        </button>
      </div>

      <div
        className={`mn-sidebar-resize${resizing ? ' dragging' : ''}`}
        onMouseDown={(e) => {
          e.preventDefault()
          setResizing(true)
        }}
      />

      {contextMenu && (
        <div
          className="mn-popover"
          style={{ left: Math.min(contextMenu.x, window.innerWidth - 220), top: Math.min(contextMenu.y, window.innerHeight - 240) }}
          onClick={e => e.stopPropagation()}
        >
          {contextMenu.kind === 'page' ? (
            <>
              <button
                type="button"
                className="mn-menu-item"
                onClick={() => {
                  const p = contextMenu.page
                  setContextMenu(null)
                  setExpandedPages(prev => new Set(prev).add(p.id))
                  onCreatePage(p.spaceId, p.id)
                }}
              >
                <span className="mn-menu-icon">+</span>
                <span>{contextMenu.page.storageKind === 'local_markdown' ? t('local.newFile') : t('sidebar.addChild')}</span>
              </button>
              {contextMenu.page.storageKind === 'local_markdown' && onCreateFolder && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const p = contextMenu.page
                    setContextMenu(null)
                    onCreateFolder(p.spaceId, p.kind === 'folder' ? p.id : p.parentId)
                  }}
                >
                  <span className="mn-menu-icon">📁</span>
                  <span>{t('local.newSubfolder')}</span>
                </button>
              )}
              {contextMenu.page.storageKind !== 'local_markdown' && onCreateDatabase && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const p = contextMenu.page
                    const { x, y } = contextMenu
                    setContextMenu(null)
                    setExpandedPages(prev => new Set(prev).add(p.id))
                    setTemplateMenu({ spaceId: p.spaceId, parentId: p.id, x, y })
                  }}
                >
                  <span className="mn-menu-icon">📊</span>
                  <span>{t('sidebar.addChildDatabase')}</span>
                </button>
              )}
              {contextMenu.page.storageKind !== 'local_markdown' && (
                <>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      const p = contextMenu.page
                      setContextMenu(null)
                      onToggleFavorite(p)
                    }}
                  >
                    <span className="mn-menu-icon">{contextMenu.page.isFavorite ? '★' : '☆'}</span>
                    <span>{contextMenu.page.isFavorite ? t('page.unfavorite') : t('page.favorite')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      const p = contextMenu.page
                      setContextMenu(null)
                      onDuplicatePage(p)
                    }}
                  >
                    <span className="mn-menu-icon">⧉</span>
                    <span>{t('page.duplicate')}</span>
                  </button>
                </>
              )}
              <div className="mn-menu-sep" />
              <button
                type="button"
                className="mn-menu-item danger"
                onClick={() => {
                  const p = contextMenu.page
                  setContextMenu(null)
                  onTrashPage(p)
                }}
              >
                <span className="mn-menu-icon">🗑️</span>
                <span>{t('page.moveToTrash')}</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="mn-menu-item"
                onClick={() => {
                  const s = contextMenu.space
                  setContextMenu(null)
                  onCreatePage(s.id, null)
                }}
              >
                <span className="mn-menu-icon">+</span>
                <span>{contextMenu.space.storageKind === 'local_markdown' ? t('local.newFile') : t('sidebar.newPage')}</span>
              </button>
              {contextMenu.space.storageKind === 'local_markdown' && onCreateFolder && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const s = contextMenu.space
                    setContextMenu(null)
                    onCreateFolder(s.id, null)
                  }}
                >
                  <span className="mn-menu-icon">📁</span>
                  <span>{t('local.newSubfolder')}</span>
                </button>
              )}
              {contextMenu.space.storageKind === 'local_markdown' && onRefreshLocalSpace && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const s = contextMenu.space
                    setContextMenu(null)
                    onRefreshLocalSpace(s.id)
                  }}
                >
                  <span className="mn-menu-icon">↻</span>
                  <span>{t('local.refreshFolder')}</span>
                </button>
              )}
              {contextMenu.space.storageKind !== 'local_markdown' && onCreateDatabase && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const s = contextMenu.space
                    const { x, y } = contextMenu
                    setContextMenu(null)
                    setExpandedSpaces(prev => new Set(prev).add(s.id))
                    setTemplateMenu({ spaceId: s.id, parentId: null, x, y })
                  }}
                >
                  <span className="mn-menu-icon">📊</span>
                  <span>{t('sidebar.newDatabase')}</span>
                </button>
              )}
              <button
                type="button"
                className="mn-menu-item"
                onClick={() => {
                  const s = contextMenu.space
                  setContextMenu(null)
                  onEditSpace(s)
                }}
              >
                <span className="mn-menu-icon">✎</span>
                <span>{t('sidebar.renameSpace')}</span>
              </button>
              <div className="mn-menu-sep" />
              <button
                type="button"
                className="mn-menu-item danger"
                onClick={() => {
                  const s = contextMenu.space
                  setContextMenu(null)
                  const msg = s.storageKind === 'local_markdown'
                    ? t('local.unmountConfirm')
                    : t('sidebar.deleteSpaceConfirm')
                  if (window.confirm(msg)) {
                    onDeleteSpace(s)
                  }
                }}
              >
                <span className="mn-menu-icon">🗑️</span>
                <span>{contextMenu.space.storageKind === 'local_markdown' ? t('local.unmountSpace') : t('sidebar.deleteSpace')}</span>
              </button>
            </>
          )}
        </div>
      )}
      {templateMenu && onCreateDatabase && (
        <div
          className="mn-popover"
          style={{
            left: Math.min(templateMenu.x, window.innerWidth - 220),
            top: Math.min(templateMenu.y, window.innerHeight - 200),
            width: 205,
          }}
          onClick={e => e.stopPropagation()}
        >
          <div className="mn-menu-label">{t('db.template.title')}</div>
          {([
            ['blank', '⊞', 'db.template.blank'],
            ['tasks', '◫', 'db.template.tasks'],
            ['notes', '▦', 'db.template.notes'],
          ] as [DatabaseTemplate, string, string][]).map(([tpl, icon, key]) => (
            <button
              key={tpl}
              type="button"
              className="mn-menu-item"
              onClick={() => {
                const { spaceId, parentId } = templateMenu
                setTemplateMenu(null)
                onCreateDatabase(spaceId, parentId, tpl)
              }}
            >
              <span className="mn-menu-icon">{icon}</span>
              <span>{t(key)}</span>
            </button>
          ))}
        </div>
      )}
    </aside>
  )
})
