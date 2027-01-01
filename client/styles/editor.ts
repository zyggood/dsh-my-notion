/**
 * TipTap/ProseMirror editor, code blocks, GFM tables, Math/Mermaid, and advanced Markdown CSS.
 */
export const EDITOR_BODY_STYLES = `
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

/* ---- v0.4.0: Locked Banner, Word Stats, Outline, Revisions, Graph, Files ---- */
.mn-locked-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 12px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 6%, transparent);
  font-size: 12.5px;
}

.mn-editor-statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 28px;
  padding: 0 20px;
  flex-shrink: 0;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
  background: var(--dsw-alias-bg-base, #ffffff);
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  user-select: none;
}

.mn-statusbar-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.mn-statusbar-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 8px;
  border: 0;
  border-radius: 999px;
  font: inherit;
  font-size: 11px;
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-label-secondary, #475569);
  cursor: pointer;
}

.mn-statusbar-pill:hover {
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 18%, transparent);
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-word-stats {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary, #8f959e);
}

.mn-word-stats-sep {
  opacity: 0.55;
}

.mn-floating-outline {
  position: fixed;
  top: 64px;
  right: 16px;
  width: 210px;
  max-height: calc(100vh - 96px);
  overflow-y: auto;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
  z-index: 40;
}

.mn-floating-outline-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 6px;
}

.mn-floating-outline-empty {
  font-size: 12px;
  opacity: 0.6;
  padding: 6px 2px;
}

.mn-floating-outline-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.mn-floating-outline-item {
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #646a73);
  text-align: left;
  font-size: 12px;
  padding: 4px 6px;
  border-radius: 6px;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-floating-outline-item.level-2 { padding-left: 16px; }
.mn-floating-outline-item.level-3 { padding-left: 26px; font-size: 11.5px; }
.mn-floating-outline-item:hover,
.mn-floating-outline-item.active {
  background: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.06));
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-rev-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.35);
  z-index: 9000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
}

.mn-rev-drawer {
  width: min(860px, calc(100vw - 32px));
  height: min(600px, calc(100vh - 48px));
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
  background: var(--dsw-alias-bg-base, #ffffff);
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.24);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.mn-rev-head,
.mn-graph-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
}

.mn-rev-body {
  flex: 1;
  min-height: 0;
  display: flex;
}

.mn-rev-list {
  width: 240px;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mn-rev-item {
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  text-align: left;
  padding: 8px 9px;
  border-radius: 8px;
  cursor: pointer;
}

.mn-rev-item:hover { background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.04)); }
.mn-rev-item.active {
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 40%, transparent);
  background: color-mix(in srgb, var(--mn-accent, #4f46e5) 8%, transparent);
}

.mn-rev-item-time { font-size: 12px; font-weight: 600; }
.mn-rev-item-meta { display: flex; align-items: center; justify-content: space-between; font-size: 11px; opacity: 0.7; margin-top: 3px; }
.mn-rev-badge { padding: 1px 6px; border-radius: 4px; background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.08)); }

.mn-rev-preview { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow: hidden; }
.mn-rev-preview-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
}
.mn-rev-diff {
  flex: 1;
  overflow: auto;
  padding: 10px 14px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 1.5;
}
.mn-rev-diff-line { display: flex; gap: 8px; padding: 0 4px; white-space: pre-wrap; }
.mn-rev-diff-line.add { background: rgba(16, 185, 129, 0.14); }
.mn-rev-diff-line.del { background: rgba(239, 68, 68, 0.14); }
.mn-rev-diff-sign { opacity: 0.65; user-select: none; width: 10px; flex-shrink: 0; }
.mn-rev-empty { padding: 24px; text-align: center; font-size: 12.5px; opacity: 0.6; }

.mn-graph-backdrop {
  background: var(--mn-scrim, rgba(15, 23, 42, 0.32));
  backdrop-filter: blur(3px);
  animation: mn-fade-in var(--mn-dur-2, 180ms) var(--mn-ease, ease);
}

.mn-graph-modal {
  --mn-graph-bg: var(--dsw-alias-bg-base, #ffffff);
  --mn-graph-fg: var(--dsw-alias-label-primary, #1f2329);
  --mn-graph-fg-2: var(--dsw-alias-label-secondary, #64748b);
  --mn-graph-line: var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
  --mn-graph-surface: color-mix(in srgb, var(--mn-graph-bg) 82%, transparent);
  --mn-graph-hover: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.05));
  position: relative;
  width: min(1120px, calc(100vw - 48px));
  height: min(720px, calc(100vh - 56px));
  border-radius: var(--mn-radius-xl, 16px);
  border: 1px solid var(--mn-graph-line);
  background: var(--mn-graph-bg);
  color: var(--mn-graph-fg);
  box-shadow: var(--mn-shadow-modal, 0 28px 72px rgba(15, 23, 42, 0.28));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: mn-modal-in var(--mn-dur-3, 240ms) var(--mn-ease-out, ease-out);
}

/* Header floats over the canvas so the graph gets the full surface. */
.mn-graph-modal .mn-graph-head {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px 22px 20px;
  border-bottom: 0;
  background: linear-gradient(to bottom, var(--mn-graph-bg) 45%, transparent);
  flex-wrap: wrap;
  pointer-events: none;
}

.mn-graph-head > * { pointer-events: auto; }

.mn-graph-title-group {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.mn-graph-title {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.mn-graph-stats {
  font-size: 12px;
  color: var(--mn-graph-fg-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.mn-graph-stats-dot { margin: 0 5px; opacity: 0.6; }

.mn-graph-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.mn-graph-search-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.mn-graph-search-ico {
  position: absolute;
  left: 10px;
  display: inline-flex;
  color: var(--mn-graph-fg-2);
  opacity: 0.7;
  pointer-events: none;
}

.mn-graph-search {
  height: 32px;
  width: 188px;
  padding: 0 28px 0 31px;
  border-radius: var(--mn-radius-md, 8px);
  border: 1px solid transparent;
  background: var(--mn-graph-hover);
  color: inherit;
  font-size: 12.5px;
  outline: none;
  transition: background var(--mn-dur-1, 120ms) ease, border-color var(--mn-dur-1, 120ms) ease, box-shadow var(--mn-dur-1, 120ms) ease, width var(--mn-dur-2, 180ms) var(--mn-ease, ease);
}

.mn-graph-search::placeholder { color: var(--mn-graph-fg-2); opacity: 0.8; }

.mn-graph-search:focus {
  width: 228px;
  background: var(--mn-graph-bg);
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 50%, transparent);
  box-shadow: var(--mn-ring, 0 0 0 3px rgba(99, 102, 241, 0.18));
}

.mn-graph-search-clear {
  position: absolute;
  right: 5px;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--mn-graph-fg-2);
  cursor: pointer;
}

.mn-graph-search-clear svg { width: 12px; height: 12px; }
.mn-graph-search-clear:hover { background: var(--mn-graph-hover); color: var(--mn-graph-fg); }

.mn-graph-select {
  height: 32px;
  max-width: 180px;
  padding: 0 28px 0 11px;
  border-radius: var(--mn-radius-md, 8px);
  border: 1px solid transparent;
  background-color: var(--mn-graph-hover);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  color: inherit;
  font-size: 12.5px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  outline: none;
  text-overflow: ellipsis;
  transition: border-color var(--mn-dur-1, 120ms) ease, box-shadow var(--mn-dur-1, 120ms) ease;
}

.mn-graph-select:focus-visible {
  border-color: color-mix(in srgb, var(--mn-accent, #4f46e5) 50%, transparent);
  box-shadow: var(--mn-ring, 0 0 0 3px rgba(99, 102, 241, 0.18));
}

.mn-graph-switch {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--mn-radius-md, 8px);
  font-size: 12.5px;
  color: var(--mn-graph-fg-2);
  cursor: pointer;
  user-select: none;
  transition: background var(--mn-dur-1, 120ms) ease, color var(--mn-dur-1, 120ms) ease;
}

.mn-graph-switch:hover { background: var(--mn-graph-hover); color: var(--mn-graph-fg); }
.mn-graph-switch.on { color: var(--mn-graph-fg); }

.mn-graph-switch input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.mn-graph-switch-track {
  position: relative;
  width: 26px;
  height: 15px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--mn-graph-fg-2) 35%, transparent);
  transition: background var(--mn-dur-2, 180ms) var(--mn-ease, ease);
  flex-shrink: 0;
}

.mn-graph-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.25);
  transition: transform var(--mn-dur-2, 180ms) var(--mn-ease, ease);
}

.mn-graph-switch.on .mn-graph-switch-track { background: var(--mn-accent, #4f46e5); }
.mn-graph-switch.on .mn-graph-switch-thumb { transform: translateX(11px); }
.mn-graph-switch input:focus-visible + .mn-graph-switch-track { box-shadow: var(--mn-ring, 0 0 0 3px rgba(99, 102, 241, 0.18)); }

.mn-graph-close {
  width: 32px;
  height: 32px;
  margin-left: 2px;
  border: 0;
  border-radius: var(--mn-radius-md, 8px);
  background: transparent;
  color: var(--mn-graph-fg-2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--mn-dur-1, 120ms) ease, color var(--mn-dur-1, 120ms) ease;
}

.mn-graph-close:hover { background: var(--mn-graph-hover); color: var(--mn-graph-fg); }

.mn-graph-canvas {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    radial-gradient(ellipse 70% 60% at 50% 50%, color-mix(in srgb, var(--mn-accent, #4f46e5) 4%, transparent), transparent 70%),
    var(--mn-graph-bg);
}

.mn-graph-empty {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--mn-graph-fg-2);
}

.mn-graph-spinner {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--mn-graph-fg-2) 25%, transparent);
  border-top-color: var(--mn-accent, #4f46e5);
  animation: mn-graph-spin 0.8s linear infinite;
}

@keyframes mn-graph-spin { to { transform: rotate(360deg); } }
@keyframes mn-graph-world-in { from { opacity: 0; } }

.mn-graph-svg {
  display: block;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.mn-graph-svg:active,
.mn-graph-svg.dragging { cursor: grabbing; }

.mn-graph-world { animation: mn-graph-world-in 420ms var(--mn-ease-out, ease-out); }

.mn-graph-edge {
  stroke: var(--dsw-alias-label-tertiary, #94a3b8);
  stroke-opacity: 0.32;
  stroke-linecap: round;
  transition: stroke-opacity var(--mn-dur-2, 180ms) ease, stroke var(--mn-dur-2, 180ms) ease;
}

.mn-graph-edge.relation {
  stroke: #a78bfa;
  stroke-opacity: 0.45;
  stroke-dasharray: 3 4;
}

.mn-graph-edge.active {
  stroke: var(--mn-accent, #4f46e5);
  stroke-opacity: 0.85;
}

.mn-graph-edge.relation.active { stroke: #8b5cf6; }
.mn-graph-edge.faded { stroke-opacity: 0.06; }

.mn-graph-node {
  cursor: pointer;
  transition: opacity var(--mn-dur-2, 180ms) ease;
}

.mn-graph-node.dimmed { opacity: 0.16; }

.mn-graph-node-halo {
  fill-opacity: 0.16;
  transition: r var(--mn-dur-2, 180ms) var(--mn-ease-out, ease-out);
}

.mn-graph-node-dot {
  stroke: var(--mn-graph-bg);
  stroke-width: 1.5;
  transition: r var(--mn-dur-2, 180ms) var(--mn-ease-out, ease-out);
}

.mn-graph-node:hover .mn-graph-node-dot,
.mn-graph-node.focus .mn-graph-node-dot { stroke-width: 2; }

.mn-graph-label {
  fill: var(--mn-graph-fg-2);
  font-weight: 500;
  paint-order: stroke;
  stroke: var(--mn-graph-bg);
  stroke-width: 3px;
  stroke-linejoin: round;
  transition: fill var(--mn-dur-1, 120ms) ease;
}

.mn-graph-label.focus {
  fill: var(--mn-graph-fg);
  font-weight: 600;
}

.mn-graph-legend {
  position: absolute;
  left: 14px;
  bottom: 14px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--mn-graph-line);
  background: var(--mn-graph-surface);
  backdrop-filter: blur(10px);
  box-shadow: var(--mn-shadow-card, 0 1px 3px rgba(15, 23, 42, 0.06));
  font-size: 12px;
  color: var(--mn-graph-fg-2);
}

.mn-graph-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 9px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  transition: background var(--mn-dur-1, 120ms) ease, opacity var(--mn-dur-1, 120ms) ease;
}

.mn-graph-legend-item:hover { background: var(--mn-graph-hover); color: var(--mn-graph-fg); }
.mn-graph-legend-item.static { cursor: default; }
.mn-graph-legend-item.static:hover { background: transparent; color: inherit; }
.mn-graph-legend-item.off { opacity: 0.4; }
.mn-graph-legend-item.off i { background: transparent !important; box-shadow: inset 0 0 0 1.5px currentColor; }

.mn-graph-legend-item i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}

.mn-graph-legend-count {
  font-size: 11px;
  opacity: 0.6;
  font-variant-numeric: tabular-nums;
}

.mn-graph-legend-sep {
  width: 1px;
  height: 14px;
  margin: 0 4px;
  background: var(--mn-graph-line);
}

.mn-graph-legend-line {
  display: inline-block;
  width: 14px;
  height: 0;
}

.mn-graph-legend-line.solid { border-top: 1.5px solid #94a3b8; }
.mn-graph-legend-line.dashed { border-top: 1.5px dashed #a78bfa; }

.mn-graph-tooltip {
  position: absolute;
  left: 16px;
  top: 64px;
  z-index: 2;
  min-width: 200px;
  max-width: 300px;
  padding: 11px 13px;
  border-radius: var(--mn-radius-lg, 12px);
  border: 1px solid var(--mn-graph-line);
  background: var(--mn-graph-surface);
  backdrop-filter: blur(12px);
  box-shadow: var(--mn-shadow-pop, 0 8px 24px rgba(15, 23, 42, 0.12));
  pointer-events: none;
  animation: mn-pop-in var(--mn-dur-1, 120ms) var(--mn-ease-out, ease-out);
}

.mn-graph-tooltip-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--mn-graph-fg);
}

.mn-graph-tooltip-icon { font-size: 15px; line-height: 1; flex-shrink: 0; }

.mn-graph-tooltip-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-graph-tooltip-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 8px;
}

.mn-graph-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 20px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11px;
  color: var(--mn-graph-fg-2);
  background: var(--mn-graph-hover);
  max-width: 160px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-graph-chip i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.mn-graph-tooltip-hint {
  margin-top: 8px;
  font-size: 11px;
  color: var(--mn-graph-fg-2);
  opacity: 0.75;
}

.mn-graph-zoom {
  position: absolute;
  right: 14px;
  bottom: 14px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  padding: 4px;
  gap: 2px;
  border-radius: 10px;
  border: 1px solid var(--mn-graph-line);
  background: var(--mn-graph-surface);
  backdrop-filter: blur(10px);
  box-shadow: var(--mn-shadow-card, 0 1px 3px rgba(15, 23, 42, 0.06));
}

.mn-graph-zoom button {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--mn-graph-fg-2);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background var(--mn-dur-1, 120ms) ease, color var(--mn-dur-1, 120ms) ease;
}

.mn-graph-zoom button:hover {
  background: var(--mn-graph-hover);
  color: var(--mn-graph-fg);
}

@media (max-width: 720px) {
  .mn-graph-search, .mn-graph-search:focus { width: 140px; }
  .mn-graph-legend { max-width: calc(100% - 80px); overflow-x: auto; }
}

.mn-file-card-wrap { margin: 8px 0; }
.mn-file-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: var(--dsw-alias-bg-layer-1, rgba(15, 23, 42, 0.025));
}
.mn-file-icon { font-size: 20px; flex-shrink: 0; }
.mn-file-info { flex: 1; min-width: 0; }
.mn-file-name { font-size: 13px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mn-file-meta { font-size: 11.5px; opacity: 0.65; }
.mn-file-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.mn-file-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding: 0 9px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
  background: var(--dsw-alias-bg-base, #fff);
  color: inherit;
  font-size: 11.5px;
  text-decoration: none;
  cursor: pointer;
}
.mn-pdf-preview {
  width: 100%;
  height: 440px;
  margin-top: 6px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
}

/* ---- Editor Mode Switch (Rich / Source / Split) & Local Markdown -------- */

.mn-mode-switch {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(15, 23, 42, 0.04));
  gap: 1px;
  flex-shrink: 0;
}

.mn-mode-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #5a606c);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  padding: 5px 8px;
  border-radius: 5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 120ms ease, color 120ms ease, box-shadow 120ms ease;
}

.mn-mode-btn:hover {
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-mode-btn.active {
  background: var(--dsw-alias-bg-base, #ffffff);
  color: var(--dsw-alias-label-primary, #1f2329);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}

.mn-local-path-bar {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  padding: 3px 9px;
  border-radius: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary, #646a73);
  background: var(--dsw-alias-bg-layer-1, rgba(15, 23, 42, 0.04));
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-frontmatter-box {
  margin: 0 0 14px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  background: var(--dsw-alias-bg-layer-1, rgba(15, 23, 42, 0.025));
  overflow: hidden;
}

.mn-frontmatter-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #5a606c);
  cursor: pointer;
  user-select: none;
}

.mn-frontmatter-body {
  margin: 0;
  padding: 8px 12px 10px;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--dsw-alias-label-primary, #1f2329);
}

.mn-conflict-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 14px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid rgba(217, 119, 6, 0.35);
  background: rgba(245, 158, 11, 0.1);
  color: var(--dsw-alias-label-primary, #1f2329);
  font-size: 12.5px;
  flex-wrap: wrap;
}

.mn-conflict-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.mn-md-source-wrap {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 220px);
}

.mn-md-source-textarea {
  width: 100%;
  min-height: 460px;
  flex: 1;
  padding: 16px 18px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: var(--dsw-alias-bg-layer-1, rgba(15, 23, 42, 0.025));
  color: var(--dsw-alias-label-primary, #1f2329);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.65;
  resize: vertical;
  outline: none;
  tab-size: 2;
  box-sizing: border-box;
}

.mn-md-source-textarea:focus {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 14%, transparent);
}

.mn-md-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 0;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.08));
}

.mn-md-split-left {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  overflow: auto;
  padding: 16px 18px 40px;
  border-right: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
}

.mn-md-split-right {
  min-height: 0;
  min-width: 0;
  overflow: auto;
  padding: 16px 24px 60px;
}

.mn-md-split-left .mn-md-source-textarea {
  min-height: 100%;
  resize: none;
}

.mn-folder-view {
  max-width: 820px;
  margin: 0 auto;
  padding: 36px 28px 64px;
}

.mn-folder-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.mn-folder-title {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}

.mn-folder-sub {
  margin-top: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #646a73);
  word-break: break-all;
}

.mn-folder-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.mn-folder-list {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
  border-radius: 10px;
  overflow: hidden;
}

.mn-folder-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  border: none;
  border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.06));
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 120ms ease;
}

.mn-folder-item:last-child {
  border-bottom: none;
}

.mn-folder-item:hover {
  background: var(--dsw-alias-bg-layer-1, rgba(15, 23, 42, 0.04));
}

.mn-folder-item-name {
  flex: 1;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mn-folder-item-meta {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary, #8f959e);
  flex-shrink: 0;
}

.mn-storage-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.mn-storage-tab {
  appearance: none;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: transparent;
  color: inherit;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  text-align: center;
  transition: border-color 120ms ease, background 120ms ease;
}

.mn-storage-tab.active {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
  color: var(--dsw-alias-state-business-primary, #4f46e5);
}

.mn-ws-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.mn-ws-chip {
  appearance: none;
  border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
  background: var(--dsw-alias-bg-layer-1, rgba(15, 23, 42, 0.03));
  color: inherit;
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 11.5px;
  cursor: pointer;
}

.mn-ws-chip:hover {
  border-color: var(--dsw-alias-state-business-primary, #4f46e5);
}

@media (max-width: 820px) {
  .mn-md-split {
    grid-template-columns: 1fr;
  }
  .mn-md-split-left {
    border-right: none;
    border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
    max-height: 45vh;
  }
}

`
