/**
 * Pure, browser-safe, zero-dependency, zero-eval Mermaid SVG renderer.
 * Supports:
 * - `flowchart` / `graph` (TD / TB / LR / RL / BT) including `subgraph` boxes
 * - `sequenceDiagram` (participants, actors, messages, notes)
 * - `stateDiagram` / `stateDiagram-v2` (start/end `[*]` + transitions)
 * - `classDiagram` (classes, members, relationships)
 * - `erDiagram` (entities, attributes, relationships)
 * - `gantt` (title, sections, dated & relative tasks with statuses)
 * - `mindmap` (indentation-based radial/tree branches)
 * - `pie` (title + `"Label" : value` slices + legend)
 *
 * Uses CSS variables with sensible fallbacks so diagrams follow light/dark
 * themes automatically.
 *
 * @module dsh-my-notion/lib/mermaid-render
 */

const PALETTE = [
  '#4f46e5',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
]

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function estimateTextWidth(text, fontSize = 13) {
  let width = 0
  for (const ch of String(text ?? '')) {
    width += ch.charCodeAt(0) > 255 ? fontSize * 1.02 : fontSize * 0.58
  }
  return width
}

function sanitizeId(raw) {
  return String(raw ?? '').trim().replace(/[^A-Za-z0-9_.-]/g, '_') || 'n'
}

function parseNodeToken(raw) {
  const token = String(raw ?? '').trim()
  if (!token) return null

  const patterns = [
    { re: /^([A-Za-z0-9_.-]+)\(\(([\s\S]+?)\)\)$/, shape: 'circle' },
    { re: /^([A-Za-z0-9_.-]+)\(\[([\s\S]+?)\]\)$/, shape: 'stadium' },
    { re: /^([A-Za-z0-9_.-]+)\[\(([\s\S]+?)\)\]$/, shape: 'cylinder' },
    { re: /^([A-Za-z0-9_.-]+)\{\{([\s\S]+?)\}\}$/, shape: 'diamond' },
    { re: /^([A-Za-z0-9_.-]+)\{([\s\S]+?)\}$/, shape: 'diamond' },
    { re: /^([A-Za-z0-9_.-]+)\(([\s\S]+?)\)$/, shape: 'round' },
    { re: /^([A-Za-z0-9_.-]+)\[([\s\S]+?)\]$/, shape: 'rect' },
    { re: /^([A-Za-z0-9_.-]+)$/, shape: 'rect', bare: true },
  ]

  for (const p of patterns) {
    const m = p.re.exec(token)
    if (!m) continue
    const id = m[1]
    if (p.bare) return { id, label: id, shape: p.shape, explicit: false }
    let label = m[2].trim()
    if ((label.startsWith('"') && label.endsWith('"')) || (label.startsWith("'") && label.endsWith("'"))) {
      label = label.slice(1, -1)
    }
    return { id, label, shape: p.shape, explicit: true }
  }
  return null
}

function splitFlowLine(line) {
  const trimmed = line.trim()
  if (!trimmed || trimmed.startsWith('%%')) return null
  if (/^(?:classDef|class|style|linkStyle|click|direction)\b/i.test(trimmed)) return null

  const arrowPatterns = [
    /^(.+?)\s*--\s+([^->]+?)\s*(-->|---|-\.->|==>)\s*(.+)$/,
    /^(.+?)\s*(-->|---|-\.->|==>)\s*\|([^|]+)\|\s*(.+)$/,
    /^(.+?)\s*(-->|---|-\.->|==>)\s*(.+)$/,
  ]

  for (let i = 0; i < arrowPatterns.length; i += 1) {
    const m = arrowPatterns[i].exec(trimmed)
    if (!m) continue
    if (i === 0) return { from: m[1].trim(), label: m[2].trim(), arrow: m[3], to: m[4].trim() }
    if (i === 1) return { from: m[1].trim(), arrow: m[2], label: m[3].trim(), to: m[4].trim() }
    return { from: m[1].trim(), arrow: m[2], label: '', to: m[3].trim() }
  }

  const standalone = parseNodeToken(trimmed.replace(/;$/, ''))
  if (standalone && standalone.explicit) {
    return { standalone }
  }
  return null
}

