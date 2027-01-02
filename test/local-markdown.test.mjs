import assert from 'node:assert/strict'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { createAgentToolDefs } from '../lib/agent-tools.js'
import { docToMarkdown } from '../lib/content.js'
import {
  encodeLocalId,
  normalizeRelPath,
  parseLocalId,
  resolveSafeLocalPath,
  splitFrontmatterRaw,
  validateLocalRootPath,
} from '../lib/local-markdown.js'
import { createChunkReader, createRouteDefs, ROUTES } from '../lib/routes.js'
import { createNotionService } from '../lib/service.js'
import { createNotionStore } from '../lib/store.js'
import { markdownToDoc } from '../shared/markdown-doc.js'

let tmpDir
let dataDir
let vaultDir
let outsideDir
let store
let service
let byPath

beforeEach(() => {
  tmpDir = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-local-md-'))
  dataDir = path.join(tmpDir, 'state')
  vaultDir = path.join(tmpDir, 'vault')
  outsideDir = path.join(tmpDir, 'outside')
  mkdirSync(dataDir, { recursive: true })
  mkdirSync(vaultDir, { recursive: true })
  mkdirSync(outsideDir, { recursive: true })

  const fakeChunk = path.join(tmpDir, 'editor-chunk.js')
  writeFileSync(fakeChunk, '// stub', 'utf8')

  store = createNotionStore(dataDir)
  const chunkReader = createChunkReader(fakeChunk, '0.3.3')
  service = createNotionService({
    store,
    readWorkspaces: () => [{ path: vaultDir, name: 'Vault' }],
    getChunkInfo: () => chunkReader.getInfo(),
  })
  const defs = createRouteDefs({ service, chunkReader })
  byPath = new Map(defs.map(d => [d.path, d]))
})

afterEach(() => {
  store?.close()
  if (tmpDir) rmSync(tmpDir, { recursive: true, force: true })
})

function mountVault(name = 'My Vault') {
  const res = service.createSpace({
    name,
    storageKind: 'local_markdown',
    localRootPath: vaultDir,
  })
  assert.equal(res.ok, true, JSON.stringify(res))
  return res.value
}

