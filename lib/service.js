/**
 * Framework-agnostic Notion workspace service ("One operation, two callers").
 *
 * HTTP routes delegate directly to these methods now, and future Agent Tools
 * can reuse the exact same API without duplicating validation or cycle checks.
 *
 * @module dsh-my-notion/lib/service
 */

import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import { docToMarkdown } from './content.js'
import { runDatabaseAutofill } from './ai-autofill.js'
import {
  createBackup,
  createBackupArchiveBuffer,
  inspectBackupArchiveBuffer,
  listBackups,
  restoreBackup,
  restoreBackupArchiveBuffer,
  validateBackupIntegrity,
} from './backup.js'
import { exportToFolder, exportToZipBuffer, syncMirror, validateOutputFilePath } from './export-mirror.js'
import { createDirectory, listDirectories } from './fs-browse.js'
import { importMarkdownBuffer, importMarkdownFolder } from './import-markdown.js'
import {
  buildLocalSpaceGraph,
  createLocalFolder,
  createLocalPage,
  emptyLocalTrash,
  invalidateLocalSpaceCache,
  isLocalMarkdownId,
  isLocalTrashId,
  moveLocalEntry,
  parseLocalId,
  purgeLocalTrashEntry,
  readLocalAsset,
  readLocalEntry,
  renameLocalFolder,
  resolveLocalAssetInfo,
  restoreLocalEntry,
  saveLocalAsset,
  saveLocalPage,
  scanLocalSpace,
  searchLocalSpace,
  statLocalFile,
  trashLocalEntry,
  validateLocalRootPath,
} from './local-markdown.js'
import { showNativeDialog } from './native-dialog.js'

const ok = value => ({ ok: true, value })
const fail = (code, message) => ({ ok: false, error: { code, message } })

const AI_ACTION_PROMPTS = Object.freeze({
  continue: 'Continue writing seamlessly from the end of the page context. Match the tone, structure, and language.',
  summarize: 'Summarize the provided text clearly and concisely in bullet points or a tight paragraph.',
  action_items: 'Extract concrete, actionable tasks as a Markdown task list (`- [ ] ...`).',
  outline: 'Create a clear structured Markdown outline with headings and concise bullets.',
  improve: 'Rewrite and polish the selected text for clarity, flow, and precision while preserving its original meaning and language.',
  shorter: 'Make the selected text more concise while retaining all essential information and tone.',
  longer: 'Expand the selected text with useful detail, clarity, and structure while keeping the original intent and voice.',
  translate: 'Translate the selected text naturally: if it is primarily Chinese, translate to English; if primarily English, translate to Chinese.',
  custom: 'Follow the user instruction accurately and output clean Markdown.',
})

/**
 * Build a service wrapping a `createNotionStore` instance.
 *
 * @param {object} deps
 * @param {ReturnType<import('./store.js').createNotionStore>} deps.store
 * @param {() => { id?: string | null, path: string, name: string }[]} [deps.readWorkspaces]
 * @param {() => { version: string, hash: string }} [deps.getChunkInfo]
 * @param {ReturnType<import('./ai-runtime.js').createAiRuntime> | null} [deps.aiRuntime]
 */
