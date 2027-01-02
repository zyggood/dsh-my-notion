/**
 * TipTap custom atom block node `databaseEmbed` storing:
 * `{ databaseId: string, viewId: string | null, isLinked: boolean }`
 *
 * Rendered via `ReactNodeViewRenderer` wrapping `<DatabaseView embedded ... />`.
 * Receives callbacks either via `DatabaseEmbedProvider` context or extension options.
 * Also exports `insertDatabaseEmbed(editor, attrs)` and `DatabaseEmbedPicker`.
 */
import { createContext, createElement, memo, useContext, useEffect, useMemo, useState } from 'react'
import { Node, mergeAttributes, type Editor } from '@tiptap/core'
import { NodeViewWrapper, ReactNodeViewRenderer, type NodeViewProps } from '@tiptap/react'

import { DatabaseView } from '../components/DatabaseView'
import { dbApi } from '../db-api'
import { ensureDatabaseStyles } from '../db-styles'
import type {
  DatabaseEmbedAttrs,
  DatabaseListItem,
  DatabaseTemplate,
  DatabaseViewType,
} from '../db-types'
import type { TFn } from '../types'

const defaultT: TFn = (key) => key

export interface DatabaseEmbedContextValue {
  t: TFn
  onOpenRow: (pageId: string, mode: 'peek' | 'full') => void
  onOpenDatabasePage?: (pageId: string) => void
  availableDatabases?: DatabaseListItem[]
  refreshKey?: number
}

export const DatabaseEmbedContext = createContext<DatabaseEmbedContextValue | null>(null)

export interface DatabaseEmbedProviderProps extends DatabaseEmbedContextValue {
  children: React.ReactNode
}

export function DatabaseEmbedProvider(props: DatabaseEmbedProviderProps): JSX.Element {
  const { children, t, onOpenRow, onOpenDatabasePage, availableDatabases, refreshKey } = props
  const value = useMemo<DatabaseEmbedContextValue>(
    () => ({ t, onOpenRow, onOpenDatabasePage, availableDatabases, refreshKey }),
    [t, onOpenRow, onOpenDatabasePage, availableDatabases, refreshKey],
  )
  return createElement(
    DatabaseEmbedContext.Provider,
    { value },
    children,
  )
}

export interface DatabaseEmbedExtensionOptions {
  t?: TFn
  onOpenRow?: (pageId: string, mode: 'peek' | 'full') => void
  onOpenDatabasePage?: (pageId: string) => void
  availableDatabases?: DatabaseListItem[]
}

const DatabaseEmbedNodeView = memo(function DatabaseEmbedNodeView(props: NodeViewProps): JSX.Element {
  const { node, selected, extension } = props
  const ctx = useContext(DatabaseEmbedContext)
  const opts = (extension.options ?? {}) as DatabaseEmbedExtensionOptions

  const databaseId = String(node.attrs.databaseId || '')
  const viewId = node.attrs.viewId ? String(node.attrs.viewId) : null
  const isLinked = Boolean(node.attrs.isLinked)

  const t = ctx?.t ?? opts.t ?? defaultT
  const onOpenRow = ctx?.onOpenRow ?? opts.onOpenRow ?? (() => {})
  const onOpenDatabasePage = ctx?.onOpenDatabasePage ?? opts.onOpenDatabasePage
  const availableDatabases = ctx?.availableDatabases ?? opts.availableDatabases

  ensureDatabaseStyles()

  if (!databaseId) {
    return createElement(
      NodeViewWrapper,
      { className: `mn-db-embed-node${selected ? ' selected' : ''}`, 'data-type': 'database-embed', contentEditable: false },
      createElement(
        'div',
        { className: 'mn-db-root embedded' },
        createElement('div', { className: 'mn-db-empty' }, 'Missing database ID for embedded block.'),
      ),
    )
  }

  return createElement(
    NodeViewWrapper,
    {
      className: `mn-db-embed-node${selected ? ' selected' : ''}`,
      'data-type': 'database-embed',
      'data-database-id': databaseId,
      'data-view-id': viewId || '',
      'data-is-linked': isLinked ? 'true' : 'false',
      contentEditable: false,
    },
    createElement(DatabaseView, {
      databaseId,
      t,
      embedded: true,
      isLinked,
      initialViewId: viewId,
      availableDatabases,
      refreshKey: ctx?.refreshKey,
      onOpenRow,
      onOpenDatabasePage,
    }),
  )
})