function layoutAndRenderGraph({ nodesMap, edges, direction, subgraphs = [] }) {
  const nodes = [...nodesMap.values()]
  if (nodes.length === 0) {
    return { ok: false, error: 'Diagram contains no nodes or transitions.' }
  }

  const horizontal = direction === 'LR' || direction === 'RL'
  const reversed = direction === 'RL' || direction === 'BT'

  for (const n of nodes) {
    if (n.shape === 'uml' || n.shape === 'entity') {
      const headerW = estimateTextWidth(n.label, 13)
      const memberLines = Array.isArray(n.members) ? n.members : []
      const memberW = memberLines.length > 0 ? Math.max(...memberLines.map(m => estimateTextWidth(m, 11.5))) : 0
      n.w = Math.max(120, Math.max(headerW, memberW) + 28)
      n.h = 30 + (memberLines.length > 0 ? memberLines.length * 17 + 12 : 8)
      continue
    }
    const lines = String(n.label).split(/<br\s*\/?>|\n/i)
    const maxLineW = Math.max(24, ...lines.map(l => estimateTextWidth(l, 13)))
    if (n.shape === 'circle') {
      const d = Math.max(52, maxLineW + 24)
      n.w = d
      n.h = d
    } else if (n.shape === 'diamond') {
      n.w = Math.max(88, maxLineW + 44)
      n.h = Math.max(58, lines.length * 18 + 34)
    } else if (n.shape === 'startEnd') {
      n.w = 28
      n.h = 28
    } else {
      n.w = Math.max(80, maxLineW + 30)
      n.h = Math.max(38, lines.length * 18 + 20)
    }
  }

  const outAdj = new Map(nodes.map(n => [n.id, []]))
  const inDegree = new Map(nodes.map(n => [n.id, 0]))
  for (const e of edges) {
    if (!nodesMap.has(e.from) || !nodesMap.has(e.to)) continue
    outAdj.get(e.from).push(e.to)
    inDegree.set(e.to, (inDegree.get(e.to) ?? 0) + 1)
  }

  const rank = new Map()
  const queue = []
  for (const n of nodes) {
    if ((inDegree.get(n.id) ?? 0) === 0) {
      rank.set(n.id, 0)
      queue.push(n.id)
    }
  }
  if (queue.length === 0) {
    rank.set(nodes[0].id, 0)
    queue.push(nodes[0].id)
  }

  const seenCount = new Map()
  while (queue.length > 0) {
    const cur = queue.shift()
    const curRank = rank.get(cur) ?? 0
    for (const next of outAdj.get(cur) ?? []) {
      const visits = (seenCount.get(next) ?? 0) + 1
      if (visits > nodes.length) continue
      seenCount.set(next, visits)
      const prevRank = rank.get(next)
      if (prevRank === undefined || curRank + 1 > prevRank) {
        rank.set(next, Math.min(curRank + 1, nodes.length))
        queue.push(next)
      }
    }
  }
  for (const n of nodes) {
    if (!rank.has(n.id)) rank.set(n.id, 0)
  }

  const maxRank = Math.max(0, ...rank.values())
  const layers = Array.from({ length: maxRank + 1 }, () => [])
  for (const n of nodes) {
    const r = rank.get(n.id) ?? 0
    layers[reversed ? maxRank - r : r].push(n)
  }

  const hasSubgraphs = subgraphs.length > 0
  const pad = hasSubgraphs ? 46 : 28
  const layerGap = horizontal ? (hasSubgraphs ? 84 : 66) : (hasSubgraphs ? 72 : 54)
  const siblingGap = horizontal ? 32 : 36

  const layerThickness = layers.map(layer => (
    Math.max(38, ...layer.map(n => (horizontal ? n.w : n.h)))
  ))
  const layerSpan = layers.map(layer => (
    layer.reduce((acc, n) => acc + (horizontal ? n.h : n.w), 0) + Math.max(0, layer.length - 1) * siblingGap
  ))

  const maxSpan = Math.max(80, ...layerSpan)
  const totalThickness = layerThickness.reduce((a, b) => a + b, 0) + Math.max(0, layers.length - 1) * layerGap

  const svgW = Math.ceil((horizontal ? totalThickness : maxSpan) + pad * 2)
  const svgH = Math.ceil((horizontal ? maxSpan : totalThickness) + pad * 2)

  let cursor = pad
  for (let li = 0; li < layers.length; li += 1) {
    const layer = layers[li]
    const thick = layerThickness[li]
    const span = layerSpan[li]
    let pos = pad + (maxSpan - span) / 2

    for (const n of layer) {
      if (horizontal) {
        n.cx = cursor + thick / 2
        n.cy = pos + n.h / 2
        pos += n.h + siblingGap
      } else {
        n.cx = pos + n.w / 2
        n.cy = cursor + thick / 2
        pos += n.w + siblingGap
      }
    }
    cursor += thick + layerGap
  }

  const markerId = 'mn-mermaid-arrow'
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" class="mn-mermaid-svg" role="img">`,
    `<defs><marker id="${markerId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--dsw-alias-label-secondary, #646a73)"/></marker></defs>`,
  ]

  // Subgraph boxes behind edges & nodes
  for (const sg of subgraphs) {
    const members = [...sg.nodeIds].map(id => nodesMap.get(id)).filter(Boolean)
    if (members.length === 0) continue
    const sgPadX = 18
    const sgPadTop = 28
    const sgPadBottom = 16
    const minX = Math.min(...members.map(m => m.cx - m.w / 2)) - sgPadX
    const maxX = Math.max(...members.map(m => m.cx + m.w / 2)) + sgPadX
    const minY = Math.min(...members.map(m => m.cy - m.h / 2)) - sgPadTop
    const maxY = Math.max(...members.map(m => m.cy + m.h / 2)) + sgPadBottom
    parts.push(
      `<rect x="${minX}" y="${minY}" width="${Math.max(80, maxX - minX)}" height="${Math.max(50, maxY - minY)}" rx="10" fill="color-mix(in srgb, var(--mn-accent, #4f46e5) 5%, transparent)" stroke="color-mix(in srgb, var(--mn-accent, #4f46e5) 35%, transparent)" stroke-width="1.2" stroke-dasharray="5,4"/>`,
      `<text x="${minX + 10}" y="${minY + 17}" font-size="11.5" font-weight="600" fill="var(--dsw-alias-label-secondary, #646a73)">${escapeXml(sg.label)}</text>`,
    )
  }

  // Edges
  for (const e of edges) {
    const a = nodesMap.get(e.from)
    const b = nodesMap.get(e.to)
    if (!a || !b) continue

    let x1 = a.cx
    let y1 = a.cy
    let x2 = b.cx
    let y2 = b.cy
    if (horizontal) {
      if (b.cx >= a.cx) {
        x1 = a.cx + a.w / 2
        x2 = b.cx - b.w / 2
      } else {
        x1 = a.cx - a.w / 2
        x2 = b.cx + b.w / 2
      }
    } else if (b.cy >= a.cy) {
      y1 = a.cy + a.h / 2
      y2 = b.cy - b.h / 2
    } else {
      y1 = a.cy - a.h / 2
      y2 = b.cy + b.h / 2
    }

    const dashed = e.arrow === '-.->' || e.arrow === '..>' || e.arrow === '..|>' || e.arrow === '<|..'
    const dash = dashed ? ' stroke-dasharray="5,4"' : ''
    const strokeW = e.arrow === '==>' ? 2.4 : 1.5
    const marker = e.arrow === '---' || e.arrow === '--' ? '' : ` marker-end="url(#${markerId})"`

    let pathD
    let labelX
    let labelY
    if (a.id === b.id) {
      const r = 24
      pathD = `M ${a.cx + a.w / 2} ${a.cy - 6} C ${a.cx + a.w / 2 + r} ${a.cy - r}, ${a.cx + a.w / 2 + r} ${a.cy + r}, ${a.cx + a.w / 2} ${a.cy + 6}`
      labelX = a.cx + a.w / 2 + r + 8
      labelY = a.cy
    } else {
      const mx = (x1 + x2) / 2
      const my = (y1 + y2) / 2
      pathD = horizontal
        ? `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
        : `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`
      labelX = mx
      labelY = my
    }

    parts.push(`<path d="${pathD}" fill="none" stroke="var(--dsw-alias-label-secondary, #646a73)" stroke-width="${strokeW}"${dash}${marker}/>`)
    if (e.label) {
      const lw = estimateTextWidth(e.label, 11.5) + 12
      parts.push(
        `<rect x="${labelX - lw / 2}" y="${labelY - 10}" width="${lw}" height="20" rx="4" fill="var(--dsw-alias-bg-base, #ffffff)" stroke="var(--dsw-alias-line-l1, rgba(0,0,0,0.1))"/>`,
        `<text x="${labelX}" y="${labelY + 4}" text-anchor="middle" font-size="11.5" fill="var(--dsw-alias-label-secondary, #646a73)">${escapeXml(e.label)}</text>`,
      )
    }
  }

  // Nodes
  const fill = 'var(--dsw-alias-bg-layer-1, #f6f7f9)'
  const stroke = 'var(--mn-accent, #4f46e5)'
  const textFill = 'var(--dsw-alias-label-primary, #1f2329)'
  const muted = 'var(--dsw-alias-label-secondary, #646a73)'

  for (const n of nodes) {
    const x = n.cx - n.w / 2
    const y = n.cy - n.h / 2

    if (n.shape === 'startEnd') {
      parts.push(`<circle cx="${n.cx}" cy="${n.cy}" r="${n.label === 'end' ? 11 : 9}" fill="${textFill}"/>`)
      if (n.label === 'end') {
        parts.push(`<circle cx="${n.cx}" cy="${n.cy}" r="15" fill="none" stroke="${textFill}" stroke-width="1.5"/>`)
      }
      continue
    }

    if (n.shape === 'uml' || n.shape === 'entity') {
      const members = Array.isArray(n.members) ? n.members : []
      parts.push(
        `<rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="6" fill="var(--dsw-alias-bg-base, #ffffff)" stroke="${stroke}" stroke-width="1.5"/>`,
        `<rect x="${x}" y="${y}" width="${n.w}" height="28" rx="6" fill="${fill}"/>`,
        `<rect x="${x}" y="${y + 22}" width="${n.w}" height="6" fill="${fill}"/>`,
        `<text x="${n.cx}" y="${y + 19}" text-anchor="middle" font-size="13" font-weight="600" fill="${textFill}">${escapeXml(n.label)}</text>`,
      )
      if (members.length > 0) {
        parts.push(`<line x1="${x}" y1="${y + 28}" x2="${x + n.w}" y2="${y + 28}" stroke="var(--dsw-alias-line-l1, rgba(0,0,0,0.12))" stroke-width="1"/>`)
        members.forEach((m, idx) => {
          parts.push(`<text x="${x + 10}" y="${y + 44 + idx * 17}" font-size="11.5" font-family="ui-monospace, Menlo, monospace" fill="${muted}">${escapeXml(m)}</text>`)
        })
      }
      continue
    }

    if (n.shape === 'circle') {
      parts.push(`<circle cx="${n.cx}" cy="${n.cy}" r="${n.w / 2}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    } else if (n.shape === 'diamond') {
      const pts = `${n.cx},${y} ${x + n.w},${n.cy} ${n.cx},${y + n.h} ${x},${n.cy}`
      parts.push(`<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    } else if (n.shape === 'stadium') {
      parts.push(`<rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="${n.h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    } else if (n.shape === 'round') {
      parts.push(`<rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    } else if (n.shape === 'cylinder') {
      parts.push(
        `<rect x="${x}" y="${y + 5}" width="${n.w}" height="${n.h - 10}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`,
        `<ellipse cx="${n.cx}" cy="${y + 6}" rx="${n.w / 2}" ry="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`,
      )
    } else {
      parts.push(`<rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`)
    }

    const lines = String(n.label).split(/<br\s*\/?>|\n/i)
    const startY = n.cy - ((lines.length - 1) * 16) / 2 + 4.5
    lines.forEach((line, idx) => {
      parts.push(`<text x="${n.cx}" y="${startY + idx * 16}" text-anchor="middle" font-size="13" fill="${textFill}">${escapeXml(line.trim())}</text>`)
    })
  }

  parts.push('</svg>')
  return { ok: true, svg: parts.join('') }
}

