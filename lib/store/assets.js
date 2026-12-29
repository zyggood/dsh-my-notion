/**
 * SHA-256 deduplicated image asset store for `lib/store.js`.
 *
 * @module dsh-my-notion/lib/store/assets
 */

import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

/** Maximum upload size per image asset: 10 MiB. */
export const MAX_ASSET_BYTES = 10 * 1024 * 1024

/** Allowed MIME types mapped to safe canonical extensions. */
export const ALLOWED_ASSET_MIMES = Object.freeze({
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
})

/** Reverse extension -> MIME lookup for serving assets. */
export const EXT_TO_MIME = Object.freeze({
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
})

/** Strict SHA-256 asset ID pattern (prevents path traversal). */
export const ASSET_ID_RE = /^[a-f0-9]{64}\.(png|jpg|jpeg|webp|gif|svg)$/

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
    saveAsset(bytes, mimeType) {
      const normalized = normalizeMime(mimeType)
      const ext = ALLOWED_ASSET_MIMES[normalized]
      if (!ext) {
        return { ok: false, error: { code: 'unsupported-mime', message: `unsupported image MIME type: ${normalized || 'unknown'}` } }
      }
      const buf = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes)
      if (buf.length === 0) {
        return { ok: false, error: { code: 'empty-asset', message: 'image data is empty' } }
      }
      if (buf.length > MAX_ASSET_BYTES) {
        return { ok: false, error: { code: 'asset-too-large', message: `image exceeds ${MAX_ASSET_BYTES} bytes` } }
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
          size: buf.length,
          sha256: hash,
          deduplicated,
        },
      }
    },

    /**
     * Read a stored image asset by strict SHA-256 filename ID.
     * @param {string} assetId
     */
    readAsset(assetId) {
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
      const ext = assetId.split('.').pop() || 'png'
      const mimeType = EXT_TO_MIME[ext] || 'application/octet-stream'
      const bytes = readFileSync(targetPath)
      return { ok: true, value: { assetId, mimeType, bytes } }
    },
  }
}