export function createDatabaseEmbedExtension(options: DatabaseEmbedExtensionOptions = {}) {
  return Node.create<DatabaseEmbedExtensionOptions>({
    name: 'databaseEmbed',
    group: 'block',
    atom: true,
    selectable: true,
    draggable: true,

    addOptions() {
      return options
    },

    addAttributes() {
      return {
        databaseId: {
          default: '',
          parseHTML: el => el.getAttribute('data-database-id') || '',
          renderHTML: attrs => ({ 'data-database-id': attrs.databaseId || '' }),
        },
        viewId: {
          default: null,
          parseHTML: el => el.getAttribute('data-view-id') || null,
          renderHTML: attrs => (attrs.viewId ? { 'data-view-id': String(attrs.viewId) } : {}),
        },
        isLinked: {
          default: false,
          parseHTML: el => el.getAttribute('data-is-linked') === 'true',
          renderHTML: attrs => ({ 'data-is-linked': attrs.isLinked ? 'true' : 'false' }),
        },
      }
    },

    parseHTML() {
      return [{ tag: 'div[data-type="database-embed"]' }]
    },

    renderHTML({ HTMLAttributes }) {
      return [
        'div',
        mergeAttributes(HTMLAttributes, { 'data-type': 'database-embed', class: 'mn-db-embed-node' }),
      ]
    },

    addNodeView() {
      return ReactNodeViewRenderer(DatabaseEmbedNodeView)
    },
  })
}

export const DatabaseEmbed = createDatabaseEmbedExtension()

/**
 * Insert a `databaseEmbed` block node at the current selection (or given range).
 */
export function insertDatabaseEmbed(
  editor: Editor,
  attrs: DatabaseEmbedAttrs,
  range?: { from: number; to: number },
): boolean {
  const content = {
    type: 'databaseEmbed',
    attrs: {
      databaseId: attrs.databaseId,
      viewId: attrs.viewId ?? null,
      isLinked: Boolean(attrs.isLinked),
    },
  }
  if (range) {
    return editor.chain().focus().deleteRange(range).insertContent(content).run()
  }
  return editor.chain().focus().insertContent(content).run()
}

export interface DatabaseEmbedPickerProps {
  spaceId: string
  parentId?: string | null
  mode?: 'inline' | 'linked'
  availableDatabases?: DatabaseListItem[]
  t?: TFn
  onSelect: (attrs: DatabaseEmbedAttrs) => void
  onDatabaseCreated?: () => void
  onCancel?: () => void
}

const LINK_VIEW_TYPES: { type: DatabaseViewType; icon: string; labelKey: string; fallback: string }[] = [
  { type: 'table', icon: '⊞', labelKey: 'db.view.table', fallback: 'Table' },
  { type: 'board', icon: '◫', labelKey: 'db.view.board', fallback: 'Board' },
  { type: 'gallery', icon: '▦', labelKey: 'db.view.gallery', fallback: 'Gallery' },
  { type: 'list', icon: '☰', labelKey: 'db.view.list', fallback: 'List' },
]

/**
 * Lightweight inline/floating picker for creating a new inline database or linking an existing one.
 */
