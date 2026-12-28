/**
 * Complete Notion-grade workspace & editor CSS (scoped with `mn-` prefix).
 * Styled strictly through DSH `--dsw-alias-*` / `--dsw-*` tokens with fallbacks
 * so light, dark, and community themes follow automatically.
 */
import { STYLE_TOKENS } from './style-tokens'

export const EDITOR_STYLES = `
${STYLE_TOKENS}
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

/* ---- TipTap / ProseMirror Editor ---------------------------------------- */

.mn-editor-wrap {
  position: relative;
  min-height: 280px;
  padding-left: 38px;
  margin-left: -38px;
}

.mn-editor-wrap .ProseMirror {
  outline: none;
  font-size: 15px;
  line-height: 1.7;
  color: var(--dsw-alias-label-primary, #1f2329);
  word-break: break-word;
}

.mn-editor-wrap .ProseMirror > * {
  margin: 4px 0;
  border-radius: 5px;
  padding-inline: 2px;
}

.mn-editor-wrap .ProseMirror p.is-editor-empty:first-child::before,
.mn-editor-wrap .ProseMirror p.is-empty::before {
  content: attr(data-placeholder);
  float: left;
  color: var(--dsw-alias-label-tertiary, #a1a7b3);
  pointer-events: none;
  height: 0;
}

.mn-editor-wrap .ProseMirror h1 {
  font-size: 28px;
  font-weight: 700;
  margin: 22px 0 8px;
  line-height: 1.28;
  letter-spacing: -0.015em;
}

.mn-editor-wrap .ProseMirror h2 {
  font-size: 22px;
  font-weight: 650;
  margin: 18px 0 6px;
  line-height: 1.32;
  letter-spacing: -0.01em;
}

.mn-editor-wrap .ProseMirror h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 14px 0 4px;
  line-height: 1.38;
  letter-spacing: -0.005em;
}

.mn-editor-wrap .ProseMirror strong,
.mn-editor-wrap .ProseMirror b {
  font-weight: 700;
}

.mn-editor-wrap .ProseMirror em,
.mn-editor-wrap .ProseMirror i {
  font-style: italic;
}

.mn-editor-wrap .ProseMirror u {
  text-decoration: underline;
}

.mn-editor-wrap .ProseMirror s,
.mn-editor-wrap .ProseMirror del {
  text-decoration: line-through;
}

.mn-editor-wrap .ProseMirror a {
  color: var(--mn-accent);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--mn-accent) 40%, transparent);
  text-underline-offset: 2px;
  transition: text-decoration-color var(--mn-dur-1) var(--mn-ease);
}

.mn-editor-wrap .ProseMirror a:hover {
  text-decoration-color: var(--mn-accent);
}

.mn-editor-wrap .ProseMirror code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.85em;
  padding: 0.16em 0.42em;
  border-radius: 4px;
  background: rgba(135, 131, 120, 0.15);
  color: #eb5757;
}

.mn-editor-wrap .ProseMirror pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.55;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  overflow-x: auto;
  margin: 10px 0;
}

.mn-editor-wrap .ProseMirror pre code {
  background: transparent;
  color: inherit;
  padding: 0;
  font-size: inherit;
  border-radius: 0;
}

/* ---- Multi-language Syntax-Highlighted Code Block ----------------------- */

.mn-codeblock {
  margin: 10px 0;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.035));
  overflow: hidden;
}

.mn-codeblock-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.05));
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.03));
  user-select: none;
}

.mn-codeblock-lang {
  appearance: auto;
  height: 24px;
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-codeblock-lang:hover,
.mn-codeblock-lang:focus {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-codeblock-copy {
  appearance: none;
  height: 24px;
  padding: 0 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-codeblock-copy:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-codeblock-copy.copied {
  color: #059669;
  border-color: rgba(5, 150, 105, 0.35);
}

.mn-editor-wrap .ProseMirror .mn-codeblock-pre {
  margin: 0;
  padding: 12px 16px;
  border: none;
  border-radius: 0;
  background: transparent;
  overflow-x: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.55;
}

.mn-editor-wrap .ProseMirror .mn-codeblock-pre code {
  background: transparent;
  color: inherit;
  padding: 0;
  font-size: inherit;
  border-radius: 0;
  white-space: pre;
}

.mn-codeblock .hljs-comment,
.mn-codeblock .hljs-quote {
  color: #6e7781;
  font-style: italic;
}

.mn-codeblock .hljs-keyword,
.mn-codeblock .hljs-selector-tag,
.mn-codeblock .hljs-doctag,
.mn-codeblock .hljs-formula {
  color: #cf222e;
}

.mn-codeblock .hljs-string,
.mn-codeblock .hljs-regexp,
.mn-codeblock .hljs-addition,
.mn-codeblock .hljs-attribute {
  color: #0a7c5c;
}

.mn-codeblock .hljs-number,
.mn-codeblock .hljs-literal,
.mn-codeblock .hljs-variable,
.mn-codeblock .hljs-template-variable,
.mn-codeblock .hljs-attr,
.mn-codeblock .hljs-selector-attr {
  color: #0969da;
}

.mn-codeblock .hljs-title,
.mn-codeblock .hljs-title.function_,
.mn-codeblock .hljs-title.class_,
.mn-codeblock .hljs-section,
.mn-codeblock .hljs-name {
  color: #8250df;
}

.mn-codeblock .hljs-built_in,
.mn-codeblock .hljs-type,
.mn-codeblock .hljs-symbol,
.mn-codeblock .hljs-bullet,
.mn-codeblock .hljs-meta {
  color: #bc4c00;
}

.mn-codeblock .hljs-deletion {
  color: #cf222e;
  background: rgba(207, 34, 46, 0.1);
}

.mn-codeblock .hljs-emphasis {
  font-style: italic;
}

.mn-codeblock .hljs-strong {
  font-weight: 600;
}

.mn-editor-wrap .ProseMirror blockquote {
  margin: 8px 0;
  padding: 4px 0 4px 14px;
  border-left: 3px solid color-mix(in srgb, var(--dsw-alias-label-primary, #1f2329) 70%, transparent);
  color: var(--dsw-alias-label-secondary, #4b5563);
}

.mn-editor-wrap .ProseMirror hr {
  border: none;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  margin: 18px 0;
}

/* ---- Simple Table (GFM) ------------------------------------------------ */

.mn-editor-wrap .ProseMirror .tableWrapper {
  overflow-x: auto;
  margin: 12px 0;
  padding: 2px 0;
}

.mn-editor-wrap .ProseMirror table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  border: 1px solid var(--dsw-alias-line-l2, rgba(128, 128, 128, 0.28));
  border-radius: 6px;
}

.mn-editor-wrap .ProseMirror table th,
.mn-editor-wrap .ProseMirror table td {
  position: relative;
  min-width: 72px;
  padding: 7px 10px;
  border: 1px solid var(--dsw-alias-line-l2, rgba(128, 128, 128, 0.28));
  vertical-align: top;
  box-sizing: border-box;
  word-break: break-word;
}

.mn-editor-wrap .ProseMirror table th {
  font-weight: 600;
  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
}

.mn-editor-wrap .ProseMirror table th[data-align="left"],
.mn-editor-wrap .ProseMirror table td[data-align="left"] {
  text-align: left;
}

.mn-editor-wrap .ProseMirror table th[data-align="center"],
.mn-editor-wrap .ProseMirror table td[data-align="center"] {
  text-align: center;
}

.mn-editor-wrap .ProseMirror table th[data-align="right"],
.mn-editor-wrap .ProseMirror table td[data-align="right"] {
  text-align: right;
}

.mn-editor-wrap .ProseMirror table th > p,
.mn-editor-wrap .ProseMirror table td > p {
  margin: 0;
}

.mn-editor-wrap .ProseMirror table .selectedCell::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 14%, transparent);
  z-index: 2;
}

.mn-editor-wrap .ProseMirror table .column-resize-handle {
  position: absolute;
  top: 0;
  right: -2px;
  bottom: -2px;
  width: 4px;
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 65%, transparent);
  pointer-events: none;
  z-index: 10;
}

.mn-editor-wrap .ProseMirror.resize-cursor {
  cursor: col-resize;
}

.mn-table-toolbar {
  position: fixed;
  z-index: 9050;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: var(--mn-radius-md, 8px);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.06);
  user-select: none;
}

.mn-table-toolbar-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #525866);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  height: 26px;
  padding: 0 8px;
  border-radius: var(--mn-radius-sm, 5px);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-table-toolbar-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-table-toolbar-btn.danger:hover {
  background: rgba(220, 38, 38, 0.1);
  color: #dc2626;
}

.mn-table-toolbar-sep {
  width: 1px;
  height: 16px;
  margin: 0 2px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
}

/* ---- Math (KaTeX MathML) & Mermaid ------------------------------------- */

.mn-editor-wrap .ProseMirror sup {
  font-size: 0.72em;
  vertical-align: super;
  line-height: 0;
}

.mn-editor-wrap .ProseMirror sub {
  font-size: 0.72em;
  vertical-align: sub;
  line-height: 0;
}

.mn-math-inline {
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  margin: 0 1px;
  border-radius: 4px;
  cursor: pointer;
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 6%, transparent);
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-math-inline:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 14%, transparent);
}

.mn-math-inline.editing {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.05));
  padding: 0 2px;
}

.mn-math-inline-input {
  border: 1px solid var(--mn-accent, #4f46e5);
  border-radius: 4px;
  padding: 1px 5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  outline: none;
}

.mn-math-block {
  margin: 12px 0;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  cursor: pointer;
  overflow-x: auto;
  transition: border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-math-block:hover,
.mn-math-block.editing {
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 55%, transparent);
}

.mn-math-block-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 28px;
  font-size: 1.08em;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-math-placeholder {
  font-size: 13px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-math-block-editor {
  display: none;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 10px;
}

.mn-math-textarea {
  flex: 1;
  min-height: 48px;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.45;
  resize: vertical;
  outline: none;
}

.mn-math-textarea:focus {
  border-color: var(--mn-accent, #4f46e5);
}

.mn-math-done-btn {
  appearance: none;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  background: var(--mn-accent, #4f46e5);
  color: #ffffff;
  cursor: pointer;
}

.mn-codeblock-bar-left,
.mn-codeblock-bar-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-codeblock-modes {
  display: none;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.05));
}

.mn-codeblock-mode-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11px;
  font-weight: 500;
  padding: 3px 7px;
  border-radius: 4px;
  cursor: pointer;
  line-height: 1.1;
}

.mn-codeblock-mode-btn:hover {
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-codeblock-mode-btn.active {
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.mn-mermaid-preview {
  display: none;
  justify-content: center;
  align-items: center;
  padding: 16px;
  overflow-x: auto;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-codeblock[data-mermaid-mode="preview"] .mn-mermaid-preview {
  border-bottom: none;
}

.mn-mermaid-preview.error {
  color: #dc2626;
  font-size: 12.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.mn-mermaid-svg {
  max-width: 100%;
  height: auto;
  display: block;
}

/* ---- Advanced Markdown (kbd, dl, toc, linked image, cell bg) ----------- */

.mn-editor-wrap .ProseMirror kbd.mn-kbd {
  display: inline-block;
  padding: 1px 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.82em;
  line-height: 1.4;
  color: var(--dsw-alias-label-primary, #1f2329);
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  border: 1px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  border-bottom-width: 2px;
  border-radius: 4px;
  vertical-align: baseline;
}

.mn-editor-wrap .ProseMirror dl.mn-dl {
  margin: 10px 0;
  padding: 0;
}

.mn-editor-wrap .ProseMirror dt.mn-dt {
  font-weight: 650;
  margin-top: 10px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-editor-wrap .ProseMirror dt.mn-dt:first-child {
  margin-top: 0;
}

.mn-editor-wrap .ProseMirror dd.mn-dd {
  margin: 2px 0 6px 20px;
  padding-left: 10px;
  border-left: 2px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  color: var(--dsw-alias-label-secondary, #525866);
}

.mn-editor-wrap .ProseMirror dd.mn-dd > p {
  margin: 2px 0;
}

.mn-toc {
  margin: 12px 0;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
}

.mn-toc-title {
  font-size: 11.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  margin-bottom: 6px;
}

.mn-toc-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mn-toc-item {
  appearance: none;
  border: none;
  background: transparent;
  text-align: left;
  font-size: 13px;
  line-height: 1.5;
  padding: 2px 6px;
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary, #525866);
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-toc-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--mn-accent, #4f46e5);
}

.mn-toc-item.level-1 { font-weight: 600; padding-left: 6px; }
.mn-toc-item.level-2 { padding-left: 20px; }
.mn-toc-item.level-3 { padding-left: 34px; font-size: 12.5px; color: var(--dsw-alias-label-tertiary, #8f959e); }

.mn-toc-empty {
  font-size: 12.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-image-link-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  align-items: center;
  justify-content: center;
  background: rgba(15, 23, 42, 0.72);
  color: #ffffff;
  font-size: 12px;
  text-decoration: none;
  backdrop-filter: blur(4px);
  z-index: 3;
}

.mn-image-block[data-linked="true"] .mn-image-frame {
  width: auto !important;
  display: inline-block;
}

.mn-image-block[data-linked="true"] .mn-image-frame img {
  width: auto;
  max-width: 100%;
}

.mn-editor-wrap .ProseMirror table th[data-cell-bg="gray"],
.mn-editor-wrap .ProseMirror table td[data-cell-bg="gray"] { background: rgba(148, 163, 184, 0.22); }
.mn-editor-wrap .ProseMirror table th[data-cell-bg="blue"],
.mn-editor-wrap .ProseMirror table td[data-cell-bg="blue"] { background: rgba(59, 130, 246, 0.16); }
.mn-editor-wrap .ProseMirror table th[data-cell-bg="green"],
.mn-editor-wrap .ProseMirror table td[data-cell-bg="green"] { background: rgba(16, 185, 129, 0.16); }
.mn-editor-wrap .ProseMirror table th[data-cell-bg="amber"],
.mn-editor-wrap .ProseMirror table td[data-cell-bg="amber"] { background: rgba(245, 158, 11, 0.18); }
.mn-editor-wrap .ProseMirror table th[data-cell-bg="red"],
.mn-editor-wrap .ProseMirror table td[data-cell-bg="red"] { background: rgba(239, 68, 68, 0.16); }

.mn-table-toolbar-btn.active {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 14%, transparent);
  color: var(--mn-accent, #4f46e5);
}

.mn-table-swatches {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 2px;
}

.mn-table-swatch {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
  cursor: pointer;
  padding: 0;
  font-size: 10px;
  line-height: 14px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mn-table-swatch:hover {
  transform: scale(1.1);
}

.mn-table-swatch.active {
  outline: 2px solid var(--mn-accent, #4f46e5);
  outline-offset: 1px;
}

.mn-table-color-trigger {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.mn-table-color-dot {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  border: 1px solid var(--dsw-alias-line-l2, rgba(128, 128, 128, 0.35));
  flex-shrink: 0;
}

.mn-table-subpop {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 9060;
  padding: 6px;
  border-radius: var(--mn-radius-md, 8px);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: var(--mn-shadow-pop, 0 8px 24px rgba(0, 0, 0, 0.16));
  animation: mn-pop-in var(--mn-dur-1) var(--mn-ease);
}

.mn-table-subpop.more {
  left: auto;
  right: 0;
  min-width: 184px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.mn-editor-wrap .ProseMirror ul,
.mn-editor-wrap .ProseMirror ol {
  padding-left: 22px;
  margin: 4px 0;
}

.mn-editor-wrap .ProseMirror ol { list-style-type: decimal; }
.mn-editor-wrap .ProseMirror ol ol { list-style-type: lower-alpha; }
.mn-editor-wrap .ProseMirror ol ol ol { list-style-type: lower-roman; }
.mn-editor-wrap .ProseMirror ol ol ol ol { list-style-type: decimal; }
.mn-editor-wrap .ProseMirror ol ol ol ol ol { list-style-type: lower-alpha; }
.mn-editor-wrap .ProseMirror ol ol ol ol ol ol { list-style-type: lower-roman; }

.mn-editor-wrap .ProseMirror li {
  margin: 2px 0;
}

.mn-editor-wrap .ProseMirror li > p {
  margin: 2px 0;
}

.mn-editor-wrap .ProseMirror p {
  margin: 4px 0;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] {
  list-style: none !important;
  padding-left: 4px !important;
  margin: 6px 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li,
.mn-editor-wrap .ProseMirror li[data-checked] {
  display: flex !important;
  flex-direction: row !important;
  align-items: flex-start !important;
  gap: 8px !important;
  margin: 4px 0 !important;
  padding: 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label,
.mn-editor-wrap .ProseMirror li[data-checked] > label {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  flex: 0 0 auto !important;
  height: 24px !important;
  line-height: 24px !important;
  margin: 0 !important;
  padding: 0 !important;
  user-select: none;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label > span,
.mn-editor-wrap .ProseMirror li[data-checked] > label > span {
  display: none !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > label input[type="checkbox"],
.mn-editor-wrap .ProseMirror li[data-checked] > label input[type="checkbox"] {
  margin: 0 !important;
  width: 15px;
  height: 15px;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  cursor: pointer;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > div,
.mn-editor-wrap .ProseMirror li[data-checked] > div {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] > li > div p,
.mn-editor-wrap .ProseMirror li[data-checked] > div p {
  margin: 0 !important;
  padding: 0 !important;
  line-height: 24px !important;
}

.mn-editor-wrap .ProseMirror ul[data-type="taskList"] li[data-checked="true"] > div {
  text-decoration: line-through;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

/* Block background tint attribute */
.mn-editor-wrap .ProseMirror [data-bg-color="gray"] { background: rgba(148, 163, 184, 0.16); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="blue"] { background: rgba(59, 130, 246, 0.14); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="green"] { background: rgba(16, 185, 129, 0.14); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="amber"] { background: rgba(245, 158, 11, 0.15); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="red"] { background: rgba(239, 68, 68, 0.13); padding: 3px 6px; }
.mn-editor-wrap .ProseMirror [data-bg-color="purple"] { background: rgba(139, 92, 246, 0.14); padding: 3px 6px; }

/* Callout block */
.mn-callout {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  margin: 10px 0;
  border-radius: 10px;
  border: 1px solid rgba(59, 130, 246, 0.18);
  background: rgba(59, 130, 246, 0.08);
}
.mn-callout[data-color="gray"] { background: rgba(148, 163, 184, 0.12); border-color: rgba(148, 163, 184, 0.2); }
.mn-callout[data-color="green"] { background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.2); }
.mn-callout[data-color="amber"] { background: rgba(245, 158, 11, 0.11); border-color: rgba(245, 158, 11, 0.21); }
.mn-callout[data-color="red"] { background: rgba(239, 68, 68, 0.09); border-color: rgba(239, 68, 68, 0.2); }
.mn-callout[data-color="purple"] { background: rgba(139, 92, 246, 0.1); border-color: rgba(139, 92, 246, 0.2); }

.mn-callout-emoji {
  border: none;
  background: transparent;
  font-size: 18px;
  line-height: 1.3;
  cursor: pointer;
  padding: 0 2px;
  border-radius: 4px;
  user-select: none;
  flex-shrink: 0;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-callout-emoji:hover {
  background: rgba(0, 0, 0, 0.06);
}

.mn-callout-body {
  flex: 1;
  min-width: 0;
}

.mn-callout-body > p:first-child { margin-top: 0; }
.mn-callout-body > p:last-child { margin-bottom: 0; }

/* Toggle block */
.mn-toggle {
  margin: 8px 0;
  padding: 6px 8px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.015));
}

.mn-toggle-head {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-toggle-btn {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  flex-shrink: 0;
  transition: transform var(--mn-dur-2) var(--mn-ease-out), background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-toggle-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-toggle-btn.open {
  transform: rotate(90deg);
}

.mn-toggle-title {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 15px;
  font-weight: 550;
  padding: 2px 4px;
  font-family: inherit;
}

.mn-toggle-body {
  padding: 4px 6px 4px 28px;
}

.mn-toggle-body.collapsed {
  display: none;
}

/* Columns block */
.mn-columns {
  display: flex;
  gap: 16px;
  margin: 12px 0;
  align-items: stretch;
}

.mn-column {
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border-radius: var(--mn-radius-md);
  border: 1px dashed transparent;
  transition: border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-column:hover {
  border-color: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
}

.mn-column:focus-within {
  border-color: color-mix(in srgb, var(--mn-accent) 45%, transparent);
}

/* Inline page link */
.mn-page-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 5px;
  margin: 0 1px;
  border-radius: var(--mn-radius-sm);
  background: color-mix(in srgb, var(--mn-accent) 11%, transparent);
  color: var(--mn-accent);
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  user-select: none;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-page-link:hover {
  background: color-mix(in srgb, var(--mn-accent) 20%, transparent);
}

/* Resizable image block */
.mn-image-block {
  margin: 12px 0;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.mn-image-frame {
  position: relative;
  max-width: 100%;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-image-frame img {
  display: block;
  width: 100%;
  height: auto;
}

.mn-image-controls {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  gap: 3px;
  padding: 3px;
  border-radius: var(--mn-radius-sm);
  background: rgba(15, 23, 42, 0.72);
  opacity: 0;
  transition: opacity var(--mn-dur-2) var(--mn-ease);
}

.mn-image-frame:hover .mn-image-controls,
.mn-image-block.selected .mn-image-controls {
  opacity: 1;
}

.mn-image-controls button {
  border: none;
  background: transparent;
  color: #f8fafc;
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  cursor: pointer;
}

.mn-image-controls button.active,
.mn-image-controls button:hover {
  background: rgba(255, 255, 255, 0.22);
}

/* ---- 6-dot Block Handle ------------------------------------------------- */

.mn-block-handle {
  position: absolute;
  left: 4px;
  width: 28px;
  height: 26px;
  padding: 0 4px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: grab;
  z-index: 15;
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-block-handle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-block-handle:active {
  cursor: grabbing;
}

/* ---- Floating Popovers & Menus ----------------------------------------- */

.mn-popover {
  position: fixed;
  z-index: 8000;
  min-width: 210px;
  max-height: 340px;
  overflow-y: auto;
  padding: 6px;
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
}

.mn-popover.abs {
  position: absolute;
  z-index: 40;
}

.mn-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  cursor: pointer;
  text-align: left;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
}

.mn-menu-item:hover,
.mn-menu-item.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-menu-item.danger {
  color: #dc2626;
}

.mn-menu-icon {
  width: 22px;
  text-align: center;
  flex-shrink: 0;
  font-size: 13px;
}

.mn-menu-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.mn-menu-desc {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-menu-sep {
  height: 1px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  margin: 4px 2px;
}

.mn-menu-label {
  padding: 4px 8px 2px;
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-color-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px 8px;
}

.mn-swatch {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  cursor: pointer;
  padding: 0;
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-emoji-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 2px;
  padding: 4px;
}

.mn-emoji-btn {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: transparent;
  font-size: 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-emoji-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-cover-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 6px;
  width: 280px;
}

.mn-cover-swatch {
  height: 34px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

/* ---- Selection Bubble Toolbar ------------------------------------------ */

.mn-bubble {
  position: fixed;
  z-index: 8200;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  animation: mn-fade-in var(--mn-dur-1) var(--mn-ease) backwards;
}

.mn-bubble-btn {
  height: 26px;
  min-width: 26px;
  padding: 0 6px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-bubble-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
}

.mn-bubble-btn.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-bubble-sep {
  width: 1px;
  height: 16px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  margin: 0 3px;
}

.mn-bubble-color-btn {
  gap: 3px;
  padding: 0 7px;
}

.mn-bubble-color-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
}

.mn-bubble-caret {
  font-size: 10px;
  opacity: 0.7;
}

.mn-bubble-subpop {
  position: fixed;
  z-index: 8250;
  padding: 10px;
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  -webkit-app-region: no-drag;
  app-region: no-drag;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
}

.mn-link-pop {
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mn-link-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-link-input {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 9px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-link-input:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-link-apply {
  height: 30px;
  padding: 0 10px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: var(--mn-accent);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
  transition: opacity var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-link-apply:hover {
  opacity: 0.92;
}

.mn-link-apply:active {
  transform: scale(0.97);
}

.mn-link-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-link-action-btn {
  appearance: none;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  font-size: 11.5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-link-action-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-link-action-btn.danger:hover {
  color: #dc2626;
  border-color: rgba(220, 38, 38, 0.35);
}

.mn-color-pop {
  width: 240px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mn-color-section {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.mn-color-section-title {
  font-size: 11px;
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  letter-spacing: 0.01em;
}

.mn-color-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}

.mn-color-recent-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-color-chip {
  appearance: none;
  height: 30px;
  min-width: 34px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

@media (hover: hover) {
  .mn-color-chip:hover {
    transform: translateY(-1px);
    border-color: var(--dsw-alias-label-secondary, rgba(0, 0, 0, 0.35));
  }
}

.mn-color-chip.active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  box-shadow: 0 0 0 1px var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-subpop-err {
  font-size: 11px;
  color: #dc2626;
  line-height: 1.3;
}

/* ---- Backlinks Footer --------------------------------------------------- */

.mn-backlinks {
  margin-top: 48px;
  padding-top: 14px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-backlinks-toggle {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  font-weight: 600;
  padding: 4px 6px;
  border-radius: var(--mn-radius-sm);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-backlinks-toggle:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-backlinks-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 6px 0;
}

.mn-backlink-item {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: var(--mn-radius-md);
  padding: 7px 10px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-backlink-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

/* ---- Modals & Quick Switcher ------------------------------------------- */

.mn-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9100;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;
  background: var(--mn-scrim);
  backdrop-filter: blur(3px);
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
}

.mn-modal {
  width: min(560px, calc(100vw - 32px));
  max-height: 76vh;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  box-shadow: var(--mn-shadow-modal);
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  animation: mn-modal-in var(--mn-dur-3) var(--mn-ease-out) backwards;
}

.mn-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-modal-head h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.mn-modal-body {
  padding: 14px 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mn-modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

/* ---- Data Portability Modal -------------------------------------------- */

.mn-port-backdrop,
.mn-port-backdrop * {
  box-sizing: border-box;
}

.mn-port-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--mn-scrim);
  backdrop-filter: blur(3px);
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
}

.mn-port-modal {
  width: min(640px, 100%);
  max-height: min(760px, calc(100vh - 48px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--mn-radius-xl);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: var(--mn-shadow-modal);
  color: var(--dsw-alias-label-primary, #1f2329);
  animation: mn-modal-in var(--mn-dur-3) var(--mn-ease-out) backwards;
}

.mn-port-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 22px 14px;
}

.mn-port-head h2 {
  margin: 2px 0 0;
  font-size: 19px;
  line-height: 1.3;
  font-weight: 650;
}

.mn-port-eyebrow {
  font-size: 10px;
  letter-spacing: 0.16em;
  font-weight: 700;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-icon {
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: var(--mn-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  font-size: 15px;
  line-height: 1;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-port-icon:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-tabs {
  display: flex;
  gap: 4px;
  padding: 0 18px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  overflow-x: auto;
}

.mn-port-tab {
  position: relative;
  flex: 0 0 auto;
  padding: 10px 12px 11px;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: color var(--mn-dur-1) var(--mn-ease);
}

.mn-port-tab:hover:not(:disabled):not(.mn-port-tab-active) {
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-tab-active {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 650;
}

.mn-port-tab-active::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: -1px;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-port-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px 22px 20px;
  overflow-y: auto;
}

.mn-port-section {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.mn-port-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-input {
  width: 100%;
  min-height: 36px;
  padding: 8px 10px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-base, #ffffff));
  color: var(--dsw-alias-label-primary, #1f2329);
  font: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-port-input:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-port-scopes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-port-scope {
  padding: 7px 11px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-port-scope:hover:not(:disabled):not(.mn-port-scope-active) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-scope-active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 600;
}

.mn-port-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-primary, #1f2329);
  cursor: pointer;
}

.mn-port-check input {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-port-hint {
  font-size: 12px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-result {
  padding: 11px 12px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.mn-port-result-success {
  background: rgba(22, 163, 74, 0.08);
  border-color: rgba(22, 163, 74, 0.28);
}

.mn-port-result-error {
  background: rgba(220, 38, 38, 0.07);
  border-color: rgba(220, 38, 38, 0.26);
}

.mn-port-result-title {
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: 650;
}

.mn-port-result-title span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  color: #ffffff;
  background: #16a34a;
  font-size: 11px;
  font-weight: 800;
}

.mn-port-result-error .mn-port-result-title span {
  background: #dc2626;
}

.mn-port-result-line {
  margin-top: 3px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-port-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 22px 16px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
}

.mn-port-secondary,
.mn-port-primary {
  min-height: 34px;
  padding: 7px 14px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-port-secondary:active:not(:disabled),
.mn-port-primary:active:not(:disabled) {
  transform: scale(0.97);
}

.mn-port-secondary {
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-port-secondary:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
}

.mn-port-primary {
  min-width: 112px;
  border-color: transparent;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-port-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 86%, #000000);
}

.mn-port-icon:disabled,
.mn-port-tab:disabled,
.mn-port-scope:disabled,
.mn-port-secondary:disabled,
.mn-port-primary:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

@media (max-width: 560px) {
  .mn-port-backdrop {
    padding: 10px;
  }

  .mn-port-modal {
    max-height: calc(100vh - 20px);
    border-radius: 12px;
  }

  .mn-port-head,
  .mn-port-body {
    padding-left: 16px;
    padding-right: 16px;
  }

  .mn-port-foot {
    padding-left: 16px;
    padding-right: 16px;
  }
}

.mn-input, .mn-select {
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13.5px;
  outline: none;
  font-family: inherit;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-input:focus, .mn-select:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-field-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
  margin-bottom: 5px;
}

.mn-switcher-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 15px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-family: inherit;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-switcher-input:focus {
  border-bottom-color: var(--mn-accent);
  box-shadow: inset 0 -1px 0 var(--mn-accent);
}

.mn-switcher-list {
  flex: 1;
  min-height: 0;
  max-height: 380px;
  overflow-y: auto;
  padding: 6px;
}

.mn-switcher-item {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  border: none;
  border-radius: var(--mn-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  cursor: pointer;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
}

.mn-switcher-item.active,
.mn-switcher-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-switcher-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 500;
}

.mn-switcher-space {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

.mn-switcher-snippet {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #646a73);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-switcher-list mark {
  background: rgba(250, 204, 21, 0.42);
  color: inherit;
  border-radius: 2px;
  padding: 0 1px;
}

.mn-switcher-foot {
  padding: 8px 14px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 36px;
  text-align: center;
  gap: 10px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-empty-state h2 {
  margin: 0;
  font-size: 18px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-trash-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-card);
  transition: border-color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-trash-row:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
}

.mn-trash-row-actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.mn-toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9500;
  padding: 8px 14px;
  border-radius: 10px;
  background: var(--dsw-alias-label-primary, #1f2329);
  color: var(--dsw-alias-bg-base, #ffffff);
  font-size: 12.5px;
  font-weight: 500;
  box-shadow: var(--mn-shadow-pop);
  animation: mn-toast-in var(--mn-dur-3) var(--mn-ease-out) backwards;
}

/* ---- Drag Handle Drop Indicator ---------------------------------------- */
.mn-drop-indicator {
  position: absolute;
  left: 38px;
  right: 0;
  height: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  border-radius: 2px;
  pointer-events: none;
  z-index: 18;
}

/* ---- Route A: Floating Drawer, Space Switcher & Portal Menus ----------- */
.mn-drawer-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  background: rgba(15, 23, 42, 0.18);
  -webkit-app-region: no-drag;
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
}

.mn-sidebar.drawer {
  position: absolute;
  inset: 0 auto 0 0;
  z-index: 45;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  box-shadow: var(--mn-shadow-modal);
  border-right: 1px solid var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.1));
  -webkit-app-region: no-drag;
  animation: mn-slide-in-left var(--mn-dur-3) var(--mn-ease-out) backwards;
}

.mn-no-drag {
  -webkit-app-region: no-drag;
}

.mn-topbar-leading {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-shrink: 0;
}

.mn-space-switcher-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  max-width: 220px;
  padding: 0 8px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-space-switcher-btn:hover,
.mn-space-switcher-btn.open {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  border-color: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-space-switcher-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-space-switcher-caret {
  font-size: 11px;
  opacity: 0.65;
  flex-shrink: 0;
}

.mn-topbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 4px;
  -webkit-app-region: no-drag;
}

.mn-topbar-new-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  -webkit-app-region: no-drag;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-topbar-new-btn:active:not(:disabled) {
  transform: scale(0.97);
}

.mn-topbar-new-btn:hover,
.mn-topbar-new-btn.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
}

.mn-topbar-new-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mn-portal-menu {
  position: fixed;
  z-index: 1200;
  padding: 6px;
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: min(440px, calc(100vh - 24px));
  overflow-y: auto;
  -webkit-app-region: no-drag;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
}

.mn-portal-menu .mn-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
}

.mn-portal-scroll-group {
  max-height: 150px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* ---- Full-page Trash View ----------------------------------------------- */

.mn-trash-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 36px 56px 96px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mn-trash-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.mn-trash-title-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.mn-trash-title {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 26px;
  font-weight: 700;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-trash-subtitle {
  margin: 0;
  font-size: 13.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-trash-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.mn-trash-toolbar {
  display: flex;
  align-items: center;
}

.mn-trash-search {
  width: 100%;
  max-width: 360px;
  height: 34px;
  padding: 0 12px;
  border-radius: var(--mn-radius-md);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  outline: none;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-trash-search:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-trash-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mn-trash-empty {
  padding: 40px 16px;
  text-align: center;
  font-size: 13.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  border: 1px dashed var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 10px;
}

.mn-trash-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 14px;
  border-radius: var(--mn-radius-lg);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.015));
  box-shadow: var(--mn-shadow-card);
  transition: border-color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-trash-item:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.035));
}

.mn-trash-item-main {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.mn-trash-item-icon {
  font-size: 18px;
  line-height: 1;
  flex-shrink: 0;
}

.mn-trash-item-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mn-trash-item-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-trash-item-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-trash-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-wrap: wrap;
}

.mn-trash-pill {
  font-size: 11px;
  font-weight: 500;
  line-height: 1.2;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-secondary, #646a73);
  white-space: nowrap;
  flex-shrink: 0;
}

.mn-trash-btn-outline-danger {
  color: #dc2626;
}

.mn-trash-btn-outline-danger:hover {
  border-color: rgba(220, 38, 38, 0.45);
  background: rgba(220, 38, 38, 0.06);
}

.mn-trash-btn-danger {
  background: #dc2626;
  border-color: #dc2626;
  color: #ffffff;
}

.mn-trash-btn-danger:hover {
  opacity: 0.92;
  background: #b91c1c;
}

.mn-portal-menu .mn-menu-item.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  font-weight: 500;
}

.mn-menu-item-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-menu-check {
  margin-left: auto;
  font-size: 12px;
  font-weight: 700;
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-menu-hint {
  margin-left: auto;
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

/* ---- Phase 4: AI Assistant & Ask DSH ------------------------------------ */

.mn-topbar-ai-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: var(--mn-radius-sm, 6px);
  border: 1px solid color-mix(in srgb, var(--mn-accent, #4f46e5) 32%, var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1)));
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 8%, transparent);
  color: var(--mn-accent, #4f46e5);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms, border-color 120ms, transform 120ms;
}

.mn-topbar-ai-btn:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 14%, transparent);
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 48%, transparent);
}

.mn-topbar-ai-btn:active {
  transform: scale(0.97);
}

.mn-bubble-btn.ai {
  width: auto;
  padding: 0 8px;
  gap: 4px;
  color: var(--mn-accent, #4f46e5);
  font-weight: 600;
  font-size: 12px;
}

.mn-bubble-btn.ai:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 12%, transparent);
}

.mn-ai-panel {
  position: fixed;
  z-index: 9400;
  max-width: calc(100vw - 24px);
  padding: 12px;
  border-radius: 12px;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #fff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 32px -8px rgba(15, 23, 42, 0.2), 0 2px 6px rgba(15, 23, 42, 0.08);
  color: var(--dsw-alias-label-primary, #1f2329);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mn-ai-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mn-ai-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
}

.mn-ai-spark {
  color: var(--mn-accent, #4f46e5);
}

.mn-ai-head-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-ai-model-pill {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-secondary, #646a73);
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-ai-model-select {
  appearance: none;
  -webkit-appearance: none;
  height: 22px;
  max-width: 196px;
  padding: 0 20px 0 8px;
  border-radius: 999px;
  border: 1px solid transparent;
  background-color: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6' fill='none'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23646a73' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 7px center;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11px;
  font-family: inherit;
  cursor: pointer;
  outline: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: border-color 120ms, background-color 120ms, color 120ms;
}

.mn-ai-model-select:hover:not(:disabled),
.mn-ai-model-select:focus-visible {
  border-color: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-ai-model-select:disabled {
  opacity: 0.6;
  cursor: default;
}

.mn-ai-input-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mn-ai-input {
  flex: 1;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #fff);
  color: inherit;
  font-size: 13px;
  font-family: inherit;
  outline: none;
}

.mn-ai-input:focus {
  border-color: var(--mn-accent, #4f46e5);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--mn-accent, #4f46e5) 16%, transparent);
}

.mn-ai-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mn-ai-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12px;
  cursor: pointer;
  transition: background-color 120ms, border-color 120ms;
}

.mn-ai-chip:hover:not(:disabled) {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 10%, transparent);
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 35%, transparent);
  color: var(--mn-accent, #4f46e5);
}

.mn-ai-chip:disabled {
  opacity: 0.5;
  cursor: default;
}

.mn-ai-output-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  padding-top: 8px;
}

.mn-ai-preview {
  max-height: 220px;
  overflow-y: auto;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  font-size: 13px;
  line-height: 1.55;
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}

.mn-ai-cursor {
  display: inline-block;
  width: 6px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--mn-accent, #4f46e5);
  animation: mn-pulse 0.9s ease-in-out infinite;
}

.mn-ai-error {
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(220, 38, 38, 0.08);
  color: #dc2626;
  font-size: 12.5px;
}

.mn-ai-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.mn-ai-btn {
  appearance: none;
  height: 28px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #fff);
  color: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.mn-ai-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-ai-btn.primary {
  background: var(--mn-accent, #4f46e5);
  border-color: var(--mn-accent, #4f46e5);
  color: #fff;
}

.mn-ai-btn.primary:hover:not(:disabled) {
  opacity: 0.92;
  background: var(--mn-accent, #4f46e5);
}

.mn-ai-btn.ghost {
  border-color: transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-ai-btn:disabled {
  opacity: 0.48;
  cursor: default;
}

.mn-ai-unavailable {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-ai-unavailable strong {
  display: block;
  color: var(--dsw-alias-label-primary, #1f2329);
  margin-bottom: 4px;
}

.mn-ai-unavailable p {
  margin: 0;
  line-height: 1.5;
}

/* ---- Plugin Settings Page (plugins.bundle.config view="page") ---------- */
.mn-settings-card {
  margin-top: 14px;
  padding: 14px 16px;
  border-radius: var(--mn-radius-md, 10px);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.015));
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mn-settings-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-settings-desc {
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-settings-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
}

.mn-settings-opt {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-base, #ffffff);
  cursor: pointer;
  transition: border-color 120ms, background-color 120ms;
}

.mn-settings-opt:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
}

.mn-settings-opt.active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 6%, var(--dsw-alias-bg-base, #ffffff));
}

.mn-settings-opt input[type="radio"] {
  margin: 2px 0 0;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-settings-opt-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mn-settings-opt-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-settings-opt-desc {
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #646a73);
}
`
