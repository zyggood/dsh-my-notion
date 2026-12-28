/**
 * Full Notion-style page editor powered by TipTap + custom pure-DOM NodeViews.
 *
 * Includes:
 * - Breadcrumbs, save status, favorite, full-width, Markdown export menu
 * - Emoji icon & gradient/uploaded cover pickers
 * - Slash command menu (`/`) with English/Chinese/alias filtering
 * - Inline page link picker (`[[`) updating `page_links` / backlinks
 * - Coordinate-tracked 6-dot block handle (drag reorder + block action menu)
 * - Selection bubble toolbar (formatting, color, highlight, link, turn into)
 * - Image paste/drop upload to `/api/dsh-my-notion/upload`
 * - Chinese IME-safe 400ms debounced autosave with flush on switch/unmount/unload
 * - Collapsible Backlinks footer
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { EditorContent, useEditor } from '@tiptap/react'
import type { Editor } from '@tiptap/core'
import { NodeSelection } from '@tiptap/pm/state'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import TaskList from '@tiptap/extension-task-list'
import TextStyle from '@tiptap/extension-text-style'
import Underline from '@tiptap/extension-underline'
import StarterKit from '@tiptap/starter-kit'

import { looksLikeMarkdown, markdownToDoc } from '../../lib/markdown-doc.js'
import { notionApi } from '../api'
import {
  BLOCK_BG_COLORS,
  COVER_PRESETS,
  CURATED_EMOJIS,
  HIGHLIGHT_COLORS,
  TEXT_COLORS,
  normalizeLinkUrl,
  resolveCoverStyle,
} from '../constants'
import { dbApi } from '../db-api'
import type {
  DatabaseEmbedAttrs,
  DatabaseListItem,
  DatabaseRow,
  DatabaseSchema,
  OptionColor,
  PropertyDefinition,
  PropertyOption,
  RelationTargetItem,
} from '../db-types'
import {
  BlockBackground,
  Callout,
  Column,
  Columns,
  DefinitionDescription,
  DefinitionList,
  DefinitionTerm,
  Kbd,
  NotionTaskItem,
  ResizableImage,
  Subscript,
  Superscript,
  Toggle,
  createPageLinkExtension,
  createTableOfContentsExtension,
} from '../extensions/blocks'
import { createNotionCodeBlock } from '../extensions/code-block'
import { InlineMath, createMathBlockExtension } from '../extensions/math'
import {
  DatabaseEmbedPicker,
  DatabaseEmbedProvider,
  createDatabaseEmbedExtension,
  insertDatabaseEmbed,
} from '../extensions/database-block'
import {
  filterSlashCommands,
  type SlashCommandItem,
} from '../extensions/slash-commands'
import {
  NotionTable,
  NotionTableCell,
  NotionTableHeader,
  NotionTableRow,
} from '../extensions/table'
import type {
  BacklinkItem,
  BreadcrumbItem,
  PageBundle,
  PageMeta,
  TFn,
} from '../types'
import { BreadcrumbTrail } from './BreadcrumbTrail'
import { AiInlinePanel } from './AiInlinePanel'
import { PROPERTY_TYPE_META, PropertyCell, generateId } from './PropertyCell'

interface NotionEditorProps {
  t: TFn
  bundle: PageBundle
  allPages: PageMeta[]
  sidebarCollapsed: boolean
  hideTopbar?: boolean
  topbarLeading?: JSX.Element | null
  topbarExtra?: JSX.Element | null
  availableDatabases?: DatabaseListItem[]
  dbRefreshKey?: number
  onExpandSidebar: () => void
  onNavigatePage: (pageId: string) => void
  onCreateChildPage: (spaceId: string, parentId: string | null) => void
  onTrashPage: (page: PageMeta) => void
  onPageSaved: (page: PageBundle['page'], backlinks: BacklinkItem[]) => void
  onOpenRow?: (pageId: string, mode: 'peek' | 'full') => void
  onOpenDatabasePage?: (pageId: string) => void
  onDatabasesChanged?: () => void
  onRowPropsUpdated?: (pageId: string, props: Record<string, unknown>) => void
  onAskDshAi?: () => void
  onToast: (message: string) => void
}

type SaveStatus = 'saved' | 'dirty' | 'saving' | 'error'

interface TriggerMenuState {
  kind: 'slash' | 'pageLink'
  query: string
  range: { from: number; to: number }
  left: number
  top: number
}

interface HoveredBlock {
  pos: number
  nodeSize: number
  top: number
  left: number
  el: HTMLElement
}

interface BubbleState {
  left: number
  top: number
}

interface RecentColorEntry {
  kind: 'text' | 'bg'
  value: string
}

const RECENT_COLORS_KEY = 'dsh-my-notion.recent-colors'
let recentColorsMemory: RecentColorEntry[] = []

function readRecentColors(): RecentColorEntry[] {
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

function writeRecentColors(entries: RecentColorEntry[]): void {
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

const SAVE_DEBOUNCE_MS = 400

function detectTrigger(editor: Editor): Omit<TriggerMenuState, 'left' | 'top'> | null {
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

function isCellSelection(sel: unknown): boolean {
  return Boolean(sel && typeof sel === 'object' && '$anchorCell' in sel)
}

function getTopLevelBlockAtY(editor: Editor, container: HTMLElement, clientY: number): HoveredBlock | null {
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

export function NotionEditor(props: NotionEditorProps): JSX.Element {
  const {
    t, bundle, allPages, sidebarCollapsed, hideTopbar = false, topbarLeading = null, topbarExtra = null,
    availableDatabases, dbRefreshKey = 0,
    onExpandSidebar, onNavigatePage, onCreateChildPage, onTrashPage,
    onPageSaved, onOpenRow, onOpenDatabasePage, onDatabasesChanged, onRowPropsUpdated, onAskDshAi, onToast,
  } = props

  const page = bundle.page
  const [title, setTitle] = useState(page.title)
  const [icon, setIcon] = useState<string | null>(page.icon)
  const [cover, setCover] = useState<string | null>(page.cover)
  const [isFavorite, setIsFavorite] = useState(page.isFavorite)
  const [isFullWidth, setIsFullWidth] = useState(page.isFullWidth)
  const [backlinks, setBacklinks] = useState<BacklinkItem[]>(bundle.backlinks)
  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>(bundle.breadcrumbs)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')

  const [iconPickerOpen, setIconPickerOpen] = useState(false)
  const [coverPickerOpen, setCoverPickerOpen] = useState(false)
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false)
  const [backlinksOpen, setBacklinksOpen] = useState(true)
  const [dbPickerMode, setDbPickerMode] = useState<'inline' | 'linked' | null>(null)
  const [aiPanel, setAiPanel] = useState<{
    mode: 'slash' | 'selection'
    anchor: { left: number; top: number }
    selectionRange: { from: number; to: number } | null
    selectedText: string
    pageContext: string
  } | null>(null)

  // Parent database metadata for full-page opened database rows
  const [parentDb, setParentDb] = useState<DatabaseSchema | null>(null)
  const [parentRelTargets, setParentRelTargets] = useState<Record<string, RelationTargetItem[]>>({})
  const [rowProps, setRowProps] = useState<Record<string, unknown>>(() => bundle.rowProperties ?? {})

  const [triggerMenu, setTriggerMenu] = useState<TriggerMenuState | null>(null)
  const [triggerIndex, setTriggerIndex] = useState(0)
  const [bubble, setBubble] = useState<BubbleState | null>(null)
  const [tableToolbar, setTableToolbar] = useState<BubbleState | null>(null)
  const [tableSubmenu, setTableSubmenu] = useState<'color' | 'more' | null>(null)
  const [, setBubbleTick] = useState(0)
  const [bubbleSubmenu, setBubbleSubmenu] = useState<'link' | 'color' | null>(null)
  const [linkInput, setLinkInput] = useState('')
  const [linkError, setLinkError] = useState<string | null>(null)
  const [recentColors, setRecentColors] = useState<RecentColorEntry[]>(() => readRecentColors())
  const savedSelectionRef = useRef<{ from: number; to: number } | null>(null)
  const linkInputRef = useRef<HTMLInputElement | null>(null)

  const [hoveredBlock, setHoveredBlock] = useState<HoveredBlock | null>(null)
  const [blockMenuPos, setBlockMenuPos] = useState<{ x: number; y: number; block: HoveredBlock } | null>(null)
  const [draggingBlock, setDraggingBlock] = useState<HoveredBlock | null>(null)
  const [dropIndicatorTop, setDropIndicatorTop] = useState<number | null>(null)
  const dropTargetIndexRef = useRef<number | null>(null)
  const didDragRef = useRef(false)
  const leaveTimerRef = useRef<number | null>(null)

  const editorWrapRef = useRef<HTMLDivElement | null>(null)
  const titleInputRef = useRef<HTMLInputElement | null>(null)
  const imageInputRef = useRef<HTMLInputElement | null>(null)
  const coverInputRef = useRef<HTMLInputElement | null>(null)
  const pageIdRef = useRef(page.id)
  const isComposingRef = useRef(false)
  const saveTimerRef = useRef<number | null>(null)
  const pendingPatchRef = useRef<Record<string, unknown>>({})
  const onNavigateRef = useRef(onNavigatePage)
  const onPageSavedRef = useRef(onPageSaved)
  const onOpenRowRef = useRef(onOpenRow)
  const onOpenDatabasePageRef = useRef(onOpenDatabasePage)
  const onToastRef = useRef(onToast)
  const tRef = useRef(t)
  const allPagesRef = useRef(allPages)

  onNavigateRef.current = onNavigatePage
  onPageSavedRef.current = onPageSaved
  onOpenRowRef.current = onOpenRow
  onOpenDatabasePageRef.current = onOpenDatabasePage
  onToastRef.current = onToast
  tRef.current = t
  allPagesRef.current = allPages

  const triggerMenuRef = useRef<TriggerMenuState | null>(null)
  const triggerIndexRef = useRef(0)
  triggerMenuRef.current = triggerMenu
  triggerIndexRef.current = triggerIndex

  const filteredSlash: SlashCommandItem[] = useMemo(() => {
    if (triggerMenu?.kind !== 'slash') return []
    return filterSlashCommands(triggerMenu.query, t)
  }, [triggerMenu, t])

  const filteredPages: PageMeta[] = useMemo(() => {
    if (triggerMenu?.kind !== 'pageLink') return []
    const q = triggerMenu.query.trim().toLowerCase()
    const candidates = allPages.filter(p => p.id !== page.id && !p.isTrashed)
    if (!q) return candidates.slice(0, 12)
    return candidates.filter(p => (p.title || '').toLowerCase().includes(q)).slice(0, 12)
  }, [triggerMenu, allPages, page.id])

  const filteredSlashRef = useRef(filteredSlash)
  const filteredPagesRef = useRef(filteredPages)
  filteredSlashRef.current = filteredSlash
  filteredPagesRef.current = filteredPages

  const flushSave = useCallback(async (overridePageId?: string) => {
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current)
      saveTimerRef.current = null
    }
    const targetId = overridePageId || pageIdRef.current
    const patch = { ...pendingPatchRef.current }
    if (Object.keys(patch).length === 0) return
    pendingPatchRef.current = {}
    setSaveStatus('saving')
    try {
      const saved = await notionApi.savePage({ id: targetId, ...patch })
      if (pageIdRef.current === targetId) {
        setBacklinks(saved.backlinks)
        setSaveStatus(Object.keys(pendingPatchRef.current).length > 0 ? 'dirty' : 'saved')
      }
      onPageSavedRef.current(saved.page, saved.backlinks)
    } catch {
      // Restore patch so user can retry on next edit.
      pendingPatchRef.current = { ...patch, ...pendingPatchRef.current }
      if (pageIdRef.current === targetId) {
        setSaveStatus('error')
      }
    }
  }, [])

  const scheduleSave = useCallback((patch: Record<string, unknown>, immediate = false) => {
    pendingPatchRef.current = { ...pendingPatchRef.current, ...patch }
    if (immediate) {
      void flushSave()
      return
    }
    setSaveStatus('dirty')
    if (isComposingRef.current) return
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current)
    }
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null
      void flushSave()
    }, SAVE_DEBOUNCE_MS)
  }, [flushSave])

  const uploadAndInsertImage = useCallback(async (editorInstance: Editor, file: File) => {
    try {
      const result = await notionApi.uploadImage(file, file.name)
      editorInstance.chain().focus().setImage({ src: result.url, alt: file.name || '' }).run()
      scheduleSave({ contentJson: editorInstance.getJSON() })
    } catch (err) {
      onToastRef.current(err instanceof Error ? err.message : tRef.current('block.imageUploadFailed'))
    }
  }, [scheduleSave])

  const openPageLinkManual = useCallback((editorInstance: Editor) => {
    const pos = editorInstance.state.selection.from
    editorInstance.chain().focus().insertContent('[[').run()
    const coords = editorInstance.view.coordsAtPos(pos)
    setTriggerMenu({
      kind: 'pageLink',
      query: '',
      range: { from: pos, to: pos + 2 },
      left: Math.min(coords.left, window.innerWidth - 280),
      top: Math.min(coords.bottom + 6, window.innerHeight - 320),
    })
    setTriggerIndex(0)
  }, [])

  const extensions = useMemo(() => [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      codeBlock: false,
    }),
    createNotionCodeBlock(() => tRef.current),
    Placeholder.configure({
      placeholder: () => tRef.current('page.bodyPlaceholder'),
    }),
    TaskList,
    NotionTaskItem.configure({ nested: true }),
    Link.configure({
      openOnClick: true,
      autolink: true,
      HTMLAttributes: { rel: 'noopener noreferrer nofollow', target: '_blank' },
    }),
    Underline,
    Superscript,
    Subscript,
    Kbd,
    DefinitionList,
    DefinitionTerm,
    DefinitionDescription,
    InlineMath,
    createMathBlockExtension(() => tRef.current),
    createTableOfContentsExtension(() => tRef.current),
    TextStyle,
    Color,
    Highlight.configure({ multicolor: true }),
    ResizableImage,
    Callout,
    Toggle,
    Columns,
    Column,
    NotionTable,
    NotionTableRow,
    NotionTableHeader,
    NotionTableCell,
    BlockBackground,
    createPageLinkExtension((targetId) => onNavigateRef.current(targetId)),
    createDatabaseEmbedExtension({
      t: (key, params) => tRef.current(key, params),
      onOpenRow: (pid, mode) => {
        if (onOpenRowRef.current) onOpenRowRef.current(pid, mode)
        else onNavigateRef.current(pid)
      },
      onOpenDatabasePage: (pid) => {
        if (onOpenDatabasePageRef.current) onOpenDatabasePageRef.current(pid)
        else onNavigateRef.current(pid)
      },
    }),
  ], [])

  const executeSlash = useCallback((editorInstance: Editor, cmd: SlashCommandItem, range: { from: number; to: number }) => {
    setTriggerMenu(null)
    cmd.run({
      editor: editorInstance,
      range,
      triggerImageUpload: () => imageInputRef.current?.click(),
      createSubpage: () => onCreateChildPage(page.spaceId, page.id),
      openPageLinkPicker: () => openPageLinkManual(editorInstance),
      insertInlineDatabase: () => setDbPickerMode('inline'),
      insertLinkedDatabase: () => setDbPickerMode('linked'),
      openAiAssistant: () => {
        let anchor = { left: 120, top: 180 }
        try {
          const coords = editorInstance.view.coordsAtPos(Math.min(range.from, editorInstance.state.doc.content.size))
          anchor = { left: coords.left, top: coords.bottom + 8 }
        } catch {
          // Use default anchor.
        }
        const pageText = editorInstance.getText({ blockSeparator: '\n\n' }).slice(0, 8000)
        setBubble(null)
        setAiPanel({
          mode: 'slash',
          anchor,
          selectionRange: null,
          selectedText: '',
          pageContext: `${title ? `# ${title}\n\n` : ''}${pageText}`,
        })
      },
    })
  }, [openPageLinkManual, onCreateChildPage, page.id, page.spaceId, title])

  const executePageLink = useCallback((editorInstance: Editor, target: PageMeta, range: { from: number; to: number }) => {
    setTriggerMenu(null)
    editorInstance.chain().focus().deleteRange(range).insertContent([
      {
        type: 'pageLink',
        attrs: { pageId: target.id, title: target.title || tRef.current('page.untitled') },
      },
      { type: 'text', text: ' ' },
    ]).run()
    scheduleSave({ contentJson: editorInstance.getJSON() }, true)
  }, [scheduleSave])

  const editor = useEditor({
    extensions,
    content: page.contentJson,
    editorProps: {
      attributes: {
        spellcheck: 'false',
      },
      handleDOMEvents: {
        compositionstart: () => {
          isComposingRef.current = true
          if (saveTimerRef.current !== null) {
            window.clearTimeout(saveTimerRef.current)
            saveTimerRef.current = null
          }
          return false
        },
        compositionend: (view) => {
          isComposingRef.current = false
          if (editor) {
            scheduleSave({ contentJson: editor.getJSON() })
          }
          return false
        },
      },
      handleKeyDown: (view, event) => {
        const menu = triggerMenuRef.current
        if (!menu) return false
        const listLength = menu.kind === 'slash' ? filteredSlashRef.current.length : filteredPagesRef.current.length
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          if (listLength > 0) setTriggerIndex(i => (i + 1) % listLength)
          return true
        }
        if (event.key === 'ArrowUp') {
          event.preventDefault()
          if (listLength > 0) setTriggerIndex(i => (i - 1 + listLength) % listLength)
          return true
        }
        if (event.key === 'Enter' && listLength > 0 && editor) {
          event.preventDefault()
          const idx = Math.min(triggerIndexRef.current, listLength - 1)
          if (menu.kind === 'slash') {
            executeSlash(editor, filteredSlashRef.current[idx], menu.range)
          } else {
            executePageLink(editor, filteredPagesRef.current[idx], menu.range)
          }
          return true
        }
        if (event.key === 'Escape') {
          event.preventDefault()
          setTriggerMenu(null)
          return true
        }
        return false
      },
      handlePaste: (view, event) => {
        const files = Array.from(event.clipboardData?.files ?? []).filter(f => f.type.startsWith('image/'))
        if (files.length > 0 && editor) {
          event.preventDefault()
          for (const file of files) {
            void uploadAndInsertImage(editor, file)
          }
          return true
        }
        if (editor && !editor.isActive('codeBlock')) {
          const html = event.clipboardData?.getData('text/html') || ''
          const plain = event.clipboardData?.getData('text/plain') || ''
          const hasRichHtml = /<(table|h[1-6]|ul|ol|pre|blockquote|strong|b|em|i|a|img)[\s>]/i.test(html)
          if (plain && !hasRichHtml && looksLikeMarkdown(plain)) {
            const resolvePageLink = (targetTitle: string) => {
              const key = targetTitle.trim().toLowerCase()
              const hit = allPagesRef.current.find(
                p => !p.isTrashed && (p.title || '').trim().toLowerCase() === key,
              )
              return hit ? { pageId: hit.id, title: hit.title } : null
            }
            const parsed = markdownToDoc(plain, { resolvePageLink })
            if (Array.isArray(parsed?.content) && parsed.content.length > 0) {
              event.preventDefault()
              const singleInline = parsed.content.length === 1
                && parsed.content[0]?.type === 'paragraph'
                && Array.isArray(parsed.content[0].content)
                && editor.state.selection.$from.parent.isTextblock
                && editor.state.selection.$from.parent.content.size > 0
              if (singleInline) {
                editor.chain().focus().insertContent(parsed.content[0].content).run()
              } else {
                editor.chain().focus().insertContent(parsed.content).run()
              }
              scheduleSave({ contentJson: editor.getJSON() })
              return true
            }
          }
        }
        return false
      },
      handleDrop: (view, event) => {
        const files = Array.from(event.dataTransfer?.files ?? []).filter(f => f.type.startsWith('image/'))
        if (files.length === 0 || !editor) return false
        event.preventDefault()
        for (const file of files) {
          void uploadAndInsertImage(editor, file)
        }
        return true
      },
    },
    onUpdate: ({ editor: ed }) => {
      scheduleSave({ contentJson: ed.getJSON() })

      const detected = detectTrigger(ed)
      if (detected) {
        try {
          const coords = ed.view.coordsAtPos(detected.range.from)
          setTriggerMenu({
            ...detected,
            left: Math.min(Math.max(12, coords.left), window.innerWidth - 280),
            top: Math.min(coords.bottom + 6, window.innerHeight - 320),
          })
          setTriggerIndex(0)
        } catch {
          setTriggerMenu(null)
        }
      } else {
        setTriggerMenu(null)
      }
    },
    onSelectionUpdate: ({ editor: ed }) => {
      const { selection } = ed.state
      const cellSel = isCellSelection(selection)
      const computeTableToolbar = (): BubbleState | null => {
        if (!ed.isActive('table')) return null
        try {
          const domAt = ed.view.domAtPos(selection.from)
          const el = domAt.node instanceof HTMLElement ? domAt.node : domAt.node.parentElement
          const tableEl = el?.closest('.tableWrapper') || el?.closest('table')
          if (!tableEl) return null
          const rect = tableEl.getBoundingClientRect()
          const aboveTop = rect.top - 40
          const top = aboveTop < 52
            ? Math.min(window.innerHeight - 44, rect.bottom + 8)
            : aboveTop
          return {
            left: Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - 360)),
            top,
          }
        } catch {
          return null
        }
      }
      if (selection.empty || selection instanceof NodeSelection || cellSel) {
        setBubble(null)
        setTableToolbar((selection.empty || cellSel) ? computeTableToolbar() : null)
        return
      }
      setTableToolbar(null)
      try {
        const fromCoords = ed.view.coordsAtPos(selection.from)
        const toCoords = ed.view.coordsAtPos(selection.to)
        const midX = (fromCoords.left + toCoords.right) / 2
        const aboveTop = Math.min(fromCoords.top, toCoords.top) - 48
        const top = aboveTop < 64
          ? Math.min(window.innerHeight - 52, Math.max(fromCoords.bottom, toCoords.bottom) + 8)
          : aboveTop
        setBubble({
          left: Math.min(Math.max(12, midX - 180), Math.max(12, window.innerWidth - 380)),
          top,
        })
      } catch {
        setBubble(null)
      }
    },
    onTransaction: ({ editor: ed }) => {
      const { selection } = ed.state
      const cellSel = isCellSelection(selection)
      const inTable = ed.isActive('table')
      if (!inTable) {
        setTableToolbar(null)
      } else if (selection.empty || cellSel) {
        try {
          const domAt = ed.view.domAtPos(selection.from)
          const el = domAt.node instanceof HTMLElement ? domAt.node : domAt.node.parentElement
          const tableEl = el?.closest('.tableWrapper') || el?.closest('table')
          if (tableEl) {
            const rect = tableEl.getBoundingClientRect()
            const aboveTop = rect.top - 40
            const top = aboveTop < 52
              ? Math.min(window.innerHeight - 44, rect.bottom + 8)
              : aboveTop
            setTableToolbar({
              left: Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - 360)),
              top,
            })
          }
        } catch {
          // Keep existing toolbar state.
        }
        setBubbleTick(n => (n + 1) & 0x3fffffff)
      } else {
        setTableToolbar(null)
      }
      if (selection.empty || selection instanceof NodeSelection || cellSel) {
        setBubble(null)
        return
      }
      setBubbleTick(n => (n + 1) & 0x3fffffff)
    },
  })

  // Flush pending edits when switching pages or unmounting or unloading window.
  useEffect(() => {
    const onBeforeUnload = () => {
      if (Object.keys(pendingPatchRef.current).length > 0) {
        void flushSave(pageIdRef.current)
      }
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      void flushSave(pageIdRef.current)
    }
  }, [flushSave])

  // Sync state when a different page bundle loads.
  useEffect(() => {
    if (pageIdRef.current !== page.id) {
      void flushSave(pageIdRef.current)
      pageIdRef.current = page.id
      pendingPatchRef.current = {}
      setTitle(page.title)
      setIcon(page.icon)
      setCover(page.cover)
      setIsFavorite(page.isFavorite)
      setIsFullWidth(page.isFullWidth)
      setBacklinks(bundle.backlinks)
      setBreadcrumbs(bundle.breadcrumbs)
      setSaveStatus('saved')
      setTriggerMenu(null)
      setBubble(null)
      setTableToolbar(null)
      setTableSubmenu(null)
      setBlockMenuPos(null)
      setHoveredBlock(null)
      if (editor) {
        editor.commands.setContent(page.contentJson, false)
      }
    } else {
      setBreadcrumbs(bundle.breadcrumbs)
      setBacklinks(bundle.backlinks)
    }
  }, [bundle, page, editor, flushSave])

  // Auto-focus title input when opening a brand-new blank untitled page.
  useEffect(() => {
    if (hideTopbar) return
    if (!page.title && (!page.plainText || !page.plainText.trim())) {
      const raf = window.requestAnimationFrame(() => {
        titleInputRef.current?.focus()
      })
      return () => { window.cancelAnimationFrame(raf) }
    }
  }, [page.id, page.title, page.plainText, hideTopbar])

  // Load parent database schema + relation targets for full-page opened row.
  useEffect(() => {
    if (!bundle.databaseId || hideTopbar) {
      setParentDb(null)
      setParentRelTargets({})
      return
    }
    const controller = new AbortController()
    dbApi
      .get({ databaseId: bundle.databaseId, limit: 1 }, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return
        setParentDb(res.database)
        setParentRelTargets(res.relationTargets ?? {})
      })
      .catch(() => {
        if (!controller.signal.aborted) setParentDb(null)
      })
    return () => controller.abort()
  }, [bundle.databaseId, hideTopbar, dbRefreshKey])

  // Sync row properties when bundle changes.
  useEffect(() => {
    setRowProps(bundle.rowProperties ?? {})
  }, [bundle.page.id, bundle.rowProperties])

  // Close popovers on outside click & clean up hover-leave timer on unmount.
  useEffect(() => {
    const close = () => {
      setIconPickerOpen(false)
      setCoverPickerOpen(false)
      setActionsMenuOpen(false)
      setBlockMenuPos(null)
      setBubbleSubmenu(null)
      setTableSubmenu(null)
      setLinkError(null)
    }
    window.addEventListener('click', close)
    return () => {
      window.removeEventListener('click', close)
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current)
        leaveTimerRef.current = null
      }
    }
  }, [])

  // Keep floating table toolbar anchored when scrolling or resizing.
  const hasTableToolbar = Boolean(tableToolbar)
  useEffect(() => {
    if (!hasTableToolbar) {
      setTableSubmenu(null)
      return
    }
    if (!editor) return
    const updatePos = () => {
      if (!editor.isActive('table')) {
        setTableToolbar(null)
        return
      }
      try {
        const domAt = editor.view.domAtPos(editor.state.selection.from)
        const el = domAt.node instanceof HTMLElement ? domAt.node : domAt.node.parentElement
        const tableEl = el?.closest('.tableWrapper') || el?.closest('table')
        if (!tableEl) return
        const rect = tableEl.getBoundingClientRect()
        const aboveTop = rect.top - 40
        const top = aboveTop < 52
          ? Math.min(window.innerHeight - 44, rect.bottom + 8)
          : aboveTop
        setTableToolbar({
          left: Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - 360)),
          top,
        })
      } catch {
        // Ignore transient DOM states.
      }
    }
    window.addEventListener('scroll', updatePos, true)
    window.addEventListener('resize', updatePos)
    return () => {
      window.removeEventListener('scroll', updatePos, true)
      window.removeEventListener('resize', updatePos)
    }
  }, [hasTableToolbar, editor])

  const equalizeActiveTableColumns = useCallback((ed: Editor) => {
    const { $from } = ed.state.selection
    let tablePos = -1
    let tableNode = null
    for (let d = $from.depth; d > 0; d -= 1) {
      const node = $from.node(d)
      if (node.type.name === 'table') {
        tableNode = node
        tablePos = $from.before(d)
        break
      }
    }
    if (!tableNode || tablePos < 0) return
    const tr = ed.state.tr
    let changed = false
    tableNode.descendants((child, relPos) => {
      if (child.type.name === 'tableHeader' || child.type.name === 'tableCell') {
        if (child.attrs.colwidth) {
          tr.setNodeMarkup(tablePos + 1 + relPos, undefined, { ...child.attrs, colwidth: null })
          changed = true
        }
        return false
      }
      return true
    })
    if (changed) {
      ed.view.dispatch(tr)
      scheduleSave({ contentJson: ed.getJSON() })
    }
  }, [scheduleSave])

  // Reset bubble submenu whenever selection clears.
  useEffect(() => {
    if (!bubble) {
      setBubbleSubmenu(null)
      setLinkError(null)
    }
  }, [bubble])

  // Focus & select link input when the link popover opens.
  useEffect(() => {
    if (bubbleSubmenu === 'link') {
      const id = window.requestAnimationFrame(() => {
        linkInputRef.current?.focus()
        linkInputRef.current?.select()
      })
      return () => window.cancelAnimationFrame(id)
    }
  }, [bubbleSubmenu])

  // Dismiss bubble submenu on Escape and return focus to editor.
  useEffect(() => {
    if (!bubbleSubmenu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        setBubbleSubmenu(null)
        setLinkError(null)
        editor?.commands.focus()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [bubbleSubmenu, editor])

  const captureBubbleSelection = useCallback(() => {
    if (!editor) return
    const { from, to, empty } = editor.state.selection
    if (!empty) savedSelectionRef.current = { from, to }
  }, [editor])

  const withSavedSelection = useCallback((fn: (chain: ReturnType<Editor['chain']>) => ReturnType<Editor['chain']>) => {
    if (!editor) return
    let chain = editor.chain().focus()
    if (editor.state.selection.empty && savedSelectionRef.current) {
      chain = chain.setTextSelection(savedSelectionRef.current)
    }
    fn(chain).run()
  }, [editor])

  const pushRecentColor = useCallback((entry: RecentColorEntry) => {
    const key = entry.value.toLowerCase()
    setRecentColors((prev) => {
      const next = [entry, ...prev.filter(e => !(e.kind === entry.kind && e.value.toLowerCase() === key))].slice(0, 6)
      writeRecentColors(next)
      return next
    })
  }, [])

  const applyTextColor = useCallback((color: string, recordRecent = true) => {
    if (!color) {
      withSavedSelection(c => c.unsetColor())
    } else {
      withSavedSelection(c => c.setColor(color))
      if (recordRecent) pushRecentColor({ kind: 'text', value: color })
    }
  }, [withSavedSelection, pushRecentColor])

  const applyBgColor = useCallback((color: string, recordRecent = true) => {
    if (!color) {
      withSavedSelection(c => c.unsetHighlight())
    } else {
      withSavedSelection(c => c.setHighlight({ color }))
      if (recordRecent) pushRecentColor({ kind: 'bg', value: color })
    }
  }, [withSavedSelection, pushRecentColor])

  const handleLinkSubmit = useCallback(() => {
    const raw = linkInput.trim()
    if (!raw) {
      withSavedSelection(c => c.extendMarkRange('link').unsetLink())
      setLinkError(null)
      setBubbleSubmenu(null)
      return
    }
    const normalized = normalizeLinkUrl(raw)
    if (!normalized) {
      setLinkError(t('bubble.linkInvalid'))
      return
    }
    withSavedSelection(c => c.extendMarkRange('link').setLink({ href: normalized }))
    setLinkError(null)
    setBubbleSubmenu(null)
  }, [linkInput, withSavedSelection, t])

  // Dismiss database embed picker on Escape.
  useEffect(() => {
    if (!dbPickerMode) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setDbPickerMode(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dbPickerMode])

  const handleInsertDatabaseEmbed = useCallback((attrs: DatabaseEmbedAttrs) => {
    setDbPickerMode(null)
    if (!editor) return
    insertDatabaseEmbed(editor, attrs)
    scheduleSave({ contentJson: editor.getJSON() }, true)
    if (!attrs.isLinked) {
      onDatabasesChanged?.()
    }
  }, [editor, scheduleSave, onDatabasesChanged])

  const handleUpdateRowProperty = useCallback(async (prop: PropertyDefinition, nextVal: unknown) => {
    const prevProps = rowProps
    const optimistic = { ...rowProps, [prop.id]: nextVal }
    setRowProps(optimistic)
    if (prop.type === 'title') {
      setTitle(String(nextVal ?? ''))
    }
    try {
      const updated = await dbApi.updateRowProps({
        pageId: page.id,
        properties: { [prop.id]: nextVal },
      })
      setRowProps(updated.properties)
      onRowPropsUpdated?.(page.id, updated.properties)
    } catch (err) {
      setRowProps(prevProps)
      onToastRef.current(err instanceof Error ? err.message : tRef.current('common.error'))
    }
  }, [page.id, rowProps, onRowPropsUpdated])

  const handleCreateRowOption = useCallback(async (
    propertyId: string,
    label: string,
    color: OptionColor,
  ): Promise<PropertyOption | null> => {
    if (!parentDb) return null
    const prop = parentDb.properties.find(p => p.id === propertyId)
    if (!prop) return null
    const opt: PropertyOption = { id: generateId('opt'), label, color }
    const nextProps = parentDb.properties.map(p => {
      if (p.id !== propertyId) return p
      const next: PropertyDefinition = { ...p, options: [...(p.options ?? []), opt] }
      if (p.type === 'status' && p.statusGroups && p.statusGroups.length > 0) {
        next.statusGroups = p.statusGroups.map((g, i) =>
          i === 0 ? { ...g, optionIds: [...g.optionIds, opt.id] } : g,
        )
      }
      return next
    })
    const prev = parentDb
    setParentDb({ ...parentDb, properties: nextProps })
    try {
      const updated = await dbApi.update({ databaseId: parentDb.id, properties: nextProps })
      setParentDb(updated)
      return opt
    } catch (err) {
      setParentDb(prev)
      onToastRef.current(err instanceof Error ? err.message : tRef.current('common.error'))
      return null
    }
  }, [parentDb])

  const handleOpenRowBridge = useCallback((pid: string, mode: 'peek' | 'full') => {
    if (onOpenRowRef.current) onOpenRowRef.current(pid, mode)
    else onNavigateRef.current(pid)
  }, [])

  const handleOpenDbPageBridge = useCallback((pid: string) => {
    if (onOpenDatabasePageRef.current) onOpenDatabasePageRef.current(pid)
    else onNavigateRef.current(pid)
  }, [])

  const rowForPropsTable: DatabaseRow = useMemo(() => ({
    pageId: page.id,
    databaseId: bundle.databaseId || '',
    spaceId: page.spaceId,
    title,
    icon,
    cover,
    firstImageUrl: null,
    sortOrder: page.sortOrder,
    createdAt: page.createdAt,
    updatedAt: page.updatedAt,
    properties: rowProps,
  }), [page, bundle.databaseId, title, icon, cover, rowProps])

  const rowTableProps = useMemo(() => {
    const raw = parentDb?.properties ?? bundle.databaseProperties ?? []
    return [...raw]
      .filter(p => p.type !== 'title')
      .sort((a, b) => a.sortOrder - b.sortOrder)
  }, [parentDb?.properties, bundle.databaseProperties])

  // Handle block drag-reorder using mousemove/mouseup.
  useEffect(() => {
    if (!draggingBlock || !editor || !editorWrapRef.current) return
    const wrap = editorWrapRef.current
    const dom = editor.view.dom as HTMLElement

    const onMove = (e: MouseEvent) => {
      const wrapRect = wrap.getBoundingClientRect()
      const children = Array.from(dom.children) as HTMLElement[]
      let bestIdx = children.length
      let bestTop = 0

      for (let i = 0; i < children.length; i++) {
        const rect = children[i].getBoundingClientRect()
        const mid = rect.top + rect.height / 2
        if (e.clientY < mid) {
          bestIdx = i
          bestTop = rect.top - wrapRect.top
          break
        }
        bestTop = rect.bottom - wrapRect.top
      }
      dropTargetIndexRef.current = bestIdx
      setDropIndicatorTop(bestTop)
    }

    const onUp = () => {
      const targetIdx = dropTargetIndexRef.current
      const source = draggingBlock
      setDraggingBlock(null)
      setDropIndicatorTop(null)
      dropTargetIndexRef.current = null

      if (targetIdx === null) return
      const doc = editor.state.doc
      // Find source index & target position.
      let pos = 0
      let sourceIdx = -1
      let insertPos = doc.content.size
      for (let i = 0; i < doc.childCount; i++) {
        const child = doc.child(i)
        if (pos === source.pos) sourceIdx = i
        if (i === targetIdx) insertPos = pos
        pos += child.nodeSize
      }
      if (sourceIdx === -1 || targetIdx === sourceIdx || targetIdx === sourceIdx + 1) return

      const sourceNode = doc.child(sourceIdx)
      let tr = editor.state.tr
      if (insertPos > source.pos) {
        tr = tr.insert(insertPos, sourceNode)
        tr = tr.delete(source.pos, source.pos + source.nodeSize)
      } else {
        tr = tr.delete(source.pos, source.pos + source.nodeSize)
        tr = tr.insert(insertPos, sourceNode)
      }
      editor.view.dispatch(tr)
      scheduleSave({ contentJson: editor.getJSON() })
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
  }, [draggingBlock, editor, scheduleSave])

  const handleCopyMarkdown = async () => {
    setActionsMenuOpen(false)
    await flushSave()
    try {
      const res = await notionApi.exportMarkdown(page.id)
      await navigator.clipboard.writeText(res.markdown)
      onToast(t('page.copiedMarkdown'))
    } catch {
      onToast(t('common.error'))
    }
  }

  const handleExportMarkdown = async () => {
    setActionsMenuOpen(false)
    await flushSave()
    try {
      const res = await notionApi.exportMarkdown(page.id)
      const safeName = (res.title || title || 'untitled')
        .replace(/[<>:"/\\|?*\x00-\x1f]+/g, '_')
        .replace(/[. ]+$/, '')
        .trim() || 'untitled'
      const blob = new Blob([res.markdown], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${safeName}.md`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      onToast(t('page.exportedMarkdown'))
    } catch {
      onToast(t('common.error'))
    }
  }

  const handleCoverUpload = async (file: File) => {
    try {
      const res = await notionApi.uploadImage(file, file.name)
      setCover(res.url)
      setCoverPickerOpen(false)
      scheduleSave({ cover: res.url }, true)
    } catch {
      onToast(t('block.imageUploadFailed'))
    }
  }

  const applyBlockAction = (action: string, block: HoveredBlock, extra?: string) => {
    if (!editor) return
    setBlockMenuPos(null)
    const node = editor.state.doc.nodeAt(block.pos)
    if (!node) return

    if (action === 'delete') {
      editor.view.dispatch(editor.state.tr.delete(block.pos, block.pos + block.nodeSize))
      scheduleSave({ contentJson: editor.getJSON() })
      return
    }
    if (action === 'duplicate') {
      const clone = node.copy(node.content)
      editor.view.dispatch(editor.state.tr.insert(block.pos + block.nodeSize, clone))
      scheduleSave({ contentJson: editor.getJSON() })
      return
    }
    if (action === 'bg') {
      try {
        editor.view.dispatch(
          editor.state.tr.setNodeMarkup(block.pos, undefined, { ...node.attrs, bgColor: extra || null }),
        )
        scheduleSave({ contentJson: editor.getJSON() })
      } catch {
        // Ignore nodes that do not support bgColor (e.g., atom blocks / hr).
      }
      return
    }
    if (action === 'turn') {
      let focusPos = Math.min(block.pos + 1, editor.state.doc.content.size)
      if (!node.isTextblock) {
        let found: number | null = null
        node.descendants((child, relPos) => {
          if (found === null && child.isTextblock) {
            found = block.pos + 1 + relPos + 1
            return false
          }
          return true
        })
        if (found !== null) focusPos = found
      }
      editor.chain().focus(focusPos).run()
      if (extra === 'paragraph') editor.chain().focus().setParagraph().run()
      else if (extra === 'h1') editor.chain().focus().setHeading({ level: 1 }).run()
      else if (extra === 'h2') editor.chain().focus().setHeading({ level: 2 }).run()
      else if (extra === 'h3') editor.chain().focus().setHeading({ level: 3 }).run()
      else if (extra === 'bulletList') editor.chain().focus().toggleBulletList().run()
      else if (extra === 'orderedList') editor.chain().focus().toggleOrderedList().run()
      else if (extra === 'taskList') editor.chain().focus().toggleTaskList().run()
      else if (extra === 'quote') editor.chain().focus().toggleBlockquote().run()
      else if (extra === 'code') editor.chain().focus().toggleCodeBlock().run()
      scheduleSave({ contentJson: editor.getJSON() })
    }
  }

  const coverStyle = resolveCoverStyle(cover)

  const saveLabel = saveStatus === 'saving'
    ? t('page.save.saving')
    : saveStatus === 'dirty'
      ? t('page.save.dirty')
      : saveStatus === 'error'
        ? t('page.save.error')
        : t('page.save.saved')

  return (
    <div className={`mn-main${hideTopbar ? ' mn-embedded-peek' : ''}`}>
      {/* Top Bar */}
      {!hideTopbar && (
      <header className="mn-topbar">
        <div className="mn-topbar-left">
          {topbarLeading}
          {!topbarLeading && sidebarCollapsed && (
            <button
              type="button"
              className="mn-icon-btn"
              title={t('sidebar.expand')}
              onClick={onExpandSidebar}
            >
              »
            </button>
          )}
          <BreadcrumbTrail
            t={t}
            breadcrumbs={breadcrumbs}
            allPages={allPages}
            currentPageId={page.id}
            currentTitle={title || t('page.untitled')}
            onNavigatePage={onNavigatePage}
            onCreateSibling={onCreateChildPage}
            leadingPrefix={bundle.databaseId ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
                <button
                  type="button"
                  className="mn-crumb-btn"
                  onClick={() => {
                    if (parentDb?.pageId) handleOpenDbPageBridge(parentDb.pageId)
                  }}
                >
                  <span>{parentDb?.icon || '📊'}</span>
                  <span className="mn-crumb-label">{parentDb?.title || bundle.databaseTitle || t('db.untitled')}</span>
                </button>
                <span className="mn-crumb-sep">/</span>
              </span>
            ) : null}
          />
        </div>

        <div className="mn-topbar-right">
          <span className={`mn-save-status${saveStatus === 'error' ? ' error' : ''}`}>
            {saveLabel}
          </span>
          {topbarExtra}
          {onAskDshAi && (
            <button
              type="button"
              className="mn-topbar-ai-btn mn-no-drag"
              title={t('ai.askDshTooltip')}
              aria-label={t('ai.askDsh')}
              onClick={onAskDshAi}
            >
              <span aria-hidden="true">✦</span>
              <span>{t('ai.askDsh')}</span>
            </button>
          )}
          <button
            type="button"
            className={`mn-icon-btn${isFavorite ? ' fav-active' : ''}`}
            title={isFavorite ? t('page.unfavorite') : t('page.favorite')}
            aria-label={isFavorite ? t('page.unfavorite') : t('page.favorite')}
            onClick={() => {
              const next = !isFavorite
              setIsFavorite(next)
              scheduleSave({ isFavorite: next }, true)
            }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 2.1l1.78 3.6 3.98.58-2.88 2.8.68 3.96L8 11.17l-3.56 1.87.68-3.96-2.88-2.8 3.98-.58L8 2.1z" />
            </svg>
          </button>
          <div style={{ position: 'relative' }} onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="mn-icon-btn"
              title={t('sidebar.more')}
              aria-label={t('sidebar.more')}
              onClick={() => setActionsMenuOpen(v => !v)}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <circle cx="3.5" cy="8" r="1.25" />
                <circle cx="8" cy="8" r="1.25" />
                <circle cx="12.5" cy="8" r="1.25" />
              </svg>
            </button>
            {actionsMenuOpen && (
              <div className="mn-popover abs" style={{ right: 0, top: 34 }}>
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    const next = !isFullWidth
                    setIsFullWidth(next)
                    scheduleSave({ isFullWidth: next }, true)
                    setActionsMenuOpen(false)
                  }}
                >
                  <span className="mn-menu-icon">↔</span>
                  <span style={{ flex: 1 }}>{t('page.fullWidth')}</span>
                  {isFullWidth && <span style={{ fontWeight: 700, color: 'var(--dsw-alias-state-business-primary, #4f46e5)' }}>✓</span>}
                </button>
                <div className="mn-menu-sep" />
                {onAskDshAi && (
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setActionsMenuOpen(false)
                      onAskDshAi()
                    }}
                  >
                    <span className="mn-menu-icon">✦</span>
                    <span>{t('ai.askDsh')}</span>
                  </button>
                )}
                <button type="button" className="mn-menu-item" onClick={() => void handleCopyMarkdown()}>
                  <span className="mn-menu-icon">↓</span>
                  <span>{t('page.copyMarkdown')}</span>
                </button>
                <button type="button" className="mn-menu-item" onClick={() => void handleExportMarkdown()}>
                  <span className="mn-menu-icon">⤓</span>
                  <span>{t('page.exportMarkdown')}</span>
                </button>
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    setActionsMenuOpen(false)
                    onCreateChildPage(page.spaceId, page.id)
                  }}
                >
                  <span className="mn-menu-icon">+</span>
                  <span>{t('sidebar.addChild')}</span>
                </button>
                <div className="mn-menu-sep" />
                <button
                  type="button"
                  className="mn-menu-item danger"
                  onClick={() => {
                    setActionsMenuOpen(false)
                    onTrashPage({ ...page, title })
                  }}
                >
                  <span className="mn-menu-icon">🗑️</span>
                  <span>{t('page.moveToTrash')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      )}

      {/* Scrollable Page Body */}
      <div className="mn-scroll-area">
        {coverStyle && (
          <div className="mn-cover" style={{ background: coverStyle }}>
            <div className={`mn-cover-actions${coverPickerOpen ? ' open' : ''}`} onClick={e => e.stopPropagation()}>
              <button type="button" className="mn-cover-btn" onClick={() => setCoverPickerOpen(v => !v)}>
                {t('page.changeCover')}
              </button>
              <button type="button" className="mn-cover-btn" onClick={() => coverInputRef.current?.click()}>
                {t('page.uploadCover')}
              </button>
              <button
                type="button"
                className="mn-cover-btn"
                onClick={() => {
                  setCover(null)
                  setCoverPickerOpen(false)
                  scheduleSave({ cover: null }, true)
                }}
              >
                {t('page.removeCover')}
              </button>
            </div>
            {coverPickerOpen && (
              <div className="mn-popover abs" style={{ right: 20, bottom: 48 }} onClick={e => e.stopPropagation()}>
                <div className="mn-cover-grid">
                  {COVER_PRESETS.map(preset => (
                    <button
                      key={preset.id}
                      type="button"
                      className="mn-cover-swatch"
                      title={preset.label}
                      style={{ background: preset.style }}
                      onClick={() => {
                        setCover(preset.id)
                        setCoverPickerOpen(false)
                        scheduleSave({ cover: preset.id }, true)
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className={`mn-page-container${isFullWidth ? ' full-width' : ''}`}>
          {/* Page Header */}
          <div className="mn-page-header" onClick={e => e.stopPropagation()}>
            <div className={`mn-header-controls${(!icon || !cover || iconPickerOpen || coverPickerOpen) ? ' visible' : ''}`}>
              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  className="mn-subtle-btn"
                  onClick={() => {
                    setCoverPickerOpen(false)
                    setIconPickerOpen(v => !v)
                  }}
                >
                  {icon ? t('page.changeIcon') : `☺ ${t('page.addIcon')}`}
                </button>
                {iconPickerOpen && !icon && (
                  <div className="mn-popover abs" style={{ left: 0, top: 28, width: 272 }}>
                    <div className="mn-emoji-grid">
                      {CURATED_EMOJIS.map(em => (
                        <button
                          key={em}
                          type="button"
                          className="mn-emoji-btn"
                          onClick={() => {
                            setIcon(em)
                            setIconPickerOpen(false)
                            scheduleSave({ icon: em }, true)
                          }}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {!cover && (
                <div style={{ position: 'relative' }}>
                  <button
                    type="button"
                    className="mn-subtle-btn"
                    onClick={() => {
                      setIconPickerOpen(false)
                      setCoverPickerOpen(v => !v)
                    }}
                  >
                    🖼 {t('page.addCover')}
                  </button>
                  {coverPickerOpen && (
                    <div className="mn-popover abs" style={{ left: 0, top: 28 }}>
                      <div className="mn-cover-grid">
                        {COVER_PRESETS.map(preset => (
                          <button
                            key={preset.id}
                            type="button"
                            className="mn-cover-swatch"
                            title={preset.label}
                            style={{ background: preset.style }}
                            onClick={() => {
                              setCover(preset.id)
                              setCoverPickerOpen(false)
                              scheduleSave({ cover: preset.id }, true)
                            }}
                          />
                        ))}
                      </div>
                      <div className="mn-menu-sep" />
                      <button
                        type="button"
                        className="mn-menu-item"
                        onClick={() => coverInputRef.current?.click()}
                      >
                        <span className="mn-menu-icon">↑</span>
                        <span>{t('page.uploadCover')}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {icon && (
              <div className="mn-page-icon-row">
                <button
                  type="button"
                  className="mn-page-icon-btn"
                  onClick={() => {
                    setCoverPickerOpen(false)
                    setIconPickerOpen(v => !v)
                  }}
                >
                  {icon}
                </button>
                {iconPickerOpen && (
                  <div className="mn-popover abs" style={{ left: 0, top: 62, width: 272 }}>
                    <div className="mn-emoji-grid">
                      {CURATED_EMOJIS.map(em => (
                        <button
                          key={em}
                          type="button"
                          className="mn-emoji-btn"
                          onClick={() => {
                            setIcon(em)
                            setIconPickerOpen(false)
                            scheduleSave({ icon: em }, true)
                          }}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                    <div className="mn-menu-sep" />
                    <button
                      type="button"
                      className="mn-menu-item danger"
                      onClick={() => {
                        setIcon(null)
                        setIconPickerOpen(false)
                        scheduleSave({ icon: null }, true)
                      }}
                    >
                      <span className="mn-menu-icon">✕</span>
                      <span>{t('page.removeIcon')}</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            <input
              ref={titleInputRef}
              type="text"
              className="mn-title-input"
              value={title}
              placeholder={t('page.titlePlaceholder')}
              onCompositionStart={() => { isComposingRef.current = true }}
              onCompositionEnd={(e) => {
                isComposingRef.current = false
                scheduleSave({ title: e.currentTarget.value })
              }}
              onChange={(e) => {
                const next = e.target.value
                setTitle(next)
                scheduleSave({ title: next })
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  editor?.commands.focus('start')
                }
              }}
            />
          </div>

          {/* Compact Editable Property Table for full-page database rows */}
          {bundle.databaseId && !hideTopbar && rowTableProps.length > 0 && (
            <div
              className="mn-db-peek-props"
              style={{
                padding: '10px 0 14px',
                marginBottom: 14,
                borderTop: '1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))',
                borderBottom: '1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08))',
              }}
            >
              {rowTableProps.map((prop) => {
                const meta = PROPERTY_TYPE_META[prop.type]
                return (
                  <div key={prop.id} className="mn-db-peek-prop-row">
                    <div className="mn-db-peek-prop-label" title={prop.name}>
                      <span style={{ fontSize: 12, opacity: 0.72, width: 16, textAlign: 'center', flexShrink: 0 }}>
                        {meta.icon}
                      </span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {prop.name}
                      </span>
                    </div>
                    <div className="mn-db-peek-prop-value">
                      <PropertyCell
                        property={prop}
                        row={rowForPropsTable}
                        value={rowProps[prop.id]}
                        relationTargets={prop.type === 'relation' ? parentRelTargets[prop.id] : undefined}
                        onChange={(nextVal) => void handleUpdateRowProperty(prop, nextVal)}
                        onCreateOption={parentDb ? handleCreateRowOption : undefined}
                        onOpenRow={handleOpenRowBridge}
                        t={t}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Editor Area with Coordinate-Tracked 6-dot Block Handle */}
          <div
            ref={editorWrapRef}
            className="mn-editor-wrap"
            onMouseEnter={() => {
              if (leaveTimerRef.current !== null) {
                window.clearTimeout(leaveTimerRef.current)
                leaveTimerRef.current = null
              }
            }}
            onMouseMove={(e) => {
              if (leaveTimerRef.current !== null) {
                window.clearTimeout(leaveTimerRef.current)
                leaveTimerRef.current = null
              }
              if (!editor || !editorWrapRef.current || draggingBlock) return
              if ((e.target as HTMLElement | null)?.closest('.mn-block-handle')) return
              const hit = getTopLevelBlockAtY(editor, editorWrapRef.current, e.clientY)
              setHoveredBlock(hit)
            }}
            onMouseLeave={() => {
              if (blockMenuPos || draggingBlock) return
              if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current)
              leaveTimerRef.current = window.setTimeout(() => {
                leaveTimerRef.current = null
                setHoveredBlock(null)
              }, 180)
            }}
          >
            {hoveredBlock && (
              <button
                type="button"
                className="mn-block-handle"
                style={{ top: hoveredBlock.top, left: hoveredBlock.left }}
                title="Drag to move · Click for options"
                onMouseEnter={() => {
                  if (leaveTimerRef.current !== null) {
                    window.clearTimeout(leaveTimerRef.current)
                    leaveTimerRef.current = null
                  }
                }}
                onMouseMove={() => {
                  if (leaveTimerRef.current !== null) {
                    window.clearTimeout(leaveTimerRef.current)
                    leaveTimerRef.current = null
                  }
                }}
                onMouseDown={(e) => {
                  if (e.button !== 0) return
                  e.preventDefault()
                  didDragRef.current = false
                  const startY = e.clientY
                  const block = hoveredBlock
                  const onFirstMove = (mv: MouseEvent) => {
                    if (Math.abs(mv.clientY - startY) > 4) {
                      didDragRef.current = true
                      cleanup()
                      setDraggingBlock(block)
                    }
                  }
                  const onUp = () => {
                    cleanup()
                  }
                  const cleanup = () => {
                    window.removeEventListener('mousemove', onFirstMove)
                    window.removeEventListener('mouseup', onUp)
                  }
                  window.addEventListener('mousemove', onFirstMove)
                  window.addEventListener('mouseup', onUp)
                }}
                onClick={(e) => {
                  e.stopPropagation()
                  if (didDragRef.current) {
                    didDragRef.current = false
                    return
                  }
                  const rect = e.currentTarget.getBoundingClientRect()
                  setBlockMenuPos({ x: rect.left, y: rect.bottom + 4, block: hoveredBlock })
                }}
                aria-label="Block menu"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                  <circle cx="4.5" cy="3" r="1.2" />
                  <circle cx="9.5" cy="3" r="1.2" />
                  <circle cx="4.5" cy="7" r="1.2" />
                  <circle cx="9.5" cy="7" r="1.2" />
                  <circle cx="4.5" cy="11" r="1.2" />
                  <circle cx="9.5" cy="11" r="1.2" />
                </svg>
              </button>
            )}

            {dropIndicatorTop !== null && (
              <div className="mn-drop-indicator" style={{ top: dropIndicatorTop }} />
            )}

            <DatabaseEmbedProvider
              t={t}
              onOpenRow={handleOpenRowBridge}
              onOpenDatabasePage={handleOpenDbPageBridge}
              availableDatabases={availableDatabases}
              refreshKey={dbRefreshKey}
            >
              <EditorContent editor={editor} />
            </DatabaseEmbedProvider>
          </div>

          {/* Collapsible Backlinks Footer */}
          <section className="mn-backlinks">
            <button
              type="button"
              className="mn-backlinks-toggle"
              onClick={() => setBacklinksOpen(v => !v)}
            >
              <span>{backlinksOpen ? '▾' : '▸'}</span>
              <span>{t('page.backlinks', { count: backlinks.length })}</span>
            </button>
            {backlinksOpen && (
              <div className="mn-backlinks-list">
                {backlinks.length === 0 ? (
                  <div className="mn-tree-empty" style={{ paddingLeft: 4 }}>
                    {t('page.noBacklinks')}
                  </div>
                ) : (
                  backlinks.map(link => (
                    <button
                      key={link.id}
                      type="button"
                      className="mn-backlink-item"
                      onClick={() => onNavigatePage(link.id)}
                    >
                      <span>{link.icon || '📄'}</span>
                      <span>{link.title || t('page.untitled')}</span>
                    </button>
                  ))
                )}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Inline AI Assistant Panel (/ai & selection bubble) */}
      {aiPanel && editor && (
        <AiInlinePanel
          t={t}
          mode={aiPanel.mode}
          editor={editor}
          anchor={aiPanel.anchor}
          selectionRange={aiPanel.selectionRange}
          selectedText={aiPanel.selectedText}
          pageContext={aiPanel.pageContext}
          onClose={() => setAiPanel(null)}
          onApplied={() => scheduleSave({ contentJson: editor.getJSON() }, true)}
          onToast={onToast}
        />
      )}

      {/* Hidden File Inputs */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file && editor) void uploadAndInsertImage(editor, file)
        }}
      />
      <input
        ref={coverInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) void handleCoverUpload(file)
        }}
      />

      {/* Slash Command / Inline Page Link Popover (portaled to body) */}
      {triggerMenu && editor && typeof document !== 'undefined' && createPortal(
        <div
          className="mn-popover"
          style={{
            left: Math.max(8, Math.min(triggerMenu.left, window.innerWidth - 280)),
            top: Math.max(8, Math.min(triggerMenu.top, window.innerHeight - 320)),
            width: 268,
            zIndex: 9100,
          }}
          onMouseDown={e => e.preventDefault()}
        >
          {triggerMenu.kind === 'slash' ? (
            filteredSlash.length === 0 ? (
              <div className="mn-tree-empty" style={{ paddingLeft: 8 }}>{t('slash.noResults')}</div>
            ) : (
              filteredSlash.map((cmd, idx) => (
                <button
                  key={cmd.id}
                  type="button"
                  className={`mn-menu-item${idx === triggerIndex ? ' active' : ''}`}
                  onMouseEnter={() => setTriggerIndex(idx)}
                  onClick={() => executeSlash(editor, cmd, triggerMenu.range)}
                >
                  <span className="mn-menu-icon">{cmd.icon}</span>
                  <span className="mn-menu-meta">
                    <span>{t(cmd.labelKey)}</span>
                    <span className="mn-menu-desc">{cmd.desc}</span>
                  </span>
                </button>
              ))
            )
          ) : (
            filteredPages.length === 0 ? (
              <div className="mn-tree-empty" style={{ paddingLeft: 8 }}>{t('link.noPages')}</div>
            ) : (
              filteredPages.map((target, idx) => (
                <button
                  key={target.id}
                  type="button"
                  className={`mn-menu-item${idx === triggerIndex ? ' active' : ''}`}
                  onMouseEnter={() => setTriggerIndex(idx)}
                  onClick={() => executePageLink(editor, target, triggerMenu.range)}
                >
                  <span className="mn-menu-icon">{target.icon || '📄'}</span>
                  <span className="mn-tree-label">{target.title || t('page.untitled')}</span>
                </button>
              ))
            )
          )}
        </div>,
        document.body,
      )}

      {/* Table Floating Toolbar (compact two-level Notion/Feishu-style) */}
      {tableToolbar && !bubble && editor && typeof document !== 'undefined' && createPortal(
        (() => {
          const currentBg = String(
            editor.getAttributes('tableHeader').bgColor || editor.getAttributes('tableCell').bgColor || '',
          )
          const swatchMap: Record<string, string> = {
            '': 'transparent',
            gray: 'rgba(148, 163, 184, 0.28)',
            blue: 'rgba(59, 130, 246, 0.26)',
            green: 'rgba(16, 185, 129, 0.26)',
            amber: 'rgba(245, 158, 11, 0.28)',
            red: 'rgba(239, 68, 68, 0.25)',
          }
          const canMerge = editor.can().mergeCells()
          const canSplit = editor.can().splitCell()

          return (
            <div
              className="mn-table-toolbar"
              style={{ left: tableToolbar.left, top: tableToolbar.top }}
              onMouseDown={e => e.preventDefault()}
              onClick={e => e.stopPropagation()}
            >
              <button
                type="button"
                className="mn-table-toolbar-btn"
                title={t('table.addRowAfter')}
                onClick={() => {
                  editor.chain().focus().addRowAfter().run()
                  scheduleSave({ contentJson: editor.getJSON() })
                }}
              >
                {t('table.addRow')}
              </button>
              <button
                type="button"
                className="mn-table-toolbar-btn"
                title={t('table.addColAfter')}
                onClick={() => {
                  editor.chain().focus().addColumnAfter().run()
                  scheduleSave({ contentJson: editor.getJSON() })
                }}
              >
                {t('table.addCol')}
              </button>
              <div className="mn-table-toolbar-sep" />
              {([
                ['left', '◧', 'table.alignLeft'],
                ['center', '◫', 'table.alignCenter'],
                ['right', '◨', 'table.alignRight'],
              ] as const).map(([align, icon, labelKey]) => {
                const active = (editor.getAttributes('tableHeader').align || editor.getAttributes('tableCell').align) === align
                return (
                  <button
                    key={align}
                    type="button"
                    className={`mn-table-toolbar-btn${active ? ' active' : ''}`}
                    title={t(labelKey)}
                    onClick={() => {
                      editor.chain().focus().setCellAttribute('align', align).run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    {icon}
                  </button>
                )
              })}
              {(canMerge || canSplit) && <div className="mn-table-toolbar-sep" />}
              {canMerge && (
                <button
                  type="button"
                  className="mn-table-toolbar-btn"
                  title={t('table.mergeCells')}
                  onClick={() => {
                    editor.chain().focus().mergeCells().run()
                    scheduleSave({ contentJson: editor.getJSON() })
                  }}
                >
                  ⊞
                </button>
              )}
              {canSplit && (
                <button
                  type="button"
                  className="mn-table-toolbar-btn"
                  title={t('table.splitCell')}
                  onClick={() => {
                    editor.chain().focus().splitCell().run()
                    scheduleSave({ contentJson: editor.getJSON() })
                  }}
                >
                  ⊟
                </button>
              )}
              <div className="mn-table-toolbar-sep" />
              <button
                type="button"
                className={`mn-table-toolbar-btn mn-table-color-trigger${tableSubmenu === 'color' ? ' active' : ''}`}
                title={t('table.cellBg')}
                onClick={() => setTableSubmenu(prev => (prev === 'color' ? null : 'color'))}
              >
                <span className="mn-table-color-dot" style={{ background: swatchMap[currentBg] ?? 'transparent' }} />
                <span className="mn-bubble-caret" aria-hidden="true">▾</span>
              </button>
              <button
                type="button"
                className={`mn-table-toolbar-btn${tableSubmenu === 'more' ? ' active' : ''}`}
                title={t('table.more')}
                aria-label={t('table.more')}
                onClick={() => setTableSubmenu(prev => (prev === 'more' ? null : 'more'))}
              >
                ⋯
              </button>

              {tableSubmenu === 'color' && (
                <div className="mn-table-subpop" onClick={e => e.stopPropagation()}>
                  <div className="mn-table-swatches">
                    {Object.entries(swatchMap).map(([id, swatchColor]) => (
                      <button
                        key={id || 'none'}
                        type="button"
                        className={`mn-table-swatch${currentBg === id ? ' active' : ''}`}
                        style={{ background: swatchColor }}
                        title={id || t('block.bgNone')}
                        onClick={() => {
                          editor.chain().focus().setCellAttribute('bgColor', id || null).run()
                          scheduleSave({ contentJson: editor.getJSON() })
                        }}
                      >
                        {id ? '' : '∅'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tableSubmenu === 'more' && (
                <div className="mn-table-subpop more" onClick={e => e.stopPropagation()}>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().addRowBefore().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">↑</span>
                    <span>{t('table.addRowBefore')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().addRowAfter().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">↓</span>
                    <span>{t('table.addRowAfter')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().addColumnBefore().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">←</span>
                    <span>{t('table.addColBefore')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().addColumnAfter().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">→</span>
                    <span>{t('table.addColAfter')}</span>
                  </button>
                  <div className="mn-menu-sep" />
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().deleteRow().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">−</span>
                    <span>{t('table.deleteRow')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().deleteColumn().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">−</span>
                    <span>{t('table.deleteCol')}</span>
                  </button>
                  <div className="mn-menu-sep" />
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().toggleHeaderRow().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">▤</span>
                    <span>{t('table.toggleHeader')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().toggleHeaderColumn().run()
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">▥</span>
                    <span>{t('table.toggleHeaderCol')}</span>
                  </button>
                  <button
                    type="button"
                    className="mn-menu-item"
                    onClick={() => {
                      setTableSubmenu(null)
                      equalizeActiveTableColumns(editor)
                    }}
                  >
                    <span className="mn-menu-icon">⇆</span>
                    <span>{t('table.equalizeCols')}</span>
                  </button>
                  <div className="mn-menu-sep" />
                  <button
                    type="button"
                    className="mn-menu-item danger"
                    onClick={() => {
                      setTableSubmenu(null)
                      editor.chain().focus().deleteTable().run()
                      setTableToolbar(null)
                      scheduleSave({ contentJson: editor.getJSON() })
                    }}
                  >
                    <span className="mn-menu-icon">🗑️</span>
                    <span>{t('table.deleteTable')}</span>
                  </button>
                </div>
              )}
            </div>
          )
        })(),
        document.body,
      )}

      {bubble && editor && typeof document !== 'undefined' && createPortal(
        <div
          className="mn-bubble"
          style={{ left: bubble.left, top: bubble.top }}
          onClick={e => e.stopPropagation()}
        >
          <button
            type="button"
            className="mn-bubble-btn ai"
            title={t('ai.bubbleTooltip')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              const { from, to } = editor.state.selection
              const selected = editor.state.doc.textBetween(from, to, '\n')
              const pageText = editor.getText({ blockSeparator: '\n\n' }).slice(0, 6000)
              setAiPanel({
                mode: 'selection',
                anchor: { left: bubble.left, top: bubble.top + 42 },
                selectionRange: { from, to },
                selectedText: selected,
                pageContext: `${title ? `# ${title}\n\n` : ''}${pageText}`,
              })
              setBubble(null)
              setBubbleSubmenu(null)
            }}
          >
            <span aria-hidden="true">✦</span>
            <span>{t('ai.bubbleLabel')}</span>
          </button>
          <div className="mn-bubble-sep" />
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('bold') ? ' active' : ''}`}
            title={t('bubble.bold')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <b>B</b>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('italic') ? ' active' : ''}`}
            title={t('bubble.italic')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <i>I</i>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('underline') ? ' active' : ''}`}
            title={t('bubble.underline')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <u>U</u>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('strike') ? ' active' : ''}`}
            title={t('bubble.strike')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <s>S</s>
          </button>
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('code') ? ' active' : ''}`}
            title={t('bubble.code')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => editor.chain().focus().toggleCode().run()}
          >
            {'</>'}
          </button>
          <div className="mn-bubble-sep" />
          <button
            type="button"
            className={`mn-bubble-btn${editor.isActive('link') || bubbleSubmenu === 'link' ? ' active' : ''}`}
            title={t('bubble.link')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              captureBubbleSelection()
              const currentHref = String(editor.getAttributes('link').href || '')
              setLinkInput(currentHref)
              setLinkError(null)
              setBubbleSubmenu(prev => (prev === 'link' ? null : 'link'))
            }}
          >
            🔗
          </button>
          <button
            type="button"
            className={`mn-bubble-btn mn-bubble-color-btn${bubbleSubmenu === 'color' ? ' active' : ''}`}
            title={t('bubble.color')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              captureBubbleSelection()
              setLinkError(null)
              setBubbleSubmenu(prev => (prev === 'color' ? null : 'color'))
            }}
          >
            <span
              className="mn-bubble-color-glyph"
              style={{
                color: (editor.getAttributes('textStyle').color as string | undefined) || undefined,
                background: (editor.getAttributes('highlight').color as string | undefined) || undefined,
              }}
            >
              A
            </span>
            <span className="mn-bubble-caret" aria-hidden="true">▾</span>
          </button>
          <button
            type="button"
            className="mn-bubble-btn"
            title={t('bubble.clearFormat')}
            onMouseDown={e => e.preventDefault()}
            onClick={() => {
              setBubbleSubmenu(null)
              editor.chain().focus().unsetAllMarks().run()
            }}
          >
            Tx
          </button>
          <div className="mn-bubble-sep" />
          <select
            className="mn-bubble-btn"
            style={{ fontSize: 12, paddingRight: 2 }}
            value={
              editor.isActive('heading', { level: 1 }) ? 'h1'
                : editor.isActive('heading', { level: 2 }) ? 'h2'
                  : editor.isActive('heading', { level: 3 }) ? 'h3'
                    : 'paragraph'
            }
            onChange={(e) => {
              const v = e.target.value
              if (v === 'paragraph') editor.chain().focus().setParagraph().run()
              else if (v === 'h1') editor.chain().focus().setHeading({ level: 1 }).run()
              else if (v === 'h2') editor.chain().focus().setHeading({ level: 2 }).run()
              else if (v === 'h3') editor.chain().focus().setHeading({ level: 3 }).run()
            }}
          >
            <option value="paragraph">{t('block.paragraph')}</option>
            <option value="h1">{t('block.h1')}</option>
            <option value="h2">{t('block.h2')}</option>
            <option value="h3">{t('block.h3')}</option>
          </select>
        </div>,
        document.body,
      )}

      {/* Selection Bubble Secondary Popover (Link / Color) */}
      {bubble && bubbleSubmenu && editor && typeof document !== 'undefined' && createPortal(
        (() => {
          const popWidth = bubbleSubmenu === 'link' ? 320 : 260
          const estHeight = bubbleSubmenu === 'link' ? 104 : 248
          const left = Math.max(12, Math.min(bubble.left, window.innerWidth - popWidth - 12))
          const top = bubble.top + 42 + estHeight > window.innerHeight - 12 && bubble.top - estHeight - 8 >= 12
            ? bubble.top - estHeight - 8
            : Math.min(bubble.top + 42, Math.max(12, window.innerHeight - estHeight - 12))
          const activeTextColor = String(editor.getAttributes('textStyle').color || '').toLowerCase()
          const activeBgColor = String(editor.getAttributes('highlight').color || '').toLowerCase()
          const activeHref = String(editor.getAttributes('link').href || '')

          return (
            <div
              className="mn-bubble-subpop"
              style={{ left, top }}
              onClick={e => e.stopPropagation()}
            >
              {bubbleSubmenu === 'link' ? (
                <form
                  className="mn-link-pop"
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleLinkSubmit()
                  }}
                >
                  <div className="mn-link-row">
                    <input
                      ref={linkInputRef}
                      type="text"
                      className="mn-link-input"
                      placeholder={t('bubble.linkPlaceholder')}
                      value={linkInput}
                      onChange={(e) => {
                        setLinkInput(e.target.value)
                        if (linkError) setLinkError(null)
                      }}
                    />
                    <button type="submit" className="mn-link-apply">
                      {t('bubble.linkApply')}
                    </button>
                  </div>
                  {linkError && <div className="mn-subpop-err">{linkError}</div>}
                  {activeHref && (
                    <div className="mn-link-actions">
                      <button
                        type="button"
                        className="mn-link-action-btn"
                        onClick={() => {
                          const safe = normalizeLinkUrl(activeHref)
                          if (safe) window.open(safe, '_blank', 'noopener,noreferrer')
                        }}
                      >
                        <span aria-hidden="true">↗</span>
                        <span>{t('bubble.linkOpen')}</span>
                      </button>
                      <button
                        type="button"
                        className="mn-link-action-btn danger"
                        onClick={() => {
                          withSavedSelection(c => c.extendMarkRange('link').unsetLink())
                          setLinkInput('')
                          setLinkError(null)
                          setBubbleSubmenu(null)
                        }}
                      >
                        <span aria-hidden="true">×</span>
                        <span>{t('bubble.linkRemove')}</span>
                      </button>
                    </div>
                  )}
                </form>
              ) : (
                <div className="mn-color-pop">
                  {recentColors.length > 0 && (
                    <div className="mn-color-section">
                      <div className="mn-color-section-title">{t('bubble.recentColors')}</div>
                      <div className="mn-color-recent-row">
                        {recentColors.map((entry, idx) => (
                          <button
                            key={`${entry.kind}:${entry.value}:${idx}`}
                            type="button"
                            className="mn-color-chip"
                            title={`${entry.kind === 'text' ? t('bubble.textColor') : t('bubble.bgColor')}: ${entry.value}`}
                            style={entry.kind === 'text' ? { color: entry.value } : { background: entry.value }}
                            onMouseDown={e => e.preventDefault()}
                            onClick={() => {
                              if (entry.kind === 'text') applyTextColor(entry.value, true)
                              else applyBgColor(entry.value, true)
                            }}
                          >
                            A
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mn-color-section">
                    <div className="mn-color-section-title">{t('bubble.textColor')}</div>
                    <div className="mn-color-grid">
                      {TEXT_COLORS.map((c) => {
                        const isSelected = c.value
                          ? activeTextColor === c.value.toLowerCase()
                          : !activeTextColor
                        return (
                          <button
                            key={`tc_${c.id || 'default'}`}
                            type="button"
                            className={`mn-color-chip${isSelected ? ' active' : ''}`}
                            title={c.label}
                            style={{ color: c.value || undefined }}
                            onMouseDown={e => e.preventDefault()}
                            onClick={() => applyTextColor(c.value, Boolean(c.value))}
                          >
                            A
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mn-color-section">
                    <div className="mn-color-section-title">{t('bubble.bgColor')}</div>
                    <div className="mn-color-grid">
                      {HIGHLIGHT_COLORS.map((h) => {
                        const isSelected = h.value
                          ? activeBgColor === h.value.toLowerCase()
                          : !activeBgColor
                        return (
                          <button
                            key={`bg_${h.id || 'default'}`}
                            type="button"
                            className={`mn-color-chip${isSelected ? ' active' : ''}`}
                            title={h.label}
                            style={{ background: h.value || undefined }}
                            onMouseDown={e => e.preventDefault()}
                            onClick={() => applyBgColor(h.value, Boolean(h.value))}
                          >
                            A
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })(),
        document.body,
      )}

      {/* Floating Database Embed Picker Modal */}
      {dbPickerMode && (
        <div
          className="mn-modal-backdrop"
          style={{ zIndex: 8700 }}
          onClick={() => setDbPickerMode(null)}
        >
          <div
            style={{ width: 'min(440px, calc(100vw - 32px))' }}
            onClick={e => e.stopPropagation()}
          >
            <DatabaseEmbedPicker
              spaceId={page.spaceId}
              parentId={page.id}
              mode={dbPickerMode}
              availableDatabases={availableDatabases}
              t={t}
              onDatabaseCreated={() => onDatabasesChanged?.()}
              onSelect={handleInsertDatabaseEmbed}
              onCancel={() => setDbPickerMode(null)}
            />
          </div>
        </div>
      )}

      {/* 6-dot Block Action Menu (portaled to body for reliable Electron clicking) */}
      {blockMenuPos && typeof document !== 'undefined' && createPortal(
        <div
          className="mn-popover"
          style={{
            left: Math.max(8, Math.min(blockMenuPos.x, window.innerWidth - 230)),
            top: Math.max(8, Math.min(blockMenuPos.y, window.innerHeight - 360)),
            width: 215,
            zIndex: 9200,
          }}
          onClick={e => e.stopPropagation()}
        >
          <div className="mn-menu-label">{t('block.turnInto')}</div>
          {[
            ['paragraph', 'block.paragraph', '¶'],
            ['h1', 'block.h1', 'H1'],
            ['h2', 'block.h2', 'H2'],
            ['h3', 'block.h3', 'H3'],
            ['taskList', 'block.taskList', '☑'],
            ['bulletList', 'block.bulletList', '•'],
            ['quote', 'block.quote', '❝'],
            ['code', 'block.code', '</>'],
          ].map(([id, key, ico]) => (
            <button
              key={id}
              type="button"
              className="mn-menu-item"
              onClick={() => applyBlockAction('turn', blockMenuPos.block, id)}
            >
              <span className="mn-menu-icon">{ico}</span>
              <span>{t(key)}</span>
            </button>
          ))}
          <div className="mn-menu-sep" />
          <div className="mn-menu-label">{t('block.bgColor')}</div>
          <div className="mn-color-row">
            {BLOCK_BG_COLORS.map(bg => (
              <button
                key={bg.id || 'none'}
                type="button"
                className="mn-swatch"
                title={bg.label}
                style={{ background: bg.color }}
                onClick={() => applyBlockAction('bg', blockMenuPos.block, bg.id)}
              >
                {bg.id ? '' : '∅'}
              </button>
            ))}
          </div>
          <div className="mn-menu-sep" />
          <button
            type="button"
            className="mn-menu-item"
            onClick={() => applyBlockAction('duplicate', blockMenuPos.block)}
          >
            <span className="mn-menu-icon">⧉</span>
            <span>{t('block.duplicate')}</span>
          </button>
          <button
            type="button"
            className="mn-menu-item danger"
            onClick={() => applyBlockAction('delete', blockMenuPos.block)}
          >
            <span className="mn-menu-icon">🗑️</span>
            <span>{t('block.delete')}</span>
          </button>
        </div>,
        document.body,
      )}
    </div>
  )
}
