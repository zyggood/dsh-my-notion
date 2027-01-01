/**
 * Database option colors, container, header, buttons, toolbar, popovers, builders, and property cells CSS.
 */
export const DB_CORE_STYLES = `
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
  flex-wrap: wrap;
  gap: 2px;
  min-width: 0;
  flex: 1 1 auto;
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
  flex-wrap: wrap;
  gap: 4px;
  min-width: 0;
  max-width: 100%;
  flex-shrink: 1;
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

`
