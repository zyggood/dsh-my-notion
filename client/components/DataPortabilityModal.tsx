/**
 * Standalone data portability modal: Markdown export (ZIP / subfolder),
 * Markdown import (drag-and-drop or local path), and SQLite backup creation.
 */
import type React from 'react'
import { useEffect, useRef, useState } from 'react'

import { notionApi, type BackupArchiveInspectResult, type BackupListItem } from '../api'
import { pickNativeFolder, sanitizeSuggestedFilename, saveFileWithNativeDialog } from '../lib/native-save'
import { collectDroppedImport, collectFilesFromInput, type DroppedImport } from '../lib/store-zip'
import type { SpaceItem, TFn } from '../types'
import { FolderPickerDialog } from './FolderPickerDialog'

type PortabilityTab = 'export' | 'import' | 'backup'
type ExportScope = 'page' | 'space' | 'all'
type ExportFormat = 'zip' | 'folder'

const STORAGE_DIR_PREFIX = 'dsh-my-notion.portability.dir.'
const STORAGE_EXPORT_FORMAT = 'dsh-my-notion.portability.exportFormat'

function readSavedExportFormat(): ExportFormat {
  try {
    if (typeof localStorage === 'undefined') return 'zip'
    return localStorage.getItem(STORAGE_EXPORT_FORMAT) === 'folder' ? 'folder' : 'zip'
  } catch {
    return 'zip'
  }
}

