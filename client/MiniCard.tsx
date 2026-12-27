/**
 * Compact summary card rendered inside the Plugins page (`plugins.bundle.config`).
 */
import { useEffect, useState, type ReactNode } from 'react'

import { BOOTSTRAP_URL } from './nav'
import type { TFn } from './types'

interface SummaryState {
  spaces: number
  pages: number
}

export function MiniCard(props: {
  t: TFn
  view?: 'summary' | 'page'
  open: () => void
  renderSettings?: () => ReactNode
}): JSX.Element {
  const { t, view = 'page', open, renderSettings } = props
  const [state, setState] = useState<'loading' | 'error' | SummaryState>('loading')

  useEffect(() => {
    const controller = new AbortController()
    fetch(BOOTSTRAP_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}',
      signal: controller.signal,
    })
      .then(res => res.json())
      .then((envelope) => {
        if (!envelope?.ok || !envelope.value) {
          setState('error')
          return
        }
        setState({
          spaces: Array.isArray(envelope.value.spaces) ? envelope.value.spaces.length : 0,
          pages: Array.isArray(envelope.value.pages) ? envelope.value.pages.length : 0,
        })
      })
      .catch((error) => {
        if ((error as Error)?.name !== 'AbortError') setState('error')
      })
    return () => controller.abort()
  }, [])

  return (
    <div className="mn-mini">
      {state === 'loading' && <span>{t('mini.loading')}</span>}
      {state === 'error' && <span>{t('mini.error')}</span>}
      {typeof state === 'object' && (
        <div className="mn-mini-stats">
          <span>{t('mini.spaces', { count: state.spaces })}</span>
          <span className="mn-mini-dot">·</span>
          <span>{t('mini.pages', { count: state.pages })}</span>
        </div>
      )}
      {view === 'page' && typeof state === 'object' && state.pages === 0 && (
        <span>{t('mini.empty')}</span>
      )}
      <div className="mn-mini-actions">
        <button type="button" className="mn-shell-btn primary" onClick={open}>
          {t('mini.open')}
        </button>
      </div>
      {view === 'page' && renderSettings?.()}
    </div>
  )
}
