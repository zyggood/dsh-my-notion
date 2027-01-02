/**
 * Lazy `<script async>` loader for the full TipTap editor chunk.
 *
 * Uses zero `eval` / `new Function` (strict CSP safe) and passes the boot
 * shell's captured `require` so React hooks remain 100% single-instance.
 */
import { BOOTSTRAP_URL, CHUNK_VERSION, EDITOR_CHUNK_URL } from './nav'
import type { EditorChunkModule } from './types'

type RequireFn = (specifier: string) => unknown
type ChunkFactory = (require: RequireFn) => EditorChunkModule

interface ChunkRegistry {
  factories: Record<string, ChunkFactory>
  register(version: string, factory: ChunkFactory): void
}

declare global {
  interface Window {
    __DSH_MY_NOTION_CHUNKS__?: ChunkRegistry
    __DSH_MY_NOTION_BOOT_CACHE__?: { at: number; data: Record<string, unknown> }
  }
}

let cachedModule: EditorChunkModule | null = null
let cachedHash: string | null = null
let inflightPromise: Promise<EditorChunkModule> | null = null
let capturedRequire: RequireFn | null = null

export function bindShellRequire(req: RequireFn): void {
  capturedRequire = req
}

function getRegistry(): ChunkRegistry {
  if (!window.__DSH_MY_NOTION_CHUNKS__) {
    window.__DSH_MY_NOTION_CHUNKS__ = {
      factories: {},
      register(version: string, factory: ChunkFactory) {
        this.factories[version] = factory
      },
    }
  }
  return window.__DSH_MY_NOTION_CHUNKS__
}

async function fetchChunkHash(): Promise<string> {
  try {
    const res = await fetch(BOOTSTRAP_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}',
    })
    if (!res.ok) return CHUNK_VERSION
    const json = await res.json()
    if (json?.ok && json.value && typeof json.value === 'object') {
      window.__DSH_MY_NOTION_BOOT_CACHE__ = { at: Date.now(), data: json.value as Record<string, unknown> }
      if (typeof json.value.chunkHash === 'string' && json.value.chunkHash) {
        return json.value.chunkHash
      }
    }
  } catch {
    // Fall back to package version query.
  }
  return CHUNK_VERSION
}

function evaluateRegisteredFactory(): EditorChunkModule | null {
  const reg = getRegistry()
  const factory = reg.factories[CHUNK_VERSION] ?? Object.values(reg.factories)[0]
  if (typeof factory !== 'function') return null
  if (!capturedRequire) {
    throw new Error('dsh-my-notion shell require was not bound before loading editor chunk')
  }
  const mod = factory(capturedRequire)
  if (!mod || typeof mod.Workspace !== 'function') {
    throw new Error('dsh-my-notion editor chunk did not export Workspace')
  }
  return mod
}

export function getLoadedEditorChunk(): EditorChunkModule | null {
  return cachedModule
}

function clearGlobalFactories(): void {
  const reg = typeof window !== 'undefined' ? window.__DSH_MY_NOTION_CHUNKS__ : undefined
  if (!reg?.factories) return
  for (const key of Object.keys(reg.factories)) {
    delete reg.factories[key]
  }
}

export function loadEditorChunk(forceRetry = false): Promise<EditorChunkModule> {
  if (cachedModule && !forceRetry) return Promise.resolve(cachedModule)
  if (inflightPromise && !forceRetry) return inflightPromise

  inflightPromise = (async () => {
    const cacheTag = await fetchChunkHash()
    if (!forceRetry && cachedModule && cachedHash === cacheTag) {
      return cachedModule
    }
    const url = `${EDITOR_CHUNK_URL}?v=${encodeURIComponent(cacheTag)}${forceRetry ? `&t=${Date.now()}` : ''}`

    clearGlobalFactories()

    await new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>('script[data-dsh-my-notion-chunk="editor"]')
      if (existing) existing.remove()

      const script = document.createElement('script')
      script.async = true
      script.src = url
      script.dataset.dshMyNotionChunk = 'editor'
      script.onload = () => resolve()
      script.onerror = () => reject(new Error(`Failed to load ${url}`))
      document.head.appendChild(script)
    })

    const loaded = evaluateRegisteredFactory()
    if (!loaded) {
      throw new Error('Editor chunk loaded but did not register a factory')
    }
    cachedModule = loaded
    cachedHash = cacheTag
    return loaded
  })().finally(() => {
    inflightPromise = null
  })

  return inflightPromise
}

export function cleanupChunkScripts(): void {
  const existing = document.querySelector<HTMLScriptElement>('script[data-dsh-my-notion-chunk="editor"]')
  if (existing) existing.remove()
  cachedModule = null
  cachedHash = null
  inflightPromise = null
  clearGlobalFactories()
}
