<div align="center">
  <img src="./assets/icon-180.png" alt="dsh-my-notion" width="96" height="96" />
  <h1>dsh-my-notion</h1>
  <p>Local-first Notion-style knowledge workspace &amp; multi-view database plugin for <strong>DeepSeek Harness</strong>.</p>
  <p>
    <a href="https://www.npmjs.com/package/dsh-my-notion"><img src="https://img.shields.io/npm/v/dsh-my-notion" alt="npm version" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/node-%3E%3D22-brightgreen" alt="Node >=22" />
  </p>
  <p><strong>English</strong> | <a href="./README.zh-CN.md">中文</a></p>
</div>

## Install

Install from npm:

```sh
dsh plugin add dsh-my-notion
```

To target a specific profile (e.g., `web`):

```sh
dsh plugin --profile web add dsh-my-notion
```

Or install from a local checkout:

```sh
dsh plugin add file:/path/to/dsh-my-notion
```

> **Compatibility**: Node.js `>=22.0.0`, DeepSeek Harness `^0.2.3-alpha.2 || ^0.3.0-alpha.1 || ^0.3.0-rc.4 || ^0.4.0-alpha.1` (including `0.4.0-rc.1` workspace environments v3).

## Highlights

- **Immersive Single-Column Workspace & Collapsible Sidebar Tree**
  - Clean full-width document canvas inside DSH's `main` slot with zero permanent inner sidebar.
  - First-level `My Notion` collapsible tree in the left sidebar (`sidebar.footer.action` slot) with clearly separated **Favorites** and **Spaces** sections, lazy-loading on first expand, auto-expanding ancestors, hover trash with bidirectional sync, and a pinned bottom bar for **Data & backup** and **Trash**.
  - Optional sidebar mode setting to replace the workspaces browser with the My Notion tree.
  - Logical DSH workspace binding via `bound_workspace_path` in SQLite (zero files written to your code repo by default), with workspace `...` context menu entries (`Open in My Notion` / `New page in My Notion`).
- **Zero Startup Drag**
  - Ships a compact boot shell (`lib/client.js`, ~31 KB, strictly `< 40 KB`) with minimal startup strings.
  - The full TipTap editor, multi-view database engine, and `en`/`zh` dictionaries are lazy-loaded on demand via `lib/editor-chunk.js`.
- **Notion-Style Block Editor**
  - Powered by TipTap / ProseMirror with Markdown shortcuts, simple tables (with borders, colors & compact toolbar), offline KaTeX math (`$...$` / `$$...$$`), zero-dependency offline Mermaid SVG diagrams (8 diagram types), auto-updating `/toc` block, floating right-edge document outline, word/reading-time stats, callouts, toggles, 2/3-column layouts, task lists, 3-level ordered lists, resizable local images (SHA-256 deduplicated), general file & inline PDF attachments (`/file`, `/pdf`), inline code, syntax-highlighted code blocks (lowlight), and inline `[[page links]]` with backlinks.
  - `/` slash command menu, adaptive 6-dot block drag handle (with background colors), and a selection bubble toolbar (links, colors, formatting, clear formatting).
  - **Version history & Page lock**: automatic throttled snapshots, forced snapshots before AI/Agent edits, line-by-line diff drawer with one-click restore, and read-only page locking.
  - **Reusable templates**: save any page as a template and create new pages or database rows from saved templates.
  - **Interactive Knowledge Graph**: force-directed SVG graph visualizing `[[page links]]` and database relations across spaces, with search and orphan filtering.
  - Breadcrumb sibling switcher and Quick Switcher (`Cmd/Ctrl+Shift+K`) powered by SQLite FTS5 with CJK substring fallback.
- **Multi-View Databases**
  - **Table**, **Board** (drag-and-drop grouping & reordering), **Gallery**, **List**, **Calendar**, and **Chart** (Bar / Line / Donut with click-to-drill-down) views.
  - Property types including `title`, `text`, `number`, `select`, `multi_select`, `status`, `date`, `checkbox`, `url`, `relation`, `files` (attachments), `created_time`, `updated_time`, **Formula** (safe recursive-descent parser, zero `eval`), **Rollup** (batch SQL aggregation without N+1), and **AI Autofill**.
  - Multi-rule AND/OR filters, conditional formatting row highlights, multi-column sorts, Table column footer aggregations, linked database views (`/linkedDatabase`), Side Peek drawer, saved row templates, and starter templates (Blank / Tasks board / Notes library).
- **Local-First Storage & Data Portability**
  - All data lives in `~/.dsh/state/my-notion/` using Node's built-in `node:sqlite` (`workspace.sqlite`, WAL mode + FTS5) and SHA-256 deduplicated `assets/` (10 MiB images / 25 MiB file attachments, allowlisted MIME types).
  - **Direct Local Markdown Folder Spaces**: mount any existing local folder (e.g. a Git repo `docs/` directory or an Obsidian vault) directly alongside SQLite spaces with zero import/export and zero metadata files written inside the folder. Supports **Rich / Source / Split** editing (`Cmd/Ctrl+Shift+M`), byte-for-byte Source saving, verbatim YAML frontmatter & BOM/EOL preservation, relative & Obsidian `![[image.png]]` asset resolution/upload, live external-change polling with conflict banner (Reload / Overwrite), recoverable Trash, `[[wiki-links]]` / backlinks / Knowledge Graph, CJK & English search, and DSH Agent tool integration.
  - Copy or download any page as Markdown, export self-contained **ZIP / folder** archives, import via drag-and-drop (**Markdown / ZIP / CSV-to-database**), and run integrity-checked SQLite backups with a visual snapshot scan, verify & restore wizard (auto-creates a safety pre-restore backup).
  - All HTTP routes are registered through DSH's native `connection.fetch.register` channel under `/api/dsh-my-notion/*`, inheriting host authentication.

## DSH Native AI Integration

- **In-editor `/ai` & selection bubble actions**: invoke AI directly from the slash menu or highlighted text, with an optional model selector.
- **Database `ai_autofill` column**: single-cell and batch generation with optional model selection.
- **Native `@My Notion` mentions & clickable chips**: reference pages and databases in DSH chat and jump back with one click.
- **One-click Ask DSH AI**: start a conversation carrying current page or database context.
- **8 built-in Agent Tools**:
  - `my_notion_list_spaces`
  - `my_notion_search`
  - `my_notion_get_page`
  - `my_notion_create_page`
  - `my_notion_append_page`
  - `my_notion_query_database`
  - `my_notion_upsert_database_row`
  - `my_notion_trash_page`

## Development

```sh
npm install
npm run typecheck
npm run build
npm test
```

## Documentation

- Architecture & details: [docs/DETAIL.md](./docs/DETAIL.md)
- Roadmap: [docs/ROADMAP.md](./docs/ROADMAP.md)

## License

[MIT](./LICENSE)

## DSH Plugin Listing Authorization

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。