function renderFlowchart(lines, direction) {
  const nodesMap = new Map()
  const edges = []
  const subgraphs = []
  const sgStack = []

  const upsert = (info) => {
    const existing = nodesMap.get(info.id)
    if (!existing) {
      nodesMap.set(info.id, { id: info.id, label: info.label, shape: info.shape, w: 80, h: 38, cx: 0, cy: 0 })
    } else if (info.explicit) {
      existing.label = info.label
      existing.shape = info.shape
    }
    for (const sg of sgStack) sg.nodeIds.add(info.id)
    return info.id
  }

  for (const rawLine of lines) {
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith('%%')) continue

    const sgStart = /^subgraph\s+(?:([A-Za-z0-9_.-]+)\s*\[([^\]]+)\]|(.+))$/i.exec(trimmed)
    if (sgStart) {
      const label = (sgStart[2] ?? sgStart[3] ?? sgStart[1] ?? '').trim()
      const sg = { id: sanitizeId(sgStart[1] ?? label), label, nodeIds: new Set() }
      subgraphs.push(sg)
      sgStack.push(sg)
      continue
    }
    if (/^end$/i.test(trimmed)) {
      sgStack.pop()
      continue
    }

    const parsed = splitFlowLine(trimmed.replace(/;$/, ''))
    if (!parsed) continue
    if (parsed.standalone) {
      upsert(parsed.standalone)
      continue
    }
    const fromNode = parseNodeToken(parsed.from)
    const toNode = parseNodeToken(parsed.to)
    if (!fromNode || !toNode) continue
    edges.push({
      from: upsert(fromNode),
      to: upsert(toNode),
      arrow: parsed.arrow,
      label: parsed.label,
    })
  }

  return layoutAndRenderGraph({ nodesMap, edges, direction, subgraphs })
}

