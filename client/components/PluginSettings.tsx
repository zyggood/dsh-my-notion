/**
 * Plugin settings panel rendered inside DSH's Plugins configuration page
 * (`plugins.bundle.config`, `view === 'page'`). Bundled ONLY inside
 * `lib/editor-chunk.js` so `lib/client.js` stays well under 40 KB.
 */
import { useEffect, useState } from 'react'

import type { SidebarMode, SidebarModeStore, TFn } from '../types'

interface PluginSettingsProps {
  t: TFn
  sidebarMode: SidebarModeStore
}

export function PluginSettings({ t, sidebarMode }: PluginSettingsProps): JSX.Element {
  const [mode, setMode] = useState<SidebarMode>(() => sidebarMode.get())

  useEffect(() => sidebarMode.subscribe(() => setMode(sidebarMode.get())), [sidebarMode])

  const options: Array<{ value: SidebarMode; title: string; desc: string }> = [
    {
      value: 'keep',
      title: t('settings.sidebarMode.keepTitle'),
      desc: t('settings.sidebarMode.keepDesc'),
    },
    {
      value: 'replace',
      title: t('settings.sidebarMode.replaceTitle'),
      desc: t('settings.sidebarMode.replaceDesc'),
    },
  ]

  return (
    <section className="mn-settings-card" aria-label={t('settings.sidebarMode.title')}>
      <div className="mn-settings-title">{t('settings.sidebarMode.title')}</div>
      <div className="mn-settings-desc">{t('settings.sidebarMode.desc')}</div>
      <div className="mn-settings-options" role="radiogroup" aria-label={t('settings.sidebarMode.title')}>
        {options.map((opt) => {
          const active = mode === opt.value
          return (
            <label
              key={opt.value}
              className={`mn-settings-opt${active ? ' active' : ''}`}
            >
              <input
                type="radio"
                name="mn-sidebar-mode"
                value={opt.value}
                checked={active}
                onChange={() => sidebarMode.set(opt.value)}
              />
              <span className="mn-settings-opt-body">
                <span className="mn-settings-opt-title">{opt.title}</span>
                <span className="mn-settings-opt-desc">{opt.desc}</span>
              </span>
            </label>
          )
        })}
      </div>
    </section>
  )
}
