/**
 * Polished Obsidian/Anytype-style interactive force-directed SVG Knowledge Graph view.
 *
 * Features:
 * - Dot-grid adaptive canvas (light/dark themes)
 * - Pan (drag canvas), wheel zoom, floating +, −, Reset controls
 * - Draggable nodes (click without dragging opens the page)
 * - Curved quadratic Bezier edges (solid for page links, dashed for DB relations)
 * - Soft glow halo, pill-backed labels, hover neighborhood highlight & detail card
 * - Space filter, search filter, hide orphans toggle, and bottom-left legend pills
 */
import type React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { notionApi } from '../api'
import type { GraphData, GraphNode, SpaceItem, TFn } from '../types'

interface GraphViewProps {
  spaces: SpaceItem[]
  initialSpaceId?: string | null
  t: TFn
  onSelectPage: (pageId: string) => void
  onClose: () => void
}

interface Vec2 {
  x: number
  y: number
}

const WIDTH = 960
const HEIGHT = 600
const MIN_SCALE = 0.4
const MAX_SCALE = 2.6

function nodeColor(kind: string): string {
  if (kind === 'database') return '#6366f1'
  if (kind === 'row') return '#0ea5e9'
  return '#10b981'
}

function nodeKindLabel(kind: string): string {
  if (kind === 'database') return 'Database'
  if (kind === 'row') return 'DB Row'
  return 'Page'
}

function computeForceLayout(nodes: GraphNode[], edges: GraphData['edges']): Map<string, Vec2> {
  const result = new Map<string, Vec2>()
  const count = nodes.length
  if (count === 0) return result

  const cx = WIDTH / 2
  const cy = HEIGHT / 2
  const radius = Math.min(WIDTH, HEIGHT) * 0.34

  // Place nodes initially on a golden-angle spiral so layout never collapses on a line.
  const golden = Math.PI * (3 - Math.sqrt(5))
  const pos = nodes.map((_n, i) => {
    const r = radius * Math.sqrt((i + 1) / Math.max(1, count))
    const angle = i * golden
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
      vx: 0,
      vy: 0,
    }
  })

  const idxMap = new Map(nodes.map((n, i) => [n.id, i]))
  const iters = Math.min(160, Math.max(60, count * 2))

  for (let step = 0; step < iters; step += 1) {
    const cool = 1 - step / (iters + 10)
    // Pairwise repulsion.
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        const dx = pos[j].x - pos[i].x
        const dy = pos[j].y - pos[i].y
        const distSq = dx * dx + dy * dy + 25
        const dist = Math.sqrt(distSq)
        const force = (4200 / distSq) * cool
        const fx = (dx / dist) * force
        const fy = (dy / dist) * force
        pos[i].vx -= fx
        pos[i].vy -= fy
        pos[j].vx += fx
        pos[j].vy += fy
      }
    }
    // Spring attraction along edges.
    for (const e of edges) {
      const a = idxMap.get(e.source)
      const b = idxMap.get(e.target)
      if (a === undefined || b === undefined) continue
      const dx = pos[b].x - pos[a].x
      const dy = pos[b].y - pos[a].y
      const dist = Math.sqrt(dx * dx + dy * dy) || 1
      const targetLen = 132
      const f = (dist - targetLen) * 0.045 * cool
      const fx = (dx / dist) * f
      const fy = (dy / dist) * f
      pos[a].vx += fx
      pos[a].vy += fy
      pos[b].vx -= fx
      pos[b].vy -= fy
    }
    // Gentle center gravity + damping.
    for (let i = 0; i < count; i += 1) {
      const degPull = 0.012 + Math.min(0.02, nodes[i].degree * 0.002)
      pos[i].vx = (pos[i].vx + (cx - pos[i].x) * degPull) * 0.72
      pos[i].vy = (pos[i].vy + (cy - pos[i].y) * degPull) * 0.72
      pos[i].x = Math.max(56, Math.min(WIDTH - 56, pos[i].x + pos[i].vx))
      pos[i].y = Math.max(56, Math.min(HEIGHT - 56, pos[i].y + pos[i].vy))
    }
  }

  for (let i = 0; i < count; i += 1) {
    result.set(nodes[i].id, { x: pos[i].x, y: pos[i].y })
  }
  return result
}

