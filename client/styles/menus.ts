/**
 * 6-dot block handle, popovers, bubble toolbar, backlinks, drag indicators, and drawer/portal menus CSS.
 */
export const MENUS_STYLES = `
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

`
