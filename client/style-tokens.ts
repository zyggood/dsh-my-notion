/**
 * Shared design tokens, motion keyframes, and reduced-motion guardrails.
 * Defined on `:root` so portaled overlays (popovers, modals, drawers, toasts)
 * rendered outside `.mn-workspace` / `.mn-db-root` receive the same tokens.
 */
export const STYLE_TOKENS = `
:root {
  --mn-accent: var(--dsw-alias-state-business-primary, #4f46e5);
  --mn-accent-soft: color-mix(in srgb, var(--mn-accent) 12%, transparent);
  --mn-ring: 0 0 0 3px color-mix(in srgb, var(--mn-accent) 22%, transparent);
  --mn-ease: cubic-bezier(0.2, 0, 0, 1);
  --mn-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --mn-dur-1: 120ms;
  --mn-dur-2: 180ms;
  --mn-dur-3: 240ms;
  --mn-radius-sm: 6px;
  --mn-radius-md: 8px;
  --mn-radius-lg: 12px;
  --mn-radius-xl: 16px;
  --mn-shadow-card: 0 1px 2px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.04);
  --mn-shadow-card-hover: 0 2px 4px rgba(15, 23, 42, 0.06), 0 10px 24px -8px rgba(15, 23, 42, 0.16);
  --mn-shadow-pop: 0 0 0 0.5px rgba(15, 23, 42, 0.06), 0 4px 12px -2px rgba(15, 23, 42, 0.10), 0 16px 40px -8px rgba(15, 23, 42, 0.22);
  --mn-shadow-modal: 0 0 0 0.5px rgba(15, 23, 42, 0.08), 0 12px 28px -6px rgba(15, 23, 42, 0.18), 0 32px 80px -12px rgba(15, 23, 42, 0.34);
  --mn-scrim: rgba(15, 23, 42, 0.32);
}

@keyframes mn-fade-in { from { opacity: 0; } }
@keyframes mn-pop-in { from { opacity: 0; transform: translateY(-4px); } }
@keyframes mn-modal-in { from { opacity: 0; transform: translateY(8px) scale(0.98); } }
@keyframes mn-slide-in-right { from { opacity: 0; transform: translateX(24px); } }
@keyframes mn-slide-in-left { from { opacity: 0; transform: translateX(-16px); } }
@keyframes mn-toast-in { from { opacity: 0; transform: translate(-50%, 8px); } }

@media (prefers-reduced-motion: reduce) {
  [class^="mn-"], [class*=" mn-"] {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
}
`
