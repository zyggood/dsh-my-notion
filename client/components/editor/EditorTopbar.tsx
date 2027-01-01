/**
 * Top bar for `NotionEditor`: breadcrumbs, save status, AI shortcut, favorite, and actions menu.
 */
import type { DatabaseSchema } from '../../db-types'
import type { BreadcrumbItem, PageBundle, PageMeta, TFn } from '../../types'
import { BreadcrumbTrail } from '../BreadcrumbTrail'
import type { SaveStatus } from './editor-helpers'

interface EditorTopbarProps {
  t: TFn
  page: PageBundle['page']
  databaseId: string | null | undefined
  databaseTitle: string | null | undefined
  parentDb: DatabaseSchema | null
  allPages: PageMeta[]
  breadcrumbs: BreadcrumbItem[]
  title: string
  saveStatus: SaveStatus
  saveLabel: string
  isFavorite: boolean
  isFullWidth: boolean
  isLocked?: boolean
  outlineOpen?: boolean
  editorMode?: 'rich' | 'source' | 'split'
  onChangeEditorMode?: (mode: 'rich' | 'source' | 'split') => void
  isLocalMarkdown?: boolean
  localRelPath?: string | null
  onReloadFromDisk?: () => void
  sidebarCollapsed: boolean
  topbarLeading: JSX.Element | null
  topbarExtra: JSX.Element | null
  actionsMenuOpen: boolean
  onToggleActionsMenu: () => void
  onCloseActionsMenu: () => void
  onExpandSidebar: () => void
  onNavigatePage: (pageId: string) => void
  onCreateChildPage: (spaceId: string, parentId: string | null) => void
  onOpenDbPage: (pageId: string) => void
  onToggleFavorite: () => void
  onToggleFullWidth: () => void
  onToggleLock?: () => void
  onToggleOutline?: () => void
  onOpenRevisions?: () => void
  onSaveAsTemplate?: () => void
  onCopyMarkdown: () => void
  onExportMarkdown: () => void
  onTrashPage: (page: PageMeta) => void
  onAskDshAi?: () => void
}

export function EditorTopbar({
  t,
  page,
  databaseId,
  databaseTitle,
  parentDb,
  allPages,
  breadcrumbs,
  title,
  saveStatus,
  saveLabel,
  isFavorite,
  isFullWidth,
  isLocked = false,
  outlineOpen = false,
  editorMode = 'rich',
  onChangeEditorMode,
  isLocalMarkdown = false,
  onReloadFromDisk,
  sidebarCollapsed,
  topbarLeading,
  topbarExtra,
  actionsMenuOpen,
  onToggleActionsMenu,
  onCloseActionsMenu,
  onExpandSidebar,
  onNavigatePage,
  onCreateChildPage,
  onOpenDbPage,
  onToggleFavorite,
  onToggleFullWidth,
  onToggleLock,
  onToggleOutline,
  onOpenRevisions,
  onSaveAsTemplate,
  onCopyMarkdown,
  onExportMarkdown,
  onTrashPage,
  onAskDshAi,
}: EditorTopbarProps): JSX.Element {
  return (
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
          leadingPrefix={databaseId ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
              <button
                type="button"
                className="mn-crumb-btn"
                onClick={() => {
                  if (parentDb?.pageId) onOpenDbPage(parentDb.pageId)
                }}
              >
                <span>{parentDb?.icon || '📊'}</span>
                <span className="mn-crumb-label">{parentDb?.title || databaseTitle || t('db.untitled')}</span>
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
        {onChangeEditorMode && (
          <div className="mn-mode-switch mn-no-drag" role="tablist" aria-label={t('editor.modeLabel')}>
            {(['rich', 'source', 'split'] as const).map(m => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={editorMode === m}
                className={`mn-mode-btn${editorMode === m ? ' active' : ''}`}
                title={`${t(`editor.mode.${m}`)} (Ctrl+Shift+M)`}
                onClick={() => onChangeEditorMode(m)}
              >
                {t(`editor.mode.${m}`)}
              </button>
            ))}
          </div>
        )}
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
        {onToggleOutline && editorMode === 'rich' && (
          <button
            type="button"
            className={`mn-icon-btn${outlineOpen ? ' fav-active' : ''}`}
            title={t('outline.title')}
            aria-label={t('outline.title')}
            onClick={onToggleOutline}
          >
            ☰
          </button>
        )}
        {!isLocalMarkdown && onOpenRevisions && (
          <button
            type="button"
            className="mn-icon-btn"
            title={t('rev.title')}
            aria-label={t('rev.title')}
            onClick={onOpenRevisions}
          >
            🕘
          </button>
        )}
        {!isLocalMarkdown && onToggleLock && (
          <button
            type="button"
            className={`mn-icon-btn${isLocked ? ' fav-active' : ''}`}
            title={isLocked ? t('page.unlock') : t('page.lock')}
            aria-label={isLocked ? t('page.unlock') : t('page.lock')}
            onClick={onToggleLock}
          >
            {isLocked ? '🔒' : '🔓'}
          </button>
        )}
        {!isLocalMarkdown && (
          <button
            type="button"
            className={`mn-icon-btn${isFavorite ? ' fav-active' : ''}`}
            title={isFavorite ? t('page.unfavorite') : t('page.favorite')}
            aria-label={isFavorite ? t('page.unfavorite') : t('page.favorite')}
            onClick={onToggleFavorite}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 2.1l1.78 3.6 3.98.58-2.88 2.8.68 3.96L8 11.17l-3.56 1.87.68-3.96-2.88-2.8 3.98-.58L8 2.1z" />
            </svg>
          </button>
        )}
        <div style={{ position: 'relative' }} onClick={e => e.stopPropagation()}>
          <button
            type="button"
            className="mn-icon-btn"
            title={t('sidebar.more')}
            aria-label={t('sidebar.more')}
            onClick={onToggleActionsMenu}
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
                onClick={onToggleFullWidth}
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
                    onCloseActionsMenu()
                    onAskDshAi()
                  }}
                >
                  <span className="mn-menu-icon">✦</span>
                  <span>{t('ai.askDsh')}</span>
                </button>
              )}
              {!isLocalMarkdown && onSaveAsTemplate && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    onCloseActionsMenu()
                    onSaveAsTemplate()
                  }}
                >
                  <span className="mn-menu-icon">📑</span>
                  <span>{t('tpl.saveAsTemplate')}</span>
                </button>
              )}
              {isLocalMarkdown && onReloadFromDisk && (
                <button
                  type="button"
                  className="mn-menu-item"
                  onClick={() => {
                    onCloseActionsMenu()
                    onReloadFromDisk()
                  }}
                >
                  <span className="mn-menu-icon">↻</span>
                  <span>{t('local.reloadFromDisk')}</span>
                </button>
              )}
              <button type="button" className="mn-menu-item" onClick={onCopyMarkdown}>
                <span className="mn-menu-icon">↓</span>
                <span>{t('page.copyMarkdown')}</span>
              </button>
              <button type="button" className="mn-menu-item" onClick={onExportMarkdown}>
                <span className="mn-menu-icon">⤓</span>
                <span>{t('page.exportMarkdown')}</span>
              </button>
              <button
                type="button"
                className="mn-menu-item"
                onClick={() => {
                  onCloseActionsMenu()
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
                  onCloseActionsMenu()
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
  )
}
