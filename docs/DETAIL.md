# My Notion

A local-first Notion-style knowledge workspace embedded directly inside DeepSeek Harness.

## Highlights

- **Page as a conversation**: click the `📄` button beside DSH's New Session button (works in both expanded sidebar and collapsed rail mode) to create a new Page or Database (Blank / Tasks / Notes) backed by a real, persisted DSH Session (zero LLM calls, zero tokens). Each session row displays its page icon via `sidebar.session.row.leading`, and titles sync bidirectionally between My Notion and DSH's left sidebar without echo loops.
- **No duplicate sidebar**: opening a page-backed session renders a full-width document canvas under the **My Notion** conversation view tab (chat composer hides automatically in document view and returns immediately on the Chat tab). Nested subpages live inside a compact topbar **`📑` Subpage Tree popover** with click navigation, child creation, and drag-and-drop reparenting.
- **Attach to existing chats**: switch to the **My Notion** tab on any ordinary conversation session to create and attach a page or database right beside that conversation.
- **Lightweight Overview & Trash panel**: the sidebar panel entry opens a clean Overview (Favorites, Databases grid, Recent pages, workspace filter pills, Quick Switcher) and Trash tab (Restore / Delete forever).
- **Decoupled archive behavior**: DSH left-sidebar Archive and My Notion Trash are intentionally independent. Archiving a session in DSH does NOT move its linked My Notion page to Trash, and My Notion does not alter host archive controls.
- **Zero startup drag**: ships a compact boot shell (`lib/client.js`, `< 32 KB`) with only minimal startup locale strings, lazy-loading the full TipTap editor, database engine, and full `en`/`zh` dictionaries (`lib/editor-chunk.js`) on demand.
- **Local SQLite storage**: powered by Node's built-in `node:sqlite` (WAL mode + FTS5 full-text search with CJK substring fallback).
- **Rich Notion blocks**: Markdown shortcuts, callouts, toggles, 2/3-column layouts, resizable local images (SHA-256 deduplicated), inline `[[page links]]` with backlinks, `/` slash command menu, left 6-dot block drag handle, and selection bubble toolbar.
- **Multi-view databases**: Table, Board (drag-and-drop grouping & reordering), Gallery, and List views backed by 13 property types, multi-rule AND/OR filters, multi-column sorts, relations, linked views (`/linkedDatabase`), Side Peek drawer, and paginated SQL queries.
- **Quick Switcher**: press `Cmd/Ctrl+Shift+K` inside the Overview panel or any My Notion conversation view to search across all spaces with highlighted snippets.
- **Copy as Markdown**: export any page as clean Markdown from the page actions menu.

## Storage

By default, data is stored under `~/.dsh/state/my-notion/`:

- `workspace.sqlite` — spaces, pages (with optional `session_id` mapping), databases, page links, and FTS5 index.
- `assets/` — SHA-256 deduplicated images (10 MiB limit, allowlisted MIME types).

All HTTP routes are registered through DSH's native `connection.fetch.register` channel under `/api/dsh-my-notion/*`, inheriting owner-peer authentication.
