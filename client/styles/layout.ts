/**
 * Workspace base layout, sidebar, topbar, cover, and page header CSS.
 */
export const LAYOUT_STYLES = `
.mn-workspace {
  display: flex;
  flex: 1 1 auto;
  height: 100%;
  width: 100%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  position: relative;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 14px;
  -webkit-font-smoothing: antialiased;
}

.mn-workspace *, .mn-modal-backdrop * {
  box-sizing: border-box;
}

:where(.mn-workspace, .mn-popover, .mn-portal-menu, .mn-modal-backdrop, .mn-port-backdrop, .mn-bubble, .mn-bubble-subpop) :is(button, select, a[href], [role="button"]):focus-visible {
  outline: 2px solid color-mix(in srgb, var(--mn-accent) 55%, transparent);
  outline-offset: 1px;
}

:where(.mn-scroll-area, .mn-sidebar-scroll, .mn-popover, .mn-portal-menu, .mn-modal-body, .mn-switcher-list, .mn-port-body, .mn-portal-scroll-group) {
  scrollbar-width: thin;
  scrollbar-color: var(--dsh-scrollbar-thumb, rgba(127, 127, 127, 0.35)) transparent;
}

.mn-editor-wrap .ProseMirror ::selection {
  background: color-mix(in srgb, var(--mn-accent) 24%, transparent);
}

/* ---- Sidebar ------------------------------------------------------------ */

.mn-sidebar {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  flex-shrink: 0;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  user-select: none;
}

.mn-sidebar-resize {
  position: absolute;
  top: 0;
  right: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
  transition: background-color var(--mn-dur-2) var(--mn-ease);
}

.mn-sidebar-resize:hover,
.mn-sidebar-resize.dragging {
  background: color-mix(in srgb, var(--mn-accent) 45%, transparent);
}

.mn-sidebar-top {
  padding: 10px 10px 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-search-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  height: 30px;
  padding: 0 9px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  transition: border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-search-btn:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-search-btn:focus-visible {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-search-btn kbd {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  flex-shrink: 0;
  font-size: 13px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-icon-btn:active {
  transform: scale(0.97);
}

.mn-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-icon-btn.active {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
}

.mn-icon-btn.fav-active {
  color: #f59e0b;
  background: transparent;
}

.mn-icon-btn.fav-active:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: #d97706;
}

.mn-icon-btn.sm {
  width: 22px;
  height: 22px;
  font-size: 12px;
}

.mn-sidebar-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 6px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mn-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-space-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mn-space-row {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 6px;
  border-radius: var(--mn-radius-sm);
  cursor: pointer;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 600;
  font-size: 13px;
  position: relative;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-space-row:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-space-row.drop-into {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
}

.mn-space-badge {
  font-size: 10px;
  font-weight: 500;
  padding: 1px 5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-space-badge.md {
  background: color-mix(in srgb, #0f766e 14%, transparent);
  color: #0f766e;
}

.mn-row-actions {
  display: flex;
  align-items: center;
  gap: 1px;
  opacity: 0;
  transition: opacity var(--mn-dur-2) var(--mn-ease);
  margin-left: auto;
}

.mn-space-row:hover .mn-row-actions,
.mn-tree-row:hover .mn-row-actions,
.mn-tree-row.selected .mn-row-actions {
  opacity: 1;
}

.mn-tree-row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding-right: 6px;
  border-radius: var(--mn-radius-sm);
  cursor: pointer;
  color: var(--dsw-alias-label-secondary, #525866);
  font-size: 13px;
  position: relative;
  border-top: 2px solid transparent;
  border-bottom: 2px solid transparent;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-tree-row:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-tree-row.selected {
  background: var(--mn-accent-soft);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-tree-row.drop-before {
  border-top-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-tree-row.drop-after {
  border-bottom-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-tree-row.drop-into {
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
}

.mn-tree-toggle {
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  border-radius: 4px;
  padding: 0;
  flex-shrink: 0;
  font-size: 10px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-tree-toggle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
}

.mn-tree-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-tree-empty {
  padding: 3px 8px 3px 28px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-sidebar-footer {
  padding: 8px 10px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.mn-trash-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1;
  height: 30px;
  padding: 0 8px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-trash-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Main Pane & Top Bar ------------------------------------------------ */

.mn-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base, #ffffff);
  position: relative;
}

.mn-topbar {
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 14px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-topbar-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.mn-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
}

.mn-crumb-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13px;
  padding: 3px 6px;
  border-radius: 5px;
  cursor: pointer;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-crumb-btn:hover,
.mn-crumb-btn.open {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-crumb-btn.current {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-crumb-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-crumb-caret {
  font-size: 10px;
  opacity: 0.5;
  flex-shrink: 0;
  transition: opacity var(--mn-dur-1) var(--mn-ease);
}

.mn-crumb-btn:hover .mn-crumb-caret,
.mn-crumb-btn.open .mn-crumb-caret {
  opacity: 0.9;
}

.mn-crumb-sep {
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12px;
}

.mn-topbar-right {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.mn-save-status {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  margin-right: 6px;
  white-space: nowrap;
}

.mn-save-status.error {
  color: #dc2626;
}

.mn-scroll-area {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  position: relative;
}

/* ---- Cover & Page Header ------------------------------------------------ */

.mn-cover {
  position: relative;
  width: 100%;
  height: 180px;
}

.mn-cover-actions {
  position: absolute;
  right: 20px;
  bottom: 12px;
  display: flex;
  gap: 6px;
  opacity: 0;
  transition: opacity var(--mn-dur-2) var(--mn-ease);
}

.mn-cover:hover .mn-cover-actions,
.mn-cover-actions.open {
  opacity: 1;
}

.mn-cover-btn {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(15, 23, 42, 0.62);
  color: #ffffff;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: var(--mn-radius-md);
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-cover-btn:hover {
  background: rgba(15, 23, 42, 0.8);
}

.mn-page-container {
  width: 100%;
  max-width: calc(var(--dsh-chat-user-width, clamp(680px, 64%, 880px)) + 64px);
  margin: 0 auto;
  padding: 28px 32px 96px;
  position: relative;
  transition: max-width var(--mn-dur-2) var(--mn-ease);
  animation: mn-fade-in var(--mn-dur-3) var(--mn-ease) backwards;
}

.mn-page-container.full-width {
  max-width: 100%;
  padding: 28px 32px 96px;
}

.mn-header-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  min-height: 24px;
  opacity: 0;
  transition: opacity var(--mn-dur-2) var(--mn-ease);
}

.mn-page-header:hover .mn-header-controls,
.mn-header-controls.visible {
  opacity: 1;
}

.mn-subtle-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12px;
  padding: 3px 7px;
  border-radius: 5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-subtle-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-page-icon-row {
  position: relative;
  margin-bottom: 8px;
}

.mn-page-icon-btn {
  border: none;
  background: transparent;
  font-size: 46px;
  line-height: 1.1;
  padding: 2px 6px;
  border-radius: var(--mn-radius-md);
  cursor: pointer;
  margin-left: -6px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-page-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-title-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 38px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.022em;
  padding: 2px 0;
  margin: 0 0 14px;
  font-family: inherit;
}

.mn-title-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #a1a7b3);
}

/* ---- Footer Tree Parity Additions ------------------------------------- */

.mn-ft-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 6px 2px var(--dsh-sidebar-row-padding, 12px);
}

.mn-ft-section-head .mn-ft-section-label {
  padding: 0;
}

.mn-ft-row.drop-before {
  box-shadow: inset 0 2px 0 0 var(--mn-accent);
}

.mn-ft-row.drop-after {
  box-shadow: inset 0 -2px 0 0 var(--mn-accent);
}

.mn-ft-row.drop-into {
  background: var(--mn-accent-soft);
  outline: 1px dashed var(--mn-accent);
}

`
