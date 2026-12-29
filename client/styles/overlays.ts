/**
 * Modals, quick switcher, data portability, trash view, AI assistant, and plugin settings CSS.
 */
export const OVERLAYS_STYLES = `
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
