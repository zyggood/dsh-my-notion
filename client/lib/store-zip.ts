/**
 * Minimal browser-side PKZIP 2.0 STORE writer and drag-and-drop collector
 * for `.zip` archives, `.md`/`.markdown` files, and dropped folders.
 *
 * Lives strictly inside the lazy editor chunk (`lib/editor-chunk.js`).
 */

export interface DroppedImport {
  kind: 'zip' | 'file' | 'folder'
  label: string
  filename: string
  bytes: Uint8Array
  markdownCount?: number
  assetCount?: number
  sizeBytes: number
}

const SIG_LOCAL_HEADER = 0x04034b50
const SIG_CENTRAL_DIR = 0x02014b50
const SIG_EOCD = 0x06054b50
const FLAG_UTF8 = 0x0800
const METHOD_STORE = 0
const VERSION_NEEDED = 20

const MD_EXT_RE = /\.(?:md|markdown)$/i
const CSV_EXT_RE = /\.csv$/i
const IMAGE_EXT_RE = /\.(?:png|jpe?g|webp|gif|svg)$/i
const ZIP_EXT_RE = /\.zip$/i

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i += 1) {
    let c = i
    for (let j = 0; j < 8; j += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1)
    }
    table[i] = c >>> 0
  }
  return table
})()

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff
  for (let i = 0; i < bytes.length; i += 1) {
    c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function toDosDateTime(date = new Date()): { dosDate: number; dosTime: number } {
  const year = Math.min(2107, Math.max(1980, date.getUTCFullYear()))
  const month = date.getUTCMonth() + 1
  const day = date.getUTCDate()
  const hours = date.getUTCHours()
  const minutes = date.getUTCMinutes()
  const seconds = Math.floor(date.getUTCSeconds() / 2)
  return {
    dosDate: ((year - 1980) << 9) | (month << 5) | day,
    dosTime: (hours << 11) | (minutes << 5) | seconds,
  }
}

/**
 * Create a standard PKZIP 2.0 STORE-only archive with UTF-8 filenames.
 */
export function createStoreZip(entries: Array<{ name: string; data: Uint8Array }>): Uint8Array {
  const encoder = new TextEncoder()
  const { dosDate, dosTime } = toDosDateTime()
  const localChunks: Uint8Array[] = []
  const centralChunks: Uint8Array[] = []
  let offset = 0
  let count = 0

  for (const entry of entries) {
    const cleanName = entry.name.replace(/\\/g, '/').replace(/^\.?\//, '')
    if (!cleanName || cleanName.includes('..') || cleanName.includes('\u0000')) continue
    const nameBytes = encoder.encode(cleanName)
    const data = entry.data
    const crc = crc32(data)

    const local = new Uint8Array(30)
    const lv = new DataView(local.buffer)
    lv.setUint32(0, SIG_LOCAL_HEADER, true)
    lv.setUint16(4, VERSION_NEEDED, true)
    lv.setUint16(6, FLAG_UTF8, true)
    lv.setUint16(8, METHOD_STORE, true)
    lv.setUint16(10, dosTime, true)
    lv.setUint16(12, dosDate, true)
    lv.setUint32(14, crc, true)
    lv.setUint32(18, data.length, true)
    lv.setUint32(22, data.length, true)
    lv.setUint16(26, nameBytes.length, true)
    lv.setUint16(28, 0, true)

    localChunks.push(local, nameBytes, data)

    const central = new Uint8Array(46)
    const cv = new DataView(central.buffer)
    cv.setUint32(0, SIG_CENTRAL_DIR, true)
    cv.setUint16(4, VERSION_NEEDED, true)
    cv.setUint16(6, VERSION_NEEDED, true)
    cv.setUint16(8, FLAG_UTF8, true)
    cv.setUint16(10, METHOD_STORE, true)
    cv.setUint16(12, dosTime, true)
    cv.setUint16(14, dosDate, true)
    cv.setUint32(16, crc, true)
    cv.setUint32(20, data.length, true)
    cv.setUint32(24, data.length, true)
    cv.setUint16(28, nameBytes.length, true)
    cv.setUint32(42, offset, true)

    centralChunks.push(central, nameBytes)
    offset += local.length + nameBytes.length + data.length
    count += 1
  }

  let centralSize = 0
  for (const chunk of centralChunks) centralSize += chunk.length

  const eocd = new Uint8Array(22)
  const ev = new DataView(eocd.buffer)
  ev.setUint32(0, SIG_EOCD, true)
  ev.setUint16(8, count, true)
  ev.setUint16(10, count, true)
  ev.setUint32(12, centralSize, true)
  ev.setUint32(16, offset, true)

  const total = offset + centralSize + eocd.length
  const out = new Uint8Array(total)
  let pos = 0
  for (const chunk of localChunks) {
    out.set(chunk, pos)
    pos += chunk.length
  }
  for (const chunk of centralChunks) {
    out.set(chunk, pos)
    pos += chunk.length
  }
  out.set(eocd, pos)
  return out
}

interface FsEntryLike {
  isFile: boolean
  isDirectory: boolean
  name: string
  file?: (success: (f: File) => void, error?: (err: unknown) => void) => void
  createReader?: () => { readEntries: (success: (entries: FsEntryLike[]) => void, error?: (err: unknown) => void) => void }
}

function readFileEntry(entry: FsEntryLike): Promise<File | null> {
  return new Promise((resolve) => {
    if (!entry.file) {
      resolve(null)
      return
    }
    entry.file(
      file => resolve(file),
      () => resolve(null),
    )
  })
}

async function readAllDirectoryEntries(dirEntry: FsEntryLike): Promise<FsEntryLike[]> {
  if (!dirEntry.createReader) return []
  const reader = dirEntry.createReader()
  const out: FsEntryLike[] = []
  while (true) {
    const batch = await new Promise<FsEntryLike[]>((resolve) => {
      reader.readEntries(
        entries => resolve(entries),
        () => resolve([]),
      )
    })
    if (batch.length === 0) break
    out.push(...batch)
  }
  return out
}

async function walkEntry(
  entry: FsEntryLike,
  prefix: string,
  out: Array<{ path: string; file: File }>,
): Promise<void> {
  if (!entry.name || entry.name.startsWith('.')) return
  const rel = prefix ? `${prefix}/${entry.name}` : entry.name
  if (entry.isFile) {
    if (!MD_EXT_RE.test(entry.name) && !CSV_EXT_RE.test(entry.name) && !IMAGE_EXT_RE.test(entry.name)) return
    const file = await readFileEntry(entry)
    if (file) out.push({ path: rel, file })
    return
  }
  if (entry.isDirectory) {
    const children = await readAllDirectoryEntries(entry)
    for (const child of children) {
      await walkEntry(child, rel, out)
    }
  }
}

async function packCollectedFiles(
  label: string,
  collected: Array<{ path: string; file: File }>,
): Promise<DroppedImport | null> {
  const entries: Array<{ name: string; data: Uint8Array }> = []
  let markdownCount = 0
  let csvCount = 0
  let assetCount = 0
  for (const item of collected) {
    if (MD_EXT_RE.test(item.path)) markdownCount += 1
    else if (CSV_EXT_RE.test(item.path)) csvCount += 1
    else if (IMAGE_EXT_RE.test(item.path)) assetCount += 1
    else continue
    const ab = await item.file.arrayBuffer()
    entries.push({ name: item.path, data: new Uint8Array(ab) })
  }
  if (markdownCount + csvCount === 0) return null
  const bytes = createStoreZip(entries)
  return {
    kind: 'folder',
    label,
    filename: `${label}.zip`,
    bytes,
    markdownCount: markdownCount + csvCount,
    assetCount,
    sizeBytes: bytes.byteLength,
  }
}

async function singleFileImport(file: File): Promise<DroppedImport | null> {
  if (ZIP_EXT_RE.test(file.name)) {
    const ab = await file.arrayBuffer()
    return {
      kind: 'zip',
      label: file.name,
      filename: file.name,
      bytes: new Uint8Array(ab),
      sizeBytes: file.size,
    }
  }
  if (MD_EXT_RE.test(file.name) || CSV_EXT_RE.test(file.name)) {
    const ab = await file.arrayBuffer()
    return {
      kind: 'file',
      label: file.name,
      filename: file.name,
      bytes: new Uint8Array(ab),
      markdownCount: 1,
      assetCount: 0,
      sizeBytes: file.size,
    }
  }
  return null
}

/**
 * Collect dropped `.zip`, `.md`/`.markdown` files, or whole folders from a
 * browser `DragEvent.dataTransfer`. Returns `null` when nothing importable was found.
 */
export async function collectDroppedImport(dataTransfer: DataTransfer): Promise<DroppedImport | null> {
  const items = dataTransfer.items ? Array.from(dataTransfer.items) : []
  const entries: FsEntryLike[] = []
  for (const item of items) {
    if (item.kind !== 'file') continue
    const getter = (item as DataTransferItem & { webkitGetAsEntry?: () => FsEntryLike | null }).webkitGetAsEntry
    const entry = typeof getter === 'function' ? getter.call(item) : null
    if (entry) entries.push(entry)
  }

  // Fallback for browsers or synthetic events without webkitGetAsEntry.
  if (entries.length === 0) {
    return collectFilesFromInput(dataTransfer.files)
  }

  if (entries.length === 1 && entries[0].isFile) {
    const file = await readFileEntry(entries[0])
    if (!file) return null
    return singleFileImport(file)
  }

  // Single dropped folder: strip its outer name prefix so contents land cleanly in the space.
  if (entries.length === 1 && entries[0].isDirectory) {
    const dir = entries[0]
    const collected: Array<{ path: string; file: File }> = []
    const children = await readAllDirectoryEntries(dir)
    for (const child of children) {
      await walkEntry(child, '', collected)
    }
    return packCollectedFiles(dir.name || 'Imported', collected)
  }

  // Multiple files and/or folders: keep relative names at archive root.
  const collected: Array<{ path: string; file: File }> = []
  for (const entry of entries) {
    await walkEntry(entry, '', collected)
  }
  return packCollectedFiles('imported-bundle', collected)
}

/**
 * Collect importable file(s) from a standard `<input type="file">`.
 */
export async function collectFilesFromInput(files: FileList | null | undefined): Promise<DroppedImport | null> {
  const list = files ? Array.from(files) : []
  if (list.length === 0) return null
  if (list.length === 1) return singleFileImport(list[0])
  const collected = list
    .filter(file => MD_EXT_RE.test(file.name) || CSV_EXT_RE.test(file.name) || IMAGE_EXT_RE.test(file.name))
    .map(file => ({
      path: (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name,
      file,
    }))
  return packCollectedFiles('imported-bundle', collected)
}
