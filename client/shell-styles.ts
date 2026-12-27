/**
 * Lightweight styles installed by the boot shell (skeleton, error state, mini card).
 * Full workspace/editor styles live inside the lazy editor chunk.
 */
export const SHELL_STYLES = `.mn-shell-wrap,.mn-overlay-card,.mn-ft,.mn-mini,.mn-ref{--_p:var(--dsw-alias-label-primary,#1f2329);--_s:var(--dsw-alias-label-secondary,#646a73);--_t:var(--dsw-alias-label-tertiary,#8f959e);--_a:var(--dsw-alias-state-business-primary,#4f46e5);--_l:var(--dsw-alias-line-l1,rgba(0,0,0,.12));--_b:var(--dsw-alias-border-l3,rgba(0,0,0,.08));--_2:var(--dsw-alias-bg-layer-2,rgba(0,0,0,.05));--_bg:var(--dsw-alias-bg-base,#fff);--_h:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.06));--_r:var(--dsw-radius-md,10px);--_rs:var(--dsw-radius-sm,6px)}` +
  `.mn-shell-wrap{display:flex;flex-direction:column;flex:1 1 auto;height:100%;width:100%;min-height:0;background:var(--_bg);color:var(--_p);font-family:inherit}` +
  `.mn-skeleton-layout{display:flex;flex-direction:column;height:100%;width:100%;overflow:hidden}` +
  `.mn-skeleton-main{flex:1;padding:36px 48px;display:flex;flex-direction:column;gap:14px;max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}` +
  `.mn-skel{border-radius:8px;background:var(--_2);animation:mn-pulse 1.35s ease-in-out infinite}` +
  `@keyframes mn-pulse{0%,100%{opacity:.5}50%{opacity:.85}}` +
  `@keyframes mn-sh-fade{from{opacity:0}}` +
  `@keyframes mn-sh-pop{from{opacity:0;transform:translateY(-4px)}}` +
  `@media(prefers-reduced-motion:reduce){.mn-skel{animation:none}.mn-overlay-loading,.mn-overlay-card,.mn-ft-create-menu{animation:none!important}}` +
  `.mn-shell-status{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;padding:32px;text-align:center;gap:10px}` +
  `.mn-shell-status h3{margin:0;font-size:16px;font-weight:600}` +
  `.mn-shell-status p{margin:0;font-size:13px;color:var(--_s);max-width:360px}` +
  `.mn-error-stack{max-width:640px;max-height:180px;overflow:auto;text-align:left;font-size:11.5px;padding:10px 12px;border-radius:8px;background:var(--_2);white-space:pre-wrap;word-break:break-word;user-select:text}` +
  `.mn-shell-btn{appearance:none;border:1px solid var(--_l);background:var(--dsw-alias-bg-layer-1,#fff);color:inherit;border-radius:7px;padding:6px 12px;font-size:13px;font-weight:500;cursor:pointer;transition:background-color 120ms,border-color 120ms,transform 120ms}` +
  `.mn-shell-btn:hover{background:var(--_2)}` +
  `.mn-shell-btn:active{transform:scale(.97)}` +
  `.mn-shell-btn.primary{background:var(--_a);border-color:var(--_a);color:#fff}` +
  `.mn-shell-btn.primary:hover{opacity:.92}` +
  `.mn-mini,.mn-ft-section,.mn-ft-body{display:flex;flex-direction:column}` +
  `.mn-mini{gap:8px;font-size:12.5px;color:var(--_s)}` +
  `.mn-mini-stats{display:flex;align-items:center;gap:12px;color:var(--_p);font-weight:500}` +
  `.mn-mini-dot{color:var(--_t)}` +
  `.mn-mini-actions{display:flex;gap:8px;padding-top:2px}` +
  `.mn-overlay-loading{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-start;justify-content:center;padding-top:14vh;background:rgba(15,23,42,.32);backdrop-filter:blur(2px);animation:mn-sh-fade 180ms backwards}` +
  `.mn-overlay-card{width:min(520px,calc(100vw - 32px));padding:20px;border-radius:14px;background:var(--_bg);border:1px solid var(--_l);box-shadow:0 12px 28px -6px rgba(15,23,42,.18),0 32px 80px -12px rgba(15,23,42,.34);color:var(--_p);font-size:13px;display:flex;align-items:center;justify-content:space-between;gap:12px;animation:mn-sh-pop 200ms cubic-bezier(.16,1,.3,1) backwards}` +
  `div:has(> [data-slot="sidebar.footer.action"] .mn-ft){flex-direction:column;align-items:stretch;gap:2px}` +
  `.mn-ft{--_pad:var(--dsh-sidebar-row-padding,12px);--_c:var(--dsw-alias-label-caption,#adb2b8);--_sb:var(--dsh-scrollbar-thumb,transparent);--_pi:var(--dsh-sidebar-paint-inset,3px);flex:none;width:100%;min-width:0;box-sizing:border-box;margin-top:2px;padding:4px 0 2px;border-top:.5px solid var(--_b);font-size:14px;color:var(--_p)}` +
  `.mn-ft.expanded{padding-bottom:6px;margin-bottom:4px;border-bottom:.5px solid var(--_b)}` +
  `.mn-ft-toggle,.mn-ft-act,.mn-ft-slot-btn,.mn-ft-add,.mn-ft-create-item{appearance:none;border:none;background:none;cursor:pointer}` +
  `.mn-ft-head{display:flex;align-items:center;gap:4px;height:36px;padding:0 0 0 var(--_pad);box-sizing:border-box;border-radius:var(--_r)}` +
  `.mn-ft-toggle{color:var(--_t);flex:1;min-width:0;height:100%;padding:0;display:inline-flex;align-items:center;gap:6px;font:inherit;line-height:20px;text-align:left;transition:color 120ms}` +
  `.mn-ft-toggle:hover,.mn-ft-add:hover{color:var(--_p)}` +
  `.mn-ft-title,.mn-ft-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}` +
  `.mn-ft-head-chev,.mn-ft-glyph-idle,.mn-ft-glyph-hover,.mn-panel-icon-anchor{display:inline-flex;align-items:center;justify-content:center}` +
  `.mn-ft-head-chev{flex-shrink:0;color:var(--_c)}` +
  `.mn-ft-arrow{transition:transform 150ms ease}` +
  `.mn-ft-arrow.open{transform:rotate(90deg)}` +
  `.mn-ft-actions{display:flex;align-items:center;gap:4px;flex-shrink:0}` +
  `.mn-ft-act{color:var(--_s);width:28px;height:28px;padding:0;border-radius:var(--_rs);display:inline-flex;align-items:center;justify-content:center}` +
  `.mn-ft-act:hover,.mn-ft-row.active,.mn-ft-create-item:hover{background:var(--_h)}` +
  `.mn-ft-body{max-height:min(300px,38vh);overflow:hidden auto;scrollbar-width:thin;scrollbar-color:var(--_sb) transparent}` +
  `.mn-ft-body::-webkit-scrollbar{width:4px}` +
  `.mn-ft-body::-webkit-scrollbar-thumb{border-radius:99px;background:var(--_sb)}` +
  `.mn-ft-body::-webkit-scrollbar-thumb:hover{background:var(--dsh-scrollbar-thumb-hover,rgba(0,0,0,.2))}` +
  `.mn-ft-section-label{padding:6px 8px 2px var(--_pad);font-size:12px;line-height:16px;color:var(--_t);user-select:none}` +
  `.mn-ft-row{display:flex;align-items:center;gap:var(--dsh-sidebar-label-gap,6px);height:32px;border-radius:var(--_r);border-inline:var(--_pi) solid transparent;background-clip:padding-box;box-sizing:border-box;padding:0 8px;padding-inline-start:calc(var(--_pad) - var(--_pi));line-height:20px;cursor:pointer;min-width:0;user-select:none;transition:background-color 120ms}` +
  `@media(hover:hover){.mn-ft-row:hover{background-color:var(--_h)}}` +
  `.mn-ft-slot{flex:none;width:16px;height:20px;display:inline-flex;align-items:center;justify-content:center;color:var(--_t);font-size:13.5px;line-height:1}` +
  `.mn-ft-slot-btn{padding:0}` +
  `.mn-ft-slot.active,.mn-ft-glyph-idle.active{color:var(--_a)}` +
  `.mn-ft-glyph-hover{display:none;color:var(--_c)}` +
  `@media(hover:hover){.mn-ft-row.expandable:hover .mn-ft-glyph-idle{display:none}.mn-ft-row.expandable:hover .mn-ft-glyph-hover{display:inline-flex}.mn-ft-row:hover .mn-ft-row-actions,.mn-ft-row:focus-within .mn-ft-row-actions{display:inline-flex}}` +
  `@media(hover:none){.mn-ft-row.expandable .mn-ft-glyph-idle{display:none}.mn-ft-row.expandable .mn-ft-glyph-hover,.mn-ft-row .mn-ft-row-actions{display:inline-flex}}` +
  `.mn-ft-label{flex:1}` +
  `.mn-ft-row-actions{flex:none;display:none;align-items:center;gap:4px}` +
  `.mn-ft-add{color:var(--_t);width:24px;height:24px;padding:0;border-radius:var(--dsw-radius-xs,4px);display:inline-flex;align-items:center;justify-content:center;font-size:14px;line-height:1}` +
  `.mn-ft-add.danger:hover,.mn-ft-note.error{color:var(--dsw-alias-state-danger-primary,#dc2626)}` +
  `.mn-ft-note{padding:4px 12px;font-size:12px;color:var(--_t);display:flex;align-items:center;gap:6px}` +
  `.mn-ft-note.indent{padding-inline-start:calc(var(--_pad) + 22px)}` +
  `.mn-ft-note.error{justify-content:space-between}` +
  `.mn-ft-retry{appearance:none;border:.5px solid currentColor;background:none;color:inherit;border-radius:4px;padding:1px 6px;font-size:11px;cursor:pointer;flex-shrink:0}` +
  `.mn-ft-divider{height:.5px;margin:4px var(--_pad);background:var(--_b)}` +
  `.mn-ft-create-menu{position:fixed;z-index:9300;min-width:184px;padding:4px;border-radius:var(--_r);background:var(--dsw-alias-bg-elevated,var(--_bg));border:.5px solid var(--_l);box-shadow:var(--dsw-shadow-md,0 8px 24px rgba(0,0,0,.14));display:flex;flex-direction:column;gap:1px;animation:mn-sh-pop 160ms cubic-bezier(.16,1,.3,1) backwards}` +
  `.mn-ft-create-item{color:inherit;width:100%;height:32px;padding:0 10px;border-radius:var(--_rs);font:inherit;font-size:13px;display:flex;align-items:center;gap:8px;text-align:left}` +
  `.mn-ft-create-sep{height:.5px;margin:3px 6px;background:var(--_b)}` +
  `.mn-panel-toggle-hint{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary,#8f959e);white-space:nowrap;pointer-events:none}` +
  `.mn-ref{display:inline-flex;align-items:center;gap:3px;padding:0 6px;margin:0 1px;border-radius:5px;border:1px solid var(--_l);background:var(--_2);color:inherit;font:inherit;font-size:.92em;line-height:1.45;vertical-align:baseline}` +
  `button.mn-ref{cursor:pointer}` +
  `button.mn-ref:hover{background:var(--_h);border-color:var(--_a)}` +
  `.mn-ft-act.active{color:var(--_a);background:var(--_h)}` +
  `.mn-ft.replaced .mn-ft-toggle{cursor:default}` +
  `[data-mn-r] [data-sidebar-scrollport] div:has(> [data-slot="sidebar.workspaces"]),[data-mn-r] div:has(> [data-sidebar-scrollport])>span[aria-hidden="true"]{display:none!important}` +
  `[data-mn-r] div:has(> [data-sidebar-scrollport]),[data-mn-r] [data-sidebar-scrollport]{flex:0 0 auto!important;container-type:normal!important;overflow:visible!important}` +
  `[data-mn-r] div:has(> div > [data-slot="sidebar.footer.action"] .mn-ft),[data-mn-r] div:has(> [data-slot="sidebar.footer.action"] .mn-ft),[data-mn-r] [data-slot="sidebar.footer.action"]:has(.mn-ft){flex:1 1 0!important;min-height:0!important;display:flex!important;flex-direction:column!important}` +
  `[data-mn-r] .mn-ft{flex:1 1 0;min-height:0;display:flex;flex-direction:column}` +
  `[data-mn-r] .mn-ft-body{flex:1 1 0;min-height:0;max-height:none}` +
  `.mn-ft-util{flex:none}`
