/**
 * Minimal, Obsidian-style interactive force-directed SVG Knowledge Graph view.
 *
 * Design goals: calm canvas, quiet edges, small nodes, labels that appear only
 * when they help (hubs, hover neighbourhood, search hits, or when zoomed in).
 *
 * Features:
 * - Pan (drag canvas), cursor-anchored wheel zoom, floating zoom controls
 * - Draggable nodes (click without dragging opens the page)
 * - Hover neighbourhood highlight & detail card
 * - Search highlights matches without re-running the layout
 * - Space filter, hide-orphans switch, clickable legend to toggle node kinds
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

type NodeKind = 'page' | 'database' | 'row'

const WIDTH = 960
const HEIGHT = 600
const MIN_SCALE = 0.35
const MAX_SCALE = 3
const LABEL_ZOOM_THRESHOLD = 1.35

const KIND_COLORS: Record<NodeKind, string> = {
  page: '#6366f1',
  database: '#f59e0b',
  row: '#14b8a6',
}

function normalizeKind(kind: string): NodeKind {
  if (kind === 'database') return 'database'
  if (kind === 'row') return 'row'
  return 'page'
}

function nodeColor(kind: string): string {
  return KIND_COLORS[normalizeKind(kind)]
}

function kindLabelKey(kind: NodeKind): string {
  if (kind === 'database') return 'graph.kindDatabase'
  if (kind === 'row') return 'graph.kindRow'
  return 'graph.kindPage'
}

function nodeRadius(degree: number): number {
  return Math.min(13, 4.5 + Math.sqrt(degree) * 2.1)
}

interface SimNode {
  x: number
  y: number
  vx: number
  vy: number
}

function initForcePositions(nodes: GraphNode[]): SimNode[] {
  const count = nodes.length
  const cx = WIDTH / 2
  const cy = HEIGHT / 2
  const radius = Math.min(WIDTH, HEIGHT) * 0.34
  const golden = Math.PI * (3 - Math.sqrt(5))
  return nodes.map((_n, i) => {
    const r = radius * Math.sqrt((i + 1) / Math.max(1, count))
    const angle = i * golden
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
      vx: 0,
      vy: 0,
    }
  })
}

function stepForceLayout(
  nodes: GraphNode[],
  pos: SimNode[],
  edgesIdx: Array<[number, number]>,
  cool: number,
  useGrid: boolean,
): void {
  const count = pos.length
  const cx = WIDTH / 2
  const cy = HEIGHT / 2

  if (useGrid) {
    // Spatial-hash repulsion with cutoff radius avoids O(N^2) stalls on dense graphs.
    const CELL = 120
    const MAX_DIST_SQ = CELL * CELL
    const grid = new Map<number, number[]>()
    for (let i = 0; i < count; i += 1) {
      const gx = (pos[i].x / CELL) | 0
      const gy = (pos[i].y / CELL) | 0
      const key = (gx + 64) * 256 + (gy + 64)
      let bucket = grid.get(key)
      if (!bucket) {
        bucket = []
        grid.set(key, bucket)
      }
      bucket.push(i)
    }
    for (let i = 0; i < count; i += 1) {
      const gx = (pos[i].x / CELL) | 0
      const gy = (pos[i].y / CELL) | 0
      for (let ox = -1; ox <= 1; ox += 1) {
        for (let oy = -1; oy <= 1; oy += 1) {
          const bucket = grid.get((gx + ox + 64) * 256 + (gy + oy + 64))
          if (!bucket) continue
          for (let b = 0; b < bucket.length; b += 1) {
            const j = bucket[b]
            if (j <= i) continue
            const dx = pos[j].x - pos[i].x
            const dy = pos[j].y - pos[i].y
            const rawDistSq = dx * dx + dy * dy
            if (rawDistSq > MAX_DIST_SQ) continue
            const distSq = rawDistSq + 25
            const dist = Math.sqrt(distSq)
            const force = (4600 / distSq) * cool
            const fx = (dx / dist) * force
            const fy = (dy / dist) * force
            pos[i].vx -= fx
            pos[i].vy -= fy
            pos[j].vx += fx
            pos[j].vy += fy
          }
        }
      }
    }
  } else {
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        const dx = pos[j].x - pos[i].x
        const dy = pos[j].y - pos[i].y
        const distSq = dx * dx + dy * dy + 25
        const dist = Math.sqrt(distSq)
        const force = (4600 / distSq) * cool
        const fx = (dx / dist) * force
        const fy = (dy / dist) * force
        pos[i].vx -= fx
        pos[i].vy -= fy
        pos[j].vx += fx
        pos[j].vy += fy
      }
    }
  }

  for (let e = 0; e < edgesIdx.length; e += 1) {
    const a = edgesIdx[e][0]
    const b = edgesIdx[e][1]
    const dx = pos[b].x - pos[a].x
    const dy = pos[b].y - pos[a].y
    const dist = Math.sqrt(dx * dx + dy * dy) || 1
    const f = (dist - 110) * 0.05 * cool
    const fx = (dx / dist) * f
    const fy = (dy / dist) * f
    pos[a].vx += fx
    pos[a].vy += fy
    pos[b].vx -= fx
    pos[b].vy -= fy
  }

  for (let i = 0; i < count; i += 1) {
    const degPull = 0.012 + Math.min(0.02, nodes[i].degree * 0.002)
    pos[i].vx = (pos[i].vx + (cx - pos[i].x) * degPull) * 0.72
    pos[i].vy = (pos[i].vy + (cy - pos[i].y) * degPull) * 0.72
    pos[i].x = Math.max(48, Math.min(WIDTH - 48, pos[i].x + pos[i].vx))
    pos[i].y = Math.max(48, Math.min(HEIGHT - 48, pos[i].y + pos[i].vy))
  }
}

function snapshotPositions(nodes: GraphNode[], pos: SimNode[]): Map<string, Vec2> {
  const result = new Map<string, Vec2>()
  for (let i = 0; i < nodes.length; i += 1) {
    result.set(nodes[i].id, { x: pos[i].x, y: pos[i].y })
  }
  return result
}

function truncate(text: string, max: number): string {
  const s = text || 'Untitled'
  return s.length > max ? `${s.slice(0, max - 1)}…` : s
}

/* ---------- Tiny inline icons (currentColor) ---------- */