export function DatabaseEmbedPicker(props: DatabaseEmbedPickerProps): JSX.Element {
  const {
    spaceId,
    parentId = null,
    mode = 'linked',
    availableDatabases,
    t = defaultT,
    onSelect,
    onDatabaseCreated,
    onCancel,
  } = props
  ensureDatabaseStyles()

  const label = (key: string, fallback: string) => {
    const val = t(key)
    return val && val !== key ? val : fallback
  }

  const [databases, setDatabases] = useState<DatabaseListItem[]>(() => availableDatabases ?? [])
  const [loading, setLoading] = useState(() => !availableDatabases)
  const [creating, setCreating] = useState(false)
  const [linkViewType, setLinkViewType] = useState<DatabaseViewType>('table')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    dbApi
      .list({}, controller.signal)
      .then(list => {
        if (!controller.signal.aborted) setDatabases(list)
      })
      .catch(err => {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : String(err))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  const handleCreateTemplate = async (template: DatabaseTemplate, title: string) => {
    if (creating) return
    setCreating(true)
    setError(null)
    try {
      const created = await dbApi.create({
        spaceId,
        parentId,
        title,
        isInline: mode === 'inline',
        template,
      })
      onDatabaseCreated?.()
      onSelect({
        databaseId: created.database.id,
        viewId: created.view?.id ?? created.database.views[0]?.id ?? null,
        isLinked: false,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setCreating(false)
    }
  }

  const handleLinkExisting = async (db: DatabaseListItem) => {
    if (creating) return
    setCreating(true)
    setError(null)
    try {
      const createdView = await dbApi.createView({
        databaseId: db.id,
        type: linkViewType,
        isLinked: true,
      })
      onSelect({
        databaseId: db.id,
        viewId: createdView.id,
        isLinked: true,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setCreating(false)
    }
  }

  return createElement(
    'div',
    { className: 'mn-db-embed-picker' },
    createElement(
      'div',
      {
        className: 'mn-db-embed-picker-title',
        style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
      },
      createElement(
        'span',
        null,
        mode === 'inline'
          ? label('db.embed.createInline', 'Create inline database')
          : label('db.embed.linkTitle', 'Insert linked database view'),
      ),
      onCancel
        ? createElement(
            'button',
            { type: 'button', className: 'mn-db-btn sm icon', onClick: onCancel },
            '✕',
          )
        : null,
    ),
    error
      ? createElement('div', { className: 'mn-db-error-banner', style: { marginBottom: 8 } }, error)
      : null,
    mode === 'inline'
      ? createElement(
          'div',
          { className: 'mn-db-embed-picker-grid' },
          createElement(
            'button',
            {
              type: 'button',
              className: 'mn-db-btn outline sm',
              disabled: creating,
              onClick: () => void handleCreateTemplate('blank', label('db.template.blankTitle', 'Untitled database')),
            },
            `⊞ ${label('db.template.blank', 'Blank')}`,
          ),
          createElement(
            'button',
            {
              type: 'button',
              className: 'mn-db-btn outline sm',
              disabled: creating,
              onClick: () => void handleCreateTemplate('tasks', label('db.template.tasksTitle', 'Tasks')),
            },
            `◫ ${label('db.template.tasks', 'Tasks')}`,
          ),
          createElement(
            'button',
            {
              type: 'button',
              className: 'mn-db-btn outline sm',
              disabled: creating,
              onClick: () => void handleCreateTemplate('notes', label('db.template.notesTitle', 'Notes')),
            },
            `▦ ${label('db.template.notes', 'Notes')}`,
          ),
        )
      : null,
    loading
      ? createElement('div', { style: { fontSize: 12, opacity: 0.65 } }, label('db.embed.loading', 'Loading existing databases…'))
      : databases.length > 0
        ? createElement(
            'div',
            null,
            createElement(
              'div',
              {
                className: 'mn-db-menu-label',
                style: {
                  paddingLeft: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  marginBottom: 4,
                },
              },
              createElement('span', null, label('db.embed.linkExisting', 'Link existing database')),
              createElement(
                'select',
                {
                  className: 'mn-db-select',
                  style: { fontSize: 11.5, padding: '2px 6px', height: 24 },
                  value: linkViewType,
                  disabled: creating,
                  onChange: (e: Event) => setLinkViewType((e.target as HTMLSelectElement).value as DatabaseViewType),
                },
                ...LINK_VIEW_TYPES.map(vt =>
                  createElement('option', { key: vt.type, value: vt.type }, `${vt.icon} ${label(vt.labelKey, vt.fallback)}`),
                ),
              ),
            ),
            createElement(
              'div',
              { style: { display: 'flex', flexDirection: 'column', gap: 2, maxHeight: 180, overflowY: 'auto' } },
              ...databases.map(db =>
                createElement(
                  'button',
                  {
                    key: db.id,
                    type: 'button',
                    className: 'mn-db-menu-item',
                    disabled: creating,
                    onClick: () => void handleLinkExisting(db),
                  },
                  createElement('span', null, db.icon || '📊'),
                  createElement('span', { style: { flex: 1 } }, db.title || label('db.untitled', 'Untitled database')),
                  typeof db.rowCount === 'number'
                    ? createElement('span', { style: { fontSize: 11, opacity: 0.6 } }, `${db.rowCount}`)
                    : null,
                ),
              ),
            ),
          )
        : mode === 'linked'
          ? createElement(
              'div',
              { style: { fontSize: 12, opacity: 0.65, padding: '4px 0' } },
              label('db.embed.none', 'No existing databases yet. Create one first.'),
            )
          : null,
  )
}
