/**
 * `Cmd/Ctrl+K` Quick Switcher modal searching across all spaces with safe
 * highlighted segments (zero `dangerouslySetInnerHTML`).
 */
import { useEffect, useRef, useState } from 'react'

import { notionApi } from '../api'
import type { HighlightSegment, QuickSwitcherProps, SearchResultItem } from '../types'

function HighlightedText(props: { segments: HighlightSegment[]; fallback: string }): JSX.Element {
  if (!props.segments || props.segments.length === 0) {
    return <>{props.fallback}</>
  }
  return (
    <>
      {props.segments.map((seg, i) => (
        seg.match ? <mark key={i}>{seg.text}</mark> : <span key={i}>{seg.text}</span>
      ))}
    </>
  )
}

export function QuickSwitcher(props: QuickSwitcherProps): JSX.Element {
  const { t, onClose, onSelect } = props
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<SearchResultItem[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setLoading(true)
      notionApi.search(query, { limit: 20 }, controller.signal)
        .then((results) => {
          setItems(results)
          setActiveIndex(0)
        })
        .catch(() => {
          // Ignore aborted / transient failures while typing.
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false)
        })
    }, query ? 120 : 0)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex(i => (items.length === 0 ? 0 : (i + 1) % items.length))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex(i => (items.length === 0 ? 0 : (i - 1 + items.length) % items.length))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const target = items[activeIndex]
      if (target) onSelect(target.id)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  return (
    <div className="mn-modal-backdrop" onClick={onClose}>
      <div className="mn-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
        <input
          ref={inputRef}
          className="mn-switcher-input"
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('search.placeholder')}
        />
        <div className="mn-switcher-list">
          <div className="mn-menu-label">
            {query.trim() ? t('search.results') : t('search.recent')}
          </div>
          {loading && items.length === 0 && (
            <div className="mn-tree-empty">{t('common.loading')}</div>
          )}
          {!loading && items.length === 0 && (
            <div className="mn-tree-empty">{t('search.empty')}</div>
          )}
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`mn-switcher-item${idx === activeIndex ? ' active' : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => onSelect(item.id)}
            >
              <div className="mn-switcher-item-top">
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <span style={{ marginRight: 6 }}>{item.icon || '📄'}</span>
                  <HighlightedText
                    segments={item.titleSegments}
                    fallback={item.title || t('page.untitled')}
                  />
                </span>
                <span className="mn-switcher-space">
                  {item.spaceIcon} {item.spaceName}
                </span>
              </div>
              {item.snippet && (
                <div className="mn-switcher-snippet">
                  <HighlightedText segments={item.snippetSegments} fallback={item.snippet} />
                </div>
              )}
            </button>
          ))}
        </div>
        <div className="mn-switcher-foot">{t('search.hint')}</div>
      </div>
    </div>
  )
}