function writeSavedExportFormat(format: ExportFormat): void {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(STORAGE_EXPORT_FORMAT, format)
  } catch {
    // Ignore storage quota/access errors.
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function readSavedDir(tab: PortabilityTab): string {
  try {
    return typeof localStorage !== 'undefined' ? (localStorage.getItem(`${STORAGE_DIR_PREFIX}${tab}`) ?? '') : ''
  } catch {
    return ''
  }
}

function writeSavedDir(tab: PortabilityTab, dir: string): void {
  try {
    if (typeof localStorage === 'undefined') return
    if (dir) localStorage.setItem(`${STORAGE_DIR_PREFIX}${tab}`, dir)
    else localStorage.removeItem(`${STORAGE_DIR_PREFIX}${tab}`)
  } catch {
    // Ignore storage quota/access errors.
  }
}

interface PortabilityExportOpts {
  scope: ExportScope
  pageId?: string | null
  spaceId?: string | null
  targetDir?: string
  outputPath?: string
  includeAssets: boolean
  format: 'folder' | 'zip'
}

interface PortabilityImportOpts {
  spaceId: string
  sourcePath: string
}

interface PortabilityBackupOpts {
  targetDir?: string
  outputPath?: string
}

interface PortabilityResultValue {
  pagesExported?: number
  databasesExported?: number
  assetsCopied?: number
  filesWritten?: number
  format?: string
  bundleBytes?: number
  outputPath?: string
  targetDir?: string
  importedPages?: number
  importedDatabases?: number
  assetsImported?: number
  skipped?: number
  backupDir?: string
  manifest?: {
    pageCount?: number
    assetCount?: number
  }
}

type PortabilityResponse =
  | { ok: true; value?: PortabilityResultValue }
  | { ok: false; error?: unknown }

interface DataPortabilityModalProps {
  spaces: SpaceItem[]
  activeSpaceId: string | null
  activePageId: string | null
  activePageTitle?: string | null
  t: TFn
  onClose: () => void
  onExport: (opts: PortabilityExportOpts) => Promise<PortabilityResponse>
  onImportMarkdown: (opts: PortabilityImportOpts) => Promise<PortabilityResponse>
  onImportUpload: (opts: {
    spaceId: string
    parentId?: string | null
    filename: string
    kind: 'zip' | 'file' | 'folder'
    bytes: Uint8Array
  }) => Promise<PortabilityResponse>
  onCreateBackup: (opts: PortabilityBackupOpts) => Promise<PortabilityResponse>
  onRestored?: () => void
}

interface ResultView {
  ok: boolean
  title: string
  lines: string[]
}

const TAB_ORDER: PortabilityTab[] = ['export', 'import', 'backup']

function errorMessage(error: unknown): string {
  if (typeof error === 'string') return error
  if (error && typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message
    if (typeof message === 'string' && message) return message
  }
  if (error === null || error === undefined) return 'Unknown error'
  try {
    return JSON.stringify(error)
  } catch {
    return String(error)
  }
}

export function DataPortabilityModal(props: DataPortabilityModalProps): JSX.Element {
  const {
    spaces,
    activeSpaceId,
    activePageId,
    activePageTitle,
    t,
    onClose,
    onExport,
    onImportMarkdown,
    onImportUpload,
    onCreateBackup,
    onRestored,
  } = props

  const text = (key: string, fallback: string): string => {
    try {
      const translated = t(key)
      return translated && translated !== key ? translated : fallback
    } catch {
      return fallback
    }
  }

  const [tab, setTab] = useState<PortabilityTab>('export')
  const [scope, setScope] = useState<ExportScope>(activePageId ? 'page' : activeSpaceId ? 'space' : 'all')
  const [exportFormat, setExportFormat] = useState<ExportFormat>(() => readSavedExportFormat())
  const [importSpaceId, setImportSpaceId] = useState(activeSpaceId ?? spaces[0]?.id ?? '')
  const [pickerOpen, setPickerOpen] = useState(false)
  const pickerClosedAtRef = useRef(0)
  const pendingFolderActionRef = useRef<'export-folder' | 'import-folder' | 'scan-backups' | null>(null)
  const autoImportOnFilePickRef = useRef(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const backupFileInputRef = useRef<HTMLInputElement | null>(null)
  const dragDepthRef = useRef(0)
  const [droppedItem, setDroppedItem] = useState<DroppedImport | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dropParsing, setDropParsing] = useState(false)
  const [dropError, setDropError] = useState<string | null>(null)
  const [includeAssets, setIncludeAssets] = useState(true)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<ResultView | null>(null)
  const [snapshots, setSnapshots] = useState<BackupListItem[]>([])
  const [snapshotsLoading, setSnapshotsLoading] = useState(false)
  const [snapshotMsg, setSnapshotMsg] = useState<string | null>(null)
  const [confirmRestoreDir, setConfirmRestoreDir] = useState<string | null>(null)
  const [stagedBackupFile, setStagedBackupFile] = useState<File | null>(null)
  const [stagedBackupInfo, setStagedBackupInfo] = useState<BackupArchiveInspectResult | null>(null)
  const [stagedBackupChecking, setStagedBackupChecking] = useState(false)
  const [stagedBackupError, setStagedBackupError] = useState<string | null>(null)

  const loadSnapshots = async (dir: string) => {
    const clean = dir.trim()
    if (!clean) {
      setSnapshots([])
      return
    }
    setSnapshotsLoading(true)
    setSnapshotMsg(null)
    try {
      const res = await notionApi.listBackups(clean)
      if (res.ok) {
        setSnapshots(res.value.backups)
      } else {
        setSnapshots([])
        setSnapshotMsg(res.error.message)
      }
    } catch (err) {
      setSnapshots([])
      setSnapshotMsg(err instanceof Error ? err.message : String(err))
    } finally {
      setSnapshotsLoading(false)
    }
  }

  const handleInspectSnapshot = async (backupDir: string) => {
    setBusy(true)
    setSnapshotMsg(null)
    try {
      const res = await notionApi.inspectBackup(backupDir)
      if (res.ok) {
        setSnapshotMsg(`${text('port.integrityOk', 'Integrity check passed')} (${res.value.assetsChecked} assets)`)
      } else {
        setSnapshotMsg(`${text('port.integrityFailed', 'Integrity check failed')}: ${res.error.message}`)
      }
    } finally {
      setBusy(false)
    }
  }

  const handleRestoreSnapshot = async (backupDir: string) => {
    setBusy(true)
    setConfirmRestoreDir(null)
    setSnapshotMsg(null)
    try {
      const res = await notionApi.restoreBackup(backupDir)
      if (res.ok) {
        setResult({
          ok: true,
          title: text('port.restoreSuccess', 'Backup restored'),
          lines: [
            res.value.restoredFrom,
            ...(res.value.safetyBackupDir ? [`${text('port.safetyBackup', 'Safety backup')}: ${res.value.safetyBackupDir}`] : []),
          ],
        })
        onRestored?.()
      } else {
        setResult({
          ok: false,
          title: text('port.restoreFailed', 'Restore failed'),
          lines: [res.error.message],
        })
      }
    } finally {
      setBusy(false)
    }
  }

  const handleSelectBackupFile = async (file: File) => {
    setStagedBackupFile(file)
    setStagedBackupInfo(null)
    setStagedBackupError(null)
    setStagedBackupChecking(true)
    setSnapshotMsg(null)
    setResult(null)
    try {
      const res = await notionApi.inspectBackupUpload(file)
      if (res.ok) {
        setStagedBackupInfo(res.value)
      } else {
        setStagedBackupError(res.error.message)
      }
    } catch (err) {
      setStagedBackupError(err instanceof Error ? err.message : String(err))
    } finally {
      setStagedBackupChecking(false)
    }
  }

  const handleConfirmRestoreUpload = async () => {
    if (!stagedBackupFile || !stagedBackupInfo?.valid || busy) return
    setBusy(true)
    setSnapshotMsg(null)
    try {
      const res = await notionApi.restoreBackupUpload(stagedBackupFile)
      if (res.ok) {
        setResult({
          ok: true,
          title: text('port.restoreSuccess', 'Backup restored'),
          lines: [
            res.value.restoredFrom,
            ...(res.value.safetyBackupDir ? [`${text('port.safetyBackup', 'Safety backup')}: ${res.value.safetyBackupDir}`] : []),
          ],
        })
        setStagedBackupFile(null)
        setStagedBackupInfo(null)
        setStagedBackupError(null)
        onRestored?.()
      } else {
        setResult({
          ok: false,
          title: text('port.restoreFailed', 'Restore failed'),
          lines: [res.error.message],
        })
      }
    } finally {
      setBusy(false)
    }
  }

  const handleBrowseLegacyBackupFolder = async () => {
    if (busy || snapshotsLoading) return
    setSnapshotMsg(null)
    const picked = await pickNativeFolder({
      title: text('port.dialogChooseBackupFolder', '选择历史备份文件夹'),
      initialDir: readSavedDir('backup') || undefined,
    })
    if (picked.status === 'selected') {
      writeSavedDir('backup', picked.path)
      void loadSnapshots(picked.path)
    } else if (picked.status === 'unavailable') {
      pendingFolderActionRef.current = 'scan-backups'
      setPickerOpen(true)
    } else if (picked.status === 'error') {
      setSnapshotMsg(picked.message)
    }
  }

  useEffect(() => {
    if (!importSpaceId && spaces.length > 0) {
      setImportSpaceId(activeSpaceId ?? spaces[0]?.id ?? '')
    }
  }, [activeSpaceId, importSpaceId, spaces])

  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy && !pickerOpen) {
        event.preventDefault()
        onCloseRef.current()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [busy, pickerOpen])

  const selectTab = (nextTab: PortabilityTab) => {
    if (busy) return
    setTab(nextTab)
    setResult(null)
    setDropError(null)
    dragDepthRef.current = 0
    setIsDragging(false)
  }

  const scopeReady = scope === 'all'
    || (scope === 'page' && Boolean(activePageId))
    || (scope === 'space' && Boolean(activeSpaceId))

  const actionDisabled = busy
    || dropParsing
    || stagedBackupChecking
    || (tab === 'import' ? !importSpaceId : false)
    || (tab === 'export' ? !scopeReady : false)

  const describeSuccess = (activeTab: PortabilityTab, value?: PortabilityResultValue): ResultView => {
    const lines: string[] = []
    const summary = activeTab === 'export'
      ? text('port.exportSuccess', 'Export complete')
      : activeTab === 'import'
        ? text('port.importSuccess', 'Markdown imported')
        : text('port.backupSuccess', 'Backup created')

    if (activeTab === 'export' && value) {
      lines.push(text('port.pagesExported', 'Pages') + `: ${Number(value.pagesExported ?? 0)}`)
      lines.push(text('port.databasesExported', 'Databases') + `: ${Number(value.databasesExported ?? 0)}`)
      lines.push(text('port.assetsCopied', 'Assets') + `: ${Number(value.assetsCopied ?? 0)}`)
      lines.push(text('port.filesWritten', 'Files written') + `: ${Number(value.filesWritten ?? 0)}`)
      if (value.format === 'zip' && typeof value.bundleBytes === 'number') {
        lines.push(text('port.bundleSize', 'Archive size') + `: ${formatBytes(value.bundleBytes)}`)
      }
      if (value.outputPath) lines.push(String(value.outputPath))
      else if (value.targetDir) lines.push(String(value.targetDir))
    } else if (activeTab === 'import' && value) {
      lines.push(text('port.pagesImported', 'Imported pages') + `: ${Number(value.importedPages ?? 0)}`)
      if (Number(value.importedDatabases ?? 0) > 0) {
        lines.push(text('port.databasesImported', 'Databases imported') + `: ${Number(value.importedDatabases ?? 0)}`)
      }
      lines.push(text('port.assetsImported', 'Imported assets') + `: ${Number(value.assetsImported ?? 0)}`)
      if (value.skipped !== undefined) lines.push(text('port.skipped', 'Skipped') + `: ${Number(value.skipped ?? 0)}`)
    } else if (activeTab === 'backup' && value) {
      if (value.outputPath) lines.push(String(value.outputPath))
      else if (value.backupDir) lines.push(String(value.backupDir))
      if (typeof value.bundleBytes === 'number') {
        lines.push(text('port.bundleSize', 'Archive size') + `: ${formatBytes(value.bundleBytes)}`)
      }
      if (value.manifest) {
        lines.push(text('port.backupPages', 'Pages') + `: ${Number(value.manifest.pageCount ?? 0)}`)
        lines.push(text('port.backupAssets', 'Assets') + `: ${Number(value.manifest.assetCount ?? 0)}`)
      }
    }
    return { ok: true, title: summary, lines }
  }

  const buildExportSuggestedName = (): string => {
    if (scope === 'page') {
      return sanitizeSuggestedFilename(activePageTitle || 'page', 'zip')
    }
    if (scope === 'space') {
      const spaceName = spaces.find(s => s.id === activeSpaceId)?.name || 'space'
      return sanitizeSuggestedFilename(spaceName, 'zip')
    }
    return sanitizeSuggestedFilename(`my-notion-export-${new Date().toISOString().slice(0, 10)}`, 'zip')
  }

  const executeFolderExport = async (targetDir: string) => {
    setBusy(true)
    setResult(null)
    try {
      const response = await onExport({
        scope,
        ...(scope === 'page' ? { pageId: activePageId } : {}),
        ...(scope === 'space' ? { spaceId: activeSpaceId } : {}),
        targetDir: targetDir.trim(),
        includeAssets,
        format: 'folder',
      })
      if (!response || typeof response !== 'object') {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [text('port.emptyResponse', 'The host returned an empty response.')],
        })
      } else if (response.ok === false) {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [errorMessage(response.error)],
        })
      } else {
        setResult(describeSuccess('export', response.value))
      }
    } catch (error) {
      setResult({
        ok: false,
        title: text('port.failed', 'Operation failed'),
        lines: [errorMessage(error)],
      })
    } finally {
      setBusy(false)
    }
  }

  const executeUploadImport = async (item: DroppedImport) => {
    setBusy(true)
    setResult(null)
    try {
      const response = await onImportUpload({
        spaceId: importSpaceId,
        filename: item.filename,
        kind: item.kind,
        bytes: item.bytes,
      })
      if (!response || typeof response !== 'object') {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [text('port.emptyResponse', 'The host returned an empty response.')],
        })
      } else if (response.ok === false) {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [errorMessage(response.error)],
        })
      } else {
        setDroppedItem(null)
        setResult(describeSuccess('import', response.value))
      }
    } catch (error) {
      setResult({
        ok: false,
        title: text('port.failed', 'Operation failed'),
        lines: [errorMessage(error)],
      })
    } finally {
      setBusy(false)
    }
  }

  const executeFolderImport = async (sourcePath: string) => {
    setBusy(true)
    setResult(null)
    try {
      const response = await onImportMarkdown({
        spaceId: importSpaceId,
        sourcePath: sourcePath.trim(),
      })
      if (!response || typeof response !== 'object') {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [text('port.emptyResponse', 'The host returned an empty response.')],
        })
      } else if (response.ok === false) {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [errorMessage(response.error)],
        })
      } else {
        setDroppedItem(null)
        setResult(describeSuccess('import', response.value))
      }
    } catch (error) {
      setResult({
        ok: false,
        title: text('port.failed', 'Operation failed'),
        lines: [errorMessage(error)],
      })
    } finally {
      setBusy(false)
    }
  }

  const handleImportFromFolder = async () => {
    if (busy || dropParsing || !importSpaceId) return
    setResult(null)
    setDropError(null)
    const picked = await pickNativeFolder({
      title: text('port.dialogChooseImportFolder', '选择要导入的文件夹'),
      initialDir: readSavedDir('import') || undefined,
    })
    if (picked.status === 'cancelled') return
    if (picked.status === 'unavailable') {
      pendingFolderActionRef.current = 'import-folder'
      setPickerOpen(true)
      return
    }
    if (picked.status === 'error') {
      setResult({
        ok: false,
        title: text('port.failed', 'Operation failed'),
        lines: [picked.message],
      })
      return
    }
    writeSavedDir('import', picked.path)
    await executeFolderImport(picked.path)
  }

  const runAction = async () => {
    if (busy || dropParsing || stagedBackupChecking || Date.now() - pickerClosedAtRef.current < 300) return
    setResult(null)

    if (tab === 'export') {
      if (exportFormat === 'folder') {
        const picked = await pickNativeFolder({
          title: text('port.dialogChooseExportFolder', '选择导出文件夹'),
          initialDir: readSavedDir('export') || undefined,
        })
        if (picked.status === 'cancelled') return
        if (picked.status === 'unavailable') {
          pendingFolderActionRef.current = 'export-folder'
          setPickerOpen(true)
          return
        }
        if (picked.status === 'error') {
          setResult({
            ok: false,
            title: text('port.failed', 'Operation failed'),
            lines: [picked.message],
          })
          return
        }
        writeSavedDir('export', picked.path)
        await executeFolderExport(picked.path)
        return
      }

      setBusy(true)
      try {
        const suggestedName = buildExportSuggestedName()
        const saveRes = await saveFileWithNativeDialog<PortabilityResultValue>({
          id: 'dsh-my-notion-export',
          title: text('port.dialogSaveExport', '导出 Markdown 压缩包'),
          suggestedName,
          extension: 'zip',
          mimeType: 'application/zip',
          filterName: 'ZIP Archive',
          initialDir: readSavedDir('export') || undefined,
          onDirectoryPicked: (dir) => {
            writeSavedDir('export', dir)
          },
          saveToHostPath: async (outputPath) => {
            const response = await onExport({
              scope,
              ...(scope === 'page' ? { pageId: activePageId } : {}),
              ...(scope === 'space' ? { spaceId: activeSpaceId } : {}),
              outputPath,
              includeAssets,
              format: 'zip',
            })
            if (!response || typeof response !== 'object') {
              return { ok: false, error: { code: 'empty-response', message: text('port.emptyResponse', 'The host returned an empty response.') } }
            }
            if (response.ok === false) {
              return { ok: false, error: { code: 'export-failed', message: errorMessage(response.error) } }
            }
            return { ok: true, value: response.value ?? {} }
          },
          fetchBytes: async () => {
            const downloaded = await notionApi.exportZipDownload({
              scope,
              ...(scope === 'page' ? { pageId: activePageId } : {}),
              ...(scope === 'space' ? { spaceId: activeSpaceId } : {}),
              includeAssets,
            })
            if (!downloaded.ok) return downloaded
            return {
              ok: true,
              value: {
                bytes: downloaded.value.bytes,
                meta: {
                  format: 'zip',
                  pagesExported: downloaded.value.pagesExported,
                  databasesExported: downloaded.value.databasesExported,
                  assetsCopied: downloaded.value.assetsCopied,
                  filesWritten: downloaded.value.filesWritten,
                  bundleBytes: downloaded.value.bundleBytes,
                  outputPath: downloaded.value.filename,
                },
              },
            }
          },
        })
        if (!saveRes.ok) {
          setResult({
            ok: false,
            title: text('port.failed', 'Operation failed'),
            lines: [saveRes.error.message],
          })
        } else if (!saveRes.cancelled) {
          setResult(describeSuccess('export', {
            ...saveRes.meta,
            outputPath: saveRes.savedPath || saveRes.savedName,
          }))
        }
      } catch (error) {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [errorMessage(error)],
        })
      } finally {
        setBusy(false)
      }
      return
    }

    if (tab === 'backup') {
      setBusy(true)
      try {
        const stamp = new Date().toISOString().replace(/[:.]/g, '-')
        const suggestedName = sanitizeSuggestedFilename(`my-notion-backup-${stamp}`, 'zip')
        const saveRes = await saveFileWithNativeDialog<PortabilityResultValue>({
          id: 'dsh-my-notion-backup',
          title: text('port.dialogSaveBackup', '保存备份文件'),
          suggestedName,
          extension: 'zip',
          mimeType: 'application/zip',
          filterName: 'Backup Archive',
          initialDir: readSavedDir('backup') || undefined,
          onDirectoryPicked: (dir) => {
            writeSavedDir('backup', dir)
          },
          saveToHostPath: async (outputPath) => {
            const response = await onCreateBackup({ outputPath })
            if (!response || typeof response !== 'object') {
              return { ok: false, error: { code: 'empty-response', message: text('port.emptyResponse', 'The host returned an empty response.') } }
            }
            if (response.ok === false) {
              return { ok: false, error: { code: 'backup-failed', message: errorMessage(response.error) } }
            }
            return { ok: true, value: response.value ?? {} }
          },
          fetchBytes: async () => {
            const downloaded = await notionApi.backupZipDownload()
            if (!downloaded.ok) return downloaded
            return {
              ok: true,
              value: {
                bytes: downloaded.value.bytes,
                meta: {
                  outputPath: downloaded.value.filename,
                  bundleBytes: downloaded.value.bundleBytes,
                  manifest: {
                    pageCount: downloaded.value.pageCount,
                    assetCount: downloaded.value.assetCount,
                  },
                },
              },
            }
          },
        })
        if (!saveRes.ok) {
          setResult({
            ok: false,
            title: text('port.failed', 'Operation failed'),
            lines: [saveRes.error.message],
          })
        } else if (!saveRes.cancelled) {
          setResult(describeSuccess('backup', {
            ...saveRes.meta,
            outputPath: saveRes.savedPath || saveRes.savedName,
          }))
        }
      } catch (error) {
        setResult({
          ok: false,
          title: text('port.failed', 'Operation failed'),
          lines: [errorMessage(error)],
        })
      } finally {
        setBusy(false)
      }
      return
    }

    if (droppedItem) {
      await executeUploadImport(droppedItem)
      return
    }
    autoImportOnFilePickRef.current = true
    fileInputRef.current?.click()
  }

  const tabLabel = (item: PortabilityTab): string => {
    if (item === 'export') return text('port.tabExport', '导出 Markdown')
    if (item === 'import') return text('port.tabImport', '导入 Markdown')
    return text('port.tabBackup', '创建备份')
  }

  const actionLabel = (): string => {
    if (busy) return text('port.working', '处理中…')
    if (tab === 'export') return text('port.exportAction', '开始导出')
    if (tab === 'import') return text('port.importAction', '开始导入')
    return text('port.backupAction', '创建备份')
  }

  const againLabel = (): string => {
    if (tab === 'export') return text('port.exportAgain', '再次导出')
    if (tab === 'import') return text('port.importAgain', '继续导入')
    return text('port.backupAgain', '再次备份')
  }

  const actionReady = actionDisabled === false

  const applyCollectedDrop = async (promise: Promise<DroppedImport | null>, autoImport = false) => {
    setDropParsing(true)
    setDropError(null)
    setResult(null)
    try {
      const collected = await promise
      if (!collected) {
        setDropError(text('port.dropUnsupported', '未找到可导入的 .md 文件或 .zip 压缩包。'))
        return
      }
      if (autoImport && importSpaceId) {
        setDropParsing(false)
        await executeUploadImport(collected)
        return
      }
      setDroppedItem(collected)
    } catch (error) {
      setDropError(errorMessage(error))
    } finally {
      setDropParsing(false)
    }
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()
    dragDepthRef.current = 0
    setIsDragging(false)
    if (busy || dropParsing) return
    void applyCollectedDrop(collectDroppedImport(event.dataTransfer))
  }

  const describeDroppedMeta = (item: DroppedImport): string => {
    const size = formatBytes(item.sizeBytes)
    if (item.kind === 'folder') {
      const template = text('port.dropFolderMeta', '文件夹 · {md} 篇文档，{img} 张图片')
      return `${template.replace('{md}', String(item.markdownCount ?? 0)).replace('{img}', String(item.assetCount ?? 0))} · ${size}`
    }
    if (item.kind === 'zip') return `ZIP · ${size}`
    return `Markdown · ${size}`
  }

  return (
    <div
      className="mn-port-backdrop"
      onClick={() => {
        if (!busy && Date.now() - pickerClosedAtRef.current >= 300) onClose()
      }}
    >
      <div
        className="mn-port-modal"
        role="dialog"
        aria-modal="true"
        aria-label={text('port.title', '数据与备份')}
        onClick={event => event.stopPropagation()}
      >
        <div className="mn-port-head">
          <div>
            <div className="mn-port-eyebrow">{text('port.eyebrow', 'MY NOTION')}</div>
            <h2>{text('port.title', '数据与备份')}</h2>
          </div>
          <button
            type="button"
            className="mn-port-icon"
            onClick={() => {
              if (!busy) onClose()
            }}
            disabled={busy}
            aria-label={text('common.close', '关闭')}
          >
            ✕
          </button>
        </div>

        <div className="mn-port-tabs" role="tablist" aria-label={text('port.tabs', '数据工具')}>
          {TAB_ORDER.map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              className={`mn-port-tab${tab === item ? ' mn-port-tab-active' : ''}`}
              onClick={() => selectTab(item)}
              disabled={busy}
            >
              {tabLabel(item)}
            </button>
          ))}
        </div>

        <div className="mn-port-body">
          {tab === 'export' && (
            <section className="mn-port-section">
              <label className="mn-port-label">{text('port.scope', '范围')}</label>
              <div className="mn-port-scopes">
                <button
                  type="button"
                  className={`mn-port-scope${scope === 'page' ? ' mn-port-scope-active' : ''}`}
                  disabled={!activePageId || busy}
                  onClick={() => {
                    setScope('page')
                    setResult(null)
                  }}
                >
                  {text('port.scopePage', '当前页面')}
                </button>
                <button
                  type="button"
                  className={`mn-port-scope${scope === 'space' ? ' mn-port-scope-active' : ''}`}
                  disabled={!activeSpaceId || busy}
                  onClick={() => {
                    setScope('space')
                    setResult(null)
                  }}
                >
                  {text('port.scopeSpace', '当前空间')}
                </button>
                <button
                  type="button"
                  className={`mn-port-scope${scope === 'all' ? ' mn-port-scope-active' : ''}`}
                  disabled={busy}
                  onClick={() => {
                    setScope('all')
                    setResult(null)
                  }}
                >
                  {text('port.scopeAll', '全部空间')}
                </button>
              </div>
              {!scopeReady && (
                <div className="mn-port-hint">
                  {text('port.scopeMissing', '请先打开一个页面或空间。')}
                </div>
              )}
            </section>
          )}

          {tab === 'export' && (
            <section className="mn-port-section">
              <label className="mn-port-label">{text('port.exportFormat', '导出格式')}</label>
              <div className="mn-port-scopes">
                <button
                  type="button"
                  className={`mn-port-scope${exportFormat === 'zip' ? ' mn-port-scope-active' : ''}`}
                  disabled={busy}
                  onClick={() => {
                    setExportFormat('zip')
                    writeSavedExportFormat('zip')
                    setResult(null)
                  }}
                >
                  {text('port.formatZip', 'ZIP 压缩包（推荐）')}
                </button>
                <button
                  type="button"
                  className={`mn-port-scope${exportFormat === 'folder' ? ' mn-port-scope-active' : ''}`}
                  disabled={busy}
                  onClick={() => {
                    setExportFormat('folder')
                    writeSavedExportFormat('folder')
                    setResult(null)
                  }}
                >
                  {text('port.formatFolder', '独立文件夹')}
                </button>
              </div>
            </section>
          )}

          {tab === 'import' && (
            <section className="mn-port-section">
              <label className="mn-port-label" htmlFor="mn-port-import-space">
                {text('port.targetSpace', '导入到空间')}
              </label>
              <select
                id="mn-port-import-space"
                className="mn-port-input"
                value={importSpaceId}
                onChange={event => {
                  setImportSpaceId(event.target.value)
                  setResult(null)
                }}
                disabled={busy || spaces.length === 0}
              >
                {spaces.length === 0 && <option value="">{text('port.noSpaces', '暂无空间')}</option>}
                {spaces.map(space => (
                  <option key={space.id} value={space.id}>
                    {space.icon} {space.name}
                  </option>
                ))}
              </select>
            </section>
          )}

          {tab === 'import' && (
            <section className="mn-port-section">
              <input
                ref={fileInputRef}
                type="file"
                accept=".md,.markdown,.csv,.zip"
                multiple
                style={{ display: 'none' }}
                onChange={(event) => {
                  const files = event.target.files
                  const shouldAutoImport = autoImportOnFilePickRef.current
                  autoImportOnFilePickRef.current = false
                  if (files && files.length > 0) {
                    void applyCollectedDrop(collectFilesFromInput(files), shouldAutoImport)
                  }
                  event.target.value = ''
                }}
              />
              <div
                className={`mn-port-dropzone${isDragging ? ' is-dragging' : ''}${droppedItem ? ' has-file' : ''}`}
                role="button"
                tabIndex={busy ? -1 : 0}
                onClick={() => {
                  if (!busy && !dropParsing && !droppedItem) fileInputRef.current?.click()
                }}
                onKeyDown={(event) => {
                  if ((event.key === 'Enter' || event.key === ' ') && !busy && !dropParsing && !droppedItem) {
                    event.preventDefault()
                    fileInputRef.current?.click()
                  }
                }}
                onDragEnter={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  dragDepthRef.current += 1
                  setIsDragging(true)
                }}
                onDragOver={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  event.dataTransfer.dropEffect = 'copy'
                  if (!isDragging) setIsDragging(true)
                }}
                onDragLeave={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  dragDepthRef.current = Math.max(0, dragDepthRef.current - 1)
                  if (dragDepthRef.current === 0) setIsDragging(false)
                }}
                onDrop={handleDrop}
              >
                {dropParsing ? (
                  <div className="mn-port-drop-title">{text('port.dropReading', '正在读取文件…')}</div>
                ) : droppedItem ? (
                  <div className="mn-port-staged">
                    <span className="mn-port-staged-icon" aria-hidden="true">
                      {droppedItem.kind === 'folder' ? '📁' : droppedItem.kind === 'zip' ? '🗜' : '📄'}
                    </span>
                    <div className="mn-port-staged-info">
                      <div className="mn-port-staged-name">{droppedItem.label}</div>
                      <div className="mn-port-staged-meta">{describeDroppedMeta(droppedItem)}</div>
                    </div>
                    {!busy && (
                      <button
                        type="button"
                        className="mn-port-staged-clear"
                        aria-label={text('port.dropClear', '移除已选文件')}
                        onClick={(event) => {
                          event.stopPropagation()
                          setDroppedItem(null)
                          setDropError(null)
                          setResult(null)
                        }}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="mn-port-drop-icon" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 16V4m0 0-4 4m4-4 4 4" />
                        <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      </svg>
                    </div>
                    <div className="mn-port-drop-title">
                      {isDragging
                        ? text('port.dropActive', '松开即可载入')
                        : text('port.dropTitle', '将 .zip 压缩包、文件夹或 .md 文件拖到这里')}
                    </div>
                    <div className="mn-port-drop-sub">
                      {text('port.dropSubtitle', '或点击选择文件（兼容 Notion 导出包，自动还原父子页面与本地图片）')}
                    </div>
                  </>
                )}
              </div>
              {dropError && <div className="mn-port-drop-error">{dropError}</div>}
            </section>
          )}

          {tab === 'import' && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <span className="mn-port-hint">
                {text('port.importHint', '支持单个 .md 文件、本地文件夹及 .zip 压缩包（兼容 Notion 导出包，自动还原父子页面与本地图片）。')}
              </span>
              <button
                type="button"
                className="mn-port-secondary"
                style={{ minHeight: 30, padding: '0 12px', fontSize: 12 }}
                disabled={busy || dropParsing || !importSpaceId}
                onClick={() => { void handleImportFromFolder() }}
              >
                <span aria-hidden="true">📁 </span>
                <span>{text('port.importFolderBtn', '从文件夹导入')}</span>
              </button>
            </div>
          )}

          {tab === 'export' && (
            <div className="mn-port-hint">
              {exportFormat === 'zip'
                ? text('port.exportHintZip', '点击「开始导出」后弹出系统保存框，生成单个 .zip 压缩包，内含 Markdown、数据库 CSV 与图片资源，便于分享与重新导入。')
                : text('port.exportHintFolder', '点击「开始导出」后弹出系统文件夹选择框，在所选目录下创建独立同名子文件夹，不会散落文件。')}
            </div>
          )}

          {tab === 'export' && (
            <label className="mn-port-check">
              <input
                type="checkbox"
                checked={includeAssets}
                onChange={event => {
                  setIncludeAssets(event.target.checked)
                  setResult(null)
                }}
                disabled={busy}
              />
              <span>{text('port.includeAssets', '同时导出图片资源')}</span>
            </label>
          )}

          {tab === 'backup' && (
            <>
              <div className="mn-port-hint">
                {text('port.backupHint', '点击「创建备份」后弹出系统保存框，生成单个 .zip 备份包，内含当前 SQLite 数据库、图片资源及完整性清单。')}
              </div>
              <input
                ref={backupFileInputRef}
                type="file"
                accept=".zip"
                style={{ display: 'none' }}
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file) void handleSelectBackupFile(file)
                  event.target.value = ''
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 600 }}>
                    {text('port.backupRestoreTitle', '从备份恢复')}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="mn-port-pick-btn"
                      style={{ minHeight: 30, padding: '0 12px', fontSize: 12 }}
                      disabled={busy || stagedBackupChecking}
                      onClick={() => backupFileInputRef.current?.click()}
                    >
                      <span aria-hidden="true">🗜</span>
                      <span>{text('port.chooseBackupFile', '选择备份文件 (.zip)')}</span>
                    </button>
                    <button
                      type="button"
                      className="mn-port-secondary"
                      style={{ minHeight: 30, padding: '0 10px', fontSize: 12 }}
                      disabled={busy || snapshotsLoading}
                      onClick={() => { void handleBrowseLegacyBackupFolder() }}
                    >
                      {snapshotsLoading ? '...' : text('port.restoreFromFolder', '从历史备份文件夹恢复')}
                    </button>
                  </div>
                </div>

                {stagedBackupFile && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: stagedBackupError
                        ? '1px solid rgba(220, 38, 38, 0.35)'
                        : '1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14))',
                      background: stagedBackupError
                        ? 'rgba(220, 38, 38, 0.06)'
                        : 'var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.03))',
                      fontSize: 12,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontWeight: 650, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {stagedBackupFile.name}
                        </div>
                        <div style={{ opacity: 0.72, fontSize: 11.5, marginTop: 2 }}>
                          {stagedBackupChecking
                            ? text('port.backupChecking', '正在校验备份文件…')
                            : stagedBackupError
                              ? `${text('port.integrityFailed', 'Integrity check failed')}: ${stagedBackupError}`
                              : stagedBackupInfo
                                ? `${new Date(stagedBackupInfo.manifest.createdAt).toLocaleString()} · ${stagedBackupInfo.manifest.pageCount} ${text('port.pagesExported', 'Pages')} · ${stagedBackupInfo.manifest.assetCount} ${text('port.assetsCopied', 'Assets')} · ✓ ${text('port.integrityOk', 'Integrity check passed')}`
                                : formatBytes(stagedBackupFile.size)}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="mn-port-secondary"
                          style={{ minHeight: 28, padding: '2px 10px', fontSize: 11.5 }}
                          disabled={busy}
                          onClick={() => {
                            setStagedBackupFile(null)
                            setStagedBackupInfo(null)
                            setStagedBackupError(null)
                          }}
                        >
                          {text('common.cancel', '取消')}
                        </button>
                        <button
                          type="button"
                          className="mn-port-primary"
                          style={{ minHeight: 28, minWidth: 0, padding: '2px 10px', fontSize: 11.5, background: '#dc2626' }}
                          disabled={busy || stagedBackupChecking || !stagedBackupInfo?.valid}
                          onClick={() => { void handleConfirmRestoreUpload() }}
                        >
                          {text('port.confirmRestore', '确认恢复')}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {snapshotMsg && (
                  <div className="mn-port-hint" style={{ opacity: 0.9 }}>{snapshotMsg}</div>
                )}
                {snapshots.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 170, overflowY: 'auto' }}>
                    {snapshots.map(snap => (
                      <div
                        key={snap.backupDir}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          padding: '8px 10px',
                          borderRadius: 8,
                          border: '1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12))',
                          background: 'var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.03))',
                          fontSize: 12,
                        }}
                      >
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {snap.createdAt ? new Date(snap.createdAt).toLocaleString() : snap.name}
                          </div>
                          <div style={{ opacity: 0.68, fontSize: 11.5 }}>
                            {snap.pageCount} {text('port.pagesExported', 'Pages')} · {snap.assetCount} {text('port.assetsCopied', 'Assets')}
                            {!snap.valid ? ` · ${snap.error || 'Invalid'}` : ''}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                          <button
                            type="button"
                            className="mn-port-secondary"
                            style={{ minHeight: 26, padding: '2px 8px', fontSize: 11.5 }}
                            disabled={busy}
                            onClick={() => { void handleInspectSnapshot(snap.backupDir) }}
                          >
                            {text('port.verify', '校验')}
                          </button>
                          {confirmRestoreDir === snap.backupDir ? (
                            <button
                              type="button"
                              className="mn-port-primary"
                              style={{ minHeight: 26, minWidth: 0, padding: '2px 8px', fontSize: 11.5, background: '#dc2626' }}
                              disabled={busy}
                              onClick={() => { void handleRestoreSnapshot(snap.backupDir) }}
                            >
                              {text('port.confirmRestore', '确认恢复')}
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="mn-port-secondary"
                              style={{ minHeight: 26, padding: '2px 8px', fontSize: 11.5 }}
                              disabled={busy || !snap.valid}
                              onClick={() => setConfirmRestoreDir(snap.backupDir)}
                            >
                              {text('port.restore', '恢复')}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {result && (
            <div className={`mn-port-result ${result.ok ? 'mn-port-result-success' : 'mn-port-result-error'}`} role="status">
              <div className="mn-port-result-title">
                <span aria-hidden="true">{result.ok ? '✓' : '!'}</span>
                {result.title}
              </div>
              {result.lines.map((line, index) => (
                <div key={`${index}-${line}`} className="mn-port-result-line">{line}</div>
              ))}
            </div>
          )}
        </div>

        <div className="mn-port-foot">
          {result?.ok && !busy ? (
            <>
              <button
                type="button"
                className="mn-port-secondary"
                onClick={() => { void runAction() }}
                disabled={!actionReady}
              >
                {againLabel()}
              </button>
              <button type="button" className="mn-port-primary" onClick={onClose}>
                {text('port.done', '完成')}
              </button>
            </>
          ) : (
            <>
              <button type="button" className="mn-port-secondary" onClick={onClose} disabled={busy}>
                {text('common.close', '关闭')}
              </button>
              <button
                type="button"
                className="mn-port-primary"
                onClick={() => { void runAction() }}
                disabled={busy || !actionReady}
              >
                {actionLabel()}
              </button>
            </>
          )}
        </div>
      </div>

      {pickerOpen && (
        <FolderPickerDialog
          title={
            pendingFolderActionRef.current === 'import-folder'
              ? text('port.dialogChooseImportFolder', '选择要导入的文件夹')
              : pendingFolderActionRef.current === 'scan-backups'
                ? text('port.dialogChooseBackupFolder', '选择历史备份文件夹')
                : text('port.dialogChooseExportFolder', '选择导出文件夹')
          }
          initialDir={readSavedDir(tab) || undefined}
          allowCreate={tab !== 'import'}
          rejectRoot={tab !== 'import'}
          selectionMode="folder"
          t={t}
          onSelect={(selectedPath) => {
            pickerClosedAtRef.current = Date.now()
            const pendingAction = pendingFolderActionRef.current
            pendingFolderActionRef.current = null
            setPickerOpen(false)
            if (pendingAction === 'export-folder') {
              writeSavedDir('export', selectedPath)
              void executeFolderExport(selectedPath)
              return
            }
            if (pendingAction === 'import-folder') {
              writeSavedDir('import', selectedPath)
              void executeFolderImport(selectedPath)
              return
            }
            if (pendingAction === 'scan-backups') {
              writeSavedDir('backup', selectedPath)
              void loadSnapshots(selectedPath)
            }
          }}
          onClose={() => {
            pickerClosedAtRef.current = Date.now()
            pendingFolderActionRef.current = null
            setPickerOpen(false)
          }}
        />
      )}
</div>
  )
}

const PORT_STYLE_ATTR = 'dsh-my-notion-portability'
let portStyleTag: HTMLStyleElement | null = null

function ensurePortabilityStyles(): void {
  if (typeof document === 'undefined') return
  if (portStyleTag && portStyleTag.isConnected) return
  const existing = document.querySelector<HTMLStyleElement>(`style[data-plugin="${PORT_STYLE_ATTR}"]`)
  if (existing) {
    portStyleTag = existing
    return
  }
  const tag = document.createElement('style')
  tag.dataset.plugin = PORT_STYLE_ATTR
  tag.textContent = PORTABILITY_STYLES
  document.head.appendChild(tag)
  portStyleTag = tag
}

const PORTABILITY_STYLES = `
        .mn-port-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(20, 24, 33, 0.42);
          backdrop-filter: blur(3px);
        }
        .mn-port-modal {
          width: min(640px, 100%);
          max-height: min(760px, calc(100vh - 48px));
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.12));
          background: var(--dsw-alias-bg-layer-1, #ffffff);
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
          color: var(--dsw-alias-text-primary, #1f2937);
        }
        .mn-port-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          padding: 20px 22px 14px;
        }
        .mn-port-head h2 {
          margin: 2px 0 0;
          font-size: 19px;
          line-height: 1.3;
          font-weight: 650;
        }
        .mn-port-eyebrow {
          font-size: 10px;
          letter-spacing: 0.16em;
          font-weight: 700;
          opacity: 0.52;
        }
        .mn-port-icon {
          width: 30px;
          height: 30px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: inherit;
          cursor: pointer;
          font-size: 15px;
        }
        .mn-port-icon:hover:not(:disabled) {
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
        }
        .mn-port-tabs {
          display: flex;
          gap: 4px;
          padding: 0 18px;
          border-bottom: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          overflow-x: auto;
        }
        .mn-port-tab {
          position: relative;
          flex: 0 0 auto;
          padding: 10px 12px 11px;
          border: 0;
          background: transparent;
          color: inherit;
          opacity: 0.58;
          font-size: 13px;
          cursor: pointer;
        }
        .mn-port-tab-active {
          opacity: 1;
          font-weight: 650;
        }
        .mn-port-tab-active::after {
          content: '';
          position: absolute;
          left: 10px;
          right: 10px;
          bottom: -1px;
          height: 2px;
          border-radius: 2px 2px 0 0;
          background: var(--dsw-alias-text-primary, #1f2937);
        }
        .mn-port-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 18px 22px 20px;
          overflow-y: auto;
        }
        .mn-port-section {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .mn-port-label {
          font-size: 12px;
          font-weight: 600;
          opacity: 0.76;
        }
        .mn-port-input {
          width: 100%;
          box-sizing: border-box;
          min-height: 36px;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          background: var(--dsw-alias-bg-layer-2, rgba(255, 255, 255, 0.75));
          color: inherit;
          font: inherit;
          font-size: 13px;
          outline: none;
        }
        .mn-port-input:focus {
          border-color: var(--dsw-alias-accent, #4f6df5);
          box-shadow: 0 0 0 3px rgba(79, 109, 245, 0.12);
        }
        .mn-port-dir-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .mn-port-dir-row .mn-port-input {
          flex: 1;
          min-width: 0;
          padding-right: 30px;
        }
        .mn-port-pick-btn {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-height: 36px;
          padding: 0 12px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.04));
          color: inherit;
          font: inherit;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }
        .mn-port-pick-btn:hover:not(:disabled) {
          background: var(--dsw-alias-interactive-bg-hover, rgba(15, 23, 42, 0.08));
        }
        .mn-port-pick-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }
        .mn-port-clear-btn {
          position: absolute;
          right: 6px;
          width: 22px;
          height: 22px;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: inherit;
          opacity: 0.55;
          font-size: 11px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .mn-port-clear-btn:hover {
          opacity: 1;
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.08));
        }
        .mn-port-scopes {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .mn-port-scope {
          padding: 7px 11px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.14));
          background: transparent;
          color: inherit;
          font-size: 12.5px;
          cursor: pointer;
        }
        .mn-port-scope-active {
          border-color: var(--dsw-alias-text-primary, #1f2937);
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.06));
          font-weight: 600;
        }
        .mn-port-dropzone {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 20px 16px;
          border-radius: 12px;
          border: 1.5px dashed var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.22));
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.025));
          text-align: center;
          cursor: pointer;
          transition: border-color 140ms ease, background 140ms ease;
        }
        .mn-port-dropzone:hover:not(.has-file) {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 5%, transparent);
        }
        .mn-port-dropzone.is-dragging {
          border-color: var(--dsw-alias-state-business-primary, #4f46e5);
          border-style: solid;
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 10%, transparent);
        }
        .mn-port-dropzone.has-file {
          padding: 12px 14px;
          border-style: solid;
          border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 45%, transparent);
          background: color-mix(in srgb, var(--dsw-alias-state-business-primary, #4f46e5) 6%, transparent);
          cursor: default;
        }
        .mn-port-drop-icon {
          display: inline-flex;
          color: var(--dsw-alias-label-tertiary, #64748b);
        }
        .mn-port-drop-title {
          font-size: 13px;
          font-weight: 600;
        }
        .mn-port-drop-sub {
          font-size: 12px;
          opacity: 0.62;
          line-height: 1.45;
        }
        .mn-port-drop-error {
          font-size: 12px;
          color: #dc2626;
        }
        .mn-port-staged {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          text-align: left;
        }
        .mn-port-staged-icon {
          font-size: 22px;
          line-height: 1;
          flex-shrink: 0;
        }
        .mn-port-staged-info {
          flex: 1;
          min-width: 0;
        }
        .mn-port-staged-name {
          font-size: 13px;
          font-weight: 650;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .mn-port-staged-meta {
          font-size: 11.5px;
          opacity: 0.68;
          margin-top: 2px;
        }
        .mn-port-staged-clear {
          flex-shrink: 0;
          width: 26px;
          height: 26px;
          border: 0;
          border-radius: 6px;
          background: transparent;
          color: inherit;
          opacity: 0.6;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .mn-port-staged-clear:hover {
          opacity: 1;
          background: var(--dsw-alias-bg-layer-2, rgba(15, 23, 42, 0.08));
        }
        .mn-port-check {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12.5px;
          cursor: pointer;
        }
        .mn-port-check input {
          width: 15px;
          height: 15px;
          margin: 0;
        }
        .mn-port-hint {
          font-size: 12px;
          line-height: 1.55;
          opacity: 0.64;
        }
        .mn-port-result {
          padding: 11px 12px;
          border-radius: 10px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
          font-size: 12.5px;
          line-height: 1.55;
          overflow-wrap: anywhere;
        }
        .mn-port-result-success {
          background: rgba(22, 163, 74, 0.08);
          border-color: rgba(22, 163, 74, 0.28);
        }
        .mn-port-result-error {
          background: rgba(220, 38, 38, 0.07);
          border-color: rgba(220, 38, 38, 0.26);
        }
        .mn-port-result-title {
          display: flex;
          align-items: center;
          gap: 7px;
          font-weight: 650;
        }
        .mn-port-result-title span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          color: #fff;
          background: #16a34a;
          font-size: 11px;
          font-weight: 800;
        }
        .mn-port-result-error .mn-port-result-title span {
          background: #dc2626;
        }
        .mn-port-result-line {
          margin-top: 3px;
          opacity: 0.76;
        }
        .mn-port-foot {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          padding: 12px 22px 16px;
          border-top: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.1));
        }
        .mn-port-secondary,
        .mn-port-primary {
          min-height: 34px;
          padding: 7px 14px;
          border-radius: 8px;
          border: 1px solid var(--dsw-alias-line-l1, rgba(15, 23, 42, 0.16));
          font: inherit;
          font-size: 12.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .mn-port-secondary {
          background: transparent;
          color: inherit;
        }
        .mn-port-primary {
          min-width: 112px;
          border-color: transparent;
          background: var(--dsw-alias-text-primary, #1f2937);
          color: var(--dsw-alias-bg-layer-1, #ffffff);
        }
        .mn-port-icon:disabled,
        .mn-port-tab:disabled,
        .mn-port-scope:disabled,
        .mn-port-secondary:disabled,
        .mn-port-primary:disabled {
          cursor: not-allowed;
          opacity: 0.45;
        }
        @media (max-width: 560px) {
          .mn-port-backdrop {
            padding: 10px;
          }
          .mn-port-modal {
            max-height: calc(100vh - 20px);
            border-radius: 12px;
          }
          .mn-port-head,
          .mn-port-body {
            padding-left: 16px;
            padding-right: 16px;
          }
          .mn-port-foot {
            padding-left: 16px;
            padding-right: 16px;
          }
        }
      `
