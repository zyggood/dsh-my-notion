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
  storageKind?: 'sqlite' | 'local_markdown'
  localRootPath?: string | null
  localRootMissing?: boolean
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
  isLocked?: boolean
  isTrashed: boolean
  trashedAt: number | null
  kind?: 'page' | 'database' | 'folder'
  storageKind?: 'sqlite' | 'local_markdown'
  localRelPath?: string
  localEntryKind?: 'file' | 'folder'
  localMtimeMs?: number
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
  rawMarkdown?: string
  frontmatterRaw?: string
  frontmatterMeta?: Record<string, unknown>
  localHash?: string
  renamedFromId?: string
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

export interface EnsureWorkspaceSpaceResult {
  space: SpaceItem
  created: boolean
}

export interface WorkspaceIntent {
  workspacePath: string
  workspaceName?: string | null
  action: 'open' | 'create-page'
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

export interface PageRevisionMeta {
  id: string
  pageId: string
  title: string
  reason: string
  createdAt: number
  charCount: number
}

export interface PageRevisionFull {
  id: string
  pageId: string
  title: string
  contentJson: Record<string, unknown>
  plainText: string
  reason: string
  createdAt: number
}

export interface TemplateItem {
  id: string
  spaceId: string | null
  databaseId: string | null
  kind: 'page' | 'row'
  title: string
  icon: string | null
  contentJson: Record<string, unknown>
  properties: Record<string, unknown>
  createdAt: number
  updatedAt: number
}

export interface GraphNode {
  id: string
  spaceId: string
  spaceName: string
  title: string
  icon: string | null
  kind: string
  degree: number
}

export interface GraphEdge {
  source: string
  target: string
  kind: 'page_link' | 'relation'
}

export interface GraphData {
  nodes: GraphNode[]
  edges: GraphEdge[]
}

export interface FileAttachmentMeta {
  assetId: string
  name: string
  mimeType: string
  size: number
  url: string
}

export interface UploadResult {
  assetId: string
  url: string
  mimeType: string
  ext?: string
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

export interface FooterTreeSnapshot {
  spaces: SpaceItem[]
  pages: PageMeta[]
  selectedPageId: string | null
  activeSpaceId: string | null
}

export interface EditorWorkspaceProps {
  t: TFn
  switcher: SwitcherController
  pendingPageId?: string | null
  onClearPendingPage?: () => void
  pendingWorkspaceIntent?: WorkspaceIntent | null
  onClearPendingWorkspaceIntent?: () => void
  pendingAction?: 'trash' | 'portability' | null
  onClearPendingAction?: () => void
  onTreeSync?: (snapshot: FooterTreeSnapshot) => void
  subscribeExternalTrash?: (listener: (trashedIds: readonly string[]) => void) => () => void
  subscribeExternalMutate?: (listener: () => void) => () => void
  hostCtx?: unknown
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

export interface MentionReferenceInsert {
  readonly source: 'my-notion'
  readonly ref: string
  readonly label: string
  readonly appearance: 'file' | 'folder'
  readonly clipboardText: string
}

export interface MentionCandidate {
  readonly name: string
  readonly description?: string
  readonly icon?: 'file' | 'folder' | 'session'
  readonly section?: string
  readonly value?: string
}

export type MentionPickOutcome = { readonly insert: MentionReferenceInsert } | undefined

export interface MentionSourceImpl {
  candidates(session: unknown, req: { query: string; signal?: AbortSignal }): Promise<MentionCandidate[]>
  onPick(pick: { candidate: MentionCandidate }): MentionPickOutcome
  clipboardText(ref: string): string
  serialize(ref: string, signal: AbortSignal): Promise<string>
}

export type SidebarMode = 'keep' | 'replace'

export interface SidebarModeStore {
  get(): SidebarMode
  set(next: SidebarMode): void
  toggle(): SidebarMode
  subscribe(listener: () => void): () => void
}

export interface FooterTreeProps {
  wide?: boolean
  t: TFn
  editorT: TFn
  sidebarMode: SidebarModeStore
  expanded: boolean
  onExpandedChange: (next: boolean) => void
  getPanelActive: () => boolean
  subscribePanelActive: (listener: () => void) => () => void
  getTreeSync: () => FooterTreeSnapshot | null
  subscribeTreeSync: (listener: () => void) => () => void
  initialCreatePos?: { top: number; left: number } | null
  onConsumeInitialCreatePos?: () => void
  onSelectPage: (pageId: string) => void
  onOpenSearch: () => void
  onOpenPanel: () => void
  onOpenPortability: () => void
  onOpenTrash: () => void
  onPagesTrashed?: (trashedIds: readonly string[]) => void
  onTreeMutated?: () => void
}

export interface EditorChunkModule {
  Workspace: (props: EditorWorkspaceProps) => JSX.Element
  QuickSwitcher: (props: QuickSwitcherProps) => JSX.Element
  PluginSettings: (props: { t: TFn; sidebarMode: SidebarModeStore }) => JSX.Element
  SidebarFooterTree: (props: FooterTreeProps) => JSX.Element | null
  registerFullLocales: (locale: LocaleRegistryLike, namespace?: string) => { t: TFn; dispose: () => void }
  mentionSource: MentionSourceImpl
}
