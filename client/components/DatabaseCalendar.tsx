/**
 * Standalone Calendar view for Notion-style databases.
 *
 * A month grid keyed by a date property, with chips, quick-create and HTML5
 * drag-and-drop rescheduling. This component only depends on the frozen local
 * database contracts, so it can be embedded by any host.
 */
import { useMemo, useState } from 'react'

import type {
  DatabaseRow,
  DatabaseSchema,
  DatabaseViewSpec,
  PropertyDefinition,
} from '../db-types'
import type { TFn } from '../types'

export interface DatabaseCalendarProps {
  database: DatabaseSchema
  view: DatabaseViewSpec
  rows: DatabaseRow[]
  t: TFn
  onOpenRow: (pageId: string) => void
  onCreateRow: (initialProps: Record<string, unknown>) => void
  onUpdateRowProps: (pageId: string, props: Record<string, unknown>) => void
  onUpdateViewConfig?: (patch: Partial<DatabaseViewSpec['config']>) => void
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/**
 * Format a local calendar date as YYYY-MM-DD.
 * @param {Date} date
 * @returns {string}
 */
function dateKey(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Read date-like row values defensively: strings, timestamps and { start } objects.
 * @param {unknown} raw
 * @returns {string | null}
 */
function dateKeyFromValue(raw: unknown): string | null {
  if (raw === null || raw === undefined) return null
  if (Array.isArray(raw)) return dateKeyFromValue(raw[0])
  if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? null : dateKey(raw)

  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) return null
    const parsed = new Date(raw)
    return Number.isNaN(parsed.getTime()) ? null : dateKey(parsed)
  }

  if (typeof raw === 'object' && 'start' in raw) {
    return dateKeyFromValue(raw.start)
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (!trimmed) return null
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})/.exec(trimmed)
    if (dateOnly) {
      const year = Number(dateOnly[1])
      const month = Number(dateOnly[2])
      const day = Number(dateOnly[3])
      if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      }
    }
    if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
      return dateKeyFromValue(Number(trimmed))
    }
    const parsed = new Date(trimmed)
    return Number.isNaN(parsed.getTime()) ? null : dateKey(parsed)
  }

  return null
}

/**
 * Return a Sunday-first, 5-or-6-week grid for a month.
 * @param {Date} monthDate
 * @returns {{ key: string, date: Date, inMonth: boolean }[]}
 */
function buildMonthGrid(monthDate: Date) {
  const year = monthDate.getFullYear()
  const month = monthDate.getMonth()
  const first = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const leading = first.getDay()
  const needed = Math.ceil((leading + daysInMonth) / 7) * 7
  const cellCount = Math.max(35, Math.min(42, needed))
  const start = new Date(year, month, 1 - leading)

  const cells: { key: string, date: Date, inMonth: boolean }[] = []
  for (let index = 0; index < cellCount; index += 1) {
    const current = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index)
    cells.push({
      key: dateKey(current),
      date: current,
      inMonth: current.getFullYear() === year && current.getMonth() === month,
    })
  }
  return cells
}

/**
 * Calendar database view.
 */