function renderStateDiagram(lines) {
  const nodesMap = new Map()
  const edges = []
  let startCount = 0
  let endCount = 0

  const resolveState = (raw, isTarget) => {
    const token = String(raw ?? '').trim()
    if (token === '[*]') {
      const id = isTarget ? `__end_${++endCount}` : `__start_${++startCount}`
      nodesMap.set(id, { id, label: isTarget ? 'end' : 'start', shape: 'startEnd', w: 28, h: 28, cx: 0, cy: 0 })
      return id
    }
    const id = sanitizeId(token)
    if (!nodesMap.has(id)) {
      nodesMap.set(id, { id, label: token, shape: 'round', w: 80, h: 38, cx: 0, cy: 0 })
    }
    return id
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('%%')) continue
    const desc = /^state\s+"([^"]+)"\s+as\s+([A-Za-z0-9_.-]+)$/i.exec(line)
    if (desc) {
      const id = sanitizeId(desc[2])
      nodesMap.set(id, { id, label: desc[1], shape: 'round', w: 80, h: 38, cx: 0, cy: 0 })
      continue
    }
    const tr = /^(\[\*\]|[A-Za-z0-9_.-]+)\s*-->\s*(\[\*\]|[A-Za-z0-9_.-]+)(?:\s*:\s*(.+))?$/.exec(line)
    if (!tr) continue
    edges.push({
      from: resolveState(tr[1], false),
      to: resolveState(tr[2], true),
      arrow: '-->',
      label: (tr[3] ?? '').trim(),
    })
  }

  return layoutAndRenderGraph({ nodesMap, edges, direction: 'TD' })
}

function renderClassDiagram(lines) {
  const nodesMap = new Map()
  const edges = []
  let activeClass = null

  const ensureClass = (name) => {
    const id = sanitizeId(name)
    if (!nodesMap.has(id)) {
      nodesMap.set(id, { id, label: name.trim(), shape: 'uml', members: [], w: 120, h: 40, cx: 0, cy: 0 })
    }
    return nodesMap.get(id)
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('%%')) continue

    if (activeClass) {
      if (line === '}') {
        activeClass = null
        continue
      }
      activeClass.members.push(line)
      continue
    }

    const blockStart = /^class\s+([A-Za-z0-9_.-]+)\s*\{$/.exec(line)
    if (blockStart) {
      activeClass = ensureClass(blockStart[1])
      continue
    }
    const classDecl = /^class\s+([A-Za-z0-9_.-]+)$/.exec(line)
    if (classDecl) {
      ensureClass(classDecl[1])
      continue
    }

    const rel = /^([A-Za-z0-9_.-]+)(?:\s+"([^"]*)")?\s*(<\|--|--\|>|\*--|o--|-->|\.\.>|<\|\.\.|\.\.\|>|--)\s*(?:"([^"]*)"\s+)?([A-Za-z0-9_.-]+)(?:\s*:\s*(.+))?$/.exec(line)
    if (rel) {
      const from = ensureClass(rel[1])
      const to = ensureClass(rel[5])
      const labelParts = []
      if (rel[2]) labelParts.push(rel[2])
      if (rel[6]) labelParts.push(rel[6].trim())
      if (rel[4]) labelParts.push(rel[4])
      edges.push({ from: from.id, to: to.id, arrow: rel[3], label: labelParts.join(' · ') })
      continue
    }

    const memberLine = /^([A-Za-z0-9_.-]+)\s*:\s*(.+)$/.exec(line)
    if (memberLine) {
      ensureClass(memberLine[1]).members.push(memberLine[2].trim())
    }
  }

  return layoutAndRenderGraph({ nodesMap, edges, direction: 'TD' })
}

