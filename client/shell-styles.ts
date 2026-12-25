/**
 * Lightweight styles installed by the boot shell (skeleton, error state, mini card).
 * Full workspace/editor styles live inside the lazy editor chunk.
 */
export const SHELL_STYLES = `
.mn-shell-wrap {
  display: flex;
  flex-direction: column;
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

/* Hide DSH chat composer ONLY while a Page-backed session displays the My Notion view */
[data-conversation-content][data-mn-page-view="true"] [data-composer-seat] {
  display: none !important;
}

/* Sidebar New Session + New Notion Page flex wrapper (sidebar.session.action HOC) */
.mn-new-session-hoc {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  min-width: 0;
}

.mn-new-session-hoc.rail {
  flex-direction: column;
  gap: 4px;
}

.mn-new-session-native {
  flex: 1;
  min-width: 0;
  display: flex;
}

.mn-new-session-hoc.rail .mn-new-session-native {
  width: 100%;
  justify-content: center;
}

.mn-new-doc-btn {
  appearance: none;
  flex: 0 0 auto;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
}

.mn-new-doc-btn:hover,
.mn-new-doc-btn[aria-expanded="true"] {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
  border-color: var(--dsw-alias-line-l2, rgba(0, 0, 0, 0.14));
}

.mn-new-doc-btn:disabled {
  opacity: 0.5;
  cursor: wait;
}

.mn-doc-popover {
  position: fixed;
  z-index: 9200;
  min-width: 196px;
  padding: 5px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-elevated, var(--dsw-alias-bg-base, #ffffff));
  border: 1px solid var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.12));
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}

.mn-doc-popover-item {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-primary, #1f2329);
  border-radius: 7px;
  padding: 7px 10px;
  font-size: 13px;
  line-height: 1.3;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
  cursor: pointer;
}

.mn-doc-popover-item:hover {
  background: var(--dsw-alias-bg-layer-2, rgba(0, 0, 0, 0.06));
}

.mn-doc-popover-sep {
  height: 1px;
  margin: 3px 6px;
  background: var(--dsw-alias-line-l1, rgba(0, 0, 0, 0.08));
}

.mn-doc-popover-err {
  padding: 4px 10px 6px;
  font-size: 11.5px;
  color: #dc2626;
}

/* Crisp 14px leading icon inside DSH sidebar session rows */
.mn-row-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 13px;
  line-height: 1;
  user-select: none;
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
`