export function DatabaseCalendar({
  database,
  view,
  rows,
  t,
  onOpenRow,
  onCreateRow,
  onUpdateRowProps,
  onUpdateViewConfig,
}: DatabaseCalendarProps): JSX.Element {
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [localDatePropertyId, setLocalDatePropertyId] = useState<string | null>(null)
  const [draggingPageId, setDraggingPageId] = useState<string | null>(null)
  const [dragOverDate, setDragOverDate] = useState<string | null>(null)

  const dateProperties = useMemo<PropertyDefinition[]>(
    () => [...database.properties]
      .filter(property => property.type === 'date')
      .sort((a, b) => a.sortOrder - b.sortOrder),
    [database.properties],
  )

  const configuredDatePropertyId = (view.config as unknown as Record<string, unknown>).datePropertyId
  const configuredDateProperty = typeof configuredDatePropertyId === 'string'
    ? dateProperties.find(property => property.id === configuredDatePropertyId) ?? null
    : null
  const localDateProperty = localDatePropertyId
    ? dateProperties.find(property => property.id === localDatePropertyId) ?? null
    : null
  const activeDateProperty = configuredDateProperty ?? localDateProperty ?? dateProperties[0] ?? null
  const activeDatePropertyId = activeDateProperty?.id ?? null

  const monthGrid = useMemo(() => buildMonthGrid(visibleMonth), [visibleMonth])
  const todayKey = dateKey(new Date())

  const eventsByDate = useMemo(() => {
    const grouped = new Map<string, DatabaseRow[]>()
    if (!activeDatePropertyId) return grouped
    for (const row of rows) {
      const key = dateKeyFromValue(row.properties?.[activeDatePropertyId])
      if (!key) continue
      const list = grouped.get(key)
      if (list) list.push(row)
      else grouped.set(key, [row])
    }
    return grouped
  }, [activeDatePropertyId, rows])

  const monthLabel = useMemo(
    () => new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(visibleMonth),
    [visibleMonth],
  )

  const untitled = t('page.untitled') || 'Untitled'

  const shiftMonth = (delta: number) => {
    setVisibleMonth(previous => new Date(previous.getFullYear(), previous.getMonth() + delta, 1))
  }

  const goToday = () => {
    const now = new Date()
    setVisibleMonth(new Date(now.getFullYear(), now.getMonth(), 1))
  }

  const selectDateProperty = (propertyId: string) => {
    setLocalDatePropertyId(propertyId)
    if (onUpdateViewConfig) {
      const patch: Partial<DatabaseViewSpec['config']> = {}
      ;(patch as Record<string, unknown>).datePropertyId = propertyId
      onUpdateViewConfig(patch)
    }
  }

  const addOnDay = (key: string) => {
    if (!activeDatePropertyId) return
    onCreateRow({ [activeDatePropertyId]: key })
  }

  const startDrag = (event: React.DragEvent<HTMLElement>, row: DatabaseRow) => {
    setDraggingPageId(row.pageId)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', row.pageId)
  }

  const finishDrag = () => {
    setDraggingPageId(null)
    setDragOverDate(null)
  }

  const dropOnDay = (event: React.DragEvent<HTMLElement>, key: string) => {
    event.preventDefault()
    const pageId = event.dataTransfer.getData('text/plain') || draggingPageId
    finishDrag()
    if (!pageId || !activeDatePropertyId) return
    onUpdateRowProps(pageId, { [activeDatePropertyId]: key })
  }

  if (!activeDateProperty) {
    return (
      <div className="mn-cal-root mn-cal-empty">
        {t('db.calendar.noDateProperty') || 'Add a date property to use Calendar view.'}
      </div>
    )
  }

  return (
    <div className="mn-cal-root">
      <style>{`
        .mn-cal-root { display: flex; flex-direction: column; gap: 10px; min-width: 0; color: inherit; }
        .mn-cal-header { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 6px 2px; }
        .mn-cal-nav { display: inline-flex; align-items: center; gap: 6px; }
        .mn-cal-nav button, .mn-cal-date-property { border: 1px solid color-mix(in srgb, currentColor 18%, transparent); background: transparent; color: inherit; border-radius: 7px; padding: 5px 9px; font: inherit; cursor: pointer; }
        .mn-cal-nav button:hover { background: color-mix(in srgb, currentColor 7%, transparent); }
        .mn-cal-title { font-weight: 650; font-size: 15px; min-width: 150px; }
        .mn-cal-date-property { margin-left: auto; max-width: 220px; }
        .mn-cal-weekdays, .mn-cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
        .mn-cal-weekdays { border: 1px solid color-mix(in srgb, currentColor 14%, transparent); border-bottom: 0; border-radius: 9px 9px 0 0; overflow: hidden; }
        .mn-cal-weekday { padding: 7px 8px; font-size: 11px; font-weight: 650; opacity: .58; text-align: center; text-transform: uppercase; letter-spacing: .04em; }
        .mn-cal-grid { border: 1px solid color-mix(in srgb, currentColor 14%, transparent); border-radius: 0 0 9px 9px; overflow: hidden; }
        .mn-cal-cell { min-height: 108px; padding: 6px; border-right: 1px solid color-mix(in srgb, currentColor 12%, transparent); border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent); background: transparent; min-width: 0; transition: background .12s ease, box-shadow .12s ease; }
        .mn-cal-cell:nth-child(7n) { border-right: 0; }
        .mn-cal-cell:nth-last-child(-n + 7) { border-bottom: 0; }
        .mn-cal-cell-outside { opacity: .4; }
        .mn-cal-cell-today { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, currentColor 45%, transparent); }
        .mn-cal-cell-dragover { background: color-mix(in srgb, currentColor 10%, transparent); box-shadow: inset 0 0 0 2px color-mix(in srgb, currentColor 34%, transparent); }
        .mn-cal-cell-head { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin-bottom: 4px; }
        .mn-cal-day-num { display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 22px; padding: 0 4px; border-radius: 999px; font-size: 12px; font-weight: 600; }
        .mn-cal-cell-today .mn-cal-day-num { background: currentColor; color: Canvas; }
        .mn-cal-add-btn { width: 22px; height: 22px; border: 0; border-radius: 6px; background: transparent; color: inherit; cursor: pointer; opacity: 0; font-size: 16px; line-height: 1; }
        .mn-cal-cell:hover .mn-cal-add-btn, .mn-cal-add-btn:focus-visible { opacity: .72; }
        .mn-cal-add-btn:hover { background: color-mix(in srgb, currentColor 10%, transparent); opacity: 1; }
        .mn-cal-events { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .mn-cal-chip { display: flex; align-items: center; gap: 4px; width: 100%; min-width: 0; border: 0; border-radius: 5px; padding: 3px 6px; background: color-mix(in srgb, currentColor 7%, transparent); color: inherit; text-align: left; font: inherit; font-size: 12px; cursor: pointer; }
        .mn-cal-chip:hover { background: color-mix(in srgb, currentColor 13%, transparent); }
        .mn-cal-chip:active { cursor: grabbing; }
        .mn-cal-chip-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .mn-cal-empty { padding: 24px; border: 1px dashed color-mix(in srgb, currentColor 22%, transparent); border-radius: 9px; text-align: center; opacity: .72; }
        @media (max-width: 720px) { .mn-cal-cell { min-height: 84px; padding: 4px; } .mn-cal-title { min-width: 0; } }
      `}</style>

      <div className="mn-cal-header">
        <div className="mn-cal-nav">
          <button type="button" onClick={() => shiftMonth(-1)} aria-label={t('db.calendar.previousMonth') || 'Previous month'}>
            ‹
          </button>
          <button type="button" onClick={goToday}>
            {t('db.calendar.today') || 'Today'}
          </button>
          <button type="button" onClick={() => shiftMonth(1)} aria-label={t('db.calendar.nextMonth') || 'Next month'}>
            ›
          </button>
        </div>
        <div className="mn-cal-title">{monthLabel}</div>
        <select
          className="mn-cal-date-property"
          value={activeDatePropertyId}
          onChange={event => selectDateProperty(event.target.value)}
          aria-label={t('db.calendar.dateProperty') || 'Date property'}
        >
          {dateProperties.map(property => (
            <option key={property.id} value={property.id}>{property.name}</option>
          ))}
        </select>
      </div>

      <div className="mn-cal-weekdays" role="row">
        {WEEKDAYS.map(weekday => (
          <div key={weekday} className="mn-cal-weekday" role="columnheader">{weekday}</div>
        ))}
      </div>

      <div className="mn-cal-grid" role="grid">
        {monthGrid.map(cell => {
          const cellEvents = eventsByDate.get(cell.key) ?? []
          const className = [
            'mn-cal-cell',
            cell.inMonth ? '' : 'mn-cal-cell-outside',
            cell.key === todayKey ? 'mn-cal-cell-today' : '',
            cell.key === dragOverDate ? 'mn-cal-cell-dragover' : '',
          ].filter(Boolean).join(' ')

          return (
            <div
              key={cell.key}
              className={className}
              role="gridcell"
              onDragOver={event => {
                event.preventDefault()
                event.dataTransfer.dropEffect = 'move'
                if (dragOverDate !== cell.key) setDragOverDate(cell.key)
              }}
              onDragLeave={() => {
                setDragOverDate(current => (current === cell.key ? null : current))
              }}
              onDrop={event => dropOnDay(event, cell.key)}
            >
              <div className="mn-cal-cell-head">
                <span className="mn-cal-day-num">{cell.date.getDate()}</span>
                <button
                  type="button"
                  className="mn-cal-add-btn"
                  onClick={event => {
                    event.stopPropagation()
                    addOnDay(cell.key)
                  }}
                  aria-label={t('db.calendar.addOnDay', { date: cell.key }) || `Add on ${cell.key}`}
                >
                  +
                </button>
              </div>

              <div className="mn-cal-events">
                {cellEvents.map(row => (
                  <button
                    key={row.pageId}
                    type="button"
                    className="mn-cal-chip"
                    draggable
                    onClick={event => {
                      event.stopPropagation()
                      onOpenRow(row.pageId)
                    }}
                    onDragStart={event => startDrag(event, row)}
                    onDragEnd={finishDrag}
                    title={row.title || untitled}
                  >
                    {row.icon && <span aria-hidden="true">{row.icon}</span>}
                    <span className="mn-cal-chip-title">{row.title || untitled}</span>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
