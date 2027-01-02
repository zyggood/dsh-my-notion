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
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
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

import { looksLikeMarkdown, markdownToDoc, parseFrontmatter } from '../../shared/markdown-doc.js'
import { notionApi } from '../api'
import { sanitizeSuggestedFilename, saveFileWithNativeDialog } from '../lib/native-save'
import {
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
  FileAttachment,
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
import { AiInlinePanel } from './AiInlinePanel'
import { EditorOutline } from './editor/EditorOutline'
import { EditorRevisionsDrawer } from './editor/EditorRevisionsDrawer'
import { generateId } from './PropertyCell'
import {
  SAVE_DEBOUNCE_MS,
  detectTrigger,
  getTopLevelBlockAtY,
  isCellSelection,
  readRecentColors,
  writeRecentColors,
  type BubbleState,
  type HoveredBlock,
  type RecentColorEntry,
  type SaveStatus,
  type TriggerMenuState,
} from './editor/editor-helpers'
import { EditorBlockMenu } from './editor/EditorBlockMenu'
import { EditorBubbleToolbar } from './editor/EditorBubbleToolbar'
import { EditorCover, EditorPageHeader, EditorRowPropsTable } from './editor/EditorPageHeader'
import { EditorTableToolbar } from './editor/EditorTableToolbar'
import { EditorTopbar } from './editor/EditorTopbar'
import { EditorTriggerMenu } from './editor/EditorTriggerMenu'

const EDITOR_MODE_KEY = 'dsh-my-notion.editor-mode'
type EditorMode = 'rich' | 'source' | 'split'

function readInitialEditorMode(): EditorMode {
  try {
    const val = typeof localStorage !== 'undefined' ? localStorage.getItem(EDITOR_MODE_KEY) : null
    if (val === 'source' || val === 'split' || val === 'rich') return val
  } catch {
    // Ignore storage unavailability.
  }
  return 'rich'
}

function writeEditorMode(mode: EditorMode): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(EDITOR_MODE_KEY, mode)
  } catch {
    // Ignore storage unavailability.
  }
}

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