function renderErDiagram(lines) {
  const nodesMap = new Map()
  const edges = []
  let activeEntity = null

  const ensureEntity = (name) => {
    const id = sanitizeId(name)
    if (!nodesMap.has(id)) {
      nodesMap.set(id, { id, label: name.trim(), shape: 'entity', members: [], w: 120, h: 40, cx: 0, cy: 0 })
    }
    return nodesMap.get(id)
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('%%')) continue

    if (activeEntity) {
      if (line === '}') {
        activeEntity = null
        continue
      }
      activeEntity.members.push(line)
      continue
    }

    const blockStart = /^([A-Za-z0-9_.-]+)\s*\{$/.exec(line)
    if (blockStart) {
      activeEntity = ensureEntity(blockStart[1])
      continue
    }

    const rel = /^([A-Za-z0-9_.-]+)\s+[|}o]{1,2}(?:--|\.\.)[|{o]{1,2}\s+([A-Za-z0-9_.-]+)(?:\s*:\s*(.+))?$/.exec(line)
    if (rel) {
      const from = ensureEntity(rel[1])
      const to = ensureEntity(rel[2])
      edges.push({ from: from.id, to: to.id, arrow: '-->', label: (rel[3] ?? '').replace(/^"|"$/g, '').trim() })
    }
  }

  return layoutAndRenderGraph({ nodesMap, edges, direction: 'LR' })
}

function parseGanttDate(raw) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(raw ?? '').trim())
  if (!m) return null
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
}

function parseGanttDurationDays(raw) {
  const m = /^(\d+(?:\.\d+)?)\s*(d|w|h)?$/i.exec(String(raw ?? '').trim())
  if (!m) return 1
  const val = Number(m[1])
  const unit = (m[2] ?? 'd').toLowerCase()
  if (unit === 'w') return val * 7
  if (unit === 'h') return Math.max(0.25, val / 24)
  return Math.max(0.5, val)
}

function renderGantt(lines) {
  const DAY_MS = 86400000
  let title = ''
  let currentSection = ''
  const tasks = []
  const byId = new Map()
  let lastEnd = Date.UTC(2026, 0, 1)

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('%%')) continue
    const titleMatch = /^title\s+(.+)$/i.exec(line)
    if (titleMatch) {
      title = titleMatch[1].trim()
      continue
    }
    if (/^dateFormat\b/i.test(line)) continue
    const secMatch = /^section\s+(.+)$/i.exec(line)
    if (secMatch) {
      currentSection = secMatch[1].trim()
      continue
    }

    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) continue
    const name = line.slice(0, colonIdx).trim()
    const tokens = line.slice(colonIdx + 1).split(',').map(s => s.trim()).filter(Boolean)
    if (!name || tokens.length === 0) continue

    let status = 'normal'
    let id = ''
    let startMs = null
    let durationDays = 1

    for (const tok of tokens) {
      const lower = tok.toLowerCase()
      if (lower === 'done' || lower === 'active' || lower === 'crit') {
        status = lower
      } else if (/^after\s+/i.test(tok)) {
        const refId = tok.replace(/^after\s+/i, '').trim()
        startMs = byId.get(refId)?.endMs ?? lastEnd
      } else if (parseGanttDate(tok) !== null) {
        startMs = parseGanttDate(tok)
      } else if (/^\d+(?:\.\d+)?[dwh]$/i.test(tok)) {
        durationDays = parseGanttDurationDays(tok)
      } else if (!id) {
        id = tok
      }
    }

    if (startMs === null) startMs = lastEnd
    const endMs = startMs + durationDays * DAY_MS
    lastEnd = Math.max(lastEnd, endMs)
    const task = { name, section: currentSection, status, id, startMs, endMs }
    tasks.push(task)
    if (id) byId.set(id, task)
  }

  if (tasks.length === 0) {
    return { ok: false, error: 'Gantt chart contains no tasks.' }
  }

  const minMs = Math.min(...tasks.map(t => t.startMs))
  const maxMs = Math.max(...tasks.map(t => t.endMs))
  const totalDays = Math.max(1, Math.ceil((maxMs - minMs) / DAY_MS))

  const labelColW = Math.min(200, Math.max(120, ...tasks.map(t => estimateTextWidth(t.name, 12.5) + 24)))
  const chartW = Math.max(360, totalDays * 52)
  const svgW = Math.ceil(labelColW + chartW + 28)
  const topY = title ? 48 : 24
  const rowH = 30
  const svgH = Math.ceil(topY + 26 + tasks.length * rowH + 20)

  const textFill = 'var(--dsw-alias-label-primary, #1f2329)'
  const muted = 'var(--dsw-alias-label-secondary, #646a73)'
  const grid = 'var(--dsw-alias-line-l1, rgba(0,0,0,0.08))'

  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" class="mn-mermaid-svg" role="img">`,
  ]
  if (title) {
    parts.push(`<text x="${svgW / 2}" y="24" text-anchor="middle" font-size="14" font-weight="600" fill="${textFill}">${escapeXml(title)}</text>`)
  }

  // Date grid
  const stepDays = totalDays <= 10 ? 1 : Math.ceil(totalDays / 8)
  for (let d = 0; d <= totalDays; d += stepDays) {
    const x = labelColW + (d / totalDays) * chartW
    const dt = new Date(minMs + d * DAY_MS)
    const label = `${dt.getUTCMonth() + 1}/${dt.getUTCDate()}`
    parts.push(
      `<line x1="${x}" y1="${topY + 18}" x2="${x}" y2="${svgH - 12}" stroke="${grid}" stroke-width="1"/>`,
      `<text x="${x}" y="${topY + 12}" text-anchor="middle" font-size="10.5" fill="${muted}">${escapeXml(label)}</text>`,
    )
  }

  tasks.forEach((task, idx) => {
    const y = topY + 26 + idx * rowH
    const bx = labelColW + ((task.startMs - minMs) / (totalDays * DAY_MS)) * chartW
    const bw = Math.max(10, ((task.endMs - task.startMs) / (totalDays * DAY_MS)) * chartW)
    const color = task.status === 'done'
      ? '#10b981'
      : task.status === 'crit'
        ? '#ef4444'
        : task.status === 'active'
          ? '#4f46e5'
          : '#0ea5e9'
    parts.push(
      `<text x="${labelColW - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="${textFill}">${escapeXml(task.name)}</text>`,
      `<rect x="${bx}" y="${y + 3}" width="${bw}" height="18" rx="4" fill="${color}" opacity="0.9"/>`,
    )
  })

  parts.push('</svg>')
  return { ok: true, svg: parts.join('') }
}

