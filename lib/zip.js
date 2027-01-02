/**
 * Minimal, zero-dependency PKZIP 2.0 reader & writer using Node.js built-ins.
 *
 * Supports STORE (0) and DEFLATE (8) with UTF-8 filenames (flag 0x0800),
 * CRC-32 verification, Zip-Slip protection, and decompression bomb caps.
 *
 * @module dsh-my-notion/lib/zip
 */

import path from 'node:path'
import zlib, { deflateRawSync, inflateRawSync } from 'node:zlib'

const SIG_LOCAL_HEADER = 0x04034b50
const SIG_CENTRAL_DIR = 0x02014b50
const SIG_EOCD = 0x06054b50

const FLAG_ENCRYPTED = 0x0001
const FLAG_UTF8 = 0x0800

const METHOD_STORE = 0
const METHOD_DEFLATE = 8

const VERSION_NEEDED = 20 // PKZIP 2.0
const VERSION_MADE_BY = 20

const DEFAULT_MAX_ENTRIES = 10_000
const DEFAULT_MAX_ENTRY_BYTES = 32 * 1024 * 1024
const DEFAULT_MAX_TOTAL_BYTES = 256 * 1024 * 1024
const MAX_EOCD_SCAN = 22 + 65_535

const INCOMPRESSIBLE_EXTS = new Set([
  'png', 'jpg', 'jpeg', 'webp', 'gif',
  'zip', 'gz', 'br', '7z', 'rar',
  'mp4', 'webm', 'mov', 'mp3', 'ogg', 'm4a', 'flac',
  'pdf', 'docx', 'xlsx', 'pptx', 'woff', 'woff2',
])

const hasNativeCrc32 = typeof zlib.crc32 === 'function'

