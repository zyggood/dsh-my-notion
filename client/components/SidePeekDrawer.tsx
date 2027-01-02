/**
 * Notion-style Side Peek slide-over drawer with:
 * - Resizable left drag edge (clamped 400px–960px)
 * - Escape key to close (respects inner popovers consuming Escape first)
 * - Header with "Open full page" and "Close" buttons
 * - Editable property table at top reusing `PropertyCell`
 * - `renderPageEditor(pageId)` render prop below to avoid circular imports with NotionEditor
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { ensureDatabaseStyles } from '../db-styles'
import type {
  DatabaseRow,
  DatabaseSchema,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from '../db-types'
import type { TFn } from '../types'
import { PROPERTY_TYPE_META, PropertyCell } from './PropertyCell'

const MIN_DRAWER_WIDTH = 400
const MAX_DRAWER_WIDTH = 960
const DEFAULT_DRAWER_WIDTH = 620

export interface SidePeekDrawerProps {
  pageId: string
  database?: DatabaseSchema | null
  row?: DatabaseRow | null
  relationTargets?: Record<string, RelationTargetItem[]>
  initialWidth?: number
  onClose: () => void
  onOpenFullPage: (pageId: string) => void
  onUpdateProperty?: (pageId: string, property: PropertyDefinition, value: unknown) => void
  onTriggerAiAutofill?: (row: DatabaseRow, property: PropertyDefinition) => void
  aiBusyKeys?: ReadonlySet<string>
  onCreateOption?: (
    propertyId: string,
    label: string,
    color: OptionColor,
  ) => Promise<PropertyOption | null> | PropertyOption | null
  renderPageEditor: (pageId: string) => React.ReactNode
  t?: TFn
}

export function SidePeekDrawer({
  pageId,
  database = null,
  row = null,
  relationTargets = {},
  initialWidth = DEFAULT_DRAWER_WIDTH,
  onClose,
  onOpenFullPage,
  onUpdateProperty,
  onTriggerAiAutofill,
  aiBusyKeys,
  onCreateOption,
  renderPageEditor,
  t,
}: SidePeekDrawerProps): JSX.Element {
  ensureDatabaseStyles()
  const tx = (key: string, fallback: string) => (t ? t(key) : fallback)

  const [width, setWidth] = useState(() =>
    Math.min(MAX_DRAWER_WIDTH, Math.max(MIN_DRAWER_WIDTH, initialWidth)),
  )
  const [dragging, setDragging] = useState(false)
  const dragStartRef = useRef<{ x: number; w: number } | null>(null)
  const resizeCleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => () => {
    if (resizeCleanupRef.current) {
      resizeCleanupRef.current()
      resizeCleanupRef.current = null
    }
  }, [])

  const sortedProps = useMemo(() => {
    if (!database) return []
    return [...database.properties]
      .filter(p => p.type !== 'title')
      .sort((a, b) => a.sortOrder - b.sortOrder)
  }, [database])

  // Escape to close (ignore if an inner popover or input already handled Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const startResize = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      dragStartRef.current = { x: e.clientX, w: width }
      setDragging(true)
      let rafId: number | null = null
      let latestW = width

      const onMove = (ev: MouseEvent) => {
        if (!dragStartRef.current) return
        const delta = dragStartRef.current.x - ev.clientX
        latestW = Math.min(MAX_DRAWER_WIDTH, Math.max(MIN_DRAWER_WIDTH, dragStartRef.current.w + delta))
        if (rafId !== null) return
        rafId = window.requestAnimationFrame(() => {
          rafId = null
          setWidth(prev => (prev === latestW ? prev : latestW))
        })
      }
      const cleanup = () => {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId)
          rafId = null
        }
        dragStartRef.current = null
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('mouseup', onUp)
        if (resizeCleanupRef.current === cleanup) resizeCleanupRef.current = null
      }
      const onUp = () => {
        cleanup()
        setDragging(false)
        setWidth(latestW)
      }
      if (resizeCleanupRef.current) resizeCleanupRef.current()
      resizeCleanupRef.current = cleanup
      window.addEventListener('mousemove', onMove)
      window.addEventListener('mouseup', onUp)
    },
    [width],
  )

  return (
    <>
      <div className="mn-db-peek-backdrop" onClick={onClose} />
      <aside
        className="mn-db-peek-drawer"
        style={{ width }}
        role="dialog"
        aria-label={row?.title || tx('db.peek.previewAria', 'Page preview')}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Resizable Left Edge */}
        <div
          className={`mn-db-peek-resizer${dragging ? ' dragging' : ''}`}
          onMouseDown={startResize}
          title={tx('db.peek.dragToResize', 'Drag to resize')}
        />

        {/* Header */}
        <div className="mn-db-peek-head">
          <div className="mn-db-peek-head-left">
            {database && (
              <span className="mn-db-peek-head-title">
                {database.icon ? `${database.icon} ` : ''}
                {database.title || tx('db.peek.database', 'Database')}
              </span>
            )}
            {database && <span style={{ opacity: 0.4 }}>/</span>}
            <span className="mn-db-peek-head-title" style={{ color: 'var(--dsw-alias-label-primary, #1f2329)' }}>
              {row?.icon ? `${row.icon} ` : ''}
              {row?.title || tx('page.untitled', 'Untitled')}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
            <button
              type="button"
              className="mn-db-btn sm outline"
              onClick={() => onOpenFullPage(pageId)}
            >
              ⤢ {tx('db.peek.openFullPage', 'Open full page')}
            </button>
            <button
              type="button"
              className="mn-db-btn sm icon"
              aria-label={tx('db.peek.closeAria', 'Close side peek')}
              title={tx('db.peek.closeTitle', 'Close (Esc)')}
              onClick={onClose}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="mn-db-peek-body">
          {/* Editable Property Table */}
          {database && row && sortedProps.length > 0 && (
            <div className="mn-db-peek-props">
              {sortedProps.map((prop) => {
                const meta = PROPERTY_TYPE_META[prop.type]
                const val = row.properties[prop.id]
                return (
                  <div key={prop.id} className="mn-db-peek-prop-row">
                    <div className="mn-db-peek-prop-label" title={prop.name}>
                      <span style={{ fontSize: 12, opacity: 0.72, width: 16, textAlign: 'center', flexShrink: 0 }}>
                        {meta.icon}
                      </span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {prop.name}
                      </span>
                    </div>
                    <div className="mn-db-peek-prop-value">
                      <PropertyCell
                        property={prop}
                        row={row}
                        value={val}
                        readOnly={!onUpdateProperty}
                        relationTargets={prop.type === 'relation' ? relationTargets[prop.id] : undefined}
                        onChange={(nextVal) => onUpdateProperty?.(pageId, prop, nextVal)}
                        onCreateOption={onCreateOption}
                        onOpenRow={(targetPageId) => onOpenFullPage(targetPageId)}
                        onTriggerAiAutofill={prop.type === 'ai_autofill' ? onTriggerAiAutofill : undefined}
                        aiGenerating={prop.type === 'ai_autofill' && Boolean(aiBusyKeys?.has(`${row.pageId}:${prop.id}`))}
                        t={t}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Embedded Page Editor via Render Prop */}
          <div className="mn-db-peek-editor">{renderPageEditor(pageId)}</div>
        </div>
      </aside>
    </>
  )
}