function estimateLabelWidth(text: string): number {
  let w = 0
  for (const ch of text) {
    w += ch.charCodeAt(0) > 255 ? 11.2 : 6.4
  }
  return Math.max(36, w + 14)
}

function curvedEdgePath(a: Vec2, b: Vec2, indexSeed: number): string {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const dist = Math.sqrt(dx * dx + dy * dy) || 1
  const nx = -dy / dist
  const ny = dx / dist
  const bend = Math.min(28, dist * 0.14) * (indexSeed % 2 === 0 ? 1 : -1)
  const mx = (a.x + b.x) / 2 + nx * bend
  const my = (a.y + b.y) / 2 + ny * bend
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
}

export function GraphView({
  spaces,
  initialSpaceId,
  t,
  onSelectPage,
  onClose,
}: GraphViewProps): JSX.Element {
  const [spaceFilter, setSpaceFilter] = useState<string>(initialSpaceId || '')
  const [hideOrphans, setHideOrphans] = useState(false)
  const [query, setQuery] = useState('')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [data, setData] = useState<GraphData>({ nodes: [], edges: [] })
  const [loading, setLoading] = useState(true)

  // Pan & zoom state.
  const [view, setView] = useState({ tx: 0, ty: 0, scale: 1 })
  // Manual overrides for dragged node positions.
  const [dragOverrides, setDragOverrides] = useState<Record<string, Vec2>>({})

  const svgRef = useRef<SVGSVGElement | null>(null)
  const dragRef = useRef<
    | { kind: 'pan'; startX: number; startY: number; origTx: number; origTy: number; moved: boolean }
    | { kind: 'node'; id: string; startX: number; startY: number; origX: number; origY: number; moved: boolean }
    | null
  >(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    notionApi.getGraph(spaceFilter || undefined)
      .then(res => {
        if (!cancelled) {
          setData(res)
          setDragOverrides({})
          setView({ tx: 0, ty: 0, scale: 1 })
        }
      })
      .catch(() => {
        if (!cancelled) setData({ nodes: [], edges: [] })
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [spaceFilter])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const nodes = data.nodes.filter(n => {
      if (hideOrphans && n.degree === 0) return false
      if (q && !n.title.toLowerCase().includes(q)) return false
      return true
    })
    const ids = new Set(nodes.map(n => n.id))
    const edges = data.edges.filter(e => ids.has(e.source) && ids.has(e.target))
    const basePos = computeForceLayout(nodes, edges)
    return { nodes, edges, basePos }
  }, [data, hideOrphans, query])

  const getPos = useCallback((id: string): Vec2 => {
    return dragOverrides[id] ?? filtered.basePos.get(id) ?? { x: WIDTH / 2, y: HEIGHT / 2 }
  }, [dragOverrides, filtered.basePos])

  const neighbors = useMemo(() => {
    const set = new Set<string>()
    if (!hoveredId) return set
    set.add(hoveredId)
    for (const e of filtered.edges) {
      if (e.source === hoveredId) set.add(e.target)
      if (e.target === hoveredId) set.add(e.source)
    }
    return set
  }, [hoveredId, filtered.edges])

  const hoveredNode = useMemo(
    () => (hoveredId ? filtered.nodes.find(n => n.id === hoveredId) ?? null : null),
    [hoveredId, filtered.nodes],
  )

  const toSvgScale = (): { sx: number; sy: number } => {
    const el = svgRef.current
    if (!el) return { sx: 1, sy: 1 }
    const rect = el.getBoundingClientRect()
    return {
      sx: rect.width > 0 ? WIDTH / rect.width : 1,
      sy: rect.height > 0 ? HEIGHT / rect.height : 1,
    }
  }

  const handleCanvasPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return
    dragRef.current = {
      kind: 'pan',
      startX: e.clientX,
      startY: e.clientY,
      origTx: view.tx,
      origTy: view.ty,
      moved: false,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handleNodePointerDown = (e: React.PointerEvent<SVGGElement>, node: GraphNode) => {
    if (e.button !== 0) return
    e.stopPropagation()
    const p = getPos(node.id)
    dragRef.current = {
      kind: 'node',
      id: node.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: p.x,
      origY: p.y,
      moved: false,
    }
    svgRef.current?.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current
    if (!drag) return
    const dxPx = e.clientX - drag.startX
    const dyPx = e.clientY - drag.startY
    if (Math.hypot(dxPx, dyPx) > 3) drag.moved = true
    const { sx, sy } = toSvgScale()
    if (drag.kind === 'pan') {
      setView(v => ({ ...v, tx: drag.origTx + dxPx * sx, ty: drag.origTy + dyPx * sy }))
    } else {
      const nextX = drag.origX + (dxPx * sx) / view.scale
      const nextY = drag.origY + (dyPx * sy) / view.scale
      setDragOverrides(prev => ({ ...prev, [drag.id]: { x: nextX, y: nextY } }))
    }
  }

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current
    dragRef.current = null
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // Ignore if pointer capture wasn't active.
    }
    if (drag && drag.kind === 'node' && !drag.moved) {
      onSelectPage(drag.id)
      onClose()
    }
  }

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault()
    const factor = e.deltaY < 0 ? 1.12 : 0.89
    setView(v => ({
      ...v,
      scale: Math.max(MIN_SCALE, Math.min(MAX_SCALE, v.scale * factor)),
    }))
  }

  const zoomBy = (factor: number) => {
    setView(v => ({ ...v, scale: Math.max(MIN_SCALE, Math.min(MAX_SCALE, v.scale * factor)) }))
  }

  const resetView = () => {
    setView({ tx: 0, ty: 0, scale: 1 })
    setDragOverrides({})
  }

  return (
    <div className="mn-rev-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="mn-graph-modal" role="dialog" aria-label={t('graph.title')}>
        <div className="mn-graph-head">
          <div className="mn-graph-title-group">
            <span className="mn-graph-title-dot" aria-hidden="true" />
            <strong>{t('graph.title')}</strong>
            <span className="mn-graph-stats-pill">
              {filtered.nodes.length} {t('graph.nodes')} · {filtered.edges.length} {t('graph.links')}
            </span>
          </div>
          <div className="mn-graph-controls">
            <div className="mn-graph-search-wrap">
              <span className="mn-graph-search-ico" aria-hidden="true">⌕</span>
              <input
                type="text"
                className="mn-graph-search"
                placeholder={t('graph.search')}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </div>
            <select
              className="mn-graph-select"
              value={spaceFilter}
              onChange={e => setSpaceFilter(e.target.value)}
            >
              <option value="">{t('graph.allSpaces')}</option>
              {spaces.map(s => (
                <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
              ))}
            </select>
            <label className={`mn-graph-toggle${hideOrphans ? ' active' : ''}`}>
              <input
                type="checkbox"
                checked={hideOrphans}
                onChange={e => setHideOrphans(e.target.checked)}
              />
              <span>{t('graph.hideOrphans')}</span>
            </label>
            <button type="button" className="mn-icon-btn" onClick={onClose} title={t('common.close')}>×</button>
          </div>
        </div>

        <div className="mn-graph-canvas">
          {loading ? (
            <div className="mn-rev-empty">{t('common.loading')}</div>
          ) : filtered.nodes.length === 0 ? (
            <div className="mn-rev-empty">{t('graph.empty')}</div>
          ) : (
            <svg
              ref={svgRef}
              className="mn-graph-svg"
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              width="100%"
              height="100%"
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={handleWheel}
            >
              <defs>
                <filter id="mn-graph-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <g transform={`translate(${view.tx} ${view.ty}) translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${view.scale}) translate(${-WIDTH / 2} ${-HEIGHT / 2})`}>
                {/* Curved edges */}
                {filtered.edges.map((e, i) => {
                  const a = getPos(e.source)
                  const b = getPos(e.target)
                  const active = hoveredId !== null && (e.source === hoveredId || e.target === hoveredId)
                  const stroke = active
                    ? (e.kind === 'relation' ? '#8b5cf6' : '#4f46e5')
                    : (e.kind === 'relation' ? '#8b5cf6' : '#94a3b8')
                  return (
                    <path
                      key={`${e.source}-${e.target}-${e.kind}-${i}`}
                      d={curvedEdgePath(a, b, i)}
                      fill="none"
                      stroke={stroke}
                      strokeDasharray={e.kind === 'relation' ? '5 4' : undefined}
                      strokeWidth={active ? 2.4 : 1.3}
                      strokeOpacity={hoveredId ? (active ? 0.92 : 0.12) : 0.48}
                      strokeLinecap="round"
                    />
                  )
                })}

                {/* Nodes with glow halo & pill labels */}
                {filtered.nodes.map(n => {
                  const p = getPos(n.id)
                  const r = Math.min(18, 7.5 + Math.sqrt(n.degree) * 2.8)
                  const isHovered = hoveredId === n.id
                  const dimmed = hoveredId !== null && !neighbors.has(n.id)
                  const fill = nodeColor(n.kind)
                  const shortTitle = n.title.length > 18 ? `${n.title.slice(0, 17)}…` : n.title
                  const labelW = estimateLabelWidth(shortTitle)
                  const showLabel = isHovered || (hoveredId !== null && neighbors.has(n.id)) || filtered.nodes.length <= 36 || n.degree > 0

                  return (
                    <g
                      key={n.id}
                      className="mn-graph-node"
                      style={{ opacity: dimmed ? 0.2 : 1 }}
                      onPointerDown={(e) => handleNodePointerDown(e, n)}
                      onMouseEnter={() => setHoveredId(n.id)}
                      onMouseLeave={() => setHoveredId(prev => (prev === n.id ? null : prev))}
                    >
                      {isHovered && (
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={r + 8}
                          fill={fill}
                          fillOpacity="0.22"
                        />
                      )}
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isHovered ? r + 2 : r}
                        fill={fill}
                        stroke="var(--dsw-alias-bg-base, #ffffff)"
                        strokeWidth={isHovered ? 2.5 : 2}
                        filter={isHovered ? 'url(#mn-graph-glow)' : undefined}
                      />
                      {showLabel && (
                        <g pointerEvents="none">
                          <rect
                            x={p.x - labelW / 2}
                            y={p.y + r + 5}
                            width={labelW}
                            height={19}
                            rx={9.5}
                            className={`mn-graph-label-bg${isHovered ? ' hovered' : ''}`}
                          />
                          <text
                            x={p.x}
                            y={p.y + r + 18}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight={isHovered ? '600' : '500'}
                            className="mn-graph-label-text"
                          >
                            {shortTitle}
                          </text>
                        </g>
                      )}
                    </g>
                  )
                })}
              </g>
            </svg>
          )}

          {/* Floating Legend (bottom-left) */}
          <div className="mn-graph-legend">
            <span className="mn-graph-legend-item">
              <i style={{ background: '#10b981' }} /> Page
            </span>
            <span className="mn-graph-legend-item">
              <i style={{ background: '#6366f1' }} /> Database
            </span>
            <span className="mn-graph-legend-item">
              <i style={{ background: '#0ea5e9' }} /> Row
            </span>
            <span className="mn-graph-legend-sep" />
            <span className="mn-graph-legend-item">
              <b className="mn-graph-legend-line solid" /> Link
            </span>
            <span className="mn-graph-legend-item">
              <b className="mn-graph-legend-line dashed" /> Relation
            </span>
          </div>

          {/* Hover Detail Card (top-left) */}
          {hoveredNode && (
            <div className="mn-graph-tooltip">
              <div className="mn-graph-tooltip-title">
                <span>{hoveredNode.icon || (hoveredNode.kind === 'database' ? '📊' : '📄')}</span>
                <span>{hoveredNode.title}</span>
              </div>
              <div className="mn-graph-tooltip-meta">
                <span>{nodeKindLabel(hoveredNode.kind)}</span>
                <span>·</span>
                <span>{hoveredNode.spaceName}</span>
                <span>·</span>
                <span>{hoveredNode.degree} {t('graph.links')}</span>
              </div>
            </div>
          )}

          {/* Floating Zoom Controls (bottom-right) */}
          <div className="mn-graph-zoom">
            <button type="button" onClick={() => zoomBy(1.2)} title="Zoom in">+</button>
            <button type="button" onClick={() => zoomBy(0.83)} title="Zoom out">−</button>
            <button type="button" onClick={resetView} title="Reset view">⟲</button>
          </div>
        </div>
      </div>
    </div>
  )
}