function SearchIcon(): JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16 16l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon(): JSX.Element {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon(): JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function MinusIcon(): JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function FitIcon(): JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 9V5a1 1 0 011-1h4M15 4h4a1 1 0 011 1v4M20 15v4a1 1 0 01-1 1h-4M9 20H5a1 1 0 01-1-1v-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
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
  const [hiddenKinds, setHiddenKinds] = useState<Set<NodeKind>>(() => new Set())
  const [query, setQuery] = useState('')
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [data, setData] = useState<GraphData>({ nodes: [], edges: [] })
  const [loading, setLoading] = useState(true)

  // Pan & zoom state.
  const [view, setView] = useState({ tx: 0, ty: 0, scale: 1 })
  // Manual overrides for dragged node positions.
  const [dragOverrides, setDragOverrides] = useState<Record<string, Vec2>>({})
  const [draggingId, setDraggingId] = useState<string | null>(null)

  const svgRef = useRef<SVGSVGElement | null>(null)
  const moveRafRef = useRef<number | null>(null)
  const pendingMoveRef = useRef<{ clientX: number; clientY: number } | null>(null)
  const dragRef = useRef<
    | { kind: 'pan'; startX: number; startY: number; origTx: number; origTy: number; k: number; moved: boolean }
    | { kind: 'node'; id: string; startX: number; startY: number; origX: number; origY: number; k: number; moved: boolean }
    | null
  >(null)

  useEffect(() => () => {
    if (moveRafRef.current !== null) {
      window.cancelAnimationFrame(moveRafRef.current)
      moveRafRef.current = null
    }
  }, [])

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

  // Structural filtering + O(1) lookup maps (layout runs asynchronously via RAF below).
  const filteredBase = useMemo(() => {
    const nodes = data.nodes.filter(n => {
      if (hideOrphans && n.degree === 0) return false
      if (hiddenKinds.has(normalizeKind(n.kind))) return false
      return true
    })
    const nodeById = new Map<string, GraphNode>()
    const idxMap = new Map<string, number>()
    for (let i = 0; i < nodes.length; i += 1) {
      nodeById.set(nodes[i].id, nodes[i])
      idxMap.set(nodes[i].id, i)
    }
    const edges = data.edges.filter(e => nodeById.has(e.source) && nodeById.has(e.target))
    const adjacency = new Map<string, Set<string>>()
    const edgesIdx: Array<[number, number]> = []
    for (const e of edges) {
      const a = idxMap.get(e.source)
      const b = idxMap.get(e.target)
      if (a !== undefined && b !== undefined) edgesIdx.push([a, b])
      let sa = adjacency.get(e.source)
      if (!sa) { sa = new Set(); adjacency.set(e.source, sa) }
      sa.add(e.target)
      let sb = adjacency.get(e.target)
      if (!sb) { sb = new Set(); adjacency.set(e.target, sb) }
      sb.add(e.source)
    }
    // Hubs: top ~25% by degree get permanent labels on dense graphs.
    const degrees = nodes.map(n => n.degree).filter(d => d > 0).sort((a, b) => b - a)
    const hubThreshold = degrees.length ? Math.max(2, degrees[Math.floor(degrees.length * 0.25)] ?? 2) : Infinity
    return { nodes, edges, edgesIdx, nodeById, adjacency, hubThreshold }
  }, [data, hideOrphans, hiddenKinds])

  const [basePos, setBasePos] = useState<Map<string, Vec2>>(() => new Map())

  useEffect(() => {
    const { nodes, edgesIdx } = filteredBase
    const count = nodes.length
    if (count === 0) {
      setBasePos(new Map())
      return
    }
    const pos = initForcePositions(nodes)
    const iters = count > 300 ? Math.min(120, Math.max(60, Math.round(count * 0.25))) : Math.min(180, Math.max(80, count * 2))
    const useGrid = count > 300
    let step = 0
    let rafId: number | null = null
    let cancelled = false

    // Immediately show the spiral initial placement so UI is responsive.
    setBasePos(snapshotPositions(nodes, pos))

    const runChunk = () => {
      if (cancelled) return
      const start = performance.now()
      while (step < iters && performance.now() - start < 12) {
        const cool = 1 - step / (iters + 10)
        stepForceLayout(nodes, pos, edgesIdx, cool, useGrid)
        step += 1
      }
      setBasePos(snapshotPositions(nodes, pos))
      if (step < iters) {
        rafId = window.requestAnimationFrame(runChunk)
      }
    }
    rafId = window.requestAnimationFrame(runChunk)
    return () => {
      cancelled = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [filteredBase])

  const filtered = useMemo(
    () => ({ ...filteredBase, basePos }),
    [filteredBase, basePos],
  )

  const kindCounts = useMemo(() => {
    const counts: Record<NodeKind, number> = { page: 0, database: 0, row: 0 }
    for (const n of data.nodes) counts[normalizeKind(n.kind)] += 1
    return counts
  }, [data.nodes])

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    const set = new Set<string>()
    for (const n of filtered.nodes) {
      if ((n.title || '').toLowerCase().includes(q)) set.add(n.id)
    }
    return set
  }, [query, filtered.nodes])

  const getPos = useCallback((id: string): Vec2 => {
    return dragOverrides[id] ?? filtered.basePos.get(id) ?? { x: WIDTH / 2, y: HEIGHT / 2 }
  }, [dragOverrides, filtered.basePos])

  const neighbors = useMemo(() => {
    const set = new Set<string>()
    if (!hoveredId) return set
    set.add(hoveredId)
    const adj = filteredBase.adjacency.get(hoveredId)
    if (adj) {
      for (const target of adj) set.add(target)
    }
    return set
  }, [hoveredId, filteredBase.adjacency])

  const hoveredNode = useMemo(
    () => (hoveredId ? filteredBase.nodeById.get(hoveredId) ?? null : null),
    [hoveredId, filteredBase.nodeById],
  )

  /** Convert a client (screen) point to viewBox coordinates. */
  const clientToSvg = useCallback((clientX: number, clientY: number): Vec2 => {
    const el = svgRef.current
    const ctm = el?.getScreenCTM()
    if (!el || !ctm) return { x: WIDTH / 2, y: HEIGHT / 2 }
    const pt = el.createSVGPoint()
    pt.x = clientX
    pt.y = clientY
    const p = pt.matrixTransform(ctm.inverse())
    return { x: p.x, y: p.y }
  }, [])

  /** Pixel → viewBox unit factor (uniform because of preserveAspectRatio="meet"). */
  const pxToSvg = (): number => {
    const el = svgRef.current
    if (!el) return 1
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return 1
    return Math.max(WIDTH / rect.width, HEIGHT / rect.height)
  }

  const zoomAt = useCallback((factor: number, anchor?: Vec2) => {
    setView(v => {
      const next = Math.max(MIN_SCALE, Math.min(MAX_SCALE, v.scale * factor))
      if (next === v.scale) return v
      const m = anchor ?? { x: WIDTH / 2, y: HEIGHT / 2 }
      const k = next / v.scale
      const cx = WIDTH / 2
      const cy = HEIGHT / 2
      return {
        scale: next,
        tx: m.x - cx - k * (m.x - v.tx - cx),
        ty: m.y - cy - k * (m.y - v.ty - cy),
      }
    })
  }, [])

  // Native non-passive wheel listener so preventDefault actually works.
  const hasCanvas = !loading && filtered.nodes.length > 0
  useEffect(() => {
    const el = svgRef.current
    if (!el || !hasCanvas) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const intensity = Math.min(0.25, Math.abs(e.deltaY) * 0.0025)
      const factor = e.deltaY < 0 ? 1 + intensity : 1 / (1 + intensity)
      zoomAt(factor, clientToSvg(e.clientX, e.clientY))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [hasCanvas, zoomAt, clientToSvg])

  const handleCanvasPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return
    dragRef.current = {
      kind: 'pan',
      startX: e.clientX,
      startY: e.clientY,
      origTx: view.tx,
      origTy: view.ty,
      k: pxToSvg(),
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
      k: pxToSvg(),
      moved: false,
    }
    svgRef.current?.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current) return
    pendingMoveRef.current = { clientX: e.clientX, clientY: e.clientY }
    if (moveRafRef.current !== null) return
    moveRafRef.current = window.requestAnimationFrame(() => {
      moveRafRef.current = null
      const drag = dragRef.current
      const pt = pendingMoveRef.current
      if (!drag || !pt) return
      const dxPx = pt.clientX - drag.startX
      const dyPx = pt.clientY - drag.startY
      if (!drag.moved && Math.hypot(dxPx, dyPx) > 3) {
        drag.moved = true
        if (drag.kind === 'node') setDraggingId(drag.id)
      }
      const k = drag.k
      if (drag.kind === 'pan') {
        setView(v => ({ ...v, tx: drag.origTx + dxPx * k, ty: drag.origTy + dyPx * k }))
      } else {
        const nextX = drag.origX + (dxPx * k) / view.scale
        const nextY = drag.origY + (dyPx * k) / view.scale
        setDragOverrides(prev => ({ ...prev, [drag.id]: { x: nextX, y: nextY } }))
      }
    })
  }

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (moveRafRef.current !== null) {
      window.cancelAnimationFrame(moveRafRef.current)
      moveRafRef.current = null
    }
    pendingMoveRef.current = null
    const drag = dragRef.current
    dragRef.current = null
    setDraggingId(null)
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

  const resetView = () => {
    setView({ tx: 0, ty: 0, scale: 1 })
    setDragOverrides({})
  }

  const toggleKind = (kind: NodeKind) => {
    setHiddenKinds(prev => {
      const next = new Set(prev)
      if (next.has(kind)) next.delete(kind)
      else next.add(kind)
      return next
    })
  }

  const focusId = draggingId ?? hoveredId
  const denseGraph = filtered.nodes.length > 30
  const zoomedIn = view.scale >= LABEL_ZOOM_THRESHOLD
  // Keep text at a constant on-screen size regardless of zoom.
  const labelScale = 1 / Math.max(0.8, Math.min(1.6, view.scale))

  const hasRelation = filtered.edges.some(e => e.kind === 'relation')
  const kinds: NodeKind[] = ['page', 'database', 'row']

  return (
    <div className="mn-rev-backdrop mn-graph-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="mn-graph-modal" role="dialog" aria-label={t('graph.title')}>
        <div className="mn-graph-head">
          <div className="mn-graph-title-group">
            <strong className="mn-graph-title">{t('graph.title')}</strong>
            <span className="mn-graph-stats">
              {filtered.nodes.length} {t('graph.nodes')}
              <span className="mn-graph-stats-dot" aria-hidden="true">·</span>
              {filtered.edges.length} {t('graph.links')}
            </span>
          </div>
          <div className="mn-graph-controls">
            <div className="mn-graph-search-wrap">
              <span className="mn-graph-search-ico"><SearchIcon /></span>
              <input
                type="text"
                className="mn-graph-search"
                placeholder={t('graph.search')}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              {query && (
                <button type="button" className="mn-graph-search-clear" onClick={() => setQuery('')} aria-label={t('common.close')}>
                  <CloseIcon />
                </button>
              )}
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
            <label className={`mn-graph-switch${hideOrphans ? ' on' : ''}`}>
              <input
                type="checkbox"
                checked={hideOrphans}
                onChange={e => setHideOrphans(e.target.checked)}
              />
              <span className="mn-graph-switch-track" aria-hidden="true"><span className="mn-graph-switch-thumb" /></span>
              <span>{t('graph.hideOrphans')}</span>
            </label>
            <button type="button" className="mn-graph-close" onClick={onClose} title={t('common.close')} aria-label={t('common.close')}>
              <CloseIcon />
            </button>
          </div>
        </div>

        <div className="mn-graph-canvas">
          {loading ? (
            <div className="mn-graph-empty">
              <span className="mn-graph-spinner" aria-hidden="true" />
              {t('common.loading')}
            </div>
          ) : filtered.nodes.length === 0 ? (
            <div className="mn-graph-empty">{t('graph.empty')}</div>
          ) : (
            <svg
              ref={svgRef}
              className={`mn-graph-svg${draggingId ? ' dragging' : ''}`}
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              preserveAspectRatio="xMidYMid meet"
              width="100%"
              height="100%"
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <g
                className="mn-graph-world"
                transform={`translate(${view.tx} ${view.ty}) translate(${WIDTH / 2} ${HEIGHT / 2}) scale(${view.scale}) translate(${-WIDTH / 2} ${-HEIGHT / 2})`}
              >
                {/* Edges */}
                <g className="mn-graph-edges">
                  {filtered.edges.map((e, i) => {
                    const a = getPos(e.source)
                    const b = getPos(e.target)
                    const active = focusId !== null && (e.source === focusId || e.target === focusId)
                    const faded = (focusId !== null && !active) || (matches !== null && !(matches.has(e.source) && matches.has(e.target)))
                    const cls = [
                      'mn-graph-edge',
                      e.kind === 'relation' ? 'relation' : 'link',
                      active ? 'active' : '',
                      faded ? 'faded' : '',
                    ].filter(Boolean).join(' ')
                    return (
                      <line
                        key={`${e.source}-${e.target}-${e.kind}-${i}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        className={cls}
                        strokeWidth={(active ? 1.6 : 1) / Math.sqrt(view.scale)}
                      />
                    )
                  })}
                </g>

                {/* Nodes */}
                {filtered.nodes.map(n => {
                  const p = getPos(n.id)
                  const r = nodeRadius(n.degree)
                  const isFocus = focusId === n.id
                  const isNeighbor = focusId !== null && neighbors.has(n.id)
                  const isMatch = matches?.has(n.id) ?? false
                  const dimmed = (focusId !== null && !neighbors.has(n.id)) || (matches !== null && !isMatch && !isFocus)
                  const fill = nodeColor(n.kind)
                  const showLabel = isFocus
                    || isNeighbor
                    || isMatch
                    || (!dimmed && (!denseGraph || zoomedIn || n.degree >= filtered.hubThreshold))

                  return (
                    <g
                      key={n.id}
                      className={`mn-graph-node${isFocus ? ' focus' : ''}${dimmed ? ' dimmed' : ''}`}
                      onPointerDown={(e) => handleNodePointerDown(e, n)}
                      onMouseEnter={() => setHoveredId(n.id)}
                      onMouseLeave={() => setHoveredId(prev => (prev === n.id ? null : prev))}
                    >
                      <circle className="mn-graph-node-halo" cx={p.x} cy={p.y} r={r + (isFocus || isMatch ? 7 : 0)} fill={fill} />
                      <circle className="mn-graph-node-dot" cx={p.x} cy={p.y} r={isFocus ? r + 1.5 : r} fill={fill} />
                      {showLabel && (
                        <text
                          className={`mn-graph-label${isFocus ? ' focus' : ''}`}
                          x={p.x}
                          y={p.y + r + 6 + 10 * labelScale}
                          textAnchor="middle"
                          fontSize={11.5 * labelScale}
                          pointerEvents="none"
                        >
                          {truncate(n.title, isFocus ? 40 : 20)}
                        </text>
                      )}
                    </g>
                  )
                })}
              </g>
            </svg>
          )}

          {/* Legend (bottom-left): click a kind to show / hide it */}
          <div className="mn-graph-legend">
            {kinds.filter(k => kindCounts[k] > 0).map(k => (
              <button
                key={k}
                type="button"
                className={`mn-graph-legend-item${hiddenKinds.has(k) ? ' off' : ''}`}
                onClick={() => toggleKind(k)}
                aria-pressed={!hiddenKinds.has(k)}
              >
                <i style={{ background: KIND_COLORS[k] }} />
                {t(kindLabelKey(k))}
                <span className="mn-graph-legend-count">{kindCounts[k]}</span>
              </button>
            ))}
            {hasRelation && (
              <>
                <span className="mn-graph-legend-sep" />
                <span className="mn-graph-legend-item static">
                  <b className="mn-graph-legend-line solid" /> {t('graph.edgeLink')}
                </span>
                <span className="mn-graph-legend-item static">
                  <b className="mn-graph-legend-line dashed" /> {t('graph.edgeRelation')}
                </span>
              </>
            )}
          </div>

          {/* Hover detail card (top-left) */}
          {hoveredNode && !draggingId && (
            <div className="mn-graph-tooltip">
              <div className="mn-graph-tooltip-title">
                <span className="mn-graph-tooltip-icon">{hoveredNode.icon || (hoveredNode.kind === 'database' ? '📊' : '📄')}</span>
                <span className="mn-graph-tooltip-text">{hoveredNode.title || 'Untitled'}</span>
              </div>
              <div className="mn-graph-tooltip-meta">
                <span className="mn-graph-chip">
                  <i style={{ background: nodeColor(hoveredNode.kind) }} />
                  {t(kindLabelKey(normalizeKind(hoveredNode.kind)))}
                </span>
                {hoveredNode.spaceName && <span className="mn-graph-chip">{hoveredNode.spaceName}</span>}
                <span className="mn-graph-chip">{hoveredNode.degree} {t('graph.links')}</span>
              </div>
              <div className="mn-graph-tooltip-hint">{t('graph.openHint')}</div>
            </div>
          )}

          {/* Zoom controls (bottom-right) */}
          <div className="mn-graph-zoom">
            <button type="button" onClick={() => zoomAt(1.25)} title={t('graph.zoomIn')} aria-label={t('graph.zoomIn')}><PlusIcon /></button>
            <button type="button" onClick={() => zoomAt(0.8)} title={t('graph.zoomOut')} aria-label={t('graph.zoomOut')}><MinusIcon /></button>
            <button type="button" onClick={resetView} title={t('graph.fit')} aria-label={t('graph.fit')}><FitIcon /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
