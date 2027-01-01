/**
 * 3-tier native OS Save File & Folder picker utility for Export & Backup flows:
 * 1. Browser File System Access API (`window.showSaveFilePicker`) on non-Electron Chromium
 * 2. Host OS native dialog (`POST /api/dsh-my-notion/fs/native-dialog`) on localhost / Electron
 * 3. Graceful fallback (Blob `<a download>` for files, `<FolderPickerDialog>` signal for folders)
 */
import { notionApi, type ApiEnvelope } from '../api'

interface FileSystemWritableFileStreamLike {
  write(data: Uint8Array | Blob | string): Promise<void>
  close(): Promise<void>
}

interface FileSystemFileHandleLike {
  name?: string
  createWritable(): Promise<FileSystemWritableFileStreamLike>
}

interface SaveFilePickerOptionsLike {
  id?: string
  suggestedName?: string
  types?: Array<{
    description: string
    accept: Record<string, string[]>
  }>
}

type ShowSaveFilePickerFn = (options?: SaveFilePickerOptionsLike) => Promise<FileSystemFileHandleLike>

const RESERVED_WINDOWS_NAMES = new Set([
  'CON', 'PRN', 'AUX', 'NUL',
  'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
  'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9',
])

export function sanitizeSuggestedFilename(stem: string, ext: string): string {
  const cleanExt = ext.replace(/^\.+/, '').trim().toLowerCase()
  let value = (stem || '').replace(/[\u0000-\u001f<>:"/\\|?*]/g, '').replace(/[. ]+$/g, '').trim()
  if (!value) value = 'untitled'
  const firstDot = value.indexOf('.')
  const head = (firstDot === -1 ? value : value.slice(0, firstDot)).trim().toUpperCase()
  if (RESERVED_WINDOWS_NAMES.has(head)) {
    value = `_${value}`
  }
  const suffix = cleanExt ? `.${cleanExt}` : ''
  if (suffix && value.toLowerCase().endsWith(suffix)) {
    return value
  }
  return `${value}${suffix}`
}

export function dirnameOfPath(filePath: string): string {
  const trimmed = filePath.trim()
  const idx = Math.max(trimmed.lastIndexOf('\\'), trimmed.lastIndexOf('/'))
  if (idx < 0) return ''
  if (idx === 0) return '/'
  const parent = trimmed.slice(0, idx)
  return /^[A-Za-z]:$/.test(parent) ? `${parent}\\` : parent
}

function basenameOfPath(filePath: string): string {
  const trimmed = filePath.trim()
  const idx = Math.max(trimmed.lastIndexOf('\\'), trimmed.lastIndexOf('/'))
  return idx >= 0 ? trimmed.slice(idx + 1) : trimmed
}

export function isElectronClient(): boolean {
  try {
    return typeof navigator !== 'undefined' && /\bElectron\b/i.test(navigator.userAgent || '')
  } catch {
    return false
  }
}

export function isLocalHostClient(): boolean {
  try {
    if (isElectronClient()) return true
    if (typeof window === 'undefined' || !window.location) return false
    const host = (window.location.hostname || '').toLowerCase()
    if (!host || host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]') {
      return true
    }
    return window.location.protocol === 'file:' || window.location.protocol === 'app:'
  } catch {
    return false
  }
}

function getShowSaveFilePicker(): ShowSaveFilePickerFn | null {
  try {
    if (typeof window === 'undefined') return null
    const candidate = (window as unknown as { showSaveFilePicker?: unknown }).showSaveFilePicker
    return typeof candidate === 'function' ? (candidate as ShowSaveFilePickerFn) : null
  } catch {
    return null
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

function copyToStandaloneUint8Array(bytes: Uint8Array): Uint8Array<ArrayBuffer> {
  const buffer = new ArrayBuffer(bytes.byteLength)
  const out = new Uint8Array(buffer)
  out.set(bytes)
  return out
}

export interface SaveFileWithNativeDialogOptions<TMeta> {
  id: string
  title: string
  suggestedName: string
  extension: string
  mimeType: string
  filterName: string
  initialDir?: string
  saveToHostPath: (outputPath: string) => Promise<ApiEnvelope<TMeta>>
  fetchBytes: () => Promise<ApiEnvelope<{ bytes: Uint8Array; meta: TMeta }>>
  onDirectoryPicked?: (dir: string) => void
}

export type SaveFileWithNativeDialogResult<TMeta> =
  | {
    ok: true
    cancelled: true
  }
  | {
    ok: true
    cancelled: false
    savedPath?: string
    savedName: string
    meta: TMeta
  }
  | {
    ok: false
    error: { code: string; message: string }
  }

export async function saveFileWithNativeDialog<TMeta>(
  opts: SaveFileWithNativeDialogOptions<TMeta>,
): Promise<SaveFileWithNativeDialogResult<TMeta>> {
  const cleanExt = opts.extension.replace(/^\.+/, '').trim().toLowerCase()
  const localHost = isLocalHostClient()

  // Tier 1: Browser File System Access API (non-Electron Chromium).
  const picker = !isElectronClient() ? getShowSaveFilePicker() : null
  if (picker) {
    let handle: FileSystemFileHandleLike | null = null
    let fallThroughToHost = false
    const startedAt = Date.now()
    try {
      handle = await picker({
        id: opts.id,
        suggestedName: opts.suggestedName,
        types: [
          {
            description: opts.filterName,
            accept: { [opts.mimeType]: [`.${cleanExt}`] },
          },
        ],
      })
    } catch (error) {
      const name = error && typeof error === 'object' && 'name' in error
        ? String((error as { name?: unknown }).name || '')
        : ''
      if (name === 'AbortError') {
        if (Date.now() - startedAt < 40 && localHost) {
          // Guard against instant AbortError quirks inside embedded webviews.
          fallThroughToHost = true
        } else {
          return { ok: true, cancelled: true }
        }
      } else {
        fallThroughToHost = true
      }
    }

    if (handle && !fallThroughToHost) {
      const fetched = await opts.fetchBytes()
      if (!fetched.ok) return fetched
      try {
        const writable = await handle.createWritable()
        await writable.write(copyToStandaloneUint8Array(fetched.value.bytes))
        await writable.close()
        return {
          ok: true,
          cancelled: false,
          savedName: handle.name || opts.suggestedName,
          meta: fetched.value.meta,
        }
      } catch (error) {
        return {
          ok: false,
          error: {
            code: 'write-failed',
            message: error instanceof Error ? error.message : String(error),
          },
        }
      }
    }
  }

  // Tier 2: Host OS native SaveFileDialog (Electron / localhost).
  if (localHost) {
    const dialogRes = await notionApi.openNativeDialog({
      mode: 'save',
      title: opts.title,
      defaultName: opts.suggestedName,
      initialDir: opts.initialDir || undefined,
      filters: [{ name: opts.filterName, extensions: [cleanExt] }],
    })
    if (dialogRes.ok) {
      if (dialogRes.value.cancelled || !dialogRes.value.path) {
        return { ok: true, cancelled: true }
      }
      const chosenPath = dialogRes.value.path
      const dir = dirnameOfPath(chosenPath)
      if (dir) opts.onDirectoryPicked?.(dir)
      const saved = await opts.saveToHostPath(chosenPath)
      if (!saved.ok) return saved
      return {
        ok: true,
        cancelled: false,
        savedPath: chosenPath,
        savedName: basenameOfPath(chosenPath) || opts.suggestedName,
        meta: saved.value,
      }
    }
    if (dialogRes.error.code === 'dialog-busy') {
      return dialogRes
    }
    // Otherwise (e.g. dialog-unavailable on headless Linux) fall through to Tier 3.
  }

  // Tier 3: Blob <a download> fallback.
  const fetched = await opts.fetchBytes()
  if (!fetched.ok) return fetched
  triggerBlobDownload(new Blob([copyToStandaloneUint8Array(fetched.value.bytes)], { type: opts.mimeType }), opts.suggestedName)
  return {
    ok: true,
    cancelled: false,
    savedName: opts.suggestedName,
    meta: fetched.value.meta,
  }
}

export type PickNativeFolderResult =
  | { status: 'selected'; path: string }
  | { status: 'cancelled' }
  | { status: 'unavailable' }
  | { status: 'error'; message: string }

export async function pickNativeFolder(opts: {
  title: string
  initialDir?: string
}): Promise<PickNativeFolderResult> {
  if (!isLocalHostClient()) {
    return { status: 'unavailable' }
  }
  const res = await notionApi.openNativeDialog({
    mode: 'folder',
    title: opts.title,
    initialDir: opts.initialDir || undefined,
  })
  if (!res.ok) {
    if (res.error.code === 'dialog-unavailable') return { status: 'unavailable' }
    return { status: 'error', message: res.error.message }
  }
  if (res.value.cancelled || !res.value.path) {
    return { status: 'cancelled' }
  }
  return { status: 'selected', path: res.value.path }
}
