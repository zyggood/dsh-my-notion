/**
 * Scoped Phase 2 multi-view database CSS (prefixed `mn-db-*`).
 * Styled strictly via DSH `--dsw-alias-*` / `--dsw-*` tokens with clean fallbacks
 * so light, dark, and community themes adapt automatically.
 */

import { STYLE_TOKENS } from './style-tokens'

export const DATABASE_STYLES = `
${STYLE_TOKENS}
/* ---- Option Color Palette (theme-adaptive translucent pills) ------------- */

.mn-db-pill,
.mn-db-swatch,
.mn-db-status-dot {
  --mn-db-tint: #64748b;
}

[data-db-color="default"] { --mn-db-tint: #64748b; }
[data-db-color="gray"]    { --mn-db-tint: #6b7280; }
[data-db-color="brown"]   { --mn-db-tint: #9a6b49; }
[data-db-color="orange"]  { --mn-db-tint: #ea580c; }
[data-db-color="yellow"]  { --mn-db-tint: #ca8a04; }
[data-db-color="green"]   { --mn-db-tint: #16a34a; }
[data-db-color="blue"]    { --mn-db-tint: #2563eb; }
[data-db-color="purple"]  { --mn-db-tint: #7c3aed; }
[data-db-color="pink"]    { --mn-db-tint: #db2777; }
[data-db-color="red"]     { --mn-db-tint: #dc2626; }

/* ---- Root Container ----------------------------------------------------- */

.mn-db-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: 0;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 13.5px;
  position: relative;
  -webkit-font-smoothing: antialiased;
}

.mn-db-root * {
  box-sizing: border-box;
}

:where(.mn-db-root, .mn-db-popover, .mn-db-peek-drawer) :is(button, select, a[href], [role="button"]):focus-visible {
  outline: 2px solid color-mix(in srgb, var(--mn-accent) 55%, transparent);
  outline-offset: 1px;
}

:where(.mn-db-table-scroll, .mn-db-board-scroll, .mn-db-gallery-scroll, .mn-db-list-scroll, .mn-db-peek-body, .mn-db-popover) {
  scrollbar-width: thin;
  scrollbar-color: var(--dsh-scrollbar-thumb, rgba(127, 127, 127, 0.35)) transparent;
}

.mn-db-root.fullpage {
  height: 100%;
  padding: 20px 32px 24px;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-root.embedded {
  margin: 12px 0;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-base, #ffffff);
  overflow: hidden;
}

.mn-db-root.embedded .mn-db-toolbar {
  padding: 0 12px;
}

.mn-db-root.embedded .mn-db-content {
  max-height: 520px;
}

/* ---- Header (full-page & embedded) ------------------------------------- */

.mn-db-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
  flex-shrink: 0;
}

.mn-db-header-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.mn-db-icon-btn {
  border: none;
  background: transparent;
  padding: 2px 5px;
  border-radius: var(--mn-radius-sm);
  font-size: 26px;
  line-height: 1.1;
  cursor: pointer;
  flex-shrink: 0;
  color: var(--dsw-alias-label-primary, #1f2329);
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-icon-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-db-title-input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;
  padding: 2px 0;
  font-family: inherit;
}

.mn-db-title-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-desc-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13.5px;
  padding: 2px 0;
  font-family: inherit;
}

.mn-db-desc-input::placeholder {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-embed-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px 4px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-db-embed-title-group {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-embed-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-linked-badge {
  font-size: 10.5px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-db-embed-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

/* ---- Shared Buttons & Inputs ------------------------------------------- */

.mn-db-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease), transform var(--mn-dur-1) var(--mn-ease);
}

.mn-db-btn:active:not(:disabled) {
  transform: scale(0.97);
}

.mn-db-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mn-db-btn.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 12%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-btn.primary {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
  font-weight: 550;
}

.mn-db-btn.primary:hover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 88%, #000000);
  color: #ffffff;
}

.mn-db-btn.outline {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-btn.outline:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
}

.mn-db-btn.danger {
  color: #dc2626;
}

.mn-db-btn.danger:hover {
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: #dc2626;
}

.mn-db-btn.sm {
  height: 24px;
  padding: 0 7px;
  font-size: 12px;
}

.mn-db-btn.icon {
  width: 26px;
  padding: 0;
}

.mn-db-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 16%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-input,
.mn-db-select {
  height: 28px;
  padding: 0 8px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
  transition: border-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-db-input:focus,
.mn-db-select:focus {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

/* ---- Toolbar & View Tabs ----------------------------------------------- */

.mn-db-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 38px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  flex-shrink: 0;
  flex-wrap: wrap;
}

.mn-db-view-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  overflow-x: auto;
  flex: 1;
}

.mn-db-view-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 10px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  border-radius: 6px 6px 0 0;
  font-family: inherit;
  transition: color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-view-tab:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-view-tab.active {
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 600;
}

.mn-db-view-tab.active::after {
  content: "";
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--mn-accent);
}

.mn-db-view-tab-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 3px;
  opacity: 0;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  transition: opacity var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-view-tab:hover .mn-db-view-tab-more,
.mn-db-view-tab.active .mn-db-view-tab-more {
  opacity: 0.75;
}

.mn-db-view-tab-more:hover {
  opacity: 1 !important;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
}

.mn-db-toolbar-controls {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  padding: 4px 0;
}

.mn-db-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.mn-db-search-icon {
  position: absolute;
  left: 8px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  pointer-events: none;
}

.mn-db-search-input {
  width: 150px;
  height: 28px;
  padding: 0 24px 0 26px;
  border-radius: var(--mn-radius-sm);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  outline: none;
  font-family: inherit;
  transition: width var(--mn-dur-2) var(--mn-ease-out), border-color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-db-search-input:focus {
  width: 210px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-db-search-clear {
  position: absolute;
  right: 4px;
  width: 18px;
  height: 18px;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  font-size: 11px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.mn-db-search-clear:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Popovers & Menus --------------------------------------------------- */

.mn-db-popover-anchor {
  position: relative;
  display: inline-flex;
}

.mn-db-popover {
  position: fixed;
  z-index: 9000;
  min-width: 220px;
  max-width: min(460px, calc(100vw - 24px));
  max-height: min(460px, calc(100vh - 32px));
  overflow-y: auto;
  padding: 8px;
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-pop);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  -webkit-app-region: no-drag;
  app-region: no-drag;
  pointer-events: auto;
  animation: mn-pop-in var(--mn-dur-2) var(--mn-ease-out) backwards;
}

.mn-db-popover-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 4px 8px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  font-weight: 600;
  font-size: 12.5px;
}

.mn-db-popover-tabs {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  margin-bottom: 8px;
}

.mn-db-popover-tab {
  flex: 1;
  height: 26px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), box-shadow var(--mn-dur-1) var(--mn-ease);
}

.mn-db-popover-tab.active {
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.mn-db-menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
}

.mn-db-menu-item:hover,
.mn-db-menu-item.active {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-db-menu-item.danger {
  color: #dc2626;
}

.mn-db-menu-sep {
  height: 1px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  margin: 5px 0;
}

.mn-db-menu-label {
  padding: 4px 6px 2px;
  font-size: 10.5px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

/* ---- Filter / Sort / Schema Builders ----------------------------------- */

.mn-db-rule-row {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
  flex-wrap: nowrap;
}

.mn-db-rule-row .mn-db-select,
.mn-db-rule-row .mn-db-input {
  min-width: 0;
  flex: 1;
}

.mn-db-combinator {
  display: inline-flex;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
}

.mn-db-combinator button {
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11px;
  font-weight: 600;
  padding: 3px 7px;
  cursor: pointer;
  font-family: inherit;
}

.mn-db-combinator button.active {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-prop-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mn-db-prop-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 6px;
  border-radius: 6px;
}

.mn-db-prop-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
}

.mn-db-prop-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.mn-db-prop-type-badge {
  font-size: 10.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

.mn-db-swatch-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px 0;
}

.mn-db-swatch {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: var(--mn-db-tint);
  cursor: pointer;
  padding: 0;
}

.mn-db-swatch.selected {
  border-color: var(--dsw-alias-label-primary, #1f2329);
  transform: scale(1.1);
}

.mn-db-option-edit-row {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 5px;
}

.mn-db-option-dot-btn {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  background: var(--dsw-alias-bg-base, #ffffff);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  padding: 0;
}

.mn-db-option-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--mn-db-tint);
}

/* ---- Content Area ------------------------------------------------------- */

.mn-db-content {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

.mn-db-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 10px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-db-error-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  background: color-mix(in srgb, #dc2626 10%, transparent);
  color: #dc2626;
  font-size: 12.5px;
  border-bottom: 1px solid color-mix(in srgb, #dc2626 20%, transparent);
  flex-shrink: 0;
}

.mn-db-loading,
.mn-db-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 36px 20px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  text-align: center;
}

/* ---- Property Pills & Cells -------------------------------------------- */

.mn-db-cell {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  min-width: 0;
  padding: 0 8px;
  cursor: pointer;
  gap: 4px;
  overflow: hidden;
}

.mn-db-cell.compact {
  padding: 0;
  height: auto;
  min-height: 20px;
  flex-wrap: wrap;
}

.mn-db-cell.readonly {
  cursor: default;
}

.mn-db-cell-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
}

.mn-db-cell-text.muted {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-db-cell-text.num {
  font-variant-numeric: tabular-nums;
  margin-left: auto;
}

.mn-db-cell-text.title {
  font-weight: 500;
  flex: 1;
}

.mn-db-cell-input {
  width: 100%;
  height: 100%;
  min-height: 24px;
  border: none;
  outline: 2px solid var(--dsw-alias-state-business-primary, #4f46e5);
  outline-offset: -2px;
  border-radius: 3px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  padding: 0 6px;
  font-family: inherit;
}

.mn-db-cell-input.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.mn-db-cell-open-btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 22px;
  padding: 0 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.14));
  border-radius: 5px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 100ms ease, background 100ms ease, color 100ms ease;
}

.mn-db-table-row:hover .mn-db-cell-open-btn,
.mn-db-list-row:hover .mn-db-cell-open-btn,
.mn-db-cell:hover .mn-db-cell-open-btn,
.mn-db-cell-open-btn:focus {
  opacity: 1;
}

.mn-db-cell-open-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.07));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 21px;
  padding: 0 7px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: color-mix(in srgb, var(--mn-db-tint) 16%, transparent);
  color: color-mix(in srgb, var(--mn-db-tint) 78%, var(--dsw-alias-label-primary, #1f2329));
  flex-shrink: 0;
}

.mn-db-pill.status {
  border-radius: 999px;
}

.mn-db-pill.ai {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 9%, transparent);
  color: var(--dsw-alias-label-tertiary, #8f959e);
  border: 1px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  font-size: 11px;
}

.mn-db-pill.relation {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-primary, #1f2329);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-db-pill-group {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
}

.mn-db-cell.compact .mn-db-pill-group {
  flex-wrap: wrap;
}

.mn-db-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--mn-db-tint);
  flex-shrink: 0;
}

.mn-db-checkbox {
  width: 15px;
  height: 15px;
  accent-color: var(--dsw-alias-state-business-primary, #4f46e5);
  cursor: pointer;
  margin: 0;
}

.mn-db-url-wrap {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  width: 100%;
}

.mn-db-url-link {
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  text-decoration: underline;
  text-underline-offset: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12.5px;
  min-width: 0;
}

.mn-db-url-ext {
  font-size: 11px;
  opacity: 0.7;
  text-decoration: none;
  flex-shrink: 0;
}

/* ---- Table View (Windowed Virtualization) ------------------------------- */

.mn-db-table-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  position: relative;
  width: 100%;
}

.mn-db-table-inner {
  min-width: 100%;
  width: max-content;
  display: flex;
  flex-direction: column;
}

.mn-db-table-head {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: stretch;
  height: 34px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
}

.mn-db-th {
  position: relative;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 0 8px;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  font-size: 12px;
  font-weight: 550;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
  overflow: hidden;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
}

.mn-db-th:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-th-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-th-sort {
  font-size: 10px;
  color: var(--dsw-alias-state-business-primary, #4f46e5);
  flex-shrink: 0;
}

.mn-db-col-resizer {
  position: absolute;
  top: 0;
  right: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 5;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-col-resizer:hover,
.mn-db-col-resizer.dragging {
  background: color-mix(in srgb, var(--mn-accent) 45%, transparent);
}

.mn-db-table-row {
  display: flex;
  align-items: stretch;
  height: 36px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: var(--dsw-alias-bg-base, #ffffff);
  transition: background-color 80ms var(--mn-ease);
}

.mn-db-table-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
}

.mn-db-td {
  display: flex;
  align-items: center;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  flex-shrink: 0;
  min-width: 0;
  overflow: hidden;
  transition: background-color 80ms var(--mn-ease);
}

.mn-db-table-new-row {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border: none;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  cursor: pointer;
  width: 100%;
  text-align: left;
  font-family: inherit;
  transition: background-color 80ms var(--mn-ease), color 80ms var(--mn-ease);
}

.mn-db-table-new-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Column Summary / Aggregation Footer -------------------------------- */

.mn-db-table-footer {
  position: sticky;
  bottom: 0;
  z-index: 8;
  display: flex;
  align-items: stretch;
  height: 34px;
  flex-shrink: 0;
  background: color-mix(in srgb, var(--dsw-alias-bg-base, #ffffff) 96%, transparent);
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-db-agg-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 0 7px;
  flex-shrink: 0;
  overflow: hidden;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
}

.mn-db-agg-select {
  flex: 0 1 auto;
  max-width: 94px;
  min-width: 0;
  height: 22px;
  padding: 0 4px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 5px;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-secondary, #646a73);
  font-family: inherit;
  font-size: 11px;
  cursor: pointer;
}

.mn-db-agg-select:hover {
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-db-agg-select:focus-visible {
  outline: 1.5px solid var(--dsw-alias-state-business-primary, #4f46e5);
  outline-offset: 1px;
}

.mn-db-agg-value {
  flex-shrink: 0;
  margin-left: auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #646a73);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

/* ---- Calendar View ------------------------------------------------------ */

.mn-cal-root {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 4px 2px 8px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-cal-header {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 6px 2px;
}

.mn-cal-nav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mn-cal-nav button,
.mn-cal-date-property {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 5px 9px;
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease), border-color var(--mn-dur-1) var(--mn-ease);
}

.mn-cal-nav button:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-cal-title {
  font-weight: 650;
  font-size: 15px;
  min-width: 150px;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-cal-date-property {
  margin-left: auto;
  max-width: 220px;
}

.mn-cal-weekdays,
.mn-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
}

.mn-cal-weekdays {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-bottom: 0;
  border-radius: 9px 9px 0 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
}

.mn-cal-weekday {
  padding: 7px 8px;
  font-size: 11px;
  font-weight: 650;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.mn-cal-grid {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  border-radius: 0 0 9px 9px;
  overflow: hidden;
  background: var(--dsw-alias-bg-base, #ffffff);
}

.mn-cal-cell {
  min-height: 108px;
  padding: 6px;
  min-width: 0;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.07));
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.07));
  background: transparent;
  transition: background 0.12s ease, box-shadow 0.12s ease;
}

.mn-cal-cell:nth-child(7n) {
  border-right: 0;
}

.mn-cal-cell:nth-last-child(-n + 7) {
  border-bottom: 0;
}

.mn-cal-cell-outside {
  opacity: 0.4;
}

.mn-cal-cell-today {
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
}

.mn-cal-cell-dragover {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 8%, transparent);
  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 34%, transparent);
}

.mn-cal-cell-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-bottom: 4px;
}

.mn-cal-day-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-cal-cell-today .mn-cal-day-num {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-cal-add-btn {
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  opacity: 0;
  font-size: 16px;
  line-height: 1;
}

.mn-cal-cell:hover .mn-cal-add-btn,
.mn-cal-add-btn:focus-visible {
  opacity: 0.72;
}

.mn-cal-add-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.08));
  color: var(--dsw-alias-label-primary, #1f2329);
  opacity: 1;
}

.mn-cal-events {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.mn-cal-chip {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  min-width: 0;
  border: 0;
  border-radius: var(--mn-radius-sm);
  padding: 3px 6px;
  background: color-mix(in srgb, var(--mn-accent) 7%, transparent);
  box-shadow: inset 2px 0 0 var(--mn-accent);
  color: var(--dsw-alias-label-primary, #1f2329);
  text-align: left;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-cal-chip:hover {
  background: color-mix(in srgb, var(--mn-accent) 14%, transparent);
}

.mn-cal-chip:active {
  cursor: grabbing;
}

.mn-cal-chip-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-cal-empty {
  padding: 24px;
  border: 1px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.2));
  border-radius: 9px;
  text-align: center;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

@media (max-width: 720px) {
  .mn-cal-cell {
    min-height: 84px;
    padding: 4px;
  }

  .mn-cal-title {
    min-width: 0;
  }
}

/* ---- Board View (Kanban) ----------------------------------------------- */

.mn-db-board-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 12px;
}

.mn-db-board {
  display: flex;
  align-items: stretch;
  gap: 12px;
  min-height: 100%;
}

.mn-db-board-col {
  width: 268px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 160px;
  padding: 8px;
  border-radius: var(--mn-radius-lg);
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025));
  border: 1px solid transparent;
  transition: border-color var(--mn-dur-2) var(--mn-ease), background-color var(--mn-dur-2) var(--mn-ease);
}

.mn-db-board-col.drag-over {
  border-color: var(--mn-accent);
  background: color-mix(in srgb, var(--mn-accent) 5%, var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.025)));
}

.mn-db-board-col-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 2px 4px;
}

.mn-db-board-col-title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-board-count {
  font-size: 11.5px;
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-variant-numeric: tabular-nums;
}

.mn-db-board-cards {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 24px;
}

.mn-db-board-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 10px;
  border-radius: var(--mn-radius-md);
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  box-shadow: var(--mn-shadow-card);
  cursor: pointer;
  transition: border-color var(--mn-dur-2) var(--mn-ease), box-shadow var(--mn-dur-2) var(--mn-ease), opacity var(--mn-dur-1) var(--mn-ease);
}

@media (hover: hover) {
  .mn-db-board-card:hover {
    border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
    box-shadow: var(--mn-shadow-card-hover);
  }
}

.mn-db-board-card.dragging {
  opacity: 0.45;
}

.mn-db-board-card.drop-before::before,
.mn-db-board-card.drop-after::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-db-board-card.drop-before::before { top: -4px; }
.mn-db-board-card.drop-after::after { bottom: -4px; }

.mn-db-card-title {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 550;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary, #1f2329);
  word-break: break-word;
}

.mn-db-card-props {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mn-db-card-prop-item {
  display: flex;
  align-items: center;
  min-width: 0;
  font-size: 12px;
}

.mn-db-board-new-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  padding: 6px 8px;
  border: none;
  border-radius: var(--mn-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-board-new-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

/* ---- Gallery View ------------------------------------------------------- */

.mn-db-gallery-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px;
}

.mn-db-gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(236px, 1fr));
  gap: 14px;
}

.mn-db-gallery-card {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.09));
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: var(--mn-shadow-card);
  overflow: hidden;
  cursor: pointer;
  transition: border-color var(--mn-dur-2) var(--mn-ease), box-shadow var(--mn-dur-2) var(--mn-ease), transform var(--mn-dur-2) var(--mn-ease-out);
}

@media (hover: hover) {
  .mn-db-gallery-card:hover {
    border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.18));
    box-shadow: var(--mn-shadow-card-hover);
    transform: translateY(-2px);
  }
}

.mn-db-gallery-cover {
  width: 100%;
  height: 128px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.06));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 28px;
  overflow: hidden;
}

.mn-db-gallery-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.mn-db-gallery-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px 12px;
}

.mn-db-gallery-new {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 140px;
  border-radius: 10px;
  border: 1.5px dashed var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.16));
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  transition: border-color var(--mn-dur-1) var(--mn-ease), color var(--mn-dur-1) var(--mn-ease), background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-gallery-new:hover {
  border-color: var(--mn-accent);
  color: var(--mn-accent);
  background: color-mix(in srgb, var(--mn-accent) 5%, transparent);
}

/* ---- List View ---------------------------------------------------------- */

.mn-db-list-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 8px 4px;
}

.mn-db-list-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 36px;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  transition: background-color 80ms var(--mn-ease);
}

.mn-db-list-row:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.04));
}

.mn-db-list-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.mn-db-list-title {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #1f2329);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-list-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  max-width: 55%;
  overflow: hidden;
}

/* ---- Side Peek Drawer --------------------------------------------------- */

.mn-db-peek-backdrop {
  position: fixed;
  inset: 0;
  z-index: 8600;
  background: rgba(15, 23, 42, 0.18);
  animation: mn-fade-in var(--mn-dur-2) var(--mn-ease) backwards;
}

.mn-db-peek-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 8610;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base, #ffffff);
  border-left: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.1));
  box-shadow: -16px 0 48px -12px rgba(15, 23, 42, 0.24);
  color: var(--dsw-alias-label-primary, #1f2329);
  max-width: 100vw;
  animation: mn-slide-in-right var(--mn-dur-3) var(--mn-ease-out) backwards;
}

.mn-db-peek-resizer {
  position: absolute;
  top: 0;
  left: -3px;
  bottom: 0;
  width: 6px;
  cursor: col-resize;
  z-index: 20;
  transition: background-color var(--mn-dur-1) var(--mn-ease);
}

.mn-db-peek-resizer:hover,
.mn-db-peek-resizer.dragging {
  background: color-mix(in srgb, var(--mn-accent) 45%, transparent);
}

.mn-db-peek-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 44px;
  padding: 0 12px 0 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  flex-shrink: 0;
}

.mn-db-peek-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.mn-db-peek-head-title {
  font-size: 13px;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-db-peek-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.mn-db-peek-props {
  padding: 16px 24px 12px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mn-db-peek-prop-row {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  min-height: 32px;
}

.mn-db-peek-prop-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-db-peek-prop-value {
  min-width: 0;
  min-height: 30px;
  border-radius: 6px;
  display: flex;
  align-items: center;
}

.mn-db-peek-prop-value:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.03));
}

.mn-db-peek-editor {
  flex: 1;
  min-height: 260px;
  padding: 8px 0 32px;
}

/* ---- Embedded Block Picker --------------------------------------------- */

.mn-db-embed-picker {
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  border-radius: 10px;
  padding: 12px;
  background: var(--dsw-alias-bg-layer-1, rgba(0, 0, 0, 0.02));
  margin: 10px 0;
}

.mn-db-embed-picker-title {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
}

.mn-db-embed-picker-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.mn-db-embed-node {
  margin: 10px 0;
}

.mn-db-embed-node.selected .mn-db-root.embedded {
  border-color: var(--mn-accent);
  box-shadow: var(--mn-ring);
}

.mn-db-load-more-wrap {
  display: flex;
  justify-content: center;
  padding: 12px 0 4px;
}

.mn-modal-backdrop .mn-db-embed-picker {
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.25);
  margin: 0;
  padding: 16px;
}

.mn-main.mn-embedded-peek {
  height: auto;
  overflow: visible;
}

.mn-main.mn-embedded-peek .mn-scroll-area {
  overflow: visible;
}

.mn-main.mn-embedded-peek .mn-page-container {
  padding: 18px 28px 36px;
  max-width: 100%;
}

.mn-main.mn-embedded-peek .mn-title-input {
  font-size: 26px;
}

/* ---- Phase 4: AI Autofill Column ---------------------------------------- */

.mn-db-ai-cell {
  gap: 6px;
  justify-content: space-between;
}

.mn-db-ai-busy {
  opacity: 0.78;
  animation: mn-pulse 1.2s ease-in-out infinite;
}

.mn-db-ai-trigger-btn {
  appearance: none;
  border: 1px solid color-mix(in srgb, var(--mn-accent, #4f46e5) 35%, transparent);
  cursor: pointer;
  font-size: 11.5px;
  transition: background-color 120ms, opacity 120ms;
}

.mn-db-ai-trigger-btn:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 18%, transparent);
}

.mn-db-ai-regen-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--mn-accent, #4f46e5);
  width: 22px;
  height: 22px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  cursor: pointer;
  opacity: 0;
  flex-shrink: 0;
  transition: opacity 120ms, background-color 120ms;
}

.mn-db-ai-cell:hover .mn-db-ai-regen-btn,
.mn-db-ai-regen-btn:focus-visible {
  opacity: 0.9;
}

.mn-db-ai-regen-btn:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 12%, transparent);
  opacity: 1;
}

.mn-db-th-ai-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--mn-accent, #4f46e5);
  width: 20px;
  height: 20px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  cursor: pointer;
  margin-left: auto;
  opacity: 0.72;
  flex-shrink: 0;
}

.mn-db-th-ai-btn:hover:not(:disabled) {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 12%, transparent);
  opacity: 1;
}

.mn-db-ai-config {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mn-db-ai-sources {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 110px;
  overflow-y: auto;
  padding: 2px 0;
}

.mn-db-ai-check {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  cursor: pointer;
}

.mn-db-ai-batch-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  padding-top: 2px;
}
`

const DB_STYLE_ATTR = 'dsh-my-notion-database'

export function ensureDatabaseStyles(): void {
  if (typeof document === 'undefined') return
  const existing = document.querySelector<HTMLStyleElement>(`style[data-plugin="${DB_STYLE_ATTR}"]`)
  if (existing) {
    if (existing.textContent !== DATABASE_STYLES) existing.textContent = DATABASE_STYLES
    return
  }
  const tag = document.createElement('style')
  tag.dataset.plugin = DB_STYLE_ATTR
  tag.textContent = DATABASE_STYLES
  document.head.appendChild(tag)
}