function cleanMindmapLabel(raw) {
  const t = String(raw ?? '').trim()
  const patterns = [
    /^root\(\(([\s\S]+?)\)\)$/i,
    /^[A-Za-z0-9_.-]*\(\(([\s\S]+?)\)\)$/,
    /^[A-Za-z0-9_.-]*\[([\s\S]+?)\]$/,
    /^[A-Za-z0-9_.-]*\(([\s\S]+?)\)$/,
    /^[A-Za-z0-9_.-]*\{\{([\s\S]+?)\}\}$/,
  ]
  for (const p of patterns) {
    const m = p.exec(t)
    if (m) return m[1].trim()
  }
  return t
}

function renderMindmap(lines) {
  const items = []
  for (const rawLine of lines) {
    if (!rawLine.trim() || /^\s*%%/.test(rawLine)) continue
    const expanded = rawLine.replace(/\t/g, '  ')
    const indent = (/^(\s*)/.exec(expanded)?.[1] ?? '').length
    const label = cleanMindmapLabel(expanded)
    if (label) items.push({ indent, label, children: [] })
  }
  if (items.length === 0) {
    return { ok: false, error: 'Mindmap contains no nodes.' }
  }

  const root = items[0]
  const stack = [root]
  for (let i = 1; i < items.length; i += 1) {
    const node = items[i]
    while (stack.length > 1 && stack[stack.length - 1].indent >= node.indent) {
      stack.pop()
    }
    stack[stack.length - 1].children.push(node)
    stack.push(node)
  }

  let nextLeafY = 0
  const assignY = (node, depth) => {
    node.depth = depth
    node.w = Math.max(72, estimateTextWidth(node.label, depth === 0 ? 13.5 : 12.5) + 24)
    node.h = depth === 0 ? 36 : 28
    if (node.children.length === 0) {
      node.y = nextLeafY
      nextLeafY += 42
    } else {
      for (const child of node.children) assignY(child, depth + 1)
      node.y = (node.children[0].y + node.children[node.children.length - 1].y) / 2
    }
  }
  assignY(root, 0)

  const colMaxW = []
  const collectW = (node) => {
    colMaxW[node.depth] = Math.max(colMaxW[node.depth] ?? 0, node.w)
    for (const c of node.children) collectW(c)
  }
  collectW(root)

  const colX = []
  let cx = 28
  for (let d = 0; d < colMaxW.length; d += 1) {
    colX[d] = cx
    cx += colMaxW[d] + 46
  }

  const padY = 28
  const svgW = Math.ceil(cx - 18)
  const svgH = Math.ceil(Math.max(80, nextLeafY - 14) + padY * 2)
  const textFill = 'var(--dsw-alias-label-primary, #1f2329)'
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" class="mn-mermaid-svg" role="img">`,
  ]

  const draw = (node, branchColorIdx) => {
    const x = colX[node.depth]
    const y = padY + node.y
    const color = PALETTE[branchColorIdx % PALETTE.length]
    node.children.forEach((child, idx) => {
      const cIdx = node.depth === 0 ? idx : branchColorIdx
      const cColor = PALETTE[cIdx % PALETTE.length]
      const x1 = x + node.w
      const y1 = y + node.h / 2
      const x2 = colX[child.depth]
      const y2 = padY + child.y + child.h / 2
      const mx = (x1 + x2) / 2
      parts.push(`<path d="M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="${cColor}" stroke-width="1.8" opacity="0.7"/>`)
      draw(child, cIdx)
    })

    if (node.depth === 0) {
      parts.push(
        `<rect x="${x}" y="${y}" width="${node.w}" height="${node.h}" rx="${node.h / 2}" fill="var(--mn-accent, #4f46e5)"/>`,
        `<text x="${x + node.w / 2}" y="${y + node.h / 2 + 4.5}" text-anchor="middle" font-size="13.5" font-weight="600" fill="#ffffff">${escapeXml(node.label)}</text>`,
      )
    } else {
      parts.push(
        `<rect x="${x}" y="${y}" width="${node.w}" height="${node.h}" rx="7" fill="var(--dsw-alias-bg-layer-1, #f6f7f9)" stroke="${color}" stroke-width="1.4"/>`,
        `<text x="${x + node.w / 2}" y="${y + node.h / 2 + 4}" text-anchor="middle" font-size="12.5" fill="${textFill}">${escapeXml(node.label)}</text>`,
      )
    }
  }
  draw(root, 0)

  parts.push('</svg>')
  return { ok: true, svg: parts.join('') }
}