async function postRoute(routePath, body = {}) {
  const def = byPath.get(routePath)
  const res = await def.fetch(new Request(`http://localhost${routePath}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }))
  return { status: res.status, json: await res.json() }
}

describe('Local Markdown folder spaces — security & path confinement', () => {
  it('rejects filesystem roots, system dirs, missing dirs, traversal, and reserved Windows names', () => {
    const rootPath = path.parse(tmpDir).root
    assert.equal(validateLocalRootPath(rootPath).ok, false)
    assert.equal(validateLocalRootPath(path.join(tmpDir, 'does-not-exist')).ok, false)

    const sysCandidate = process.platform === 'win32'
      ? (process.env.SystemRoot || 'C:\\Windows')
      : '/etc'
    if (existsSync(sysCandidate)) {
      assert.equal(validateLocalRootPath(sysCandidate).ok, false)
    }

    assert.equal(normalizeRelPath('../secret.md'), null)
    assert.equal(normalizeRelPath('/abs/path.md'), null)
    assert.equal(normalizeRelPath('C:\\Windows\\win.ini'), null)
    assert.equal(normalizeRelPath('CON.md'), null)
    assert.equal(normalizeRelPath('docs/NUL.md'), null)
    assert.equal(normalizeRelPath('docs/guide.md'), 'docs/guide.md')
    assert.equal(normalizeRelPath('docs\\sub\\note.md'), 'docs/sub/note.md')
  })

  it('produces URL-safe colon-free deterministic IDs', () => {
    const id = encodeLocalId('sp_abc123', 'file', 'docs/中文笔记.md')
    assert.equal(id.includes(':'), false)
    assert.ok(id.startsWith('lmdfile.sp_abc123.'))
    const parsed = parseLocalId(id)
    assert.deepEqual(parsed, {
      entryKind: 'file',
      spaceId: 'sp_abc123',
      relPath: 'docs/中文笔记.md',
    })
  })

  it('blocks symlinks that escape the mounted root', (t) => {
    const secretFile = path.join(outsideDir, 'secret.md')
    writeFileSync(secretFile, '# Secret', 'utf8')
    const linkPath = path.join(vaultDir, 'escape.md')
    try {
      symlinkSync(secretFile, linkPath)
    } catch {
      t.skip('symlink creation requires elevated privilege on this host')
      return
    }
    const res = resolveSafeLocalPath(vaultDir, 'escape.md', { mustExist: true })
    assert.equal(res.ok, false)
    assert.equal(res.error.code, 'invalid-path')
  })
})

describe('Local Markdown folder spaces — scanning, reading & round-trip fidelity', () => {
  it('scans nested .md/.markdown files & empty folders while ignoring .git/node_modules/code-only dirs, and unmounts safely', () => {
    mkdirSync(path.join(vaultDir, '.git'), { recursive: true })
    writeFileSync(path.join(vaultDir, '.git', 'HEAD'), 'ref: refs/heads/main', 'utf8')
    mkdirSync(path.join(vaultDir, 'node_modules', 'pkg'), { recursive: true })
    writeFileSync(path.join(vaultDir, 'node_modules', 'pkg', 'README.md'), '# Ignore me', 'utf8')
    mkdirSync(path.join(vaultDir, 'src'), { recursive: true })
    writeFileSync(path.join(vaultDir, 'src', 'index.js'), 'export default 1', 'utf8')
    mkdirSync(path.join(vaultDir, 'empty-dir'), { recursive: true })
    mkdirSync(path.join(vaultDir, 'docs', 'guides'), { recursive: true })
    writeFileSync(path.join(vaultDir, 'README.md'), '# Home\n', 'utf8')
    writeFileSync(path.join(vaultDir, 'docs', 'guides', 'setup.markdown'), '# Setup\n', 'utf8')

    const space = mountVault()
    const boot = service.bootstrap()
    assert.equal(boot.ok, true)
    const spacePages = boot.value.pages.filter(p => p.spaceId === space.id)
    const rels = spacePages.map(p => p.localRelPath).sort()
    assert.deepEqual(rels, ['README.md', 'docs', 'docs/guides', 'docs/guides/setup.markdown', 'empty-dir'])

    // Zero metadata files created inside mounted vault!
    assert.ok(!readdirSync(vaultDir).some(n => n.startsWith('.my-notion')))

    // Unmounting must NEVER delete local files on disk.
    const del = service.deleteSpace({ id: space.id })
    assert.equal(del.ok, true)
    assert.equal(existsSync(path.join(vaultDir, 'README.md')), true)
    assert.equal(existsSync(path.join(vaultDir, 'docs', 'guides', 'setup.markdown')), true)
  })

  it('parses frontmatter verbatim, Obsidian ![[image]] embeds, relative images, wiki-links & real backlinks', () => {
    mkdirSync(path.join(vaultDir, 'assets'), { recursive: true })
    const pngBytes = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])
    writeFileSync(path.join(vaultDir, 'assets', 'pic.png'), pngBytes)

    const targetMd = '\uFEFF---\r\ntitle: Target\r\ntags: [a, b]\r\n---\r\n\r\nHello world\r\n'
    writeFileSync(path.join(vaultDir, 'Target.md'), targetMd, 'utf8')
    const sourceMd = 'See [[Target]] and ![[pic.png|Diagram]] and ![Rel](./assets/pic.png)\n'
    writeFileSync(path.join(vaultDir, 'Source.md'), sourceMd, 'utf8')

    const space = mountVault()
    const targetId = encodeLocalId(space.id, 'file', 'Target.md')
    const sourceId = encodeLocalId(space.id, 'file', 'Source.md')

    const targetBundle = service.getPage({ id: targetId })
    assert.equal(targetBundle.ok, true)
    assert.equal(targetBundle.value.page.rawMarkdown, targetMd)
    assert.equal(targetBundle.value.page.frontmatterRaw, '---\r\ntitle: Target\r\ntags: [a, b]\r\n---\r\n')
    assert.equal(targetBundle.value.backlinks.length, 1)
    assert.equal(targetBundle.value.backlinks[0].id, sourceId)

    const sourceBundle = service.getPage({ id: sourceId })
    assert.equal(sourceBundle.ok, true)
    const nodes = JSON.stringify(sourceBundle.value.page.contentJson)
    assert.ok(nodes.includes('"type":"pageLink"'))
    assert.ok(nodes.includes('"type":"image"'))
    assert.ok(nodes.includes('/api/dsh-my-notion/local-asset?spaceId='))

    // Rich mode save preserves BOM, CRLF, YAML frontmatter, AND Obsidian ![[...]] embeds verbatim!
    const richUpdate = service.savePage({
      id: targetId,
      contentJson: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: 'Updated body' }] },
          {
            type: 'image',
            attrs: {
              src: `/api/dsh-my-notion/local-asset?spaceId=${encodeURIComponent(space.id)}&path=${encodeURIComponent('assets/pic.png')}`,
              alt: 'Diagram',
              obsidianEmbed: '![[pic.png|Diagram]]',
            },
          },
          {
            type: 'image',
            attrs: {
              src: `/api/dsh-my-notion/local-asset?spaceId=${encodeURIComponent(space.id)}&path=${encodeURIComponent('assets/pic.png')}`,
              alt: 'Relative',
            },
          },
        ],
      },
    })
    assert.equal(richUpdate.ok, true)
    const onDisk = readFileSync(path.join(vaultDir, 'Target.md'), 'utf8')
    assert.ok(onDisk.startsWith('\uFEFF---\r\ntitle: Target\r\ntags: [a, b]\r\n---\r\n'))
    assert.ok(onDisk.includes('Updated body'))
    assert.ok(onDisk.includes('![[pic.png|Diagram]]'))
    assert.ok(onDisk.includes('![Relative](./assets/pic.png)'))
    assert.ok(!onDisk.includes('/api/dsh-my-notion/local-asset'))

    // Source mode writes byte-for-byte with zero reformatting.
    const rawExact = '#   Keep  Spacing\r\n\r\n* item 1\r\n  * nested\r\n'
    const srcSave = service.savePage({ id: sourceId, rawMarkdown: rawExact })
    assert.equal(srcSave.ok, true)
    assert.equal(readFileSync(path.join(vaultDir, 'Source.md'), 'utf8'), rawExact)
  })

  it('serializes fileAttachment cleanly and preserves obsidianEmbed on parse in shared/markdown-doc.js', () => {
    const doc = markdownToDoc('![[diagram.png|My Diagram]]\n', {
      resolveImage: (src) => `/local/${src}`,
    })
    assert.equal(doc.content[0].type, 'image')
    assert.equal(doc.content[0].attrs.src, '/local/diagram.png')
    assert.equal(doc.content[0].attrs.alt, 'My Diagram')
    assert.equal(doc.content[0].attrs.obsidianEmbed, '![[diagram.png|My Diagram]]')

    const rt = docToMarkdown(doc)
    assert.equal(rt, '![[diagram.png|My Diagram]]\n')

    const md = docToMarkdown({
      type: 'doc',
      content: [
        { type: 'fileAttachment', attrs: { name: 'report.pdf', url: '/api/dsh-my-notion/local-asset?path=report.pdf' } },
      ],
    })
    assert.equal(md, '[report.pdf](/api/dsh-my-notion/local-asset?path=report.pdf)\n')
  })
})

describe('Local Markdown folder spaces — conflicts, CRUD, trash, search, graph & agent tools', () => {
  it('detects external conflicts (409) and allows force overwrite', async () => {
    const filePath = path.join(vaultDir, 'note.md')
    writeFileSync(filePath, 'v1\n', 'utf8')
    const space = mountVault()
    const id = encodeLocalId(space.id, 'file', 'note.md')
    const initial = service.getPage({ id })
    const initialHash = initial.value.page.localHash

    // Simulate external IDE modification.
    writeFileSync(filePath, 'v2 from IDE\n', 'utf8')

    const conflict = await postRoute(ROUTES.pagesSave, {
      id,
      rawMarkdown: 'v2 from editor\n',
      expectedHash: initialHash,
    })
    assert.equal(conflict.status, 409)
    assert.equal(conflict.json.ok, false)
    assert.equal(conflict.json.error.code, 'conflict')
    assert.equal(conflict.json.error.diskMarkdown, 'v2 from IDE\n')
    assert.equal(readFileSync(filePath, 'utf8'), 'v2 from IDE\n')

    const forced = await postRoute(ROUTES.pagesSave, {
      id,
      rawMarkdown: 'v2 forced\n',
      expectedHash: initialHash,
      force: true,
    })
    assert.equal(forced.status, 200)
    assert.equal(forced.json.ok, true)
    assert.equal(readFileSync(filePath, 'utf8'), 'v2 forced\n')
  })

  it('supports create, rename (including case-only), folder rename, move, cycle rejection & recoverable trash', () => {
    const space = mountVault()
    const folderA = service.createLocalFolder({ spaceId: space.id, name: 'docs' })
    assert.equal(folderA.ok, true)
    const folderB = service.createLocalFolder({ spaceId: space.id, parentId: folderA.value.page.id, name: 'sub' })
    assert.equal(folderB.ok, true)

    // Cycle move rejected.
    const cycle = service.movePage({
      id: folderA.value.page.id,
      targetSpaceId: space.id,
      targetParentId: folderB.value.page.id,
    })
    assert.equal(cycle.ok, false)
    assert.equal(cycle.error.code, 'cycle-detected')

    // Create file & rename (including case-only).
    const created = service.createPage({ spaceId: space.id, parentId: folderA.value.page.id, title: 'readme' })
    assert.equal(created.ok, true)
    const renamed = service.savePage({ id: created.value.page.id, title: 'Guide' })
    assert.equal(renamed.ok, true)
    assert.equal(renamed.value.page.renamedFromId, created.value.page.id)
    assert.equal(existsSync(path.join(vaultDir, 'docs', 'Guide.md')), true)

    const caseRenamed = service.savePage({ id: renamed.value.page.id, title: 'guide' })
    assert.equal(caseRenamed.ok, true)
    assert.ok(readdirSync(path.join(vaultDir, 'docs')).includes('guide.md'))

    // Move into subfolder.
    const moved = service.movePage({
      id: caseRenamed.value.page.id,
      targetSpaceId: space.id,
      targetParentId: folderB.value.page.id,
    })
    assert.equal(moved.ok, true)
    assert.equal(moved.value.localRelPath, 'docs/sub/guide.md')

    // Recoverable Trash leaves zero junk inside vaultDir!
    const trashed = service.trashPage({ id: moved.value.id })
    assert.equal(trashed.ok, true)
    assert.equal(existsSync(path.join(vaultDir, 'docs', 'sub', 'guide.md')), false)

    const trashList = service.listTrash()
    assert.equal(trashList.ok, true)
    const entry = trashList.value.find(item => item.localRelPath === 'docs/sub/guide.md')
    assert.ok(entry)

    const restored = service.restorePage({ id: entry.id })
    assert.equal(restored.ok, true)
    assert.equal(existsSync(path.join(vaultDir, 'docs', 'sub', 'guide.md')), true)

    // Trash & purge permanently.
    const trashedAgain = service.trashPage({ id: restored.value.id })
    assert.equal(trashedAgain.ok, true)
    const entry2 = service.listTrash().value.find(item => item.localRelPath === 'docs/sub/guide.md')
    const purged = service.purgePage({ id: entry2.id })
    assert.equal(purged.ok, true)
    assert.equal(service.listTrash().value.length, 0)
  })

  it('supports CJK/English search, knowledge graph, and DSH Agent tools preserving raw Markdown', async () => {
    writeFileSync(path.join(vaultDir, '架构设计.md'), '# 架构\n\n参见 [[接口文档]]。\n', 'utf8')
    writeFileSync(path.join(vaultDir, '接口文档.md'), '# 接口\n\nLocal Markdown API spec.\n', 'utf8')

    const space = mountVault('Project Docs')
    const tools = new Map(createAgentToolDefs(service).map(t => [t.name, t]))

    // Search (CJK + English).
    const cjkHit = await tools.get('my_notion_search').execute({ query: '架构', spaceId: space.id })
    assert.equal(cjkHit.count, 1)
    assert.equal(cjkHit.results[0].title, '架构设计')

    const enHit = service.search('Markdown API', { spaceId: space.id })
    assert.equal(enHit.ok, true)
    assert.equal(enHit.value.length, 1)

    // Graph.
    const graph = service.getGraph({ spaceId: space.id })
    assert.equal(graph.ok, true)
    assert.equal(graph.value.nodes.length, 2)
    assert.equal(graph.value.edges.length, 1)

    // List spaces reports storageKind & localRootPath.
    const listed = await tools.get('my_notion_list_spaces').execute({})
    const found = listed.spaces.find(s => s.id === space.id)
    assert.equal(found.storageKind, 'local_markdown')
    assert.equal(found.localRootPath, path.resolve(vaultDir))

    // Agent create & append write raw Markdown directly.
    const created = await tools.get('my_notion_create_page').execute({
      spaceId: space.id,
      title: 'AgentNote',
      markdown: '---\nauthor: bot\n---\n\nInitial line.\n',
    })
    const appended = await tools.get('my_notion_append_page').execute({
      pageId: created.id,
      markdown: '## Follow-up\n- [ ] Check diff',
      mode: 'append',
    })
    assert.equal(appended.mode, 'append')
    const raw = readFileSync(path.join(vaultDir, 'AgentNote.md'), 'utf8')
    assert.ok(raw.startsWith('---\nauthor: bot\n---'))
    assert.ok(raw.includes('Initial line.'))
    assert.ok(raw.includes('## Follow-up\n- [ ] Check diff'))

    // Replace preserves existing frontmatter if incoming omits it.
    await tools.get('my_notion_append_page').execute({
      pageId: created.id,
      markdown: 'Replaced content.\n',
      mode: 'replace',
    })
    const replaced = readFileSync(path.join(vaultDir, 'AgentNote.md'), 'utf8')
    assert.ok(replaced.startsWith('---\nauthor: bot\n---'))
    assert.ok(replaced.includes('Replaced content.'))
    assert.ok(!replaced.includes('Initial line.'))
  })
})
