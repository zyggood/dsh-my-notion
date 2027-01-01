/**
 * Interactive zero-dependency force-directed SVG Knowledge Graph view.
 */
import { useEffect, useMemo, useState } from 'react'

import { notionApi } from '../api'
import type { GraphData, GraphNode, SpaceItem, TFn } from '../types'

interface GraphViewProps {
  spaces: SpaceItem[]
  initialSpaceId?: string | null
  t: TFn
  onSelectPage: (pageId: string) => void
  onClose: () => void
}

interface PositionedNode extends GraphNode {
  x: number
  y: number
}

const WIDTH = 820
const HEIGHT = 520

function layoutForceGraph(nodes: GraphNode[], edges: GraphData['edges']): PositionedNode[] {
  const count = nodes.length
  if (count === 0) return []
  const cx = WIDTH / 2
  const cy = HEIGHT / 2
  const radius = Math.min(WIDTH, HEIGHT) * 0.34

  const pos = nodes.map((n, i) => {
    const angle = (2 * Math.PI * i) / Math.max(1, count)
    return {
      x: cx + Math.cos(angle) * radius * (0.7 + (i % 3) * 0.18),
      y: cy + Math.sin(angle) * radius * (0.7 + ((i + 1) % 3) * 0.18),
      vx: 0,
      vy: 0,
    }
  })
  const idxMap = new Map(nodes.map((n, i) => [n.id, i]))
  const iters = Math.min(120, Math.max(40, count * 2))

  for (let step = 0; step < iters; step += 1) {
    // Repulsion between all pairs (capped for large graphs).
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        const dx = pos[j].x - pos[i].x
        const dy = pos[j].y - pos[i].y
        const distSq = dx * dx + dy * dy + 1
        const force = 2600 / distSq
        const dist = Math.sqrt(distSq)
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
      const targetLen = 105
      const f = (dist - targetLen) * 0.04
      const fx = (dx / dist) * f
      const fy = (dy / dist) * f
      pos[a].vx += fx
      pos[a].vy += fy
      pos[b].vx -= fx
      pos[b].vy -= fy
    }
    // Gravity toward center + damping.
    for (let i = 0; i < count; i += 1) {
      pos[i].vx = (pos[i].vx + (cx - pos[i].x) * 0.015) * 0.78
      pos[i].vy = (pos[i].vy + (cy - pos[i].y) * 0.015) * 0.78
      pos[i].x = Math.max(44, Math.min(WIDTH - 44, pos[i].x + pos[i].vx))
      pos[i].y = Math.max(44, Math.min(HEIGHT - 44, pos[i].y + pos[i].vy))
    }
  }

  return nodes.map((n, i) => ({ ...n, x: pos[i].x, y: pos[i].y }))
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

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    notionApi.getGraph(spaceFilter || undefined)
      .then(res => {
        if (!cancelled) setData(res)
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const nodes = data.nodes.filter(n => {
      if (hideOrphans && n.degree === 0) return false
      if (q && !n.title.toLowerCase().includes(q)) return false
      return true
    })
    const ids = new Set(nodes.map(n => n.id))
    const edges = data.edges.filter(e => ids.has(e.source) && ids.has(e.target))
    const positioned = layoutForceGraph(nodes, edges)
    const nodeMap = new Map(positioned.map(n => [n.id, n]))
    return { positioned, edges, nodeMap }
  }, [data, hideOrphans, query])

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

  return (
    <div className="mn-rev-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="mn-graph-modal" role="dialog" aria-label={t('graph.title')}>
        <div className="mn-graph-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <strong>{t('graph.title')}</strong>
            <span style={{ fontSize: 12, opacity: 0.65 }}>
              {filtered.positioned.length} {t('graph.nodes')} · {filtered.edges.length} {t('graph.links')}
            </span>
          </div>
          <div className="mn-graph-controls">
            <input
              type="text"
              className="mn-graph-search"
              placeholder={t('graph.search')}
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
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
            <label className="mn-graph-check">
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
            <div className="mn-rev-empty">...</div>
          ) : filtered.positioned.length === 0 ? (
            <div className="mn-rev-empty">{t('graph.empty')}</div>
          ) : (
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%" height="100%">
              {filtered.edges.map((e, i) => {
                const a = filtered.nodeMap.get(e.source)
                const b = filtered.nodeMap.get(e.target)
                if (!a || !b) return null
                const active = hoveredId !== null && (e.source === hoveredId || e.target === hoveredId)
                return (
                  <line
                    key={`${e.source}-${e.target}-${i}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={e.kind === 'relation' ? '#8b5cf6' : '#64748b'}
                    strokeDasharray={e.kind === 'relation' ? '4 3' : undefined}
                    strokeWidth={active ? 2.2 : 1.2}
                    strokeOpacity={hoveredId ? (active ? 0.95 : 0.14) : 0.45}
                  />
                )
              })}
              {filtered.positioned.map(n => {
                const r = Math.min(18, 7 + Math.sqrt(n.degree) * 3)
                const dimmed = hoveredId !== null && !neighbors.has(n.id)
                const fill = n.kind === 'database' ? '#4f46e5' : n.kind === 'row' ? '#0ea5e9' : '#10b981'
                return (
                  <g
                    key={n.id}
                    style={{ cursor: 'pointer', opacity: dimmed ? 0.25 : 1 }}
                    onMouseEnter={() => setHoveredId(n.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => {
                      onSelectPage(n.id)
                      onClose()
                    }}
                  >
                    <circle cx={n.x} cy={n.y} r={r} fill={fill} stroke="#fff" strokeWidth="1.5" />
                    <text
                      x={n.x}
                      y={n.y + r + 13}
                      textAnchor="middle"
                      fontSize="11"
                      fill="currentColor"
                    >
                      {n.title.length > 16 ? `${n.title.slice(0, 15)}…` : n.title}
                    </text>
                  </g>
                )
              })}
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}
