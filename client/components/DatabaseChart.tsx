/**
 * Zero-dependency SVG database Chart view (Bar / Line / Donut) with click-to-drill-down.
 */
import { useMemo, useState } from 'react'

import type {
  ChartAgg,
  ChartConfig,
  ChartType,
  DatabaseRow,
  DatabaseSchema,
  DatabaseViewConfig,
} from '../db-types'
import type { TFn } from '../types'

const CHART_PALETTE = [
  '#4f46e5',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
]

interface DatabaseChartProps {
  schema: DatabaseSchema
  rows: DatabaseRow[]
  config: DatabaseViewConfig
  t: TFn
  onUpdateConfig: (patch: Partial<DatabaseViewConfig>) => void
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
}

interface Bucket {
  key: string
  label: string
  value: number
  rows: DatabaseRow[]
  color: string
}

function formatGroupLabel(raw: unknown, prop: DatabaseSchema['properties'][number] | undefined, t: TFn): { key: string; label: string } {
  if (raw === null || raw === undefined || raw === '' || (Array.isArray(raw) && raw.length === 0)) {
    return { key: '__empty__', label: t('chart.empty') }
  }
  if (prop && (prop.type === 'select' || prop.type === 'status') && Array.isArray(prop.options)) {
    const opt = prop.options.find(o => o.id === raw)
    return { key: String(raw), label: opt?.label || String(raw) }
  }
  if (typeof raw === 'boolean') {
    return { key: raw ? 'true' : 'false', label: raw ? '✓' : '—' }
  }
  if (typeof raw === 'object' && raw !== null && 'start' in raw) {
    const s = String((raw as { start?: unknown }).start ?? '').slice(0, 10)
    return { key: s || '__empty__', label: s || t('chart.empty') }
  }
  return { key: String(raw), label: String(raw) }
}