function renderSequenceDiagram(lines) {
  const participants = new Map()
  const events = []

  const ensureParticipant = (id, label) => {
    const key = String(id).trim()
    if (!key) return null
    if (!participants.has(key)) {
      participants.set(key, { id: key, label: (label ?? key).trim() || key })
    } else if (label) {
      participants.get(key).label = label.trim()
    }
    return key
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('%%')) continue
    const decl = /^(?:participant|actor)\s+([A-Za-z0-9_.-]+)(?:\s+as\s+(.+))?$/i.exec(line)
    if (decl) {
      ensureParticipant(decl[1], decl[2])
      continue
    }
    const note = /^Note\s+(?:over|left of|right of)\s+([^:]+):\s*(.+)$/i.exec(line)
    if (note) {
      const refs = note[1].split(',').map(s => ensureParticipant(s.trim())).filter(Boolean)
      if (refs.length > 0) events.push({ kind: 'note', refs, text: note[2].trim() })
      continue
    }
    const msg = /^([A-Za-z0-9_.-]+)\s*(->>|-->>|->|-->|-x|--x)\s*([A-Za-z0-9_.-]+)\s*:\s*(.*)$/i.exec(line)
    if (msg) {
      const from = ensureParticipant(msg[1])
      const to = ensureParticipant(msg[3])
      events.push({ kind: 'msg', from, arrow: msg[2], to, text: msg[4].trim() })
    }
  }

  const list = [...participants.values()]
  if (list.length === 0) {
    return { ok: false, error: 'Sequence diagram contains no participants or messages.' }
  }

  const colGap = 150
  const padX = 48
  const topY = 24
  const boxH = 34
  const rowGap = 44

  const colWidth = list.map(p => Math.max(96, estimateTextWidth(p.label, 13) + 28))
  const xPos = new Map()
  let curX = padX
  for (let i = 0; i < list.length; i += 1) {
    const w = colWidth[i]
    xPos.set(list[i].id, curX + w / 2)
    curX += Math.max(colGap, w + 36)
  }

  const svgW = Math.ceil(curX + padX - 36)
  const contentStartY = topY + boxH + 28
  const svgH = Math.ceil(contentStartY + Math.max(1, events.length) * rowGap + 56)
  const bottomBoxY = svgH - boxH - 18
  const textFill = 'var(--dsw-alias-label-primary, #1f2329)'
  const muted = 'var(--dsw-alias-label-secondary, #646a73)'
  const fill = 'var(--dsw-alias-bg-layer-1, #f6f7f9)'
  const stroke = 'var(--mn-accent, #4f46e5)'

  const markerId = 'mn-seq-arrow'
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" class="mn-mermaid-svg" role="img">`,
    `<defs><marker id="${markerId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${muted}"/></marker></defs>`,
  ]

  list.forEach((p, idx) => {
    const cx = xPos.get(p.id)
    const w = colWidth[idx]
    parts.push(
      `<line x1="${cx}" y1="${topY + boxH}" x2="${cx}" y2="${bottomBoxY}" stroke="var(--dsw-alias-line-l2, rgba(0,0,0,0.2))" stroke-width="1.2" stroke-dasharray="4,4"/>`,
      `<rect x="${cx - w / 2}" y="${topY}" width="${w}" height="${boxH}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`,
      `<text x="${cx}" y="${topY + 21}" text-anchor="middle" font-size="13" font-weight="500" fill="${textFill}">${escapeXml(p.label)}</text>`,
      `<rect x="${cx - w / 2}" y="${bottomBoxY}" width="${w}" height="${boxH}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`,
      `<text x="${cx}" y="${bottomBoxY + 21}" text-anchor="middle" font-size="13" font-weight="500" fill="${textFill}">${escapeXml(p.label)}</text>`,
    )
  })

  events.forEach((ev, idx) => {
    const y = contentStartY + idx * rowGap
    if (ev.kind === 'note') {
      const xs = ev.refs.map(id => xPos.get(id)).filter(n => typeof n === 'number')
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2
      const nw = Math.max(90, estimateTextWidth(ev.text, 12) + 20)
      parts.push(
        `<rect x="${cx - nw / 2}" y="${y - 13}" width="${nw}" height="26" rx="4" fill="rgba(245,158,11,0.14)" stroke="rgba(245,158,11,0.45)"/>`,
        `<text x="${cx}" y="${y + 4}" text-anchor="middle" font-size="12" fill="${textFill}">${escapeXml(ev.text)}</text>`,
      )
      return
    }
    const x1 = xPos.get(ev.from)
    const x2 = xPos.get(ev.to)
    const dashed = ev.arrow.startsWith('--') ? ' stroke-dasharray="5,4"' : ''
    if (x1 === x2) {
      parts.push(
        `<path d="M ${x1} ${y - 6} H ${x1 + 36} V ${y + 12} H ${x1}" fill="none" stroke="${muted}" stroke-width="1.5"${dashed} marker-end="url(#${markerId})"/>`,
        `<text x="${x1 + 42}" y="${y + 6}" font-size="12" fill="${textFill}">${escapeXml(ev.text)}</text>`,
      )
    } else {
      parts.push(
        `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${muted}" stroke-width="1.5"${dashed} marker-end="url(#${markerId})"/>`,
        `<text x="${(x1 + x2) / 2}" y="${y - 7}" text-anchor="middle" font-size="12" fill="${textFill}">${escapeXml(ev.text)}</text>`,
      )
    }
  })

  parts.push('</svg>')
  return { ok: true, svg: parts.join('') }
}

