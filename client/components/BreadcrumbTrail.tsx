/**
 * Topbar breadcrumb trail where every segment opens a sibling-page switcher
 * dropdown matching the space switcher's `.mn-portal-menu` styling.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import type { BreadcrumbItem, PageMeta, TFn } from '../types'

interface BreadcrumbTrailProps {
  t: TFn
  breadcrumbs: BreadcrumbItem[]
  allPages: PageMeta[]
  currentPageId: string
  currentTitle: string
  onNavigatePage: (pageId: string) => void
  onCreateSibling?: (spaceId: string, parentId: string | null) => void
  leadingPrefix?: JSX.Element | null
}

interface SiblingGroup {
  siblings: PageMeta[]
  spaceId: string
  parentId: string | null
  isDbRowGroup: boolean
}

export function BreadcrumbTrail(props: BreadcrumbTrailProps): JSX.Element {
  const {
    t,
    breadcrumbs,
    allPages,
    currentPageId,
    currentTitle,
    onNavigatePage,
    onCreateSibling,
    leadingPrefix,
  } = props

  const [openCrumbId, setOpenCrumbId] = useState<string | null>(null)
  const [menuPos, setMenuPos] = useState<{ top: number; left: number }>({ top: 44, left: 120 })
  const btnRefs = useRef<Map<string, HTMLButtonElement>>(new Map())
  const popRef = useRef<HTMLDivElement | null>(null)

  const pageById = useMemo(() => {
    const map = new Map<string, PageMeta>()
    for (const p of allPages) map.set(p.id, p)
    return map
  }, [allPages])

  const getSiblingGroup = useCallback((crumb: BreadcrumbItem, idx: number): SiblingGroup => {
    const meta = pageById.get(crumb.id)
    const isDbRowGroup = Boolean(meta?.databaseId)
    const spaceId = meta ? meta.spaceId : crumb.spaceId
    const parentId = meta ? meta.parentId : (idx > 0 ? breadcrumbs[idx - 1].id : null)

    const list = isDbRowGroup
      ? allPages.filter(p => !p.isTrashed && p.databaseId === meta!.databaseId)
      : allPages.filter(p => (
          !p.isTrashed
          && !p.isInline
          && !p.databaseId
          && p.spaceId === spaceId
          && p.parentId === parentId
        ))

    list.sort((a, b) => (a.sortOrder - b.sortOrder) || (a.createdAt - b.createdAt))

    if (!list.some(p => p.id === crumb.id)) {
      list.unshift(meta ?? {
        id: crumb.id,
        spaceId: crumb.spaceId,
        parentId,
        sortOrder: 0,
        title: crumb.id === currentPageId ? currentTitle : crumb.title,
        icon: crumb.icon,
        cover: null,
        isFavorite: false,
        isFullWidth: false,
        isTrashed: crumb.isTrashed,
        trashedAt: null,
        kind: 'page',
        createdAt: 0,
        updatedAt: 0,
      })
    }

    return { siblings: list, spaceId, parentId, isDbRowGroup }
  }, [allPages, breadcrumbs, currentPageId, currentTitle, pageById])

  const positionAtButton = useCallback((crumbId: string) => {
    const el = btnRefs.current.get(crumbId)
    if (!el) return
    const rect = el.getBoundingClientRect()
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - 280))
    const top = Math.min(rect.bottom + 6, Math.max(8, window.innerHeight - 160))
    setMenuPos({ top, left })
  }, [])

  // Close dropdown on page navigation.
  useEffect(() => {
    setOpenCrumbId(null)
  }, [currentPageId])

  // Close dropdown on outside click or Escape.
  useEffect(() => {
    if (!openCrumbId) return
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (popRef.current?.contains(target)) return
      for (const btn of btnRefs.current.values()) {
        if (btn.contains(target)) return
      }
      setOpenCrumbId(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpenCrumbId(null)
      }
    }
    document.addEventListener('mousedown', onDocDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('mousedown', onDocDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [openCrumbId])

  const openIndex = openCrumbId ? breadcrumbs.findIndex(c => c.id === openCrumbId) : -1
  const openCrumb = openIndex >= 0 ? breadcrumbs[openIndex] : null
  const openGroup = openCrumb ? getSiblingGroup(openCrumb, openIndex) : null

  return (
    <nav className="mn-breadcrumbs" aria-label="Breadcrumb">
      {leadingPrefix}
      {breadcrumbs.map((crumb, idx) => {
        const isCurrent = idx === breadcrumbs.length - 1
        const isOpen = openCrumbId === crumb.id
        const displayTitle = crumb.id === currentPageId
          ? (currentTitle || t('page.untitled'))
          : (crumb.title || t('page.untitled'))
        return (
          <span key={crumb.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
            {idx > 0 && <span className="mn-crumb-sep">/</span>}
            <button
              ref={(el) => {
                if (el) btnRefs.current.set(crumb.id, el)
                else btnRefs.current.delete(crumb.id)
              }}
              type="button"
              className={`mn-crumb-btn${isCurrent ? ' current' : ''}${isOpen ? ' open' : ''}`}
              title={t('breadcrumb.switchSibling')}
              aria-haspopup="menu"
              aria-expanded={isOpen}
              onClick={() => {
                if (isOpen) {
                  setOpenCrumbId(null)
                } else {
                  positionAtButton(crumb.id)
                  setOpenCrumbId(crumb.id)
                }
              }}
              onMouseEnter={() => {
                if (openCrumbId && openCrumbId !== crumb.id) {
                  positionAtButton(crumb.id)
                  setOpenCrumbId(crumb.id)
                }
              }}
            >
              {crumb.icon && <span>{crumb.icon}</span>}
              <span className="mn-crumb-label">{displayTitle}</span>
              <span className="mn-crumb-caret" aria-hidden="true">▾</span>
            </button>
          </span>
        )
      })}

      {openCrumb && openGroup && typeof document !== 'undefined' && createPortal(
        <div
          ref={popRef}
          className="mn-portal-menu"
          role="menu"
          style={{
            top: menuPos.top,
            left: menuPos.left,
            minWidth: 220,
            maxWidth: 300,
            maxHeight: 320,
            overflowY: 'auto',
          }}
        >
          <div className="mn-menu-label">
            {t('breadcrumb.siblings', { count: openGroup.siblings.length })}
          </div>
          {openGroup.siblings.map((item) => {
            const isActive = item.id === openCrumb.id
            const itemTitle = item.id === currentPageId
              ? currentTitle
              : (item.title || (item.kind === 'database' ? t('db.untitled') : t('page.untitled')))
            const itemIcon = item.icon || (item.kind === 'database' ? '📊' : '📄')
            return (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                className={`mn-menu-item${isActive ? ' active' : ''}`}
                title={itemTitle}
                onClick={() => {
                  setOpenCrumbId(null)
                  if (item.id !== currentPageId) onNavigatePage(item.id)
                }}
              >
                <span className="mn-menu-icon">{itemIcon}</span>
                <span className="mn-menu-item-label">{itemTitle}</span>
                {isActive && <span className="mn-menu-check" aria-hidden="true">✓</span>}
              </button>
            )
          })}
          {onCreateSibling && !openGroup.isDbRowGroup && (
            <>
              <div className="mn-menu-sep" />
              <button
                type="button"
                role="menuitem"
                className="mn-menu-item"
                onClick={() => {
                  setOpenCrumbId(null)
                  onCreateSibling(openGroup.spaceId, openGroup.parentId)
                }}
              >
                <span className="mn-menu-icon">+</span>
                <span className="mn-menu-item-label">{t('breadcrumb.newSibling')}</span>
              </button>
            </>
          )}
        </div>,
        document.body,
      )}
    </nav>
  )
}
