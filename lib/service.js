/**
 * Framework-agnostic Notion workspace service ("One operation, two callers").
 *
 * HTTP routes delegate directly to these methods now, and future Agent Tools
 * can reuse the exact same API without duplicating validation or cycle checks.
 *
 * @module dsh-my-notion/lib/service
 */

import { docToMarkdown } from './content.js'
import { createBackup } from './backup.js'
import { exportToFolder, syncMirror } from './export-mirror.js'
import { createDirectory, listDirectories } from './fs-browse.js'
import { importMarkdownBuffer, importMarkdownFolder } from './import-markdown.js'

const ok = value => ({ ok: true, value })
const fail = (code, message) => ({ ok: false, error: { code, message } })

/**
 * Build a service wrapping a `createNotionStore` instance.
 *
 * @param {object} deps
 * @param {ReturnType<import('./store.js').createNotionStore>} deps.store
 * @param {() => { id?: string | null, path: string, name: string }[]} [deps.readWorkspaces]
 * @param {() => { version: string, hash: string }} [deps.getChunkInfo]
 */
export function createNotionService({
  store,
  readWorkspaces = () => [],
  getChunkInfo = () => ({ version: '0.1.0', hash: 'dev' }),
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
      const spaces = store.listSpaces()
      const pages = store.listPagesMeta({ includeTrashed: false })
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
      const space = store.createSpace({
        name,
        icon: typeof input.icon === 'string' ? input.icon : '📁',
        boundWorkspacePath: input.boundWorkspacePath ?? null,
        sortOrder: input.sortOrder,
      })
      return ok(space)
    },

    updateSpace(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'space id is required')
      const updated = store.updateSpace(id, {
        name: input.name,
        icon: input.icon,
        boundWorkspacePath: input.boundWorkspacePath,
        sortOrder: input.sortOrder,
      })
      if (!updated) return fail('not-found', 'space not found')
      return ok(updated)
    },

    deleteSpace(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'space id is required')
      const deleted = store.deleteSpace(id)
      if (!deleted) return fail('not-found', 'space not found')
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
      if (!store.getSpace(spaceId)) return fail('not-found', 'space not found')

      let parentId = typeof input.parentId === 'string' && input.parentId.trim() ? input.parentId.trim() : null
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
      const existing = store.getPageMeta(id)
      if (!existing) return fail('not-found', 'page not found')

      const updated = store.savePage(id, {
        title: input.title,
        icon: input.icon,
        cover: input.cover,
        isFavorite: input.isFavorite,
        isFullWidth: input.isFullWidth,
        contentJson: input.contentJson,
      })
      return ok({
        page: updated,
        backlinks: store.getBacklinks(id),
      })
    },

    movePage(input = {}) {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      if (!id) return fail('bad-request', 'page id is required')
      const existing = store.getPageMeta(id)
      if (!existing) return fail('not-found', 'page not found')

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
      const res = store.trashPage(id)
      if (!res) return fail('not-found', 'page not found')
      return ok(res)
    },

    restorePage(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      const res = store.restorePage(id)
      if (!res) return fail('not-found', 'page not found')
      return ok(res)
    },

    purgePage(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      const okDelete = store.purgePage(id)
      if (!okDelete) return fail('not-found', 'page not found')
      return ok({ id, purged: true })
    },

    listTrash() {
      return ok(store.listTrash())
    },

    emptyTrash() {
      return ok(store.emptyTrash())
    },

    search(query, opts = {}) {
      const q = typeof query === 'string' ? query : ''
      const spaceId = typeof opts.spaceId === 'string' && opts.spaceId.trim() ? opts.spaceId.trim() : undefined
      const limit = opts.limit
      return ok(store.search(q, { spaceId, limit }))
    },

    saveAsset(bytes, mimeType, filename) {
      const result = store.saveAsset(bytes, mimeType)
      if (!result.ok) return result
      return ok({ ...result.value, filename: typeof filename === 'string' ? filename : '' })
    },

    readAsset(assetId) {
      return store.readAsset(assetId)
    },

    exportPageMarkdown(input = {}) {
      const id = typeof input === 'string' ? input : (typeof input.id === 'string' ? input.id.trim() : '')
      if (!id) return fail('bad-request', 'page id is required')
      const page = store.getPageRaw(id)
      if (!page) return fail('not-found', 'page not found')
      const markdown = docToMarkdown(page.contentJson, page.title)
      return ok({ id: page.id, title: page.title, markdown })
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

      let parentId = typeof input.parentId === 'string' && input.parentId.trim() ? input.parentId.trim() : null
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

    listDirectories(input = {}) {
      return listDirectories(input)
    },

    createDirectory(input = {}) {
      return createDirectory(input)
    },
  }
}