const CRC32_TABLE = hasNativeCrc32
  ? null
  : (() => {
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

function crc32(buffer) {
  if (hasNativeCrc32) return zlib.crc32(buffer) >>> 0
  let c = 0xffffffff
  for (let i = 0; i < buffer.length; i += 1) {
    c = CRC32_TABLE[(c ^ buffer[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function isIncompressibleEntry(entryName) {
  const dot = entryName.lastIndexOf('.')
  if (dot === -1 || dot === entryName.length - 1) return false
  return INCOMPRESSIBLE_EXTS.has(entryName.slice(dot + 1).toLowerCase())
}

function toDosDateTime(date = new Date()) {
  const year = Math.min(2107, Math.max(1980, date.getUTCFullYear()))
  const month = date.getUTCMonth() + 1
  const day = date.getUTCDate()
  const hours = date.getUTCHours()
  const minutes = date.getUTCMinutes()
  const seconds = Math.floor(date.getUTCSeconds() / 2)
  const dosDate = ((year - 1980) << 9) | (month << 5) | day
  const dosTime = (hours << 11) | (minutes << 5) | seconds
  return { dosDate, dosTime }
}

function fail(code, message) {
  return { ok: false, error: { code, message } }
}

function normalizeEntryName(rawName, { allowTrailingSlash = false } = {}) {
  if (typeof rawName !== 'string') return null
  if (rawName.includes('\u0000')) return null
  let value = rawName.replace(/\\/g, '/')
  if (value.startsWith('/') || /^[A-Za-z]:/.test(value)) return null
  while (value.startsWith('./')) value = value.slice(2)
  if (!value) return null

  const isDir = value.endsWith('/')
  if (isDir && !allowTrailingSlash) return null

  const trimmed = isDir ? value.replace(/\/+$/g, '') : value
  if (!trimmed) return null

  const parts = trimmed.split('/')
  if (parts.some(part => !part || part === '.' || part === '..')) return null
  const normalized = path.posix.normalize(trimmed)
  if (!normalized || normalized === '.' || normalized === '..' || normalized.startsWith('../') || normalized.startsWith('/')) {
    return null
  }
  return isDir ? `${normalized}/` : normalized
}

function isMacJunk(entryPath) {
  const lower = entryPath.toLowerCase()
  return lower === '__macosx'
    || lower.startsWith('__macosx/')
    || lower === '.ds_store'
    || lower.endsWith('/.ds_store')
}

/**
 * Create a standard PKZIP 2.0 archive buffer from an iterable of entries.
 *
 * Accepts `{ name, data }` objects or `[name, data]` tuples.
 *
 * @param {Iterable<{ name: string, data: Buffer | Uint8Array } | [string, Buffer | Uint8Array]>} entries
 * @returns {Buffer}
 */
export function createZipBuffer(entries) {
  const { dosDate, dosTime } = toDosDateTime(new Date())
  const localChunks = []
  const centralChunks = []
  let offset = 0
  let entryCount = 0

  for (const item of entries) {
    const rawName = Array.isArray(item) ? item[0] : item?.name
    const rawData = Array.isArray(item) ? item[1] : item?.data
    const name = normalizeEntryName(rawName, { allowTrailingSlash: false })
    if (!name) {
      throw new Error(`unsafe zip entry name: ${String(rawName)}`)
    }

    const nameBytes = Buffer.from(name, 'utf8')
    const data = Buffer.isBuffer(rawData) ? rawData : Buffer.from(rawData ?? [])
    const crc = crc32(data)

    let method = METHOD_STORE
    let payload = data
    if (data.length > 0 && !isIncompressibleEntry(name)) {
      const deflated = deflateRawSync(data)
      if (deflated.length < data.length) {
        method = METHOD_DEFLATE
        payload = deflated
      }
    }

    const localHeader = Buffer.alloc(30)
    localHeader.writeUInt32LE(SIG_LOCAL_HEADER, 0)
    localHeader.writeUInt16LE(VERSION_NEEDED, 4)
    localHeader.writeUInt16LE(FLAG_UTF8, 6)
    localHeader.writeUInt16LE(method, 8)
    localHeader.writeUInt16LE(dosTime, 10)
    localHeader.writeUInt16LE(dosDate, 12)
    localHeader.writeUInt32LE(crc, 14)
    localHeader.writeUInt32LE(payload.length, 18)
    localHeader.writeUInt32LE(data.length, 22)
    localHeader.writeUInt16LE(nameBytes.length, 26)
    localHeader.writeUInt16LE(0, 28) // extra field length

    localChunks.push(localHeader, nameBytes, payload)

    const centralHeader = Buffer.alloc(46)
    centralHeader.writeUInt32LE(SIG_CENTRAL_DIR, 0)
    centralHeader.writeUInt16LE(VERSION_MADE_BY, 4)
    centralHeader.writeUInt16LE(VERSION_NEEDED, 6)
    centralHeader.writeUInt16LE(FLAG_UTF8, 8)
    centralHeader.writeUInt16LE(method, 10)
    centralHeader.writeUInt16LE(dosTime, 12)
    centralHeader.writeUInt16LE(dosDate, 14)
    centralHeader.writeUInt32LE(crc, 16)
    centralHeader.writeUInt32LE(payload.length, 20)
    centralHeader.writeUInt32LE(data.length, 24)
    centralHeader.writeUInt16LE(nameBytes.length, 28)
    centralHeader.writeUInt16LE(0, 30) // extra length
    centralHeader.writeUInt16LE(0, 32) // comment length
    centralHeader.writeUInt16LE(0, 34) // disk number start
    centralHeader.writeUInt16LE(0, 36) // internal file attrs
    centralHeader.writeUInt32LE(0, 38) // external file attrs
    centralHeader.writeUInt32LE(offset, 42) // local header offset

    centralChunks.push(centralHeader, nameBytes)

    offset += localHeader.length + nameBytes.length + payload.length
    entryCount += 1
  }

  const centralDirSize = centralChunks.reduce((sum, chunk) => sum + chunk.length, 0)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(SIG_EOCD, 0)
  eocd.writeUInt16LE(0, 4) // disk number
  eocd.writeUInt16LE(0, 6) // central dir start disk
  eocd.writeUInt16LE(entryCount, 8)
  eocd.writeUInt16LE(entryCount, 10)
  eocd.writeUInt32LE(centralDirSize, 12)
  eocd.writeUInt32LE(offset, 16)
  eocd.writeUInt16LE(0, 20) // comment length

  const totalBytes = offset + centralDirSize + eocd.length
  return Buffer.concat([...localChunks, ...centralChunks, eocd], totalBytes)
}

/**
 * Parse and validate a PKZIP 2.0 archive buffer into safe file entries.
 *
 * @param {Buffer | Uint8Array} input
 * @param {{ maxEntries?: number, maxEntryBytes?: number, maxTotalBytes?: number }} [options]
 * @returns {{ ok: true, value: { entries: Array<{ path: string, data: Buffer }> } } | { ok: false, error: { code: string, message: string } }}
 */
export function readZipBuffer(input, options = {}) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input ?? [])
  const maxEntries = Number.isFinite(options.maxEntries) ? options.maxEntries : DEFAULT_MAX_ENTRIES
  const maxEntryBytes = Number.isFinite(options.maxEntryBytes) ? options.maxEntryBytes : DEFAULT_MAX_ENTRY_BYTES
  const maxTotalBytes = Number.isFinite(options.maxTotalBytes) ? options.maxTotalBytes : DEFAULT_MAX_TOTAL_BYTES

  if (buf.length < 22) {
    return fail('zip-corrupt', 'Archive is too small to be a valid ZIP file')
  }

  const minOffset = Math.max(0, buf.length - MAX_EOCD_SCAN)
  let eocdOffset = -1
  for (let i = buf.length - 22; i >= minOffset; i -= 1) {
    if (buf.readUInt32LE(i) !== SIG_EOCD) continue
    const commentLen = buf.readUInt16LE(i + 20)
    if (i + 22 + commentLen === buf.length) {
      eocdOffset = i
      break
    }
  }
  if (eocdOffset === -1) {
    return fail('zip-corrupt', 'End of Central Directory record not found')
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10)
  const centralDirSize = buf.readUInt32LE(eocdOffset + 12)
  const centralDirOffset = buf.readUInt32LE(eocdOffset + 16)

  if (totalEntries > maxEntries) {
    return fail('zip-limit-exceeded', `ZIP archive contains too many entries (${totalEntries} > ${maxEntries})`)
  }
  if (centralDirOffset + centralDirSize > eocdOffset) {
    return fail('zip-corrupt', 'ZIP central directory bounds are invalid')
  }

  const entries = []
  let cursor = centralDirOffset
  let totalBytes = 0

  for (let i = 0; i < totalEntries; i += 1) {
    if (cursor + 46 > eocdOffset) {
      return fail('zip-corrupt', 'Truncated ZIP central directory entry')
    }
    if (buf.readUInt32LE(cursor) !== SIG_CENTRAL_DIR) {
      return fail('zip-corrupt', 'Invalid ZIP central directory signature')
    }

    const flags = buf.readUInt16LE(cursor + 8)
    const method = buf.readUInt16LE(cursor + 10)
    const expectedCrc = buf.readUInt32LE(cursor + 16)
    const compressedSize = buf.readUInt32LE(cursor + 20)
    const uncompressedSize = buf.readUInt32LE(cursor + 24)
    const nameLen = buf.readUInt16LE(cursor + 28)
    const extraLen = buf.readUInt16LE(cursor + 30)
    const commentLen = buf.readUInt16LE(cursor + 32)
    const localHeaderOffset = buf.readUInt32LE(cursor + 42)

    const nameEnd = cursor + 46 + nameLen
    const entryEnd = nameEnd + extraLen + commentLen
    if (entryEnd > eocdOffset) {
      return fail('zip-corrupt', 'Truncated ZIP central directory metadata')
    }

    const rawName = buf.subarray(cursor + 46, nameEnd).toString('utf8')
    cursor = entryEnd

    if (flags & FLAG_ENCRYPTED) {
      return fail('zip-unsupported', `Encrypted ZIP entries are not supported: ${rawName}`)
    }
    if (method !== METHOD_STORE && method !== METHOD_DEFLATE) {
      return fail('zip-unsupported', `Unsupported ZIP compression method (${method}) for: ${rawName}`)
    }

    const normalized = normalizeEntryName(rawName, { allowTrailingSlash: true })
    if (!normalized) {
      return fail('zip-unsafe-path', `Unsafe path inside ZIP archive: ${rawName}`)
    }
    if (normalized.endsWith('/') || isMacJunk(normalized)) {
      continue
    }

    if (uncompressedSize > maxEntryBytes) {
      return fail('zip-limit-exceeded', `ZIP entry exceeds max size (${normalized})`)
    }
    if (localHeaderOffset + 30 > buf.length) {
      return fail('zip-corrupt', `Invalid local header offset for: ${normalized}`)
    }
    if (buf.readUInt32LE(localHeaderOffset) !== SIG_LOCAL_HEADER) {
      return fail('zip-corrupt', `Invalid local header signature for: ${normalized}`)
    }

    const localNameLen = buf.readUInt16LE(localHeaderOffset + 26)
    const localExtraLen = buf.readUInt16LE(localHeaderOffset + 28)
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen
    const dataEnd = dataStart + compressedSize
    if (dataEnd > buf.length) {
      return fail('zip-corrupt', `Truncated ZIP entry payload for: ${normalized}`)
    }

    const compressed = buf.subarray(dataStart, dataEnd)
    let data
    if (method === METHOD_STORE) {
      data = Buffer.from(compressed)
    } else {
      try {
        data = inflateRawSync(compressed, { maxOutputLength: maxEntryBytes + 1 })
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error)
        if (/buffer length|maxOutputLength/i.test(message)) {
          return fail('zip-limit-exceeded', `ZIP entry exceeds max decompressed size (${normalized})`)
        }
        return fail('zip-corrupt', `Failed to decompress ZIP entry (${normalized}): ${message}`)
      }
    }

    if (data.length > maxEntryBytes) {
      return fail('zip-limit-exceeded', `ZIP entry exceeds max decompressed size (${normalized})`)
    }
    totalBytes += data.length
    if (totalBytes > maxTotalBytes) {
      return fail('zip-limit-exceeded', `ZIP archive exceeds max total decompressed size`)
    }

    const actualCrc = crc32(data)
    if (actualCrc !== expectedCrc) {
      return fail('zip-corrupt', `CRC-32 mismatch for ZIP entry: ${normalized}`)
    }

    entries.push({ path: normalized, data })
  }

  return { ok: true, value: { entries } }
}
