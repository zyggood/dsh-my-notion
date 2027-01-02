/**
 * SHA-256 deduplicated image asset store for `lib/store.js`.
 *
 * @module dsh-my-notion/lib/store/assets
 */

import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'

/** Maximum upload size per image asset: 10 MiB. */
export const MAX_ASSET_BYTES = 10 * 1024 * 1024

/** Maximum upload size per general file attachment: 25 MiB. */
export const MAX_FILE_BYTES = 25 * 1024 * 1024

/** Allowed image MIME types mapped to safe canonical extensions. */
export const ALLOWED_ASSET_MIMES = Object.freeze({
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
})

/** Allowed general document/media attachment MIME types mapped to safe canonical extensions. */
export const ALLOWED_FILE_MIMES = Object.freeze({
  'application/pdf': 'pdf',
  'text/plain': 'txt',
  'text/markdown': 'md',
  'text/csv': 'csv',
  'application/json': 'json',
  'application/zip': 'zip',
  'application/x-zip-compressed': 'zip',
  'audio/mpeg': 'mp3',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/ogg': 'ogg',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
})

/** Combined MIME allowlist for general file uploads (images + docs + media). */
export const ALL_ALLOWED_MIMES = Object.freeze({
  ...ALLOWED_ASSET_MIMES,
  ...ALLOWED_FILE_MIMES,
})

/** Reverse extension -> MIME lookup for serving image assets. */
export const EXT_TO_MIME = Object.freeze({
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
})

/** Reverse extension -> MIME lookup for serving all stored assets. */
export const ALL_EXT_TO_MIME = Object.freeze({
  ...EXT_TO_MIME,
  pdf: 'application/pdf',
  txt: 'text/plain; charset=utf-8',
  md: 'text/markdown; charset=utf-8',
  csv: 'text/csv; charset=utf-8',
  json: 'application/json; charset=utf-8',
  zip: 'application/zip',
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  mp4: 'video/mp4',
  webm: 'video/webm',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
})

/** Extensions safe to serve with `Content-Disposition: inline`. */
export const INLINE_ASSET_EXTS = Object.freeze(new Set([
  'png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'pdf', 'mp3', 'wav', 'ogg', 'mp4', 'webm',
]))

/** Strict SHA-256 asset ID pattern (prevents path traversal). */
export const ASSET_ID_RE = /^[a-f0-9]{64}\.(png|jpg|jpeg|webp|gif|svg|pdf|txt|md|csv|json|zip|mp3|wav|ogg|mp4|webm|docx|xlsx|pptx)$/

/**
 * Normalize a raw MIME string (stripping parameters such as `; charset=utf-8`).
 * @param {unknown} raw
 * @returns {string}
 */
export function normalizeMime(raw) {
  if (typeof raw !== 'string') return ''
  return raw.split(';')[0].trim().toLowerCase()
}

/**
 * Create asset storage methods bound to a directory.
 * @param {{ assetsDir: string }} deps
 */
export function createAssetsStore({ assetsDir }) {
  return {
    saveAsset(bytes, mimeType, { allowFiles = false } = {}) {
      const normalized = normalizeMime(mimeType)
      const allowMap = allowFiles ? ALL_ALLOWED_MIMES : ALLOWED_ASSET_MIMES
      const maxBytes = allowFiles ? MAX_FILE_BYTES : MAX_ASSET_BYTES
      const ext = allowMap[normalized]
      if (!ext) {
        return {
          ok: false,
          error: {
            code: 'unsupported-mime',
            message: allowFiles
              ? `unsupported file MIME type: ${normalized || 'unknown'}`
              : `unsupported image MIME type: ${normalized || 'unknown'}`,
          },
        }
      }
      const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes)
      if (buf.length === 0) {
        return { ok: false, error: { code: 'empty-asset', message: allowFiles ? 'file data is empty' : 'image data is empty' } }
      }
      if (buf.length > maxBytes) {
        return { ok: false, error: { code: 'asset-too-large', message: `${allowFiles ? 'file' : 'image'} exceeds ${maxBytes} bytes` } }
      }

      const hash = createHash('sha256').update(buf).digest('hex')
      const assetId = `${hash}.${ext}`
      const targetPath = path.resolve(assetsDir, assetId)
      if (path.dirname(targetPath) !== assetsDir) {
        return { ok: false, error: { code: 'invalid-asset-id', message: 'invalid asset path' } }
      }

      const deduplicated = existsSync(targetPath)
      if (!deduplicated) {
        writeFileSync(targetPath, buf)
      }

      return {
        ok: true,
        value: {
          assetId,
          url: `/api/dsh-my-notion/asset?id=${encodeURIComponent(assetId)}`,
          mimeType: normalized,
          ext,
          size: buf.length,
          sha256: hash,
          deduplicated,
        },
      }
    },

    saveFileAsset(bytes, mimeType) {
      return this.saveAsset(bytes, mimeType, { allowFiles: true })
    },

    /**
     * Resolve a stored asset's path and metadata without reading file bytes.
     * @param {string} assetId
     */
    resolveAssetInfo(assetId) {
      if (typeof assetId !== 'string' || !ASSET_ID_RE.test(assetId)) {
        return { ok: false, error: { code: 'invalid-asset-id', message: 'invalid asset id' } }
      }
      const targetPath = path.resolve(assetsDir, assetId)
      if (path.dirname(targetPath) !== assetsDir) {
        return { ok: false, error: { code: 'invalid-asset-id', message: 'invalid asset path' } }
      }
      if (!existsSync(targetPath)) {
        return { ok: false, error: { code: 'not-found', message: 'asset not found' } }
      }
      let st
      try {
        st = statSync(targetPath)
      } catch {
        return { ok: false, error: { code: 'not-found', message: 'asset not found' } }
      }
      if (!st.isFile()) {
        return { ok: false, error: { code: 'not-found', message: 'asset not found' } }
      }
      const ext = assetId.split('.').pop() || 'png'
      const mimeType = ALL_EXT_TO_MIME[ext] || 'application/octet-stream'
      return {
        ok: true,
        value: { assetId, ext, mimeType, inline: INLINE_ASSET_EXTS.has(ext), targetPath, size: st.size, mtimeMs: st.mtimeMs },
      }
    },

    /**
     * Read a stored image/file asset by strict SHA-256 filename ID.
     * @param {string} assetId
     */
    readAsset(assetId) {
      const info = this.resolveAssetInfo(assetId)
      if (!info.ok) return info
      const bytes = readFileSync(info.value.targetPath)
      return { ok: true, value: { assetId: info.value.assetId, ext: info.value.ext, mimeType: info.value.mimeType, inline: info.value.inline, bytes } }
    },
  }
}
