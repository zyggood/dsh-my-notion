import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import { createBackup, listBackups, restoreBackup, validateBackupIntegrity } from '../lib/backup.js'
import { createNotionStore } from '../lib/store.js'

test('backup restore: list, verify valid/tampered, restore and reopen live store', () => {
  const dataDir = mkdtempSync(path.join(os.tmpdir(), 'mn-bk-data-'))
  const backupRoot = mkdtempSync(path.join(os.tmpdir(), 'mn-bk-root-'))
  const store = createNotionStore(dataDir)
  try {
    const space = store.listSpaces()[0]
    const page = store.createPage({
      spaceId: space.id,
      title: 'Before Backup',
      contentJson: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'original body' }] }] },
    })

    const created = createBackup(store, { targetDir: backupRoot })
    assert.equal(created.ok, true)
    const { backupDir } = created.value

    const listed = listBackups(backupRoot)
    assert.equal(listed.ok, true)
    assert.equal(listed.value.backups.length, 1)
    assert.equal(listed.value.backups[0].valid, true)

    const validCheck = validateBackupIntegrity(backupDir)
    assert.equal(validCheck.ok, true)
    assert.equal(validCheck.value.valid, true)

    // Mutate live database after backup.
    store.savePage(page.id, { title: 'After Backup Mutated' })
    assert.equal(store.getPageRaw(page.id).title, 'After Backup Mutated')

    // Restore snapshot; verify data rolled back, safety backup exists, store stays usable.
    const restored = restoreBackup(store, { backupDir })
    assert.equal(restored.ok, true)
    assert.ok(restored.value.safetyBackupDir && existsSync(restored.value.safetyBackupDir))
    assert.equal(store.getPageRaw(page.id).title, 'Before Backup')

    // Verify reopened store can still write new pages cleanly.
    const afterRestorePage = store.createPage({ spaceId: space.id, title: 'Post Restore Write' })
    assert.equal(store.getPageRaw(afterRestorePage.id).title, 'Post Restore Write')

    // Tampered snapshot must fail integrity check and refuse restore.
    const tampered = createBackup(store, { targetDir: backupRoot })
    assert.equal(tampered.ok, true)
    writeFileSync(path.join(tampered.value.backupDir, 'workspace.sqlite'), 'corrupted-bytes')
    const badCheck = validateBackupIntegrity(tampered.value.backupDir)
    assert.equal(badCheck.ok, false)
    const badRestore = restoreBackup(store, { backupDir: tampered.value.backupDir })
    assert.equal(badRestore.ok, false)
  } finally {
    store.close()
    rmSync(dataDir, { recursive: true, force: true })
    rmSync(backupRoot, { recursive: true, force: true })
  }
})
