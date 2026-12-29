/**
 * Floating inline AI assistant panel for `/ai` slash command and
 * Selection Bubble AI actions (bundled ONLY inside `lib/editor-chunk.js`).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Editor } from '@tiptap/core'

import { markdownToDoc } from '../../shared/markdown-doc.js'
import {
  decodeModelKey,
  encodeModelKey,
  getCachedAiStatus,
  notionApi,
  type AiStatusResult,
  type AiStreamAction,
} from '../api'
import type { TFn } from '../types'

export interface AiInlinePanelProps {
  t: TFn
  mode: 'slash' | 'selection'
  editor: Editor
  anchor: { left: number; top: number }
  selectionRange?: { from: number; to: number } | null
  selectedText?: string
  pageContext: string
  onClose: () => void
  onApplied: () => void
  onToast: (message: string) => void
}

const AI_PANEL_MODEL_KEY = 'dsh-my-notion.ai-panel-model'
let memoryPanelModelKey = ''

function readSavedPanelModelKey(): string {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(AI_PANEL_MODEL_KEY) || memoryPanelModelKey
    }
  } catch {
    // Ignore storage unavailability.
  }
  return memoryPanelModelKey
}

function writeSavedPanelModelKey(key: string): void {
  memoryPanelModelKey = key
  try {
    if (typeof localStorage !== 'undefined') {
      if (key) localStorage.setItem(AI_PANEL_MODEL_KEY, key)
      else localStorage.removeItem(AI_PANEL_MODEL_KEY)
    }
  } catch {
    // Ignore storage unavailability.
  }
}

const SLASH_PRESETS: Array<{ action: AiStreamAction; icon: string; labelKey: string }> = [
  { action: 'continue', icon: '✍️', labelKey: 'ai.preset.continue' },
  { action: 'summarize', icon: '📝', labelKey: 'ai.preset.summarizePage' },
  { action: 'action_items', icon: '☑️', labelKey: 'ai.preset.actionItems' },
  { action: 'outline', icon: '🗂️', labelKey: 'ai.preset.outline' },
]

const SELECTION_PRESETS: Array<{ action: AiStreamAction; icon: string; labelKey: string }> = [
  { action: 'improve', icon: '✨', labelKey: 'ai.preset.improve' },
  { action: 'shorter', icon: '↓', labelKey: 'ai.preset.shorter' },
  { action: 'longer', icon: '↑', labelKey: 'ai.preset.longer' },
  { action: 'summarize', icon: '📝', labelKey: 'ai.preset.summarize' },
  { action: 'translate', icon: '⇄', labelKey: 'ai.preset.translate' },
]

function insertMarkdownContent(
  editor: Editor,
  markdown: string,
  opts: { mode: 'replace' | 'insert'; range?: { from: number; to: number } | null },
): void {
  const doc = markdownToDoc(markdown)
  const blocks = Array.isArray(doc?.content) ? doc.content : []
  if (blocks.length === 0) return

  let chain = editor.chain().focus()
  if (opts.mode === 'replace' && opts.range) {
    chain = chain.setTextSelection(opts.range).deleteSelection()
    if (blocks.length === 1 && blocks[0].type === 'paragraph' && Array.isArray(blocks[0].content)) {
      chain.insertContent(blocks[0].content).run()
      return
    }
    chain.insertContent(blocks).run()
    return
  }

  if (opts.range) {
    const endPos = Math.min(opts.range.to, editor.state.doc.content.size)
    chain = chain.setTextSelection(endPos)
    const { $from } = editor.state.selection
    const afterPos = Math.min($from.after(Math.min(1, $from.depth)), editor.state.doc.content.size)
    chain.setTextSelection(afterPos).insertContent(blocks).run()
    return
  }

  chain.insertContent(blocks).run()
}

export function AiInlinePanel(props: AiInlinePanelProps): JSX.Element | null {
  const {
    t,
    mode,
    editor,
    anchor,
    selectionRange = null,
    selectedText = '',
    pageContext,
    onClose,
    onApplied,
    onToast,
  } = props

  const [status, setStatus] = useState<AiStatusResult | null>(null)
  const [statusLoading, setStatusLoading] = useState(true)
  const [selectedModelKey, setSelectedModelKey] = useState<string>(() => readSavedPanelModelKey())
  const [prompt, setPrompt] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [output, setOutput] = useState('')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [lastRun, setLastRun] = useState<{ action: AiStreamAction; prompt: string } | null>(null)

  const abortRef = useRef<AbortController | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  const presets = mode === 'selection' ? SELECTION_PRESETS : SLASH_PRESETS

  useEffect(() => {
    let alive = true
    const ac = new AbortController()
    setStatusLoading(true)
    getCachedAiStatus(ac.signal)
      .then((res) => {
        if (!alive) return
        setStatus(res)
      })
      .catch(() => {
        if (!alive) return
        setStatus({ available: false, defaultModel: null, models: [], reason: 'unreachable' })
      })
      .finally(() => {
        if (alive) setStatusLoading(false)
      })
    return () => {
      alive = false
      ac.abort()
    }
  }, [])

  const distinctProviderCount = useMemo(
    () => new Set((status?.models ?? []).map(m => m.provider)).size,
    [status?.models],
  )

  const effectiveSelectedKey = useMemo(() => {
    if (!selectedModelKey) return ''
    if (!status || status.models.length === 0) return selectedModelKey
    return status.models.some(m => encodeModelKey({ provider: m.provider, model: m.id }) === selectedModelKey)
      ? selectedModelKey
      : ''
  }, [selectedModelKey, status])

  const selectedModel = useMemo(
    () => decodeModelKey(effectiveSelectedKey),
    [effectiveSelectedKey],
  )

  const handleModelChange = useCallback((nextKey: string) => {
    setSelectedModelKey(nextKey)
    writeSavedPanelModelKey(nextKey)
  }, [])

  useEffect(() => {
    const id = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => window.cancelAnimationFrame(id)
  }, [])

  useEffect(() => () => {
    abortRef.current?.abort()
  }, [])

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    setStreaming(false)
  }, [])

  const handleClose = useCallback(() => {
    stopStreaming()
    onClose()
  }, [stopStreaming, onClose])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        if (streaming) stopStreaming()
        else handleClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [streaming, stopStreaming, handleClose])

  const runAction = useCallback((action: AiStreamAction, customPrompt?: string) => {
    const trimmedPrompt = (customPrompt ?? prompt).trim()
    if (action === 'custom' && !trimmedPrompt) return
    stopStreaming()
    setErrorMsg(null)
    setOutput('')
    setStreaming(true)
    setLastRun({ action, prompt: trimmedPrompt })

    const ac = new AbortController()
    abortRef.current = ac

    void notionApi.streamAi(
      {
        action,
        prompt: trimmedPrompt || undefined,
        selection: mode === 'selection' ? selectedText : undefined,
        pageContext,
        model: selectedModel,
      },
      {
        signal: ac.signal,
        onDelta: (delta) => {
          setOutput(prev => prev + delta)
        },
        onDone: (payload) => {
          if (payload.text) setOutput(payload.text)
          setStreaming(false)
          abortRef.current = null
        },
        onError: (err) => {
          setErrorMsg(err.message || t('ai.errorGeneric'))
          setStreaming(false)
          abortRef.current = null
        },
      },
    )
  }, [mode, pageContext, prompt, selectedModel, selectedText, stopStreaming, t])

  const handleApplyReplace = () => {
    if (!output.trim()) return
    insertMarkdownContent(editor, output, { mode: 'replace', range: selectionRange })
    onApplied()
    onClose()
  }

  const handleApplyInsert = () => {
    if (!output.trim()) return
    insertMarkdownContent(editor, output, {
      mode: 'insert',
      range: mode === 'selection' ? selectionRange : null,
    })
    onApplied()
    onClose()
  }

  const handleCopy = async () => {
    if (!output.trim()) return
    try {
      await navigator.clipboard.writeText(output)
      onToast(t('ai.copied'))
    } catch {
      onToast(t('common.error'))
    }
  }

  const panelStyle = useMemo(() => {
    if (typeof window === 'undefined') return { left: anchor.left, top: anchor.top }
    const width = Math.min(480, window.innerWidth - 24)
    const left = Math.max(12, Math.min(anchor.left, window.innerWidth - width - 12))
    const maxTop = Math.max(12, window.innerHeight - 360)
    const top = Math.max(12, Math.min(anchor.top, maxTop))
    return { left, top, width }
  }, [anchor.left, anchor.top])

  if (typeof document === 'undefined') return null

  const unavailable = !statusLoading && status !== null && !status.available

  return createPortal(
    <div
      ref={panelRef}
      className="mn-ai-panel"
      style={panelStyle}
      onClick={e => e.stopPropagation()}
      onMouseDown={e => e.stopPropagation()}
    >
      <div className="mn-ai-head">
        <span className="mn-ai-title">
          <span className="mn-ai-spark" aria-hidden="true">✦</span>
          <span>{mode === 'selection' ? t('ai.titleSelection') : t('ai.titleSlash')}</span>
        </span>
        <div className="mn-ai-head-right">
          {status?.available && status.models.length > 0 ? (
            <select
              className="mn-ai-model-select"
              aria-label={t('ai.modelSelectAria')}
              title={selectedModel ? `${selectedModel.provider} / ${selectedModel.model}` : (status.defaultModel ? `${status.defaultModel.provider} / ${status.defaultModel.model}` : t('ai.modelFollowDefaultShort'))}
              value={effectiveSelectedKey}
              disabled={streaming}
              onChange={(e) => handleModelChange(e.target.value)}
            >
              <option value="">
                {status.defaultModel?.model
                  ? t('ai.modelFollowDefault', { model: status.defaultModel.model })
                  : t('ai.modelFollowDefaultShort')}
              </option>
              {status.models.map((m) => {
                const key = encodeModelKey({ provider: m.provider, model: m.id })
                const label = distinctProviderCount > 1 ? `${m.providerName} · ${m.name}` : m.name
                return (
                  <option key={key} value={key}>
                    {label}
                  </option>
                )
              })}
            </select>
          ) : status?.defaultModel ? (
            <span className="mn-ai-model-pill" title={`${status.defaultModel.provider} / ${status.defaultModel.model}`}>
              {status.defaultModel.model}
            </span>
          ) : null}
          <button
            type="button"
            className="mn-icon-btn sm"
            title={t('common.close')}
            aria-label={t('common.close')}
            onClick={handleClose}
          >
            ✕
          </button>
        </div>
      </div>

      {unavailable ? (
        <div className="mn-ai-unavailable">
          <strong>{t('ai.unavailableTitle')}</strong>
          <p>{t('ai.unavailableBody')}</p>
        </div>
      ) : (
        <>
          <div className="mn-ai-input-row">
            <input
              ref={inputRef}
              type="text"
              className="mn-ai-input"
              placeholder={mode === 'selection' ? t('ai.placeholderSelection') : t('ai.placeholderSlash')}
              value={prompt}
              disabled={streaming}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing && prompt.trim()) {
                  e.preventDefault()
                  runAction('custom', prompt)
                }
              }}
            />
            {streaming ? (
              <button type="button" className="mn-ai-btn" onClick={stopStreaming}>
                {t('ai.stop')}
              </button>
            ) : (
              <button
                type="button"
                className="mn-ai-btn primary"
                disabled={!prompt.trim() || statusLoading}
                onClick={() => runAction('custom', prompt)}
              >
                {t('ai.send')}
              </button>
            )}
          </div>

          <div className="mn-ai-chips">
            {presets.map(preset => (
              <button
                key={preset.action}
                type="button"
                className="mn-ai-chip"
                disabled={streaming || statusLoading}
                onClick={() => runAction(preset.action, '')}
              >
                <span aria-hidden="true">{preset.icon}</span>
                <span>{t(preset.labelKey)}</span>
              </button>
            ))}
          </div>

          {(streaming || output || errorMsg) && (
            <div className="mn-ai-output-wrap">
              {errorMsg ? (
                <div className="mn-ai-error">{errorMsg}</div>
              ) : (
                <div className="mn-ai-preview">
                  {output}
                  {streaming && <span className="mn-ai-cursor" aria-hidden="true" />}
                </div>
              )}

              {!streaming && (output || errorMsg) && (
                <div className="mn-ai-actions">
                  {output && mode === 'selection' && (
                    <button type="button" className="mn-ai-btn primary" onClick={handleApplyReplace}>
                      {t('ai.replaceSelection')}
                    </button>
                  )}
                  {output && (
                    <button
                      type="button"
                      className={`mn-ai-btn${mode === 'slash' ? ' primary' : ''}`}
                      onClick={handleApplyInsert}
                    >
                      {mode === 'selection' ? t('ai.insertBelow') : t('ai.insert')}
                    </button>
                  )}
                  {lastRun && (
                    <button
                      type="button"
                      className="mn-ai-btn"
                      onClick={() => runAction(lastRun.action, lastRun.prompt)}
                    >
                      {t('ai.regenerate')}
                    </button>
                  )}
                  {output && (
                    <button type="button" className="mn-ai-btn" onClick={() => void handleCopy()}>
                      {t('ai.copy')}
                    </button>
                  )}
                  <button type="button" className="mn-ai-btn ghost" onClick={handleClose}>
                    {t('ai.discard')}
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>,
    document.body,
  )
}
