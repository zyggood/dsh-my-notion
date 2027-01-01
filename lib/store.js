/**
 * SQLite (`node:sqlite`) storage layer + SHA-256 deduplicated asset store.
 *
 * Thin facade composing domain modules under `./store/*`:
 * - `store/schema.js`: DDL, migrations, seed, row mappers & helpers
 * - `store/spaces.js`: space CRUD & workspace binding
 * - `store/pages.js`: page CRUD, tree/backlinks/trash & FTS5+CJK search
 * - `store/assets.js`: SHA-256 deduplicated asset store
 * - `store/databases.js`: multi-view databases, views, rows, formula & rollup
 *
 * @module dsh-my-notion/lib/store
 */

import { existsSync } from 'node:fs'

import {
  ALLOWED_ASSET_MIMES,
  ALLOWED_FILE_MIMES,
  ALL_ALLOWED_MIMES,
  ALL_EXT_TO_MIME,
  ASSET_ID_RE,
  EXT_TO_MIME,
  INLINE_ASSET_EXTS,
  MAX_ASSET_BYTES,
  MAX_FILE_BYTES,
  createAssetsStore,
  normalizeMime,
} from './store/assets.js'
import { createDatabasesStore } from './store/databases.js'
import { createPagesStore } from './store/pages.js'
import { createRevisionsStore } from './store/revisions.js'
import { initStoreDatabase } from './store/schema.js'
import { createSpacesStore } from './store/spaces.js'
import { createTemplatesStore } from './store/templates.js'

export {
  ALLOWED_ASSET_MIMES,
  ALLOWED_FILE_MIMES,
  ALL_ALLOWED_MIMES,
  ALL_EXT_TO_MIME,
  ASSET_ID_RE,
  EXT_TO_MIME,
  INLINE_ASSET_EXTS,
  MAX_ASSET_BYTES,
  MAX_FILE_BYTES,
  normalizeMime,
}

/**
 * Open (or create) the local-first SQLite workspace store in `dataDir`.
 * @param {string} dataDir
 */
export function createNotionStore(dataDir) {
  const ctx = initStoreDatabase(dataDir)
  const { resolvedDataDir, assetsDir, localTrashDir, dbPath, db } = ctx

  return {
    dataDir: resolvedDataDir,
    assetsDir,
    localTrashDir,
    dbPath,

    /** Return journal mode (useful for health checks & tests). */
    getJournalMode() {
      const row = db.prepare('PRAGMA journal_mode;').get()
      return String(row?.journal_mode ?? '')
    },

    ...createSpacesStore(ctx),
    ...createPagesStore(ctx),
    ...createRevisionsStore(ctx),
    ...createTemplatesStore(ctx),
    ...createAssetsStore(ctx),
    ...createDatabasesStore(ctx),

    /**
     * Write a consistent snapshot of the live SQLite connection via `VACUUM INTO`.
     * @param {string} destinationDbPath
     * @returns {boolean}
     */
    backupTo(destinationDbPath) {
      db.prepare('VACUUM INTO ?').run(destinationDbPath)
      return existsSync(destinationDbPath)
    },

    reopen() {
      ctx.reopen()
    },

    close() {
      ctx.closeRaw()
    },
  }
}
