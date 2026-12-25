/**
 * Compact `📑` topbar popover showing the nested subpage hierarchy under the
 * current root page. Replaces the redundant second permanent left sidebar!
 *
 * Features:
 * - Click any page to navigate
 * - `+ Add child page` / `+ Add child database` (blank / tasks / notes)
 * - Drag & drop reparenting inside the current root subtree
 * - Closes on select, Escape, or outside click
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import type { DatabaseTemplate } from '../db-types'
import type { PageMeta, TFn } from '../types'

interface SubpageTreePopoverProps {
  t: TFn
  rootPage: PageMeta
  currentPageId: string
  allPages: PageMeta[]
  onSelectPage: (pageId: string) => void
  onCreateChildPage: (spaceId: string, parentId: string) => void
  onCreateChildDatabase: (spaceId: string, parentId: string, template: DatabaseTemplate) => void
  onMovePage: (id: string, targetSpaceId: string, targetParentId: string | null) => void
}

interface TreeNode {
  page: PageMeta
  depth: number
}

function collectSubtree(rootPage: PageMeta, allPages: PageMeta[]): TreeNode[] {
  const byParent = new Map<string, PageMeta[]>()
  for (const p of allPages) {
    if (p.isTrashed || !p.parentId) continue
    const list = byParent.get(p.parentId)
    if (list) list.push(p)
    else byParent.set(p.parentId, [p])
  }
  for (const list of byParent.values()) {
    list.sort((a, b) => a.sortOrder - b.sortOrder || a.createdAt - b.createdAt)
  }

  const out: TreeNode[] = [{ page: rootPage, depth: 0 }]
  const visited = new Set<string>([rootPage.id])

  const walk = (parentId: string, depth: number) => {
    const children = byParent.get(parentId) || []
    for (const child of children) {
      if (visited.has(child.id)) continue
      visited.add(child.id)
      out.push({ page: child, depth })
      walk(child.id, depth + 1)
    }
  }
  walk(rootPage.id, 1)
  return out
}

export function SubpageTreePopover(props: SubpageTreePopoverProps): JSX.Element {
  const {
    t, rootPage, currentPageId, allPages,
    onSelectPage, onCreateChildPage, onCreateChildDatabase, onMovePage,
  } = props

  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 })
  const [dragId, setDragId] = useState<string | null>(null)
  const [dropTargetId, setDropTargetId] = useState<string | null>(null)
  const [showDbTemplates, setShowDbTemplates] = useState(false)
  const btnRef = useRef<HTMLButtonElement | null>(null)
  const popRef = useRef<HTMLDivElement | null>(null)

  const nodes = useMemo(() => collectSubtree(rootPage, allPages), [rootPage, allPages])
  const childCount = Math.max(0, nodes.length - 1)

  const toggle = () => {
    setOpen((prev) => {
      if (!prev && btnRef.current) {
        const rect = btnRef.current.getBoundingClientRect()
        setPos({
          top: rect.bottom + 6,
          left: Math.max(8, Math.min(rect.left, window.innerWidth - 316)),
        })
        setShowDbTemplates(false)
      }
      return !prev
    })
  }

  useEffect(() => {
    if (!open) return
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (btnRef.current?.contains(target) || popRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('mousedown', onDocDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [open])

  const isDescendant = (possibleAncestorId: string, candidateId: string): boolean => {
    const map = new Map<string, PageMeta>(allPages.map(p => [p.id, p]))
    let cur = map.get(candidateId)?.parentId ?? null
    const seen = new Set<string>()
    while (cur && !seen.has(cur)) {
      if (cur === possibleAncestorId) return true
      seen.add(cur)
      cur = map.get(cur)?.parentId ?? null
    }
    return false
  }

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`mn-subpages-trigger${open ? ' active' : ''}`}
        title={t('subpages.button')}
        aria-label={t('subpages.button')}
        aria-expanded={open}
        onClick={toggle}
      >
        <span>📑</span>
        {childCount > 0 && <span className="mn-subpages-count">{childCount}</span>}
      </button>

      {open && typeof document !== 'undefined' && createPortal(
        <div
          ref={popRef}
          className="mn-subpages-pop"
          role="dialog"
          aria-label={t('subpages.title')}
          style={{ top: pos.top, left: pos.left }}
        >
          <div className="mn-subpages-head">
            <span>{t('subpages.title')}</span>
            <button
              type="button"
              className="mn-icon-btn"
              style={{ width: 22, height: 22, fontSize: 12 }}
              onClick={() => setOpen(false)}
              aria-label={t('common.close')}
            >
              ✕
            </button>
          </div>

          <div className="mn-subpages-list">
            {nodes.map(({ page: node, depth }) => {
              const active = node.id === currentPageId
              const isRoot = node.id === rootPage.id
              const glyph = node.icon || (node.kind === 'database' ? '📊' : '📄')
              return (
                <div
                  key={node.id}
                  className={`mn-subpages-row${active ? ' active' : ''}${dropTargetId === node.id ? ' drag-over' : ''}`}
                  style={{ paddingLeft: 8 + depth * 14 }}
                  draggable={!isRoot}
                  onDragStart={(e) => {
                    if (isRoot) return
                    setDragId(node.id)
                    e.dataTransfer.effectAllowed = 'move'
                    e.dataTransfer.setData('text/plain', node.id)
                  }}
                  onDragEnd={() => {
                    setDragId(null)
                    setDropTargetId(null)
                  }}
                  onDragOver={(e) => {
                    if (!dragId || dragId === node.id || isDescendant(dragId, node.id)) return
                    e.preventDefault()
                    setDropTargetId(node.id)
                  }}
                  onDragLeave={() => {
                    setDropTargetId(prev => (prev === node.id ? null : prev))
                  }}
                  onDrop={(e) => {
                    e.preventDefault()
                    const movedId = dragId || e.dataTransfer.getData('text/plain')
                    setDragId(null)
                    setDropTargetId(null)
                    if (!movedId || movedId === node.id || isDescendant(movedId, node.id)) return
                    onMovePage(movedId, rootPage.spaceId, node.id)
                  }}
                  onClick={() => {
                    onSelectPage(node.id)
                    setOpen(false)
                  }}
                >
                  <span style={{ fontSize: 13, flexShrink: 0 }}>{glyph}</span>
                  <span className="mn-subpages-title">
                    {node.title || (node.kind === 'database' ? t('db.untitled') : t('page.untitled'))}
                  </span>
                </div>
              )
            })}

            {childCount === 0 && (
              <div style={{ padding: '8px 10px', fontSize: 12, color: 'var(--dsw-alias-label-tertiary, #8f959e)' }}>
                {t('subpages.empty')}
              </div>
            )}
          </div>

          <div className="mn-subpages-foot">
            <button
              type="button"
              className="mn-subpages-action"
              onClick={() => {
                onCreateChildPage(rootPage.spaceId, currentPageId)
                setOpen(false)
              }}
            >
              <span>+</span>
              <span>{t('subpages.addChildPage')}</span>
            </button>

            <button
              type="button"
              className="mn-subpages-action"
              onClick={() => setShowDbTemplates(v => !v)}
            >
              <span>📊</span>
              <span>{t('subpages.addChildDb')}</span>
            </button>

            {showDbTemplates && (
              <div style={{ display: 'flex', gap: 4, width: '100%', paddingTop: 4 }}>
                {(['blank', 'tasks', 'notes'] as DatabaseTemplate[]).map(tpl => (
                  <button
                    key={tpl}
                    type="button"
                    className="mn-subpages-action"
                    style={{ flex: 1, justifyContent: 'center' }}
                    onClick={() => {
                      onCreateChildDatabase(rootPage.spaceId, currentPageId, tpl)
                      setOpen(false)
                    }}
                  >
                    {tpl === 'blank' ? t('newDoc.blankDb') : (tpl === 'tasks' ? t('newDoc.tasksDb') : t('newDoc.notesDb'))}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
