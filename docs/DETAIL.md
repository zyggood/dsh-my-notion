# My Notion

A local-first Notion-style knowledge workspace embedded directly inside DeepSeek Harness.

See [ROADMAP.md](./ROADMAP.md) for the current Non-AI-First roadmap and milestone plan.

## Architecture & Highlights

- **Immersive single-column workspace (`main` slot)**: opens as a clean, full-width document canvas with zero permanent inner sidebar. A compact topbar space switcher lets you switch spaces, bind/open DSH workspaces, or open the full page management drawer (`Manage pages & order`) when needed.
- **Collapsible left-sidebar tree (`sidebar.footer.action` slot)**: a first-level `My Notion` card anchored above Settings in DSH's left sidebar displays **Favorites** and **Spaces** as clearly separated peer sections, lazy-loads on first expand, auto-expands ancestors of the active page, supports hover trash with bidirectional sync, and lets you create pages or template databases (Blank / Tasks / Notes) directly from the `+` menu.
- **DSH workspace binding (zero repo pollution by default)**: DSH workspaces are logically linked via `bound_workspace_path` inside SQLite and accessible from the workspace `...` context menu (`Open in My Notion` / `New page in My Notion`). No files are written into your code repository unless you explicitly use export or mirror features.
- **Zero startup drag**: ships a compact boot shell (`lib/client.js`, strictly `< 40 KB`) with minimal startup strings, lazy-loading the full TipTap editor, multi-view database engine, and complete `en`/`zh` dictionaries (`lib/editor-chunk.js`) on demand.
- **Local SQLite storage**: powered by Node's built-in `node:sqlite` (WAL mode + FTS5 full-text search with CJK substring fallback).
- **Rich Notion blocks**: Markdown shortcuts, callouts, toggles, 2/3-column layouts, task lists, resizable local images (SHA-256 deduplicated), inline `[[page links]]` with backlinks, `/` slash command menu, adaptive 6-dot block drag handle with background colors, and selection bubble toolbar.
- **Multi-view databases**: Table, Board (drag-and-drop grouping & reordering), Gallery, and List views backed by 12 active property types (+ `ai_autofill` placeholder), multi-rule AND/OR filters, multi-column sorts, relations, linked views (`/linkedDatabase`), Side Peek drawer, and paginated SQL queries. **Blank**, **Tasks board**, and **Notes library** share the exact same underlying database engine — Tasks and Notes are simply starter templates with preconfigured columns and sample rows.
- **Quick Switcher**: press `Cmd/Ctrl+Shift+K` inside the My Notion panel (or click the search icon in the footer tree/topbar) to search across all spaces with highlighted snippets.
- **Copy as Markdown**: export any page as clean Markdown from the page actions menu.

## Storage

By default, all data is stored under `~/.dsh/state/my-notion/`:

- `workspace.sqlite` — spaces (with optional `bound_workspace_path`), nested pages, databases, views, page properties, relations, page links, and FTS5 index.
- `assets/` — SHA-256 deduplicated images (10 MiB limit, allowlisted MIME types).

All HTTP routes are registered through DSH's native `connection.fetch.register` channel under `/api/dsh-my-notion/*`, inheriting owner-peer authentication.
