/**
 * Shared types and pure DOM/ProseMirror helpers for `NotionEditor`.
 */
import type { Editor } from '@tiptap/core'

export type SaveStatus = 'saved' | 'dirty' | 'saving' | 'error'

export interface TriggerMenuState {
  kind: 'slash' | 'pageLink'
  query: string
  range: { from: number; to: number }
  left: number
  top: number
}

export interface HoveredBlock {
  pos: number
  nodeSize: number
  top: number
  left: number
  el: HTMLElement
}

export interface BubbleState {
  left: number
  top: number
}

export interface RecentColorEntry {
  kind: 'text' | 'bg'
  value: string
}

const RECENT_COLORS_KEY = 'dsh-my-notion.recent-colors'
let recentColorsMemory: RecentColorEntry[] = []

export function readRecentColors(): RecentColorEntry[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(RECENT_COLORS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          return parsed
            .filter((e): e is RecentColorEntry => (
              Boolean(e) && (e.kind === 'text' || e.kind === 'bg') && typeof e.value === 'string' && e.value.length > 0
            ))
            .slice(0, 6)
        }
      }
    }
  } catch {
    // Ignore storage unavailability.
  }
  return recentColorsMemory
}

export function writeRecentColors(entries: RecentColorEntry[]): void {
  const capped = entries.slice(0, 6)
  recentColorsMemory = capped
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(RECENT_COLORS_KEY, JSON.stringify(capped))
    }
  } catch {
    // Ignore storage unavailability.
  }
}

export const SAVE_DEBOUNCE_MS = 400

export function detectTrigger(editor: Editor): Omit<TriggerMenuState, 'left' | 'top'> | null {
  const { selection } = editor.state
  if (!selection.empty) return null
  const { $from } = selection
  if (!$from.parent.isTextblock) return null
  const parentStart = $from.start()
  const textBefore = $from.parent.textBetween(0, $from.parentOffset, undefined, '\uFFFC')

  // Check `[[` page link trigger first.
  const linkMatch = /\[\[([^\[\]\n]{0,40})$/.exec(textBefore)
  if (linkMatch) {
    const startOffset = textBefore.length - linkMatch[0].length
    return {
      kind: 'pageLink',
      query: linkMatch[1],
      range: { from: parentStart + startOffset, to: selection.from },
    }
  }

  // Check `/` slash command trigger (start of line or preceded by whitespace).
  const slashMatch = /(?:^|\s)\/([^\s\/]{0,30})$/.exec(textBefore)
  if (slashMatch) {
    const raw = slashMatch[0]
    const slashOffset = raw.startsWith('/') ? 0 : 1
    const startOffset = textBefore.length - raw.length + slashOffset
    return {
      kind: 'slash',
      query: slashMatch[1],
      range: { from: parentStart + startOffset, to: selection.from },
    }
  }

  return null
}

export function isCellSelection(sel: unknown): boolean {
  return Boolean(sel && typeof sel === 'object' && '$anchorCell' in sel)
}

export function getTopLevelBlockAtY(editor: Editor, container: HTMLElement, clientY: number): HoveredBlock | null {
  const dom = editor.view.dom as HTMLElement
  const containerRect = container.getBoundingClientRect()
  const children = Array.from(dom.children) as HTMLElement[]
  const count = Math.min(editor.state.doc.childCount, children.length)
  if (count === 0) return null

  const entries: { pos: number; nodeSize: number; el: HTMLElement; rect: DOMRect }[] = []
  let pos = 0
  for (let i = 0; i < count; i++) {
    const childNode = editor.state.doc.child(i)
    const el = children[i]
    if (!el) break
    entries.push({ pos, nodeSize: childNode.nodeSize, el, rect: el.getBoundingClientRect() })
    pos += childNode.nodeSize
  }
  if (entries.length === 0) return null

  // Eliminate vertical dead zones using midpoints between consecutive blocks.
  let chosen = entries[0]
  if (clientY < entries[0].rect.top - 28 || clientY > entries[entries.length - 1].rect.bottom + 28) {
    return null
  }
  for (let i = 0; i < entries.length; i++) {
    const cur = entries[i]
    const prevMid = i === 0 ? -Infinity : (entries[i - 1].rect.bottom + cur.rect.top) / 2
    const nextMid = i === entries.length - 1 ? Infinity : (cur.rect.bottom + entries[i + 1].rect.top) / 2
    if (clientY >= prevMid && clientY <= nextMid) {
      chosen = cur
      break
    }
  }

  const blockLeft = Math.max(2, Math.round(chosen.rect.left - containerRect.left - 30))
  const firstLineOffset = Math.min(4, Math.max(0, (Math.min(chosen.rect.height, 34) - 24) / 2))
  return {
    pos: chosen.pos,
    nodeSize: chosen.nodeSize,
    top: Math.round(chosen.rect.top - containerRect.top + firstLineOffset),
    left: blockLeft,
    el: chosen.el,
  }
}
