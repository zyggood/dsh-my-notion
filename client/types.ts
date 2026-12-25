/**
 * Shared client types between the tiny boot shell and the lazy editor chunk.
 */
import type { PropertyDefinition } from './db-types'

export type TFn = (key: string, params?: Record<string, string | number>) => string

export interface SpaceItem {
  id: string
  name: string
  icon: string
  sortOrder: number
  boundWorkspacePath: string | null
  createdAt: number
  updatedAt: number
}

export interface PageMeta {
  id: string
  spaceId: string
  parentId: string | null
  sortOrder: number
  title: string
  icon: string | null
  cover: string | null
  isFavorite: boolean
  isFullWidth: boolean
  isTrashed: boolean
  trashedAt: number | null
  kind?: 'page' | 'database'
  databaseId?: string | null
  sessionId?: string | null
  rootSessionId?: string | null
  isInline?: boolean
  ownedDatabaseId?: string | null
  createdAt: number
  updatedAt: number
}

export interface PageFull extends PageMeta {
  contentJson: Record<string, unknown>
  plainText: string
}

export interface BreadcrumbItem {
  id: string
  spaceId: string
  title: string
  icon: string | null
  isTrashed: boolean
}

export interface BacklinkItem {
  id: string
  spaceId: string
  title: string
  icon: string | null
}

export interface PageBundle {
  page: PageFull
  breadcrumbs: BreadcrumbItem[]
  children: PageMeta[]
  backlinks: BacklinkItem[]
  databaseId?: string
  databaseTitle?: string
  databaseProperties?: PropertyDefinition[]
  rowProperties?: Record<string, unknown>
}

export interface WorkspaceEntry {
  id?: string | null
  path: string
  name: string
}

export interface SessionPageMapping {
  sessionId: string
  pageId: string
  title: string
  icon: string | null
  kind: 'page' | 'database'
  ownedDatabaseId: string | null
  spaceId: string
}

export interface SessionsMapPayload {
  bySessionId: Record<string, SessionPageMapping>
  workspaces: WorkspaceEntry[]
}

export interface OverviewDatabaseItem {
  id: string
  spaceId: string
  pageId: string
  title: string
  icon: string | null
  description: string
  isInline: boolean
  rowCount: number
  sessionId: string | null
  rootSessionId: string | null
  createdAt: number
  updatedAt: number
}

export interface OverviewPayload {
  spaces: SpaceItem[]
  workspaces: WorkspaceEntry[]
  favorites: PageMeta[]
  recent: PageMeta[]
  databases: OverviewDatabaseItem[]
  trashCount: number
}

export interface CreateSessionPageInput {
  workspaceId?: string | null
  cwd?: string | null
  workspaceName?: string | null
  kind?: 'page' | 'database'
  template?: 'blank' | 'tasks' | 'notes'
  title?: string
  icon?: string | null
  attachSessionId?: string | null
}

export interface CreateSessionPageResult {
  page: PageFull
  sessionId: string
  space: SpaceItem
  database?: Record<string, unknown>
  view?: Record<string, unknown>
  mapping: SessionPageMapping
}

export interface ActiveWorkspaceHint {
  spaceId: string
  workspacePath: string
}

export interface BootstrapPayload {
  spaces: SpaceItem[]
  pages: PageMeta[]
  workspaces: WorkspaceEntry[]
  activeWorkspaceHints: ActiveWorkspaceHint[]
  chunkVersion: string
  chunkHash: string
}

export interface HighlightSegment {
  text: string
  match: boolean
}

export interface SearchResultItem {
  id: string
  spaceId: string
  spaceName: string
  spaceIcon: string
  title: string
  icon: string | null
  updatedAt: number
  snippet: string
  matchField: 'title' | 'body'
  titleSegments: HighlightSegment[]
  snippetSegments: HighlightSegment[]
}

export interface UploadResult {
  assetId: string
  url: string
  mimeType: string
  size: number
  sha256: string
  deduplicated: boolean
  filename?: string
}

export interface SwitcherController {
  open(): void
  close(): void
  toggle(): void
  isOpen(): boolean
  subscribe(listener: () => void): () => void
  onSelectPage(listener: (pageId: string) => void): () => void
  selectPage(pageId: string): void
}

export interface EditorWorkspaceProps {
  t: TFn
  switcher: SwitcherController
  pendingPageId?: string | null
  onClearPendingPage?: () => void
}

export interface OverviewPanelProps {
  t: TFn
  switcher: SwitcherController
  pendingPageId?: string | null
  onClearPendingPage?: () => void
  onOpenSession?: (sessionId: string, pageId?: string) => void
  onMappingChange?: (mapping: SessionPageMapping) => void
  onPagesTrashed?: (pageIds: readonly string[]) => void
  onRefreshSessionMap?: () => void
}

export interface SessionPageViewProps {
  t: TFn
  sessionId: string
  switcher: SwitcherController
  pendingPageId?: string | null
  onClearPendingPage?: () => void
  onOpenSession?: (sessionId: string) => void
  onMappingChange?: (mapping: SessionPageMapping) => void
  onPageUpdated?: (pageId: string, patch: { title?: string; icon?: string | null }) => void
  onPagesTrashed?: (pageIds: readonly string[]) => void
  onMountChange?: (delta: number) => void
}

export interface QuickSwitcherProps {
  t: TFn
  onClose: () => void
  onSelect: (pageId: string) => void
}

export interface LocaleRegistryLike {
  register(namespace: string, dictionaries: Record<string, Record<string, string>>): () => void
  bind(namespace: string): TFn
}

export interface EditorChunkModule {
  Workspace: (props: EditorWorkspaceProps) => JSX.Element
  OverviewPanel: (props: OverviewPanelProps) => JSX.Element
  SessionPageView: (props: SessionPageViewProps) => JSX.Element
  QuickSwitcher: (props: QuickSwitcherProps) => JSX.Element
  registerFullLocales: (locale: LocaleRegistryLike, namespace?: string) => { t: TFn; dispose: () => void }
}