export function DatabaseChart({
  schema,
  rows,
  config,
  t,
  onUpdateConfig,
  onOpenRow,
}: DatabaseChartProps): JSX.Element {
  const [selectedKey, setSelectedKey] = useState<string | null>(null)

  const chart: ChartConfig = config.chartConfig ?? {
    chartType: 'bar',
    xPropertyId: schema.properties.find(p => p.type === 'status' || p.type === 'select')?.id ?? schema.properties[0]?.id ?? null,
    yAggregation: 'count',
    yPropertyId: null,
  }

  const groupableProps = useMemo(
    () => schema.properties.filter(p => p.type !== 'files' && p.type !== 'url'),
    [schema.properties],
  )
  const numericProps = useMemo(
    () => schema.properties.filter(p => p.type === 'number' || p.type === 'formula' || p.type === 'rollup'),
    [schema.properties],
  )

  const xProp = schema.properties.find(p => p.id === chart.xPropertyId) ?? groupableProps[0]
  const yProp = chart.yPropertyId ? schema.properties.find(p => p.id === chart.yPropertyId) : numericProps[0]

  const buckets = useMemo<Bucket[]>(() => {
    const map = new Map<string, { label: string; rows: DatabaseRow[]; nums: number[] }>()
    for (const row of rows) {
      const rawX = xProp ? (xProp.type === 'title' ? row.title : row.properties[xProp.id]) : row.title
      const values = xProp?.type === 'multi_select' && Array.isArray(rawX) && rawX.length > 0
        ? rawX.map(item => {
            const opt = xProp.options?.find(o => o.id === item)
            return { key: String(item), label: opt?.label || String(item) }
          })
        : [formatGroupLabel(rawX, xProp, t)]
      for (const { key, label } of values) {
        let entry = map.get(key)
        if (!entry) {
          entry = { label, rows: [], nums: [] }
          map.set(key, entry)
        }
        entry.rows.push(row)
        if (yProp) {
          const n = Number(row.properties[yProp.id])
          if (Number.isFinite(n)) entry.nums.push(n)
        }
      }
    }
    return [...map.entries()].map(([key, entry], i) => {
      let value = entry.rows.length
      if (chart.yAggregation === 'sum') {
        value = entry.nums.reduce((acc, n) => acc + n, 0)
      } else if (chart.yAggregation === 'avg') {
        value = entry.nums.length > 0 ? entry.nums.reduce((acc, n) => acc + n, 0) / entry.nums.length : 0
      }
      return {
        key,
        label: entry.label,
        value: Math.round(value * 100) / 100,
        rows: entry.rows,
        color: CHART_PALETTE[i % CHART_PALETTE.length],
      }
    })
  }, [rows, xProp, yProp, chart.yAggregation, t])

  const maxVal = Math.max(1, ...buckets.map(b => b.value))
  const totalVal = Math.max(1e-9, buckets.reduce((acc, b) => acc + Math.max(0, b.value), 0))
  const selectedBucket = selectedKey ? buckets.find(b => b.key === selectedKey) ?? null : null

  const updateChart = (patch: Partial<ChartConfig>) => {
    setSelectedKey(null)
    onUpdateConfig({ chartConfig: { ...chart, ...patch } })
  }

  return (
    <div className="mn-db-chart">
      <div className="mn-db-chart-controls">
        <div className="mn-db-chart-seg">
          {(['bar', 'line', 'donut'] as ChartType[]).map(type => (
            <button
              key={type}
              type="button"
              className={`mn-db-chart-seg-btn${chart.chartType === type ? ' active' : ''}`}
              onClick={() => updateChart({ chartType: type })}
            >
              {t(`chart.type.${type}`)}
            </button>
          ))}
        </div>
        <label className="mn-db-chart-field">
          <span>{t('chart.groupBy')}</span>
          <select
            value={xProp?.id ?? ''}
            onChange={e => updateChart({ xPropertyId: e.target.value || null })}
          >
            {groupableProps.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className="mn-db-chart-field">
          <span>{t('chart.metric')}</span>
          <select
            value={chart.yAggregation}
            onChange={e => updateChart({ yAggregation: e.target.value as ChartAgg })}
          >
            <option value="count">{t('chart.agg.count')}</option>
            <option value="sum" disabled={numericProps.length === 0}>{t('chart.agg.sum')}</option>
            <option value="avg" disabled={numericProps.length === 0}>{t('chart.agg.avg')}</option>
          </select>
        </label>
        {chart.yAggregation !== 'count' && numericProps.length > 0 && (
          <label className="mn-db-chart-field">
            <span>{t('chart.field')}</span>
            <select
              value={yProp?.id ?? ''}
              onChange={e => updateChart({ yPropertyId: e.target.value || null })}
            >
              {numericProps.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      {buckets.length === 0 ? (
        <div className="mn-db-chart-empty">{t('db.empty')}</div>
      ) : chart.chartType === 'bar' ? (
        <svg viewBox={`0 0 ${Math.max(420, buckets.length * 76 + 60)} 260`} className="mn-db-chart-svg">
          <line x1="40" y1="210" x2={Math.max(400, buckets.length * 76 + 40)} y2="210" stroke="var(--dsw-alias-line-l1, rgba(128,128,128,0.3))" />
          {buckets.map((b, idx) => {
            const barW = 42
            const x = 60 + idx * 76
            const h = Math.max(2, (Math.max(0, b.value) / maxVal) * 170)
            const y = 210 - h
            const active = selectedKey === b.key
            return (
              <g
                key={b.key}
                style={{ cursor: 'pointer', opacity: selectedKey && !active ? 0.45 : 1 }}
                onClick={() => setSelectedKey(active ? null : b.key)}
              >
                <rect x={x} y={y} width={barW} height={h} rx="6" fill={b.color} />
                <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11" fill="currentColor">{b.value}</text>
                <text x={x + barW / 2} y="232" textAnchor="middle" fontSize="11" fill="currentColor">
                  {b.label.length > 9 ? `${b.label.slice(0, 8)}…` : b.label}
                </text>
              </g>
            )
          })}
        </svg>
      ) : chart.chartType === 'line' ? (
        <svg viewBox={`0 0 ${Math.max(420, buckets.length * 80 + 60)} 260`} className="mn-db-chart-svg">
          <line x1="40" y1="210" x2={Math.max(400, buckets.length * 80 + 40)} y2="210" stroke="var(--dsw-alias-line-l1, rgba(128,128,128,0.3))" />
          <polyline
            fill="none"
            stroke="#4f46e5"
            strokeWidth="2.5"
            points={buckets.map((b, idx) => {
              const x = 60 + idx * 80
              const y = 210 - (Math.max(0, b.value) / maxVal) * 170
              return `${x},${y}`
            }).join(' ')}
          />
          {buckets.map((b, idx) => {
            const x = 60 + idx * 80
            const y = 210 - (Math.max(0, b.value) / maxVal) * 170
            const active = selectedKey === b.key
            return (
              <g
                key={b.key}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedKey(active ? null : b.key)}
              >
                <circle cx={x} cy={y} r={active ? 7 : 5} fill={b.color} stroke="#fff" strokeWidth="1.5" />
                <text x={x} y={y - 10} textAnchor="middle" fontSize="11" fill="currentColor">{b.value}</text>
                <text x={x} y="232" textAnchor="middle" fontSize="11" fill="currentColor">
                  {b.label.length > 9 ? `${b.label.slice(0, 8)}…` : b.label}
                </text>
              </g>
            )
          })}
        </svg>
      ) : (
        <div className="mn-db-chart-donut-wrap">
          <svg viewBox="0 0 220 220" width="220" height="220" className="mn-db-chart-donut">
            {(() => {
              let acc = 0
              const r = 74
              const circ = 2 * Math.PI * r
              return buckets.map(b => {
                const frac = Math.max(0, b.value) / totalVal
                const dash = frac * circ
                const offset = -acc * circ
                acc += frac
                const active = selectedKey === b.key
                return (
                  <circle
                    key={b.key}
                    cx="110"
                    cy="110"
                    r={r}
                    fill="none"
                    stroke={b.color}
                    strokeWidth={active ? 32 : 26}
                    strokeDasharray={`${dash} ${circ}`}
                    strokeDashoffset={offset}
                    transform="rotate(-90 110 110)"
                    style={{ cursor: 'pointer', opacity: selectedKey && !active ? 0.45 : 1 }}
                    onClick={() => setSelectedKey(active ? null : b.key)}
                  />
                )
              })
            })()}
            <text x="110" y="106" textAnchor="middle" fontSize="20" fontWeight="700" fill="currentColor">
              {Math.round(totalVal * 100) / 100}
            </text>
            <text x="110" y="124" textAnchor="middle" fontSize="11" fill="currentColor" opacity="0.6">
              {t('chart.total')}
            </text>
          </svg>
          <div className="mn-db-chart-legend">
            {buckets.map(b => (
              <button
                key={b.key}
                type="button"
                className={`mn-db-chart-legend-item${selectedKey === b.key ? ' active' : ''}`}
                onClick={() => setSelectedKey(selectedKey === b.key ? null : b.key)}
              >
                <span className="mn-db-chart-dot" style={{ background: b.color }} />
                <span>{b.label}</span>
                <strong>{b.value}</strong>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedBucket && (
        <div className="mn-db-chart-drill">
          <div className="mn-db-chart-drill-head">
            <span>{selectedBucket.label} ({selectedBucket.rows.length})</span>
            <button type="button" className="mn-btn" onClick={() => setSelectedKey(null)}>{t('common.close')}</button>
          </div>
          <div className="mn-db-chart-drill-list">
            {selectedBucket.rows.map(row => (
              <button
                key={row.pageId}
                type="button"
                className="mn-db-chart-drill-row"
                onClick={() => onOpenRow(row.pageId, 'peek')}
              >
                <span>{row.icon || '📄'}</span>
                <span>{row.title || t('page.untitled')}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