export function createNotionService({
  store,
  readWorkspaces = () => [],
  getChunkInfo = () => ({ version: '0.3.3', hash: 'dev' }),
  aiRuntime = null,
}) {
  const safeWorkspaces = () => {
    try {
      const list = readWorkspaces()
      return Array.isArray(list) ? list : []
    } catch {
      return []
    }
  }

  return {
    bootstrap() {
      const rawSpaces = store.listSpaces()
      const pages = [...store.listPagesMeta({ includeTrashed: false })]
      const spaces = rawSpaces.map((space) => {
        if (space.storageKind !== 'local_markdown') return space
        try {
          const scanned = scanLocalSpace(space)
          for (const item of scanned.pages) pages.push(item)
          return space
        } catch {
          return { ...space, localRootMissing: true }
        }
      })
      const workspaces = safeWorkspaces()
      const chunk = getChunkInfo()

      const workspaceSet = new Set(workspaces.map(w => w.path))
      const activeWorkspaceHints = spaces
        .filter(s => s.boundWorkspacePath && workspaceSet.has(s.boundWorkspacePath))
        .map(s => ({ spaceId: s.id, workspacePath: s.boundWorkspacePath }))

      return ok({
        spaces,
        pages,
        workspaces,
        activeWorkspaceHints,
        chunkVersion: chunk.version,
        chunkHash: chunk.hash,
      })
    },

    listSpaces() {
      return ok(store.listSpaces())
    },

    createSpace(input = {}) {
      const name = typeof input.name === 'string' ? input.name.trim() : ''
      if (!name) return fail('bad-request', 'space name is required')
      const storageKind = input.storageKind === 'local_markdown' ? 'local_markdown' : 'sqlite'
      let localRootPath = null
      if (storageKind === 'local_markdown') {
        const checked = validateLocalRootPath(input.localRootPath)
        if (!checked.ok) return checked
        localRootPath = checked.value
      }
      const space = store.createSpace({
        name,
        icon: typeof input.icon === 'string' ? input.icon : (storageKind === 'local_markdown' ? '📂' : '📁'),
        boundWorkspacePath: storageKind === 'sqlite' ? (input.boundWorkspacePath ?? null) : null,
        storageKind,
        localRootPath,
        sortOrder: input.sortOrder,
      })
      return ok(space)
    },

    updateSpace(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'space id is required')
      const existing = store.getSpace(id)
      if (!existing) return fail('not-found', 'space not found')
      let localRootPath
      if (existing.storageKind === 'local_markdown' && input.localRootPath !== undefined) {
        const checked = validateLocalRootPath(input.localRootPath)
        if (!checked.ok) return checked
        localRootPath = checked.value
      }
      const updated = store.updateSpace(id, {
        name: input.name,
        icon: input.icon,
        boundWorkspacePath: input.boundWorkspacePath,
        localRootPath,
        sortOrder: input.sortOrder,
      })
      if (!updated) return fail('not-found', 'space not found')
      if (localRootPath !== undefined) invalidateLocalSpaceCache(id)
      return ok(updated)
    },

    deleteSpace(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'space id is required')
      const deleted = store.deleteSpace(id)
      if (!deleted) return fail('not-found', 'space not found')
      invalidateLocalSpaceCache(id)
      return ok({ id, deleted: true })
    },

    ensureWorkspaceSpace(input = {}) {
      const workspacePath = typeof input.workspacePath === 'string' ? input.workspacePath.trim() : ''
      if (!workspacePath) return fail('bad-request', 'workspacePath is required')
      const result = store.ensureWorkspaceSpace({
        workspacePath,
        workspaceName: typeof input.workspaceName === 'string' ? input.workspaceName : undefined,
        icon: typeof input.icon === 'string' ? input.icon : undefined,
      })
      if (!result.space) return fail('bad-request', 'workspacePath is required')
      return ok(result)
    },

    getPage(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      if (isLocalMarkdownId(id)) {
        const parsed = parseLocalId(id)
        if (!parsed) return fail('bad-request', 'invalid local page id')
        const space = store.getSpace(parsed.spaceId)
        if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'space not found')
        return readLocalEntry(space, parsed.entryKind, parsed.relPath)
      }
      const page = store.getPageRaw(id)
      if (!page) return fail('not-found', 'page not found')
      const breadcrumbs = store.getBreadcrumbs(id)
      const children = store.getChildren(id)
      const backlinks = store.getBacklinks(id)

      /** @type {Record<string, any>} */
      const payload = { page, breadcrumbs, children, backlinks }
      if (page.databaseId) {
        const db = store.getDatabase(page.databaseId)
        if (db) {
          payload.databaseId = db.id
          payload.databaseTitle = db.title
          payload.databaseProperties = db.properties
          payload.rowProperties = store.getRowProperties(page.id, db.properties)
        }
      }
      return ok(payload)
    },

    createPage(input = {}) {
      const spaceId = typeof input.spaceId === 'string' ? input.spaceId.trim() : ''
      if (!spaceId) return fail('bad-request', 'spaceId is required')
      const space = store.getSpace(spaceId)
      if (!space) return fail('not-found', 'space not found')

      const parentId = typeof input.parentId === 'string' && input.parentId.trim() ? input.parentId.trim() : null
      if (space.storageKind === 'local_markdown') {
        let parentRelPath = ''
        if (parentId) {
          const parsedParent = parseLocalId(parentId)
          if (!parsedParent || parsedParent.spaceId !== spaceId) {
            return fail('bad-request', 'invalid parent page for local Markdown space')
          }
          parentRelPath = parsedParent.entryKind === 'folder'
            ? parsedParent.relPath
            : (path.posix.dirname(parsedParent.relPath) === '.' ? '' : path.posix.dirname(parsedParent.relPath))
        }
        if (input.kind === 'folder') {
          return createLocalFolder(space, { parentRelPath, name: typeof input.title === 'string' ? input.title : '' })
        }
        return createLocalPage(space, {
          parentRelPath,
          title: typeof input.title === 'string' ? input.title : '',
          rawMarkdown: typeof input.rawMarkdown === 'string' ? input.rawMarkdown : undefined,
          contentJson: input.contentJson,
        })
      }

      if (parentId) {
        const parent = store.getPageMeta(parentId)
        if (!parent || parent.isTrashed) return fail('bad-request', 'parent page not found or trashed')
        if (parent.spaceId !== spaceId) return fail('bad-request', 'parent page belongs to a different space')
      }

      const page = store.createPage({
        spaceId,
        parentId,
        title: typeof input.title === 'string' ? input.title : '',
        icon: input.icon ?? null,
        cover: input.cover ?? null,
        isFavorite: Boolean(input.isFavorite),
        isFullWidth: Boolean(input.isFullWidth),
        contentJson: input.contentJson,
        sortOrder: input.sortOrder,
      })
      return ok({
        page,
        breadcrumbs: store.getBreadcrumbs(page.id),
        children: [],
        backlinks: [],
      })
    },

    savePage(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'page id is required')
      if (isLocalMarkdownId(id)) {
        const parsed = parseLocalId(id)
        if (!parsed) return fail('bad-request', 'invalid local page id')
        const space = store.getSpace(parsed.spaceId)
        if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'space not found')
        if (parsed.entryKind === 'folder') {
          return renameLocalFolder(space, parsed.relPath, typeof input.title === 'string' ? input.title : '')
        }
        return saveLocalPage(space, parsed.relPath, {
          title: input.title,
          rawMarkdown: typeof input.rawMarkdown === 'string' ? input.rawMarkdown : undefined,
          contentJson: input.contentJson,
          expectedHash: typeof input.expectedHash === 'string' ? input.expectedHash : undefined,
          force: Boolean(input.force),
        })
      }
      const existing = store.getPageMeta(id)
      if (!existing) return fail('not-found', 'page not found')

      const updated = store.savePage(id, {
        title: input.title,
        icon: input.icon,
        cover: input.cover,
        isFavorite: input.isFavorite,
        isFullWidth: input.isFullWidth,
        isLocked: input.isLocked,
        contentJson: input.contentJson,
        revisionReason: input.revisionReason,
      })
      if (updated && updated.locked) {
        return fail('page-locked', 'page is locked and cannot be edited until unlocked')
      }
      return ok({
        page: updated,
        backlinks: store.getBacklinks(id),
      })
    },

    listPageRevisions(input = {}) {
      const pageId = typeof input.pageId === 'string' ? input.pageId.trim() : ''
      if (!pageId) return fail('bad-request', 'pageId is required')
      if (!store.getPageMeta(pageId)) return fail('not-found', 'page not found')
      return ok({ revisions: store.listRevisions(pageId, { limit: input.limit }) })
    },

    getPageRevision(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'revision id is required')
      const rev = store.getRevision(id)
      if (!rev) return fail('not-found', 'revision not found')
      return ok(rev)
    },

    createPageRevision(input = {}) {
      const pageId = typeof input.pageId === 'string' ? input.pageId.trim() : ''
      if (!pageId) return fail('bad-request', 'pageId is required')
      const rev = store.createRevision(pageId, {
        reason: typeof input.reason === 'string' ? input.reason : 'manual',
        force: true,
      })
      if (!rev) return fail('not-found', 'page not found')
      return ok(rev)
    },

    restorePageRevision(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'revision id is required')
      const updated = store.restoreRevision(id)
      if (!updated) return fail('not-found', 'revision or page not found')
      if (updated.locked) return fail('page-locked', 'page is locked and cannot be modified until unlocked')
      return ok({
        page: updated,
        backlinks: store.getBacklinks(updated.id),
      })
    },

    listTemplates(input = {}) {
      return ok({
        templates: store.listTemplates({
          spaceId: typeof input.spaceId === 'string' && input.spaceId.trim() ? input.spaceId.trim() : undefined,
          databaseId: typeof input.databaseId === 'string' && input.databaseId.trim() ? input.databaseId.trim() : undefined,
          kind: input.kind === 'page' || input.kind === 'row' ? input.kind : undefined,
        }),
      })
    },

    createTemplate(input = {}) {
      if (typeof input.fromPageId === 'string' && input.fromPageId.trim()) {
        const created = store.createTemplateFromPage(input.fromPageId.trim(), {
          title: input.title,
          kind: input.kind,
        })
        if (!created) return fail('not-found', 'source page not found')
        return ok(created)
      }
      const created = store.createTemplate({
        spaceId: typeof input.spaceId === 'string' ? input.spaceId.trim() || null : null,
        databaseId: typeof input.databaseId === 'string' ? input.databaseId.trim() || null : null,
        kind: input.kind === 'row' ? 'row' : 'page',
        title: input.title,
        icon: input.icon ?? null,
        contentJson: input.contentJson,
        properties: input.properties,
      })
      return ok(created)
    },

    deleteTemplate(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'template id is required')
      const deleted = store.deleteTemplate(id)
      if (!deleted) return fail('not-found', 'template not found')
      return ok({ id, deleted: true })
    },

    applyTemplate(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'template id is required')
      const tpl = store.getTemplate(id)
      if (!tpl) return fail('not-found', 'template not found')
      const targetDbId = typeof input.databaseId === 'string' && input.databaseId.trim()
        ? input.databaseId.trim()
        : (tpl.kind === 'row' ? tpl.databaseId : null)
      if (targetDbId) {
        return store.createDatabaseRow({
          databaseId: targetDbId,
          title: typeof input.title === 'string' && input.title.trim() ? input.title.trim() : tpl.title,
          icon: tpl.icon ?? null,
          contentJson: tpl.contentJson,
          properties: tpl.properties,
        })
      }
      const spaceId = typeof input.spaceId === 'string' && input.spaceId.trim()
        ? input.spaceId.trim()
        : tpl.spaceId
      if (!spaceId || !store.getSpace(spaceId)) {
        return fail('bad-request', 'valid spaceId is required')
      }
      const parentId = typeof input.parentId === 'string' && input.parentId.trim() ? input.parentId.trim() : null
      if (parentId) {
        const parent = store.getPageMeta(parentId)
        if (!parent || parent.isTrashed) return fail('bad-request', 'parent page not found or trashed')
        if (parent.spaceId !== spaceId) return fail('bad-request', 'parent page belongs to a different space')
      }
      const page = store.createPage({
        spaceId,
        parentId,
        title: typeof input.title === 'string' && input.title.trim() ? input.title.trim() : tpl.title,
        icon: tpl.icon ?? null,
        contentJson: tpl.contentJson,
      })
      return ok({
        page,
        breadcrumbs: store.getBreadcrumbs(page.id),
        children: [],
        backlinks: [],
      })
    },

    getGraph(input = {}) {
      const spaceId = typeof input.spaceId === 'string' && input.spaceId.trim() ? input.spaceId.trim() : undefined
      const spaces = store.listSpaces()
      const targetSpace = spaceId ? spaces.find(s => s.id === spaceId) : null
      if (targetSpace && targetSpace.storageKind === 'local_markdown') {
        return ok(buildLocalSpaceGraph(targetSpace))
      }
      const base = store.getGraph({ spaceId })
      if (spaceId) return ok(base)
      const nodes = [...(base.nodes ?? [])]
      const edges = [...(base.edges ?? [])]
      for (const space of spaces) {
        if (space.storageKind !== 'local_markdown') continue
        const lg = buildLocalSpaceGraph(space)
        for (const n of lg.nodes) nodes.push(n)
        for (const e of lg.edges) edges.push(e)
      }
      return ok({ nodes, edges })
    },

    movePage(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'page id is required')
      if (isLocalMarkdownId(id)) {
        const parsed = parseLocalId(id)
        if (!parsed) return fail('bad-request', 'invalid local page id')
        const space = store.getSpace(parsed.spaceId)
        if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'space not found')
        const targetSpaceId = typeof input.targetSpaceId === 'string' && input.targetSpaceId.trim()
          ? input.targetSpaceId.trim()
          : parsed.spaceId
        if (targetSpaceId !== parsed.spaceId) {
          return fail('bad-request', 'cannot move local Markdown files across spaces')
        }
        let targetParentRelPath = ''
        const rawParent = input.targetParentId
        if (typeof rawParent === 'string' && rawParent.trim()) {
          const parsedParent = parseLocalId(rawParent.trim())
          if (!parsedParent || parsedParent.spaceId !== parsed.spaceId) {
            return fail('bad-request', 'invalid target parent for local Markdown space')
          }
          targetParentRelPath = parsedParent.entryKind === 'folder'
            ? parsedParent.relPath
            : (path.posix.dirname(parsedParent.relPath) === '.' ? '' : path.posix.dirname(parsedParent.relPath))
        }
        return moveLocalEntry(space, parsed.relPath, parsed.entryKind, targetParentRelPath)
      }
      const existing = store.getPageMeta(id)
      if (!existing) return fail('not-found', 'page not found')
      if (existing.databaseId) {
        return fail('bad-request', 'database row pages cannot be moved directly; use database row reorder instead')
      }

      const targetSpaceId = typeof input.targetSpaceId === 'string' && input.targetSpaceId.trim()
        ? input.targetSpaceId.trim()
        : existing.spaceId
      if (!store.getSpace(targetSpaceId)) return fail('not-found', 'target space not found')

      const targetParentId = input.targetParentId === undefined
        ? existing.parentId
        : (typeof input.targetParentId === 'string' && input.targetParentId.trim() ? input.targetParentId.trim() : null)

      if (targetParentId) {
        if (targetParentId === id) {
          return fail('cycle-detected', 'a page cannot be its own parent')
        }
        const parent = store.getPageMeta(targetParentId)
        if (!parent || parent.isTrashed) {
          return fail('bad-request', 'target parent page not found or trashed')
        }
        if (parent.spaceId !== targetSpaceId) {
          return fail('bad-request', 'target parent must be in the target space')
        }
        const descendants = store.getDescendantIds(id)
        if (descendants.includes(targetParentId)) {
          return fail('cycle-detected', 'cannot move a page inside one of its own descendants')
        }
      }

      const moved = store.movePage(id, {
        targetSpaceId,
        targetParentId,
        sortOrder: input.sortOrder,
      })
      return ok(moved)
    },

    trashPage(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      if (isLocalMarkdownId(id)) {
        const parsed = parseLocalId(id)
        if (!parsed) return fail('bad-request', 'invalid local page id')
        const space = store.getSpace(parsed.spaceId)
        if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'space not found')
        return trashLocalEntry(store, space, parsed.relPath, parsed.entryKind)
      }
      const res = store.trashPage(id)
      if (!res) return fail('not-found', 'page not found')
      return ok(res)
    },

    restorePage(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      if (isLocalTrashId(id)) {
        const record = store.getLocalTrash(id)
        if (!record) return fail('not-found', 'trashed item not found')
        return restoreLocalEntry(store, record)
      }
      const res = store.restorePage(id)
      if (!res) return fail('not-found', 'page not found')
      if (res.blockedByHost) {
        return fail('conflict', 'cannot restore a database row while its parent database is in Trash')
      }
      return ok(res)
    },

    purgePage(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      if (isLocalTrashId(id)) {
        const record = store.getLocalTrash(id)
        if (!record) return fail('not-found', 'trashed item not found')
        return purgeLocalTrashEntry(store, record)
      }
      const okDelete = store.purgePage(id)
      if (!okDelete) return fail('not-found', 'page not found')
      return ok({ id, purged: true })
    },

    listTrash() {
      const dbTrash = store.listTrash()
      const localTrash = store.listLocalTrash().map(row => ({
        id: row.id,
        spaceId: row.spaceId,
        parentId: null,
        sortOrder: 0,
        title: row.title,
        icon: row.entryKind === 'folder' ? '📁' : null,
        cover: null,
        isFavorite: false,
        isFullWidth: false,
        isLocked: false,
        isTrashed: true,
        trashedAt: row.trashedAt,
        kind: row.entryKind === 'folder' ? 'folder' : 'page',
        storageKind: 'local_markdown',
        localEntryKind: row.entryKind,
        localRelPath: row.originalRelPath,
        databaseId: null,
        sessionId: null,
        createdAt: row.trashedAt,
        updatedAt: row.trashedAt,
      }))
      const merged = [...dbTrash, ...localTrash].sort((a, b) => (b.trashedAt ?? 0) - (a.trashedAt ?? 0))
      return ok(merged)
    },

    emptyTrash() {
      const res = store.emptyTrash()
      const localCount = emptyLocalTrash(store)
      return ok({ purgedCount: (res?.purgedCount ?? 0) + localCount })
    },

    search(query, opts = {}) {
      const q = typeof query === 'string' ? query : ''
      const spaceId = typeof opts.spaceId === 'string' && opts.spaceId.trim() ? opts.spaceId.trim() : undefined
      const limit = Math.max(1, Math.min(50, Number(opts.limit) || 20))
      const spaces = store.listSpaces()
      const targetSpace = spaceId ? spaces.find(s => s.id === spaceId) : null
      if (targetSpace && targetSpace.storageKind === 'local_markdown') {
        return ok(searchLocalSpace(targetSpace, q, limit))
      }
      const dbResults = store.search(q, { spaceId, limit })
      if (spaceId) return ok(dbResults)
      const combined = [...dbResults]
      for (const space of spaces) {
        if (space.storageKind !== 'local_markdown') continue
        for (const item of searchLocalSpace(space, q, limit)) {
          combined.push(item)
        }
      }
      combined.sort((a, b) => {
        if (a.matchField !== b.matchField) return a.matchField === 'title' ? -1 : 1
        return (b.updatedAt ?? 0) - (a.updatedAt ?? 0)
      })
      return ok(combined.slice(0, limit))
    },

    saveAsset(bytes, mimeType, filename) {
      const result = store.saveAsset(bytes, mimeType)
      if (!result.ok) return result
      return ok({ ...result.value, filename: typeof filename === 'string' ? filename : '' })
    },

    saveFileAsset(bytes, mimeType, filename) {
      const result = store.saveFileAsset(bytes, mimeType)
      if (!result.ok) return result
      return ok({ ...result.value, filename: typeof filename === 'string' ? filename : '' })
    },

    readAsset(assetId) {
      return store.readAsset(assetId)
    },

    resolveAssetInfo(assetId) {
      return store.resolveAssetInfo(assetId)
    },

    exportPageMarkdown(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      let title
      let markdown
      if (isLocalMarkdownId(id)) {
        const parsed = parseLocalId(id)
        if (!parsed || parsed.entryKind !== 'file') return fail('bad-request', 'invalid local markdown file id')
        const space = store.getSpace(parsed.spaceId)
        if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'space not found')
        const res = readLocalEntry(space, 'file', parsed.relPath)
        if (!res.ok) return res
        title = res.value.page.title
        markdown = res.value.page.rawMarkdown ?? ''
      } else {
        const page = store.getPageRaw(id)
        if (!page) return fail('not-found', 'page not found')
        title = page.title
        markdown = docToMarkdown(page.contentJson, page.title)
      }
      if (input && typeof input === 'object' && typeof input.outputPath === 'string' && input.outputPath.trim()) {
        const checked = validateOutputFilePath(input.outputPath, { rejectSystem: true })
        if (!checked.ok) return checked
        try {
          mkdirSync(path.dirname(checked.value), { recursive: true })
          writeFileSync(checked.value, markdown, 'utf8')
        } catch (error) {
          return fail('export-failed', error instanceof Error ? error.message : String(error))
        }
        return ok({ id, title, markdown, outputPath: checked.value })
      }
      return ok({ id, title, markdown })
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Local Markdown Folder Space Helpers
    // ─────────────────────────────────────────────────────────────────────────

    createLocalFolder(input = {}) {
      const spaceId = typeof input.spaceId === 'string' ? input.spaceId.trim() : ''
      if (!spaceId) return fail('bad-request', 'spaceId is required')
      const space = store.getSpace(spaceId)
      if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'local Markdown space not found')
      let parentRelPath = ''
      if (typeof input.parentId === 'string' && input.parentId.trim()) {
        const parsedParent = parseLocalId(input.parentId.trim())
        if (!parsedParent || parsedParent.spaceId !== spaceId) {
          return fail('bad-request', 'invalid parent folder id')
        }
        parentRelPath = parsedParent.entryKind === 'folder'
          ? parsedParent.relPath
          : (path.posix.dirname(parsedParent.relPath) === '.' ? '' : path.posix.dirname(parsedParent.relPath))
      }
      return createLocalFolder(space, { parentRelPath, name: input.name })
    },

    statLocalPage(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id || !isLocalMarkdownId(id)) return fail('bad-request', 'valid local page id is required')
      const parsed = parseLocalId(id)
      if (!parsed || parsed.entryKind !== 'file') return fail('bad-request', 'id must refer to a local Markdown file')
      const space = store.getSpace(parsed.spaceId)
      if (!space || space.storageKind !== 'local_markdown') return ok({ exists: false })
      return statLocalFile(space, parsed.relPath)
    },

    rescanLocalSpace(input = {}) {
      const spaceId = typeof input.spaceId === 'string' ? input.spaceId.trim() : ''
      if (!spaceId) return fail('bad-request', 'spaceId is required')
      const space = store.getSpace(spaceId)
      if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'local Markdown space not found')
      try {
        invalidateLocalSpaceCache(spaceId)
        const scanned = scanLocalSpace(space)
        return ok({ space: { ...space, localRootMissing: false }, pages: scanned.pages })
      } catch {
        return ok({ space: { ...space, localRootMissing: true }, pages: [] })
      }
    },

    saveLocalAsset({ spaceId, pageId, bytes, mimeType, filename }) {
      const cleanSpaceId = typeof spaceId === 'string' ? spaceId.trim() : ''
      if (!cleanSpaceId) return fail('bad-request', 'spaceId is required')
      const space = store.getSpace(cleanSpaceId)
      if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'local Markdown space not found')
      let pageRelPath = ''
      if (typeof pageId === 'string' && pageId.trim() && isLocalMarkdownId(pageId.trim())) {
        const parsed = parseLocalId(pageId.trim())
        if (parsed && parsed.spaceId === cleanSpaceId) pageRelPath = parsed.relPath
      }
      return saveLocalAsset(space, pageRelPath, bytes, mimeType, filename)
    },

    readLocalAsset({ spaceId, path: assetRelPath }) {
      const cleanSpaceId = typeof spaceId === 'string' ? spaceId.trim() : ''
      if (!cleanSpaceId) return fail('bad-request', 'spaceId is required')
      const space = store.getSpace(cleanSpaceId)
      if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'local Markdown space not found')
      return readLocalAsset(space, assetRelPath)
    },

    resolveLocalAssetInfo({ spaceId, path: assetRelPath }) {
      const cleanSpaceId = typeof spaceId === 'string' ? spaceId.trim() : ''
      if (!cleanSpaceId) return fail('bad-request', 'spaceId is required')
      const space = store.getSpace(cleanSpaceId)
      if (!space || space.storageKind !== 'local_markdown') return fail('not-found', 'local Markdown space not found')
      return resolveLocalAssetInfo(space, assetRelPath)
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Phase 2: Database Operations
    // ─────────────────────────────────────────────────────────────────────────

    listDatabases(input = {}) {
      const spaceId = typeof input.spaceId === 'string' && input.spaceId.trim() ? input.spaceId.trim() : undefined
      return ok({ databases: store.listDatabases({ spaceId }) })
    },

    createDatabase(input = {}) {
      const spaceId = typeof input.spaceId === 'string' ? input.spaceId.trim() : ''
      if (!spaceId) return fail('bad-request', 'spaceId is required')
      if (!store.getSpace(spaceId)) return fail('not-found', 'space not found')

      const parentId = typeof input.parentId === 'string' && input.parentId.trim() ? input.parentId.trim() : null
      if (parentId) {
        const parent = store.getPageMeta(parentId)
        if (!parent || parent.isTrashed) return fail('bad-request', 'parent page not found or trashed')
        if (parent.spaceId !== spaceId) return fail('bad-request', 'parent page belongs to a different space')
      }

      const template = input.template === 'tasks' || input.template === 'notes' || input.template === 'blank'
        ? input.template
        : 'blank'

      return store.createDatabase({
        spaceId,
        parentId,
        title: input.title,
        icon: input.icon,
        isInline: Boolean(input.isInline),
        template,
        description: input.description,
      })
    },

    getDatabase(input = {}) {
      const databaseId = typeof input.databaseId === 'string' ? input.databaseId.trim() : ''
      if (!databaseId) return fail('bad-request', 'databaseId is required')
      const viewId = typeof input.viewId === 'string' && input.viewId.trim() ? input.viewId.trim() : undefined
      const overrideConfig = input.overrideConfig && typeof input.overrideConfig === 'object' && !Array.isArray(input.overrideConfig)
        ? input.overrideConfig
        : undefined
      const search = typeof input.search === 'string' ? input.search : ''
      const offset = input.offset !== undefined ? Number(input.offset) : 0
      const limit = input.limit !== undefined ? Number(input.limit) : 200

      return store.queryDatabase({ databaseId, viewId, overrideConfig, search, offset, limit })
    },

    updateDatabase(input = {}) {
      const databaseId = typeof input.databaseId === 'string' ? input.databaseId.trim() : ''
      if (!databaseId) return fail('bad-request', 'databaseId is required')
      const res = store.updateDatabase(databaseId, {
        title: input.title,
        icon: input.icon,
        description: input.description,
        properties: input.properties,
      })
      return res
    },

    deleteDatabase(input = {}) {
      const databaseId = typeof input.databaseId === 'string' ? input.databaseId.trim() : ''
      if (!databaseId) return fail('bad-request', 'databaseId is required')
      const deleted = store.deleteDatabase(databaseId)
      if (!deleted) return fail('not-found', 'database not found')
      return ok({ deleted: true })
    },

    createDatabaseView(input = {}) {
      const databaseId = typeof input.databaseId === 'string' ? input.databaseId.trim() : ''
      if (!databaseId) return fail('bad-request', 'databaseId is required')
      const type = typeof input.type === 'string' ? input.type : 'table'
      return store.createDatabaseView({
        databaseId,
        name: input.name,
        type,
        isLinked: Boolean(input.isLinked),
        config: input.config,
      })
    },

    updateDatabaseView(input = {}) {
      const viewId = typeof input.viewId === 'string' ? input.viewId.trim() : ''
      if (!viewId) return fail('bad-request', 'viewId is required')
      return store.updateDatabaseView(viewId, {
        name: input.name,
        type: input.type,
        sortOrder: input.sortOrder,
        config: input.config,
      })
    },

    deleteDatabaseView(input = {}) {
      const viewId = typeof input.viewId === 'string' ? input.viewId.trim() : ''
      if (!viewId) return fail('bad-request', 'viewId is required')
      return store.deleteDatabaseView(viewId)
    },

    createDatabaseRow(input = {}) {
      const databaseId = typeof input.databaseId === 'string' ? input.databaseId.trim() : ''
      if (!databaseId) return fail('bad-request', 'databaseId is required')
      return store.createDatabaseRow({
        databaseId,
        title: input.title,
        icon: input.icon,
        cover: input.cover,
        contentJson: input.contentJson,
        properties: input.properties && typeof input.properties === 'object' && !Array.isArray(input.properties)
          ? input.properties
          : {},
        sortOrder: input.sortOrder,
      })
    },

    updateDatabaseRowProps(input = {}) {
      const pageId = typeof input.pageId === 'string' ? input.pageId.trim() : ''
      if (!pageId) return fail('bad-request', 'pageId is required')
      if (!input.properties || typeof input.properties !== 'object' || Array.isArray(input.properties)) {
        return fail('bad-request', 'properties object is required')
      }
      return store.updateDatabaseRowProps({ pageId, properties: input.properties })
    },

    reorderDatabaseRow(input = {}) {
      const databaseId = typeof input.databaseId === 'string' ? input.databaseId.trim() : ''
      const pageId = typeof input.pageId === 'string' ? input.pageId.trim() : ''
      if (!databaseId || !pageId) return fail('bad-request', 'databaseId and pageId are required')
      return store.reorderDatabaseRow({
        databaseId,
        pageId,
        beforePageId: typeof input.beforePageId === 'string' ? input.beforePageId.trim() : null,
        afterPageId: typeof input.afterPageId === 'string' ? input.afterPageId.trim() : null,
        groupPropertyId: typeof input.groupPropertyId === 'string' ? input.groupPropertyId.trim() : null,
        groupValue: input.groupValue,
      })
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Phase 3: Data Portability
    // ─────────────────────────────────────────────────────────────────────────

    exportToFolder(input = {}) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        return fail('bad-request', 'input must be an object')
      }
      return exportToFolder(store, input)
    },

    exportZipBuffer(input = {}) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        return fail('bad-request', 'input must be an object')
      }
      return exportToZipBuffer(store, input)
    },

    syncMirror(input = {}) {
      return syncMirror(store, input)
    },

    importMarkdownFolder(input = {}) {
      const spaceId = typeof input.spaceId === 'string' ? input.spaceId.trim() : ''
      if (!spaceId) return fail('bad-request', 'spaceId is required')
      if (!store.getSpace(spaceId)) return fail('not-found', 'space not found')
      return importMarkdownFolder(store, { ...input, spaceId })
    },

    importMarkdownUpload(input = {}) {
      const spaceId = typeof input.spaceId === 'string' ? input.spaceId.trim() : ''
      if (!spaceId) return fail('bad-request', 'spaceId is required')
      if (!store.getSpace(spaceId)) return fail('not-found', 'space not found')
      return importMarkdownBuffer(store, { ...input, spaceId })
    },

    createBackup(input = {}) {
      return createBackup(store, input)
    },

    createBackupArchiveBuffer() {
      return createBackupArchiveBuffer(store)
    },

    listBackups(input = {}) {
      return listBackups(input.targetDir)
    },

    inspectBackup(input = {}) {
      return validateBackupIntegrity(input.backupDir)
    },

    inspectBackupArchive(input = {}) {
      return inspectBackupArchiveBuffer(input.buffer, input.filename)
    },

    restoreBackup(input = {}) {
      return restoreBackup(store, { backupDir: input.backupDir })
    },

    restoreBackupArchive(input = {}) {
      return restoreBackupArchiveBuffer(store, input)
    },

    listDirectories(input = {}) {
      return listDirectories(input)
    },

    createDirectory(input = {}) {
      return createDirectory(input)
    },

    showNativeDialog(input = {}, signal) {
      return showNativeDialog({ ...input, signal })
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Phase 4: DSH Native AI Integration
    // ─────────────────────────────────────────────────────────────────────────

    async getAiStatus(signal) {
      if (!aiRuntime || typeof aiRuntime.getStatus !== 'function') {
        return ok({ available: false, defaultModel: null, models: [], reason: 'llm-unavailable' })
      }
      try {
        const status = await aiRuntime.getStatus(signal)
        return ok(status)
      } catch (err) {
        return fail(err?.code || 'ai-failed', err instanceof Error ? err.message : String(err))
      }
    },

    async streamAi(input = {}, signal) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        return fail('bad-request', 'input must be an object')
      }
      if (!aiRuntime || typeof aiRuntime.streamText !== 'function') {
        return fail('dsh-unavailable', 'DSH AI runtime is not available')
      }

      const rawAction = typeof input.action === 'string' && Object.hasOwn(AI_ACTION_PROMPTS, input.action)
        ? input.action
        : 'custom'
      const userPrompt = typeof input.prompt === 'string' ? input.prompt.trim() : ''
      const selection = typeof input.selection === 'string' ? input.selection.trim() : ''
      const pageContext = typeof input.pageContext === 'string' ? input.pageContext.trim() : ''
      const targetLanguage = typeof input.targetLanguage === 'string' ? input.targetLanguage.trim() : ''

      if (!userPrompt && rawAction === 'custom') {
        return fail('bad-request', 'prompt is required')
      }
      if (!userPrompt && !selection && !pageContext) {
        return fail('bad-request', 'provide prompt, selection, or pageContext')
      }

      try {
        await aiRuntime.resolveRoute(input.model, signal)
      } catch (err) {
        return fail(err?.code || 'dsh-unavailable', err instanceof Error ? err.message : String(err))
      }

      const systemLines = [
        'You are a concise, helpful writing assistant embedded inside a Notion-style editor (My Notion).',
        AI_ACTION_PROMPTS[rawAction],
      ]
      if (targetLanguage && rawAction === 'translate') {
        systemLines.push(`Target language: ${targetLanguage}.`)
      }
      systemLines.push('Output ONLY the requested content in clean Markdown without conversational preamble or wrapping quotes.')

      const parts = []
      if (userPrompt) parts.push(`Instruction:\n${userPrompt}`)
      if (selection) parts.push(`Selected text:\n${selection.slice(0, 12000)}`)
      if (pageContext) parts.push(`Page context:\n${pageContext.slice(0, 12000)}`)

      const stream = aiRuntime.streamText({
        system: systemLines.join('\n'),
        prompt: parts.join('\n\n'),
        model: input.model,
        maxTokens: input.maxTokens ?? 2048,
        temperature: input.temperature,
        signal,
      })

      return ok({ stream })
    },

    async runAiAutofill(input = {}, signal) {
      return runDatabaseAutofill({
        store,
        aiRuntime,
        databaseId: input.databaseId,
        propertyId: input.propertyId,
        pageIds: input.pageIds,
        onlyEmpty: input.onlyEmpty,
        overwrite: input.overwrite,
        maxRows: input.maxRows,
        model: input.model,
        signal,
      })
    },
  }
}
