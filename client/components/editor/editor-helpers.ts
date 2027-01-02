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
  const linkMatch = /\[\[([^[\]\n]{0,40})$/.exec(textBefore)
  if (linkMatch) {
    const startOffset = textBefore.length - linkMatch[0].length
    return {
      kind: 'pageLink',
      query: linkMatch[1],
      range: { from: parentStart + startOffset, to: selection.from },
    }
  }

  // Check `/` slash command trigger (start of line or preceded by whitespace).
  const slashMatch = /(?:^|\s)\/([^\s/]{0,30})$/.exec(textBefore)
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

export function getTopLevelBlockAtY(
  editor: Editor,
  container: HTMLElement,
  clientY: number,
  targetEl?: EventTarget | null,
): HoveredBlock | null {
  const dom = editor.view.dom as HTMLElement
  const children = dom.children
  const count = Math.min(editor.state.doc.childCount, children.length)
  if (count === 0) return null

  let chosenIdx = -1
  let chosenEl: HTMLElement | null = null

  // Fast path O(1): walk up from the hovered DOM target to a direct child of editor.view.dom.
  if (targetEl instanceof Node && dom.contains(targetEl)) {
    let cur: Node | null = targetEl
    while (cur && cur.parentNode !== dom) {
      cur = cur.parentNode
    }
    if (cur instanceof HTMLElement && cur.parentNode === dom) {
      for (let i = 0; i < count; i++) {
        if (children[i] === cur) {
          chosenIdx = i
          chosenEl = cur
          break
        }
      }
    }
  }

  // Fallback O(log B): binary search over top-level children rects by clientY.
  if (chosenIdx === -1 || !chosenEl) {
    const firstRect = (children[0] as HTMLElement).getBoundingClientRect()
    const lastRect = (children[count - 1] as HTMLElement).getBoundingClientRect()
    if (clientY < firstRect.top - 28 || clientY > lastRect.bottom + 28) return null

    let lo = 0
    let hi = count - 1
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      const el = children[mid] as HTMLElement
      const rect = el.getBoundingClientRect()
      if (clientY < rect.top) {
        hi = mid - 1
      } else if (clientY > rect.bottom) {
        lo = mid + 1
      } else {
        chosenIdx = mid
        chosenEl = el
        break
      }
    }
    if (chosenIdx === -1) {
      // Between two blocks: pick the closer neighbor using their midpoint.
      const prevIdx = Math.max(0, Math.min(count - 1, hi))
      const nextIdx = Math.max(0, Math.min(count - 1, lo))
      const prevRect = (children[prevIdx] as HTMLElement).getBoundingClientRect()
      const nextRect = (children[nextIdx] as HTMLElement).getBoundingClientRect()
      const mid = (prevRect.bottom + nextRect.top) / 2
      chosenIdx = clientY <= mid ? prevIdx : nextIdx
      chosenEl = children[chosenIdx] as HTMLElement
    }
  }

  if (chosenIdx === -1 || !chosenEl) return null

  let pos = 0
  for (let i = 0; i < chosenIdx; i++) {
    pos += editor.state.doc.child(i).nodeSize
  }
  const childNode = editor.state.doc.child(chosenIdx)
  const containerRect = container.getBoundingClientRect()
  const rect = chosenEl.getBoundingClientRect()
  const blockLeft = Math.max(2, Math.round(rect.left - containerRect.left - 30))
  const firstLineOffset = Math.min(4, Math.max(0, (Math.min(rect.height, 34) - 24) / 2))
  return {
    pos,
    nodeSize: childNode.nodeSize,
    top: Math.round(rect.top - containerRect.top + firstLineOffset),
    left: blockLeft,
    el: chosenEl,
  }
}
