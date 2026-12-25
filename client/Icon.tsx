/**
 * Sidebar launcher icon: clean Notion-style layered page glyph.
 * Uses `currentColor` so light, dark, and community themes apply automatically.
 */
export function PanelIcon(props: { size?: number; active?: boolean }): JSX.Element {
  const size = typeof props.size === 'number' ? props.size : 18
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect
        x="4.5"
        y="4.5"
        width="13"
        height="15.5"
        rx="2.4"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.4"
        transform="rotate(-5 11 12)"
      />
      <rect
        x="6.2"
        y="4.2"
        width="13"
        height="15.5"
        rx="2.4"
        stroke="currentColor"
        strokeWidth="1.65"
        fill="none"
        opacity={props.active ? 1 : 0.9}
      />
      <path
        d="M9.5 9.2h6.4M9.5 12.2h6.4M9.5 15.2h4"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        opacity={props.active ? 1 : 0.85}
      />
    </svg>
  )
}
