# My Notion

A local-first Notion-style knowledge workspace & multi-view database plugin embedded directly inside DeepSeek Harness.

See [ROADMAP.md](./ROADMAP.md) for the milestone history and future ideas.

## Architecture & Highlights

- **Immersive single-column workspace (`main` slot)**: opens as a clean, full-width document canvas with zero permanent inner sidebar. A compact topbar space switcher lets you switch spaces, bind/open DSH workspaces, or open the full page management drawer (`Manage pages & order`) when needed.
- **Collapsible left-sidebar tree (`sidebar.footer.action` slot)**: a first-level `My Notion` card anchored above Settings in DSH's left sidebar displays **Favorites** and **Spaces** as clearly separated peer sections, lazy-loads on first expand, auto-expands ancestors of the active page, supports hover trash with bidirectional sync, pins **Data & backup** and **Trash** to the bottom, and lets you create pages or template databases (Blank / Tasks / Notes) directly from the `+` menu. An optional sidebar mode setting lets you replace the workspaces browser with the My Notion tree while the panel is active.
- **DSH workspace binding (zero repo pollution by default)**: DSH workspaces are logically linked via `bound_workspace_path` inside SQLite and accessible from the workspace `...` context menu (`Open in My Notion` / `New page in My Notion`). No files are written into your code repository unless you explicitly export or back up there.
- **Zero startup drag**: ships a compact boot shell (`lib/client.js`, ~31 KB, strictly `< 40 KB`) with minimal startup strings, lazy-loading the full TipTap editor, multi-view database engine, and complete `en`/`zh` dictionaries (`lib/editor-chunk.js`) on demand.
- **Local SQLite storage**: powered by Node's built-in `node:sqlite` (WAL mode + FTS5 full-text search with CJK substring fallback).
- **Rich Notion blocks**: Markdown shortcuts, simple tables (borders, colors & compact toolbar), offline KaTeX math, zero-dependency offline Mermaid SVG diagrams (8 types), auto-updating `/toc` block, floating right-edge document outline, word/reading-time stats, callouts, toggles, 2/3-column layouts, task lists, 3-level ordered lists, resizable local images (SHA-256 deduplicated), general file & inline PDF attachments (`/file`, `/pdf`), inline code, syntax-highlighted code blocks (lowlight), inline `[[page links]]` with backlinks, `/` slash command menu, adaptive 6-dot block drag handle with background colors, and selection bubble toolbar.
- **Version history, page lock & templates**: automatic throttled `page_revisions` snapshots (plus forced snapshots before AI/Agent edits and before restore), line-by-line diff drawer with one-click restore, read-only page locking (`is_locked`), and reusable page/row templates.
- **Interactive Knowledge Graph**: zero-dependency force-directed SVG graph combining `page_links` and `database_relations` with space filtering, node search, and orphan toggle.
- **Multi-view databases**: **Table**, **Board** (drag-and-drop grouping & reordering), **Gallery**, **List**, **Calendar**, and **Chart** (Bar / Line / Donut with click-to-drill-down) views backed by 13 base property types (`title`, `text`, `number`, `select`, `multi_select`, `status`, `date`, `checkbox`, `url`, `relation`, `files`, `created_time`, `updated_time`), **Formula** (safe recursive-descent parser, zero `eval`), **Rollup** (batch SQL aggregation without N+1), and **AI Autofill** (`ai_autofill`), plus multi-rule AND/OR filters, conditional formatting row highlights, multi-column sorts, Table column footer aggregations, linked views (`/linkedDatabase`), Side Peek drawer, row templates, and paginated SQL queries. **Blank**, **Tasks board**, and **Notes library** share the exact same underlying database engine — Tasks and Notes are simply starter templates with preconfigured columns and sample rows.
- **Data portability & backups**: copy or download any page as Markdown, export self-contained **ZIP / folder** archives, import via drag-and-drop (**Markdown / ZIP / CSV-to-database**), and run integrity-checked SQLite backups (`PRAGMA integrity_check` + SHA-256 manifest) with a visual snapshot scan, verify & restore wizard (creates a safety pre-restore backup and hot-reopens SQLite).
- **Quick Switcher**: press `Cmd/Ctrl+Shift+K` inside the My Notion panel (or click the search icon in the footer tree/topbar) to search across all spaces with highlighted snippets.
- **DSH native AI integration**: in-editor `/ai` & selection bubble actions with optional model selector, database `ai_autofill` columns (single-cell & batch), native `@My Notion` mention source with clickable sent-bubble reference chips, one-click Ask DSH AI, and 8 built-in Agent tools (`my_notion_list_spaces`, `my_notion_search`, `my_notion_get_page`, `my_notion_create_page`, `my_notion_append_page`, `my_notion_query_database`, `my_notion_upsert_database_row`, `my_notion_trash_page`).

## Storage

By default, all data is stored under `~/.dsh/state/my-notion/`:

- `workspace.sqlite` — spaces (with optional `bound_workspace_path`), nested pages (with `is_locked`), `page_revisions`, `templates`, databases, views, page properties, relations, page links, and FTS5 index.
- `assets/` — SHA-256 deduplicated images (10 MiB limit) and general file/PDF attachments (25 MiB limit, allowlisted MIME types).

All 53 HTTP routes are registered through DSH's native `connection.fetch.register` channel under `/api/dsh-my-notion/*`, inheriting owner-peer authentication.