function renderPieChart(lines) {
  let title = ''
  const slices = []

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('%%')) continue
    const titleMatch = /^title\s+(.+)$/i.exec(line)
    if (titleMatch) {
      title = titleMatch[1].trim()
      continue
    }
    const sliceMatch = /^"([^"]+)"\s*:\s*([0-9]+(?:\.[0-9]+)?)$/.exec(line)
    if (sliceMatch) {
      const value = Number(sliceMatch[2])
      if (Number.isFinite(value) && value > 0) {
        slices.push({ label: sliceMatch[1], value })
      }
    }
  }

  if (slices.length === 0) {
    return { ok: false, error: 'Pie chart contains no positive slices.' }
  }

  const total = slices.reduce((sum, s) => sum + s.value, 0)
  const r = 74
  const cx = 104
  const cy = title ? 112 : 96
  const legendX = 212
  const svgW = Math.max(380, legendX + Math.max(...slices.map(s => estimateTextWidth(s.label, 12.5))) + 96)
  const svgH = Math.max(title ? 212 : 192, (title ? 48 : 28) + slices.length * 24 + 20)
  const textFill = 'var(--dsw-alias-label-primary, #1f2329)'
  const muted = 'var(--dsw-alias-label-secondary, #646a73)'

  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" class="mn-mermaid-svg" role="img">`,
  ]
  if (title) {
    parts.push(`<text x="${svgW / 2}" y="26" text-anchor="middle" font-size="14" font-weight="600" fill="${textFill}">${escapeXml(title)}</text>`)
  }

  let angle = -Math.PI / 2
  slices.forEach((s, idx) => {
    const color = PALETTE[idx % PALETTE.length]
    const frac = s.value / total
    const nextAngle = angle + frac * Math.PI * 2
    if (slices.length === 1) {
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`)
    } else {
      const x1 = cx + r * Math.cos(angle)
      const y1 = cy + r * Math.sin(angle)
      const x2 = cx + r * Math.cos(nextAngle)
      const y2 = cy + r * Math.sin(nextAngle)
      const largeArc = frac > 0.5 ? 1 : 0
      parts.push(`<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${color}" stroke="var(--dsw-alias-bg-base, #ffffff)" stroke-width="1.5"/>`)
    }
    angle = nextAngle

    const ly = (title ? 58 : 38) + idx * 24
    const pct = `${(frac * 100).toFixed(1)}%`
    parts.push(
      `<rect x="${legendX}" y="${ly - 10}" width="12" height="12" rx="3" fill="${color}"/>`,
      `<text x="${legendX + 19}" y="${ly}" font-size="12.5" fill="${textFill}">${escapeXml(s.label)}</text>`,
      `<text x="${svgW - 18}" y="${ly}" text-anchor="end" font-size="12" fill="${muted}">${escapeXml(pct)}</text>`,
    )
  })

  parts.push('</svg>')
  return { ok: true, svg: parts.join('') }
}

/**
 * Render a Mermaid diagram source string to a safe SVG string without `eval`.
 *
 * @param {unknown} source
 * @returns {{ ok: true, svg: string } | { ok: false, error: string }}
 */
export function renderMermaidSvg(source) {
  const text = typeof source === 'string' ? source.replace(/\r\n?/g, '\n').trim() : ''
  if (!text) {
    return { ok: false, error: 'Empty mermaid diagram.' }
  }

  const lines = text.split('\n').filter(l => !/^\s*%%/.test(l))
  if (lines.length === 0) {
    return { ok: false, error: 'Empty mermaid diagram.' }
  }

  const first = lines[0].trim()
  const flow = /^(?:flowchart|graph)\s+(TD|TB|BT|LR|RL)\b/i.exec(first)
  const asRes = (r) => /** @type {{ ok: true, svg: string } | { ok: false, error: string }} */ (r)
  if (flow) return asRes(renderFlowchart(lines.slice(1), flow[1].toUpperCase()))
  if (/^(?:flowchart|graph)\b/i.test(first)) return asRes(renderFlowchart(lines.slice(1), 'TD'))
  if (/^sequenceDiagram\b/i.test(first)) return asRes(renderSequenceDiagram(lines.slice(1)))
  if (/^stateDiagram(?:-v2)?\b/i.test(first)) return asRes(renderStateDiagram(lines.slice(1)))
  if (/^classDiagram\b/i.test(first)) return asRes(renderClassDiagram(lines.slice(1)))
  if (/^erDiagram\b/i.test(first)) return asRes(renderErDiagram(lines.slice(1)))
  if (/^gantt\b/i.test(first)) return asRes(renderGantt(lines.slice(1)))
  if (/^mindmap\b/i.test(first)) return asRes(renderMindmap(lines.slice(1)))
  if (/^pie\b/i.test(first)) {
    const rest = first.slice(3).trim()
    return asRes(renderPieChart(rest ? [rest, ...lines.slice(1)] : lines.slice(1)))
  }

  return { ok: false, error: `Unsupported diagram type: ${first.split(/\s+/)[0]}` }
}