export const NotionEditor = memo(function NotionEditor(props: NotionEditorProps): JSX.Element {
  const {
    t, bundle, allPages, sidebarCollapsed, hideTopbar = false, topbarLeading = null, topbarExtra = null,
    availableDatabases, dbRefreshKey = 0,
    onExpandSidebar, onNavigatePage, onCreateChildPage, onTrashPage,
    onPageSaved, onOpenRow, onOpenDatabasePage, onDatabasesChanged, onRowPropsUpdated, onAskDshAi, onToast,
  } = props

  const page = bundle.page
  const isLocalMarkdown = page.storageKind === 'local_markdown'
  const [title, setTitle] = useState(page.title)
  const [icon, setIcon] = useState<string | null>(page.icon)
  const [cover, setCover] = useState<string | null>(page.cover)
  const [isFavorite, setIsFavorite] = useState(page.isFavorite)
  const [isFullWidth, setIsFullWidth] = useState(page.isFullWidth)
  const [isLocked, setIsLocked] = useState(Boolean(page.isLocked))
  const [editorMode, setEditorMode] = useState<EditorMode>(() => readInitialEditorMode())
  const [rawMarkdown, setRawMarkdown] = useState<string>(page.rawMarkdown ?? '')
  const [frontmatterOpen, setFrontmatterOpen] = useState(false)
  const [externalConflict, setExternalConflict] = useState<{
    diskHash: string
    diskMarkdown?: string
    diskMtimeMs?: number
  } | null>(null)
  const [outlineOpen, setOutlineOpen] = useState(false)
  const [revisionsOpen, setRevisionsOpen] = useState(false)
  const [fileAccept, setFileAccept] = useState<string>('')
  const [wordStats, setWordStats] = useState<{ words: number; minutes: number }>({ words: 0, minutes: 1 })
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
  const sourceTextareaRef = useRef<HTMLTextAreaElement | null>(null)
  const titleInputRef = useRef<HTMLInputElement | null>(null)
  const imageInputRef = useRef<HTMLInputElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const coverInputRef = useRef<HTMLInputElement | null>(null)
  const pageIdRef = useRef(page.id)
  const isLocalRef = useRef(isLocalMarkdown)
  const spaceIdRef = useRef(page.spaceId)
  const lastKnownHashRef = useRef<string | null>(page.localHash ?? null)
  const editorModeRef = useRef<EditorMode>(editorMode)
  const rawMarkdownRef = useRef<string>(rawMarkdown)
  const rawEditSeqRef = useRef(0)
  const inFlightSaveRef = useRef<Promise<void> | null>(null)
  const splitPreviewTimerRef = useRef<number | null>(null)
  const wordStatsTimerRef = useRef<number | null>(null)
  const hoverRafRef = useRef<number | null>(null)
  const pendingHoverRef = useRef<{ clientY: number; target: EventTarget | null } | null>(null)
  const handleDragCleanupRef = useRef<(() => void) | null>(null)
  const contentDirtyRef = useRef(false)
  const sourceDirtyRef = useRef(false)
  const editorRef = useRef<Editor | null>(null)
  const savingRef = useRef(false)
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

  isLocalRef.current = isLocalMarkdown
  spaceIdRef.current = page.spaceId
  editorModeRef.current = editorMode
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
    const list = filterSlashCommands(triggerMenu.query, t)
    if (isLocalMarkdown) {
      return list.filter(cmd => cmd.id !== 'database' && cmd.id !== 'linkedDatabase')
    }
    return list
  }, [triggerMenu, t, isLocalMarkdown])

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

  const pageByTitleInSpace = useMemo(() => {
    const map = new Map<string, PageMeta>()
    for (const p of allPages) {
      if (p.isTrashed || p.spaceId !== page.spaceId) continue
      const key = (p.title || '').trim().toLowerCase()
      if (key && !map.has(key)) map.set(key, p)
    }
    return map
  }, [allPages, page.spaceId])
  const pageByTitleRef = useRef(pageByTitleInSpace)
  pageByTitleRef.current = pageByTitleInSpace

  const flushSave = useCallback(async (overridePageId?: string, opts?: { force?: boolean }) => {
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current)
      saveTimerRef.current = null
    }
    if (contentDirtyRef.current && editorRef.current && editorModeRef.current === 'rich') {
      contentDirtyRef.current = false
      pendingPatchRef.current.contentJson = editorRef.current.getJSON()
    } else if (sourceDirtyRef.current && !isLocalRef.current) {
      sourceDirtyRef.current = false
      const parsed = markdownToDoc(rawMarkdownRef.current, {
        resolvePageLink: (targetTitle: string) => {
          const hit = pageByTitleRef.current.get(targetTitle.trim().toLowerCase())
          return hit ? { pageId: hit.id, title: hit.title } : null
        },
      })
      pendingPatchRef.current.contentJson = parsed
    }
    if (inFlightSaveRef.current) {
      await inFlightSaveRef.current
    }

    const runSaveLoop = async () => {
      const targetId = overridePageId || pageIdRef.current
      while (Object.keys(pendingPatchRef.current).length > 0 || (contentDirtyRef.current && editorRef.current && editorModeRef.current === 'rich' && pageIdRef.current === targetId) || (sourceDirtyRef.current && !isLocalRef.current && pageIdRef.current === targetId)) {
        if (contentDirtyRef.current && editorRef.current && editorModeRef.current === 'rich' && pageIdRef.current === targetId) {
          contentDirtyRef.current = false
          pendingPatchRef.current.contentJson = editorRef.current.getJSON()
        } else if (sourceDirtyRef.current && !isLocalRef.current && pageIdRef.current === targetId) {
          sourceDirtyRef.current = false
          const parsed = markdownToDoc(rawMarkdownRef.current, {
            resolvePageLink: (targetTitle: string) => {
              const hit = pageByTitleRef.current.get(targetTitle.trim().toLowerCase())
              return hit ? { pageId: hit.id, title: hit.title } : null
            },
          })
          pendingPatchRef.current.contentJson = parsed
        }
        if (Object.keys(pendingPatchRef.current).length === 0) break
        const patch = { ...pendingPatchRef.current }
        pendingPatchRef.current = {}
        const seqAtStart = rawEditSeqRef.current
        savingRef.current = true
        setSaveStatus('saving')
        try {
          const payload = {
            id: targetId,
            ...patch,
            ...(isLocalRef.current && lastKnownHashRef.current && !opts?.force
              ? { expectedHash: lastKnownHashRef.current }
              : {}),
            ...(opts?.force ? { force: true } : {}),
          }
          const res = await notionApi.savePageEnvelope(payload)
          if (!res.ok) {
            pendingPatchRef.current = { ...patch, ...pendingPatchRef.current }
            if (res.error.code === 'conflict' && pageIdRef.current === targetId) {
              setExternalConflict({
                diskHash: res.error.diskHash || '',
                diskMarkdown: res.error.diskMarkdown,
                diskMtimeMs: res.error.diskMtimeMs,
              })
            }
            if (pageIdRef.current === targetId) {
              setSaveStatus('error')
            }
            return
          }
          const saved = res.value
          const nextId = saved.page.id
          if (pageIdRef.current === targetId) {
            if (nextId !== targetId) {
              pageIdRef.current = nextId
            }
            if (saved.page.localHash) {
              lastKnownHashRef.current = saved.page.localHash
            }
            if (
              typeof saved.page.rawMarkdown === 'string'
              && rawEditSeqRef.current === seqAtStart
              && !('rawMarkdown' in pendingPatchRef.current)
            ) {
              rawMarkdownRef.current = saved.page.rawMarkdown
              setRawMarkdown(saved.page.rawMarkdown)
            }
            setExternalConflict(null)
            setBacklinks(saved.backlinks)
            setSaveStatus(Object.keys(pendingPatchRef.current).length > 0 ? 'dirty' : 'saved')
          }
          onPageSavedRef.current(saved.page, saved.backlinks)
          if (pageIdRef.current !== nextId && pageIdRef.current !== targetId) return
        } catch {
          // Restore patch so user can retry on next edit.
          pendingPatchRef.current = { ...patch, ...pendingPatchRef.current }
          if (pageIdRef.current === targetId) {
            setSaveStatus('error')
          }
          return
        } finally {
          savingRef.current = false
        }
      }
    }

    const promise = runSaveLoop()
    inFlightSaveRef.current = promise
    try {
      await promise
    } finally {
      if (inFlightSaveRef.current === promise) {
        inFlightSaveRef.current = null
      }
    }
  }, [])

  const scheduleSave = useCallback((patch: Record<string, unknown>, immediate = false) => {
    if ('contentJson' in patch) {
      contentDirtyRef.current = false
      sourceDirtyRef.current = false
    }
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
      const result = isLocalRef.current
        ? await notionApi.uploadLocalAsset(spaceIdRef.current, pageIdRef.current, file, file.name)
        : await notionApi.uploadImage(file, file.name)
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
    FileAttachment,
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
      triggerFileUpload: (accept?: string) => {
        setFileAccept(accept || '')
        window.setTimeout(() => fileInputRef.current?.click(), 0)
      },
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
      if (editorModeRef.current !== 'rich') return
      contentDirtyRef.current = true
      scheduleSave({})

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
        setBubble(prev => (prev === null ? prev : null))
        const nextTb = (selection.empty || cellSel) ? computeTableToolbar() : null
        setTableToolbar(prev => (prev && nextTb && prev.left === nextTb.left && prev.top === nextTb.top ? prev : nextTb))
        return
      }
      setTableToolbar(prev => (prev === null ? prev : null))
      try {
        const fromCoords = ed.view.coordsAtPos(selection.from)
        const toCoords = ed.view.coordsAtPos(selection.to)
        const midX = (fromCoords.left + toCoords.right) / 2
        const aboveTop = Math.min(fromCoords.top, toCoords.top) - 48
        const top = aboveTop < 64
          ? Math.min(window.innerHeight - 52, Math.max(fromCoords.bottom, toCoords.bottom) + 8)
          : aboveTop
        const nextBubble = {
          left: Math.min(Math.max(12, midX - 180), Math.max(12, window.innerWidth - 380)),
          top,
        }
        setBubble(prev => (prev && prev.left === nextBubble.left && prev.top === nextBubble.top ? prev : nextBubble))
      } catch {
        setBubble(prev => (prev === null ? prev : null))
      }
    },
    onTransaction: ({ editor: ed }) => {
      const { selection } = ed.state
      const cellSel = isCellSelection(selection)
      const inTable = ed.isActive('table')
      if (!inTable) {
        setTableToolbar(prev => (prev === null ? prev : null))
      }
      if (selection.empty || selection instanceof NodeSelection || cellSel) {
        setBubble(prev => (prev === null ? prev : null))
      }
    },
  })
  editorRef.current = editor

  // Flush pending edits & clean up timers/listeners when unmounting or unloading window.
  useEffect(() => {
    const onBeforeUnload = () => {
      if (Object.keys(pendingPatchRef.current).length > 0 || contentDirtyRef.current || sourceDirtyRef.current) {
        void flushSave(pageIdRef.current)
      }
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      if (splitPreviewTimerRef.current !== null) {
        window.clearTimeout(splitPreviewTimerRef.current)
        splitPreviewTimerRef.current = null
      }
      if (wordStatsTimerRef.current !== null) {
        window.clearTimeout(wordStatsTimerRef.current)
        wordStatsTimerRef.current = null
      }
      if (hoverRafRef.current !== null) {
        window.cancelAnimationFrame(hoverRafRef.current)
        hoverRafRef.current = null
      }
      if (handleDragCleanupRef.current) {
        handleDragCleanupRef.current()
        handleDragCleanupRef.current = null
      }
      void flushSave(pageIdRef.current)
    }
  }, [flushSave])

  // Sync state when a different page bundle loads.
  useEffect(() => {
    if (pageIdRef.current !== page.id) {
      void flushSave(pageIdRef.current)
      pageIdRef.current = page.id
      lastKnownHashRef.current = page.localHash ?? null
      rawEditSeqRef.current += 1
      contentDirtyRef.current = false
      sourceDirtyRef.current = false
      pendingPatchRef.current = {}
      setTitle(page.title)
      setIcon(page.icon)
      setCover(page.cover)
      setIsFavorite(page.isFavorite)
      setIsFullWidth(page.isFullWidth)
      setIsLocked(Boolean(page.isLocked))
      rawMarkdownRef.current = page.rawMarkdown ?? ''
      setRawMarkdown(page.rawMarkdown ?? '')
      setExternalConflict(null)
      setFrontmatterOpen(false)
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
      if (!isLocalMarkdown && (editorModeRef.current === 'source' || editorModeRef.current === 'split')) {
        void notionApi.exportMarkdown(page.id)
          .then((res) => {
            if (pageIdRef.current === page.id) {
              rawMarkdownRef.current = res.markdown
              setRawMarkdown(res.markdown)
            }
          })
          .catch(() => {})
      }
    } else {
      setBreadcrumbs(bundle.breadcrumbs)
      setBacklinks(bundle.backlinks)
      if (page.localHash && Object.keys(pendingPatchRef.current).length === 0) {
        lastKnownHashRef.current = page.localHash
      }
    }
  }, [bundle, page, editor, flushSave, isLocalMarkdown])

  // Enforce read-only lock mode (and split preview read-only) in TipTap.
  useEffect(() => {
    if (!editor) return
    editor.setEditable(!isLocked && editorMode === 'rich')
  }, [editor, isLocked, editorMode])

  const recomputeWordStats = useCallback((ed: Editor | null) => {
    if (!ed) return
    const text = ed.getText({ blockSeparator: '\n' }) || ''
    const cjk = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length
    const latin = (text.replace(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length
    const total = cjk + latin
    const minutes = Math.max(1, Math.ceil(cjk / 350 + latin / 200))
    setWordStats(prev => (prev.words === total && prev.minutes === minutes ? prev : { words: total, minutes }))
  }, [])

  const localRelPathRef = useRef<string | null>(page.localRelPath ?? null)
  localRelPathRef.current = page.localRelPath ?? null

  const resolveImageLocal = useCallback((src: string): string | undefined => {
    if (typeof src !== 'string') return undefined
    const trimmed = src.trim()
    if (!trimmed) return undefined
    if (/^(?:[a-zA-Z][a-zA-Z\d+.-]*:|\/\/|\/api\/)/.test(trimmed)) return undefined
    const clean = trimmed.split(/[?#]/, 1)[0].replace(/\\/g, '/')
    if (!clean) return undefined
    const relFile = localRelPathRef.current || ''
    const slashIdx = relFile.lastIndexOf('/')
    const baseDir = slashIdx >= 0 ? relFile.slice(0, slashIdx) : ''
    const combined = clean.startsWith('/')
      ? clean.replace(/^\/+/, '')
      : (baseDir ? `${baseDir}/${clean}` : clean)
    const parts: string[] = []
    for (const seg of combined.split('/')) {
      if (!seg || seg === '.') continue
      if (seg === '..') {
        if (parts.length === 0) return undefined
        parts.pop()
      } else {
        parts.push(seg)
      }
    }
    if (parts.length === 0) return undefined
    const normalized = parts.join('/')
    return `/api/dsh-my-notion/local-asset?spaceId=${encodeURIComponent(spaceIdRef.current)}&path=${encodeURIComponent(normalized)}`
  }, [])

  const resolvePageLinkLocal = useCallback((targetTitle: string) => {
    const hit = pageByTitleRef.current.get(targetTitle.trim().toLowerCase())
    return hit ? { pageId: hit.id, title: hit.title } : null
  }, [])

  const applyRawToEditor = useCallback((md: string) => {
    if (!editor) return
    const body = isLocalRef.current ? parseFrontmatter(md).body : md
    const parsed = markdownToDoc(body, {
      resolveImage: isLocalRef.current ? resolveImageLocal : undefined,
      resolvePageLink: resolvePageLinkLocal,
    })
    editor.commands.setContent(parsed, false)
    recomputeWordStats(editor)
  }, [editor, resolveImageLocal, resolvePageLinkLocal, recomputeWordStats])

  const handleReloadFromDisk = useCallback(async () => {
    if (!isLocalRef.current) return
    try {
      const fresh = await notionApi.getPage(pageIdRef.current)
      pendingPatchRef.current = {}
      contentDirtyRef.current = false
      sourceDirtyRef.current = false
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current)
        saveTimerRef.current = null
      }
      lastKnownHashRef.current = fresh.page.localHash ?? null
      rawEditSeqRef.current += 1
      rawMarkdownRef.current = fresh.page.rawMarkdown ?? ''
      setRawMarkdown(fresh.page.rawMarkdown ?? '')
      setTitle(fresh.page.title)
      setBacklinks(fresh.backlinks)
      setBreadcrumbs(fresh.breadcrumbs)
      setExternalConflict(null)
      setSaveStatus('saved')
      if (editor) {
        editor.commands.setContent(fresh.page.contentJson, false)
        recomputeWordStats(editor)
      }
      onPageSavedRef.current(fresh.page, fresh.backlinks)
      onToastRef.current(tRef.current('local.reloadedFromDisk'))
    } catch {
      onToastRef.current(tRef.current('common.error'))
    }
  }, [editor])

  const handleForceOverwriteDisk = useCallback(async () => {
    setExternalConflict(null)
    await flushSave(pageIdRef.current, { force: true })
  }, [flushSave])

  const handleChangeEditorMode = useCallback(async (nextMode: EditorMode) => {
    const prevMode = editorModeRef.current
    if (nextMode === prevMode) return
    if (splitPreviewTimerRef.current !== null) {
      window.clearTimeout(splitPreviewTimerRef.current)
      splitPreviewTimerRef.current = null
    }
    await flushSave(pageIdRef.current)
    if (nextMode === 'source' || nextMode === 'split') {
      if (prevMode === 'rich') {
        if (isLocalRef.current) {
          try {
            const fresh = await notionApi.getPage(pageIdRef.current)
            lastKnownHashRef.current = fresh.page.localHash ?? lastKnownHashRef.current
            rawMarkdownRef.current = fresh.page.rawMarkdown ?? ''
            setRawMarkdown(rawMarkdownRef.current)
            if (nextMode === 'split' && editor) {
              editor.commands.setContent(fresh.page.contentJson, false)
              recomputeWordStats(editor)
            }
          } catch {
            // Keep existing rawMarkdown.
          }
        } else {
          try {
            const exported = await notionApi.exportMarkdown(pageIdRef.current)
            rawMarkdownRef.current = exported.markdown
            setRawMarkdown(exported.markdown)
          } catch {
            onToastRef.current(tRef.current('common.error'))
          }
        }
      } else if (prevMode === 'source' && nextMode === 'split') {
        // Immediately mirror the latest Source text in the Split live preview.
        applyRawToEditor(rawMarkdownRef.current)
      }
    } else if (nextMode === 'rich' && (prevMode === 'source' || prevMode === 'split')) {
      if (isLocalRef.current) {
        try {
          const fresh = await notionApi.getPage(pageIdRef.current)
          lastKnownHashRef.current = fresh.page.localHash ?? lastKnownHashRef.current
          rawMarkdownRef.current = fresh.page.rawMarkdown ?? ''
          setRawMarkdown(rawMarkdownRef.current)
          if (editor) {
            editor.commands.setContent(fresh.page.contentJson, false)
            recomputeWordStats(editor)
          }
        } catch {
          applyRawToEditor(rawMarkdownRef.current)
        }
      } else {
        applyRawToEditor(rawMarkdownRef.current)
      }
    }
    setEditorMode(nextMode)
    writeEditorMode(nextMode)
  }, [flushSave, editor, applyRawToEditor, recomputeWordStats])

  // Keyboard shortcut: Cmd/Ctrl+Shift+M cycles Rich -> Source -> Split -> Rich.
  useEffect(() => {
    if (hideTopbar) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault()
        const order: EditorMode[] = ['rich', 'source', 'split']
        const next = order[(order.indexOf(editorModeRef.current) + 1) % order.length]
        void handleChangeEditorMode(next)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [hideTopbar, handleChangeEditorMode])

  // Live external-change polling for local Markdown files (4s + focus + visibilitychange).
  useEffect(() => {
    if (!isLocalMarkdown || hideTopbar) return
    const checkDisk = async () => {
      if (savingRef.current || document.visibilityState === 'hidden') return
      const targetId = pageIdRef.current
      if (!targetId) return
      try {
        const st = await notionApi.localStat(targetId)
        if (!st.exists || !st.hash || !lastKnownHashRef.current) return
        if (st.hash === lastKnownHashRef.current) return
        if (Object.keys(pendingPatchRef.current).length === 0 && !contentDirtyRef.current && !sourceDirtyRef.current && !savingRef.current) {
          const fresh = await notionApi.getPage(targetId)
          if (pageIdRef.current !== targetId || Object.keys(pendingPatchRef.current).length > 0 || contentDirtyRef.current || sourceDirtyRef.current || savingRef.current) return
          lastKnownHashRef.current = fresh.page.localHash ?? st.hash
          rawEditSeqRef.current += 1
          rawMarkdownRef.current = fresh.page.rawMarkdown ?? ''
          setRawMarkdown(rawMarkdownRef.current)
          setBacklinks(fresh.backlinks)
          if (editor) {
            editor.commands.setContent(fresh.page.contentJson, false)
            recomputeWordStats(editor)
          }
          onPageSavedRef.current(fresh.page, fresh.backlinks)
          onToastRef.current(tRef.current('local.syncedFromDisk'))
        } else {
          setExternalConflict({ diskHash: st.hash, diskMtimeMs: st.mtimeMs })
        }
      } catch {
        // Ignore transient polling failures.
      }
    }
    const timer = window.setInterval(() => { void checkDisk() }, 4000)
    const onFocus = () => { void checkDisk() }
    const onVis = () => {
      if (document.visibilityState === 'visible') void checkDisk()
    }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [isLocalMarkdown, hideTopbar, editor])

  const handleSourceChange = useCallback((nextVal: string) => {
    rawEditSeqRef.current += 1
    rawMarkdownRef.current = nextVal
    setRawMarkdown(nextVal)
    if (isLocalRef.current) {
      scheduleSave({ rawMarkdown: nextVal })
    } else {
      sourceDirtyRef.current = true
      scheduleSave({})
    }
    if (editorModeRef.current === 'split' && editor) {
      if (splitPreviewTimerRef.current !== null) {
        window.clearTimeout(splitPreviewTimerRef.current)
      }
      splitPreviewTimerRef.current = window.setTimeout(() => {
        splitPreviewTimerRef.current = null
        applyRawToEditor(nextVal)
      }, 180)
    }
  }, [scheduleSave, resolvePageLinkLocal, editor, applyRawToEditor])

  const insertTextAtCursor = useCallback((el: HTMLTextAreaElement, snippet: string) => {
    const start = el.selectionStart ?? el.value.length
    const end = el.selectionEnd ?? el.value.length
    const next = `${el.value.slice(0, start)}${snippet}${el.value.slice(end)}`
    handleSourceChange(next)
    window.requestAnimationFrame(() => {
      el.focus()
      const pos = start + snippet.length
      el.setSelectionRange(pos, pos)
    })
  }, [handleSourceChange])

  const handleSourceImageFiles = useCallback(async (el: HTMLTextAreaElement, files: File[]) => {
    for (const file of files) {
      try {
        if (isLocalRef.current) {
          const res = await notionApi.uploadLocalAsset(spaceIdRef.current, pageIdRef.current, file, file.name)
          insertTextAtCursor(el, `![${file.name || 'image'}](${res.relativePath})`)
        } else {
          const res = await notionApi.uploadImage(file, file.name)
          insertTextAtCursor(el, `![${file.name || 'image'}](${res.url})`)
        }
      } catch (err) {
        onToastRef.current(err instanceof Error ? err.message : tRef.current('block.imageUploadFailed'))
      }
    }
  }, [insertTextAtCursor])

  // CJK-aware word & reading time stats (debounced on typing).
  useEffect(() => {
    if (!editor) return
    recomputeWordStats(editor)
    const schedule = () => {
      if (wordStatsTimerRef.current !== null) window.clearTimeout(wordStatsTimerRef.current)
      wordStatsTimerRef.current = window.setTimeout(() => {
        wordStatsTimerRef.current = null
        recomputeWordStats(editor)
      }, 400)
    }
    editor.on('update', schedule)
    return () => {
      if (wordStatsTimerRef.current !== null) {
        window.clearTimeout(wordStatsTimerRef.current)
        wordStatsTimerRef.current = null
      }
      editor.off('update', schedule)
    }
  }, [editor, page.id, recomputeWordStats])

  const uploadAndInsertFile = useCallback(async (ed: Editor, file: File) => {
    try {
      const res = isLocalRef.current
        ? await notionApi.uploadLocalAsset(spaceIdRef.current, pageIdRef.current, file, file.name)
        : await notionApi.uploadFile(file)
      ed.chain().focus().insertContent({
        type: 'fileAttachment',
        attrs: {
          assetId: res.assetId,
          url: res.url,
          name: res.filename || file.name || 'file',
          mimeType: res.mimeType,
          size: res.size,
        },
      }).run()
      scheduleSave({ contentJson: ed.getJSON() }, true)
      onToast(t('file.uploaded'))
    } catch (err) {
      onToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [scheduleSave, onToast, t])

  const handleSaveAsTemplate = useCallback(async () => {
    try {
      await notionApi.createTemplate({
        fromPageId: page.id,
        title: title || t('page.untitled'),
      })
      onToast(t('tpl.saved'))
    } catch (err) {
      onToast(err instanceof Error ? err.message : t('common.error'))
    }
  }, [page.id, title, onToast, t])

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
    let rafId: number | null = null
    const updatePos = () => {
      rafId = null
      if (!editor.isActive('table')) {
        setTableToolbar(prev => (prev === null ? prev : null))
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
        const nextTb = {
          left: Math.min(Math.max(12, rect.left), Math.max(12, window.innerWidth - 360)),
          top,
        }
        setTableToolbar(prev => (prev && prev.left === nextTb.left && prev.top === nextTb.top ? prev : nextTb))
      } catch {
        // Ignore transient DOM states.
      }
    }
    const scheduleUpdate = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updatePos)
    }
    window.addEventListener('scroll', scheduleUpdate, true)
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', scheduleUpdate, true)
      window.removeEventListener('resize', scheduleUpdate)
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
      const suggestedName = sanitizeSuggestedFilename(title || page.title || 'untitled', 'md')
      const res = await saveFileWithNativeDialog({
        id: 'dsh-my-notion-markdown',
        title: t('port.dialogSaveMarkdown'),
        suggestedName,
        extension: 'md',
        mimeType: 'text/markdown',
        filterName: 'Markdown',
        saveToHostPath: async (outputPath) => {
          const saved = await notionApi.exportMarkdownEnvelope(page.id, outputPath)
          if (!saved.ok) return saved
          return { ok: true, value: { outputPath: saved.value.outputPath } }
        },
        fetchBytes: async () => {
          const exported = await notionApi.exportMarkdownEnvelope(page.id)
          if (!exported.ok) return exported
          return {
            ok: true,
            value: {
              bytes: new TextEncoder().encode(exported.value.markdown),
              meta: { outputPath: undefined },
            },
          }
        },
      })
      if (!res.ok) {
        onToast(t('common.error'))
        return
      }
      if (res.cancelled) return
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

  const coverStyle = isLocalMarkdown ? null : resolveCoverStyle(cover)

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
        <EditorTopbar
          t={t}
          page={page}
          databaseId={bundle.databaseId}
          databaseTitle={bundle.databaseTitle}
          parentDb={parentDb}
          allPages={allPages}
          breadcrumbs={breadcrumbs}
          title={title}
          saveStatus={saveStatus}
          saveLabel={saveLabel}
          isFavorite={isFavorite}
          isFullWidth={isFullWidth}
          isLocked={isLocked}
          outlineOpen={outlineOpen}
          editorMode={editorMode}
          onChangeEditorMode={(m) => void handleChangeEditorMode(m)}
          isLocalMarkdown={isLocalMarkdown}
          localRelPath={page.localRelPath ?? null}
          onReloadFromDisk={() => void handleReloadFromDisk()}
          sidebarCollapsed={sidebarCollapsed}
          topbarLeading={topbarLeading}
          topbarExtra={topbarExtra}
          actionsMenuOpen={actionsMenuOpen}
          onToggleActionsMenu={() => setActionsMenuOpen(v => !v)}
          onCloseActionsMenu={() => setActionsMenuOpen(false)}
          onExpandSidebar={onExpandSidebar}
          onNavigatePage={onNavigatePage}
          onCreateChildPage={onCreateChildPage}
          onOpenDbPage={handleOpenDbPageBridge}
          onToggleFavorite={() => {
            const next = !isFavorite
            setIsFavorite(next)
            scheduleSave({ isFavorite: next }, true)
          }}
          onToggleFullWidth={() => {
            const next = !isFullWidth
            setIsFullWidth(next)
            scheduleSave({ isFullWidth: next }, true)
            setActionsMenuOpen(false)
          }}
          onToggleLock={() => {
            const next = !isLocked
            setIsLocked(next)
            scheduleSave({ isLocked: next }, true)
            onToast(next ? t('page.lockedToast') : t('page.unlockedToast'))
          }}
          onToggleOutline={() => setOutlineOpen(v => !v)}
          onOpenRevisions={() => setRevisionsOpen(true)}
          onSaveAsTemplate={() => void handleSaveAsTemplate()}
          onCopyMarkdown={() => void handleCopyMarkdown()}
          onExportMarkdown={() => void handleExportMarkdown()}
          onTrashPage={onTrashPage}
          onAskDshAi={onAskDshAi}
        />
      )}

      {/* External Disk Modification Conflict Banner */}
      {externalConflict && (
        <div style={{ padding: '10px 20px 0' }}>
          <div className="mn-conflict-banner">
            <span>{t('local.conflictBanner')}</span>
            <div className="mn-conflict-actions">
              <button type="button" className="mn-shell-btn" onClick={() => void handleReloadFromDisk()}>
                {t('local.reloadFromDisk')}
              </button>
              <button type="button" className="mn-shell-btn primary" onClick={() => void handleForceOverwriteDisk()}>
                {t('local.overwriteDisk')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Split Mode Body */}
      {editorMode === 'split' ? (
        <div className="mn-md-split">
          <div className="mn-md-split-left">
            {isLocalMarkdown && page.localRelPath && (
              <div className="mn-local-path-bar" title={page.localRelPath}>
                <span>📄</span>
                <span>{page.localRelPath}</span>
              </div>
            )}
            <textarea
              ref={sourceTextareaRef}
              className="mn-md-source-textarea"
              value={rawMarkdown}
              spellCheck={false}
              readOnly={isLocked}
              placeholder={t('editor.sourcePlaceholder')}
              onChange={e => handleSourceChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault()
                  insertTextAtCursor(e.currentTarget, '  ')
                } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
                  e.preventDefault()
                  void flushSave(pageIdRef.current)
                }
              }}
              onPaste={(e) => {
                const files = Array.from(e.clipboardData?.files ?? []).filter(f => f.type.startsWith('image/'))
                if (files.length > 0) {
                  e.preventDefault()
                  void handleSourceImageFiles(e.currentTarget, files)
                }
              }}
              onDrop={(e) => {
                const files = Array.from(e.dataTransfer?.files ?? []).filter(f => f.type.startsWith('image/'))
                if (files.length > 0) {
                  e.preventDefault()
                  void handleSourceImageFiles(e.currentTarget, files)
                }
              }}
            />
          </div>
          <div className="mn-md-split-right">
            <div className="mn-editor-wrap" style={{ paddingLeft: 0, marginLeft: 0 }}>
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
          </div>
        </div>
      ) : (
        /* Scrollable Page Body (Rich or Source) */
        <div className="mn-scroll-area">
          {coverStyle && (
            <EditorCover
              t={t}
              coverStyle={coverStyle}
              coverPickerOpen={coverPickerOpen}
              coverInputRef={coverInputRef}
              onToggleCoverPicker={() => setCoverPickerOpen(v => !v)}
              onSelectCover={(coverId) => {
                setCover(coverId)
                setCoverPickerOpen(false)
                scheduleSave({ cover: coverId }, true)
              }}
            />
          )}

          <div className={`mn-page-container${isFullWidth ? ' full-width' : ''}`}>
            {isLocalMarkdown && page.localRelPath && (
              <div className="mn-local-path-bar" title={page.localRelPath}>
                <span>📄</span>
                <span>{page.localRelPath}</span>
              </div>
            )}

            {/* Page Header */}
            <EditorPageHeader
              t={t}
              title={title}
              icon={icon}
              cover={isLocalMarkdown ? 'disabled' : cover}
              isLocked={isLocked}
              iconPickerOpen={iconPickerOpen}
              coverPickerOpen={coverPickerOpen}
              titleInputRef={titleInputRef}
              coverInputRef={coverInputRef}
              isComposingRef={isComposingRef}
              onToggleIconPicker={() => {
                if (isLocalMarkdown) return
                setCoverPickerOpen(false)
                setIconPickerOpen(v => !v)
              }}
              onToggleCoverPicker={() => {
                if (isLocalMarkdown) return
                setIconPickerOpen(false)
                setCoverPickerOpen(v => !v)
              }}
              onSelectIcon={(nextIcon) => {
                if (isLocalMarkdown) return
                setIcon(nextIcon)
                setIconPickerOpen(false)
                scheduleSave({ icon: nextIcon }, true)
              }}
              onSelectCover={(coverId) => {
                if (isLocalMarkdown) return
                setCover(coverId)
                setCoverPickerOpen(false)
                scheduleSave({ cover: coverId }, true)
              }}
              onTitleChange={(next) => {
                setTitle(next)
                scheduleSave({ title: next })
              }}
              onTitleCommit={(val) => {
                scheduleSave({ title: val })
              }}
              onFocusEditorStart={() => {
                if (editorMode === 'source') sourceTextareaRef.current?.focus()
                else editor?.commands.focus('start')
              }}
            />

            {/* Collapsible YAML Frontmatter Card for local Markdown files in Rich mode */}
            {isLocalMarkdown && editorMode === 'rich' && page.frontmatterRaw && (
              <div className="mn-frontmatter-box">
                <div className="mn-frontmatter-head" onClick={() => setFrontmatterOpen(v => !v)}>
                  <span>{frontmatterOpen ? '▾' : '▸'} YAML Frontmatter</span>
                  <button
                    type="button"
                    className="mn-shell-btn"
                    style={{ height: 22, padding: '0 8px', fontSize: 11 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      void handleChangeEditorMode('source')
                    }}
                  >
                    {t('local.editInSource')}
                  </button>
                </div>
                {frontmatterOpen && (
                  <pre className="mn-frontmatter-body">{page.frontmatterRaw.trim()}</pre>
                )}
              </div>
            )}

            {/* Compact Editable Property Table for full-page database rows */}
            {bundle.databaseId && !hideTopbar && rowTableProps.length > 0 && (
              <EditorRowPropsTable
                t={t}
                rowTableProps={rowTableProps}
                rowForPropsTable={rowForPropsTable}
                rowProps={rowProps}
                parentDb={parentDb}
                parentRelTargets={parentRelTargets}
                onUpdateRowProperty={handleUpdateRowProperty}
                onCreateRowOption={handleCreateRowOption}
                onOpenRow={handleOpenRowBridge}
              />
            )}

            {editorMode === 'source' ? (
              <div className="mn-md-source-wrap">
                <textarea
                  ref={sourceTextareaRef}
                  className="mn-md-source-textarea"
                  value={rawMarkdown}
                  spellCheck={false}
                  readOnly={isLocked}
                  placeholder={t('editor.sourcePlaceholder')}
                  onChange={e => handleSourceChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                      e.preventDefault()
                      insertTextAtCursor(e.currentTarget, '  ')
                    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
                      e.preventDefault()
                      void flushSave(pageIdRef.current)
                    }
                  }}
                  onPaste={(e) => {
                    const files = Array.from(e.clipboardData?.files ?? []).filter(f => f.type.startsWith('image/'))
                    if (files.length > 0) {
                      e.preventDefault()
                      void handleSourceImageFiles(e.currentTarget, files)
                    }
                  }}
                  onDrop={(e) => {
                    const files = Array.from(e.dataTransfer?.files ?? []).filter(f => f.type.startsWith('image/'))
                    if (files.length > 0) {
                      e.preventDefault()
                      void handleSourceImageFiles(e.currentTarget, files)
                    }
                  }}
                />
              </div>
            ) : (
              /* Editor Area with Coordinate-Tracked 6-dot Block Handle */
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
                  pendingHoverRef.current = { clientY: e.clientY, target: e.target }
                  if (hoverRafRef.current !== null) return
                  hoverRafRef.current = window.requestAnimationFrame(() => {
                    hoverRafRef.current = null
                    const pending = pendingHoverRef.current
                    if (!pending || !editor || !editorWrapRef.current) return
                    const hit = getTopLevelBlockAtY(editor, editorWrapRef.current, pending.clientY, pending.target)
                    setHoveredBlock(prev => (
                      prev && hit && prev.pos === hit.pos && prev.top === hit.top && prev.left === hit.left
                        ? prev
                        : (prev === null && hit === null ? prev : hit)
                    ))
                  })
                }}
                onMouseLeave={() => {
                  if (hoverRafRef.current !== null) {
                    window.cancelAnimationFrame(hoverRafRef.current)
                    hoverRafRef.current = null
                  }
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
                        if (handleDragCleanupRef.current === cleanup) handleDragCleanupRef.current = null
                      }
                      if (handleDragCleanupRef.current) handleDragCleanupRef.current()
                      handleDragCleanupRef.current = cleanup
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
            )}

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
      )}

      {/* Always-visible Bottom Status Bar */}
      {!hideTopbar && (
        <footer className="mn-editor-statusbar" aria-live="polite">
          <div className="mn-statusbar-left">
            {isLocked && (
              <button
                type="button"
                className="mn-statusbar-pill"
                title={t('page.unlock')}
                onClick={() => {
                  setIsLocked(false)
                  scheduleSave({ isLocked: false }, true)
                  onToast(t('page.unlockedToast'))
                }}
              >
                🔒 {t('page.lockedToast')} · {t('page.unlock')}
              </button>
            )}
          </div>
          <div className="mn-word-stats">
            <span>{t('editor.wordCount', { count: wordStats.words })}</span>
            <span className="mn-word-stats-sep">·</span>
            <span>{t('editor.readTime', { minutes: wordStats.minutes })}</span>
          </div>
        </footer>
      )}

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
        ref={fileInputRef}
        type="file"
        accept={fileAccept || undefined}
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file && editor) void uploadAndInsertFile(editor, file)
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
      {triggerMenu && editor && (
        <EditorTriggerMenu
          t={t}
          editor={editor}
          triggerMenu={triggerMenu}
          triggerIndex={triggerIndex}
          filteredSlash={filteredSlash}
          filteredPages={filteredPages}
          onHoverIndex={setTriggerIndex}
          onExecuteSlash={executeSlash}
          onExecutePageLink={executePageLink}
        />
      )}

      {/* Table Floating Toolbar (compact two-level Notion/Feishu-style) */}
      {tableToolbar && !bubble && editor && (
        <EditorTableToolbar
          t={t}
          editor={editor}
          position={tableToolbar}
          submenu={tableSubmenu}
          onSetSubmenu={setTableSubmenu}
          onScheduleSave={scheduleSave}
          onEqualizeColumns={equalizeActiveTableColumns}
          onDeleteTable={() => setTableToolbar(null)}
        />
      )}

      {/* Selection Bubble Toolbar & Secondary Popover (Link / Color) */}
      {bubble && editor && (
        <EditorBubbleToolbar
          t={t}
          editor={editor}
          title={title}
          bubble={bubble}
          bubbleSubmenu={bubbleSubmenu}
          linkInput={linkInput}
          linkError={linkError}
          linkInputRef={linkInputRef}
          recentColors={recentColors}
          onOpenAi={(payload) => {
            setAiPanel(payload)
            setBubble(null)
            setBubbleSubmenu(null)
          }}
          onCaptureSelection={captureBubbleSelection}
          onSetBubbleSubmenu={setBubbleSubmenu}
          onSetLinkInput={setLinkInput}
          onSetLinkError={setLinkError}
          onLinkSubmit={handleLinkSubmit}
          onWithSavedSelection={withSavedSelection}
          onApplyTextColor={applyTextColor}
          onApplyBgColor={applyBgColor}
        />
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

      <EditorOutline
        editor={editor}
        t={t}
        open={outlineOpen}
        onClose={() => setOutlineOpen(false)}
      />

      <EditorRevisionsDrawer
        open={revisionsOpen}
        pageId={page.id}
        currentTitle={title}
        currentPlainText={revisionsOpen && editor ? editor.getText({ blockSeparator: '\n' }) : ''}
        t={t}
        onClose={() => setRevisionsOpen(false)}
        onRestored={(restoredPage, nextBacklinks) => {
          setTitle(restoredPage.title)
          setBacklinks(nextBacklinks)
          if (editor) {
            editor.commands.setContent(restoredPage.contentJson, false)
            recomputeWordStats(editor)
          }
          onPageSaved(restoredPage, nextBacklinks)
        }}
        onToast={onToast}
      />

      {/* 6-dot Block Action Menu (portaled to body for reliable Electron clicking) */}
      {blockMenuPos && (
        <EditorBlockMenu
          t={t}
          menu={blockMenuPos}
          onApplyAction={applyBlockAction}
        />
      )}
    </div>
  )
})
