/**
 * Lightweight styles installed by the boot shell (skeleton, error state, mini card).
 * Full workspace/editor styles live inside the lazy editor chunk.
 */
export const SHELL_STYLES = `
.mn-shell-wrap {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  height: 100%;
  width: 100%;
  min-height: 0;
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
}

.mn-skeleton-layout {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
}

.mn-skeleton-main {
  flex: 1;
  padding: 36px 48px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 820px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.mn-skel {
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  animation: mn-pulse 1.35s ease-in-out infinite;
}

@keyframes mn-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.95; }
}

.mn-shell-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 32px;
  text-align: center;
  gap: 10px;
}

.mn-shell-status h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-shell-status p {
  margin: 0;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary, #646a73);
  max-width: 360px;
}

.mn-error-stack {
  max-width: 640px;
  max-height: 180px;
  overflow: auto;
  text-align: left;
  font-size: 11.5px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}

.mn-shell-btn {
  appearance: none;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  background: var(--dsw-alias-bg-layer-1, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background 120ms ease, border-color 120ms ease;
}

.mn-shell-btn:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.05));
}

.mn-shell-btn.primary {
  background: var(--dsw-alias-state-business-primary, #4f46e5);
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  color: #ffffff;
}

.mn-shell-btn.primary:hover {
  opacity: 0.92;
}

.mn-mini {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
}

.mn-mini-stats {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--dsw-alias-label-primary, #1f2329);
  font-weight: 500;
}

.mn-mini-dot {
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-mini-actions {
  display: flex;
  gap: 8px;
  padding-top: 2px;
}

.mn-overlay-loading {
  position: fixed;
  inset: 0;
  z-index: 9000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 14vh;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(2px);
}

.mn-overlay-card {
  width: min(520px, calc(100vw - 32px));
  padding: 20px;
  border-radius: 12px;
  background: var(--dsw-alias-bg-base, #ffffff);
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

/* ---- DSH Left Sidebar Footer Collapsible Tree --------------------------- */

div:has(> [data-slot="sidebar.footer.action"] .mn-dsh-footer) {
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
}

.mn-dsh-footer{flex:none;width:100%;min-width:0;box-sizing:border-box;margin-top:2px;padding:4px 0 2px;border-top:0.5px solid var(--dsw-alias-border-l3,rgba(0,0,0,.08));font-family:inherit;font-size:14px;color:var(--dsw-alias-label-primary,#1f2329)}
.mn-dsh-footer.expanded{padding-bottom:6px;margin-bottom:4px;border-bottom:0.5px solid var(--dsw-alias-border-l3,rgba(0,0,0,.08))}
.mn-dsh-footer-head{display:flex;align-items:center;gap:4px;height:36px;padding:0 0 0 var(--dsh-sidebar-row-padding,12px);box-sizing:border-box;background:transparent;border:none;border-radius:var(--dsw-radius-md,10px)}
.mn-dsh-footer-toggle{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-tertiary,#81858c);flex:1;min-width:0;height:100%;padding:0;display:inline-flex;align-items:center;gap:6px;cursor:pointer;font:inherit;font-size:14px;font-weight:400;line-height:20px;text-align:left;transition:color 120ms ease}
.mn-dsh-footer-toggle:hover{color:var(--dsw-alias-label-primary,#1f2329)}
.mn-dsh-footer-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mn-dsh-footer-head-chev{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--dsw-alias-label-caption,#adb2b8)}
.mn-dsh-footer-arrow{transition:transform 150ms var(--ds-ease-in-out,ease)}
.mn-dsh-footer-arrow.open{transform:rotate(90deg)}
.mn-dsh-footer-actions{display:flex;align-items:center;gap:4px;flex-shrink:0}
.mn-dsh-footer-act{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-secondary,#646a73);width:28px;height:28px;padding:0;border-radius:var(--dsw-radius-sm,6px);display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.mn-dsh-footer-act:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.mn-dsh-footer-body{max-height:min(300px,38vh);overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--dsh-scrollbar-thumb,transparent) transparent}
.mn-dsh-footer-body::-webkit-scrollbar{width:4px}
.mn-dsh-footer-body::-webkit-scrollbar-thumb{border-radius:99px;background:var(--dsh-scrollbar-thumb,transparent)}
.mn-dsh-footer-body::-webkit-scrollbar-thumb:hover{background:var(--dsh-scrollbar-thumb-hover,rgba(0,0,0,.2))}
.mn-dsh-footer-section{display:flex;flex-direction:column}
.mn-dsh-footer-section-label{padding:6px 8px 2px var(--dsh-sidebar-row-padding,12px);font-size:12px;line-height:16px;font-weight:400;color:var(--dsw-alias-label-tertiary,#81858c);user-select:none}
.mn-dsh-footer-row{display:flex;align-items:center;gap:var(--dsh-sidebar-label-gap,6px);height:32px;border-radius:var(--dsw-radius-md,10px);border-inline:var(--dsh-sidebar-paint-inset,3px) solid transparent;background-clip:padding-box;box-sizing:border-box;padding:0 8px;padding-inline-start:calc(var(--dsh-sidebar-row-padding,12px) - var(--dsh-sidebar-paint-inset,3px));font-size:14px;font-weight:400;line-height:20px;color:var(--dsw-alias-label-primary,#1f2329);cursor:pointer;min-width:0;user-select:none}
@media(hover:hover){.mn-dsh-footer-row:hover{background-color:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}}
.mn-dsh-footer-row.active{background-color:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.mn-dsh-footer-slot{flex:none;width:16px;height:20px;display:inline-flex;align-items:center;justify-content:center;color:var(--dsw-alias-label-tertiary,#81858c);font-size:13.5px;line-height:1}
.mn-dsh-footer-slot-btn{appearance:none;border:none;background:transparent;padding:0;cursor:pointer}
.mn-dsh-footer-slot.active,.mn-dsh-footer-glyph-idle.active{color:var(--dsw-alias-state-business-primary,#4f46e5)}
.mn-dsh-footer-glyph-idle{display:inline-flex;align-items:center;justify-content:center}
.mn-dsh-footer-glyph-hover{display:none;align-items:center;justify-content:center;color:var(--dsw-alias-label-caption,#adb2b8)}
@media(hover:hover){.mn-dsh-footer-row.expandable:hover .mn-dsh-footer-glyph-idle{display:none}.mn-dsh-footer-row.expandable:hover .mn-dsh-footer-glyph-hover{display:inline-flex}}
@media(hover:none){.mn-dsh-footer-row.expandable .mn-dsh-footer-glyph-idle{display:none}.mn-dsh-footer-row.expandable .mn-dsh-footer-glyph-hover{display:inline-flex}}
.mn-dsh-footer-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mn-dsh-footer-row-actions{flex:none;display:none;align-items:center;gap:4px}
@media(hover:hover){.mn-dsh-footer-row:hover .mn-dsh-footer-row-actions,.mn-dsh-footer-row:focus-within .mn-dsh-footer-row-actions{display:inline-flex}}
@media(hover:none){.mn-dsh-footer-row .mn-dsh-footer-row-actions{display:inline-flex}}
.mn-dsh-footer-add{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-tertiary,#81858c);width:24px;height:24px;padding:0;border-radius:var(--dsw-radius-xs,4px);display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1;cursor:pointer}
.mn-dsh-footer-add:hover{color:var(--dsw-alias-label-primary,#1f2329)}
.mn-dsh-footer-add.danger:hover{color:var(--dsw-alias-state-danger-primary,#dc2626)}
.mn-dsh-footer-note{padding:4px 12px;font-size:12px;color:var(--dsw-alias-label-tertiary,#81858c);display:flex;align-items:center;gap:6px}
.mn-dsh-footer-note.indent{padding-inline-start:calc(var(--dsh-sidebar-row-padding,12px) + 22px)}
.mn-dsh-footer-note.error{color:var(--dsw-alias-state-danger-primary,#dc2626);justify-content:space-between}
.mn-dsh-footer-retry{appearance:none;border:0.5px solid currentColor;background:transparent;color:inherit;border-radius:4px;padding:1px 6px;font-size:11px;cursor:pointer;flex-shrink:0}
.mn-dsh-footer-divider{height:0.5px;margin:4px var(--dsh-sidebar-row-padding,12px);background:var(--dsw-alias-border-l3,rgba(0,0,0,.08))}
.mn-dsh-footer-create-menu{position:fixed;z-index:9300;min-width:184px;padding:4px;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-elevated,var(--dsw-alias-bg-base,#fff));border:0.5px solid var(--dsw-alias-border-l3,rgba(0,0,0,.12));box-shadow:var(--dsw-shadow-md,0 8px 24px rgba(0,0,0,.14));display:flex;flex-direction:column;gap:1px}
.mn-dsh-footer-create-item{appearance:none;border:none;background:transparent;color:var(--dsw-alias-label-primary,#1f2329);width:100%;height:32px;padding:0 10px;border-radius:var(--dsw-radius-sm,6px);font:inherit;font-size:13px;display:flex;align-items:center;gap:8px;text-align:left;cursor:pointer}
.mn-dsh-footer-create-item:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06))}
.mn-dsh-footer-create-sep{height:0.5px;margin:3px 6px;background:var(--dsw-alias-border-l3,rgba(0,0,0,.08))}

.mn-panel-icon-anchor {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mn-panel-toggle-hint {
  font-size: 11px;
  line-height: 16px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  white-space: nowrap;
  pointer-events: none;
}
`
