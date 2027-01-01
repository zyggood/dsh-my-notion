import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { createBackup, inspectBackup, validateBackupIntegrity } from '../lib/backup.js'
import { exportToFolder, exportToZipBuffer, sanitizeSegment, syncMirror, validateOutputFilePath } from '../lib/export-mirror.js'
import { importMarkdownBuffer, importMarkdownFolder, markdownToDoc, parseFrontmatter } from '../lib/import-markdown.js'
import { createNotionStore } from '../lib/store.js'
import { createZipBuffer, readZipBuffer } from '../lib/zip.js'

let tmpRoot
let store

beforeEach(() => {
  tmpRoot = mkdtempSync(path.join(os.tmpdir(), 'dsh-my-notion-phase3-'))
  store = createNotionStore(path.join(tmpRoot, 'data'))
})

afterEach(() => {
  store?.close()
  store = null
  if (tmpRoot) {
    rmSync(tmpRoot, { recursive: true, force: true })
    tmpRoot = null
  }
})

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

function writeText(filePath, text) {
  mkdirSync(path.dirname(filePath), { recursive: true })
  writeFileSync(filePath, text, 'utf8')
}

function writeBytes(filePath, bytes) {
  mkdirSync(path.dirname(filePath), { recursive: true })
  writeFileSync(filePath, bytes)
}

function walkFiles(root, current = root, out = []) {
  if (!existsSync(root)) return out
  for (const entry of readdirSync(current, { withFileTypes: true })) {
    const fullPath = path.join(current, entry.name)
    if (entry.isDirectory()) {
      walkFiles(root, fullPath, out)
    } else if (entry.isFile()) {
      out.push(path.relative(root, fullPath).split(path.sep).join('/'))
    }
  }
  return out.sort()
}

function findAll(nodes, predicate, out = []) {
  if (!Array.isArray(nodes)) return out
  for (const node of nodes) {
    if (!node || typeof node !== 'object') continue
    if (predicate(node)) out.push(node)
    if (Array.isArray(node.content)) findAll(node.content, predicate, out)
  }
  return out
}

function parseCsv(text) {
  const rows = []
  let row = []
  let field = ''
  let inQuotes = false

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]
    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"'
        i += 1
      } else if (char === '"') {
        inQuotes = false
      } else {
        field += char
      }
      continue
    }
    if (char === '"') {
      inQuotes = true
    } else if (char === ',') {
      row.push(field)
      field = ''
    } else if (char === '\r' || char === '\n') {
      if (char === '\r' && text[i + 1] === '\n') i += 1
      row.push(field)
      field = ''
      rows.push(row)
      row = []
    } else {
      field += char
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  return rows
}

function makeDoc(content) {
  return { type: 'doc', content }
}

function textDoc(text) {
  return makeDoc([{ type: 'paragraph', content: [{ type: 'text', text }] }])
}

describe('sanitizeSegment', () => {
  it('removes Windows-illegal characters and trailing dots/spaces', () => {
    assert.equal(sanitizeSegment('a<>:"/\\|?*b'), 'ab')
    assert.equal(sanitizeSegment('control\u0000\u0001\u001fname'), 'controlname')
    assert.equal(sanitizeSegment('name...   '), 'name')
    assert.equal(sanitizeSegment('   '), 'untitled')
    assert.equal(sanitizeSegment('..'), 'untitled')
    assert.equal(sanitizeSegment(''), 'untitled')
  })

  it('prefixes Windows reserved base names, including before an extension', () => {
    for (const name of ['CON', 'prn', 'AUX', 'NUL', 'COM1', 'com9', 'LPT1', 'lpt9']) {
      assert.equal(sanitizeSegment(name), `_${name}`)
      assert.equal(sanitizeSegment(`${name}.txt`), `_${name}.txt`)
    }
    assert.equal(sanitizeSegment('CONSOLE.md'), 'CONSOLE.md')
    assert.equal(sanitizeSegment('COM0.md'), 'COM0.md')
  })
})

describe('exportToFolder', () => {
  it('exports one page subtree with frontmatter, relative asset links, and copied assets', () => {
    const space = store.createSpace({ name: 'Export Space', icon: '📦' })
    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 4, 5, 6, 7])
    const saved = store.saveAsset(png, 'image/png')
    assert.equal(saved.ok, true)
    const assetId = saved.value.assetId
    const assetUrl = `/api/dsh-my-notion/asset?download=1&id=${encodeURIComponent(assetId)}`
    const assetLink = `/api/dsh-my-notion/asset?id=${encodeURIComponent(assetId)}&inline=1`

    const parent = store.createPage({
      spaceId: space.id,
      title: 'Parent: "Notes" <draft>',
      contentJson: makeDoc([
        { type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Overview' }] },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Download the ' },
            { type: 'text', text: 'asset', marks: [{ type: 'link', attrs: { href: assetLink } }] },
          ],
        },
        { type: 'image', attrs: { src: assetUrl, alt: 'diagram' } },
      ]),
    })
    const child = store.createPage({
      spaceId: space.id,
      parentId: parent.id,
      title: 'Child Page',
      contentJson: textDoc('Child body'),
    })

    const targetDir = path.join(tmpRoot, 'single-page-export')
    const result = exportToFolder(store, {
      scope: 'page',
      pageId: parent.id,
      targetDir,
      includeAssets: true,
      format: 'folder',
    })

    assert.equal(result.ok, true)
    assert.equal(result.value.format, 'folder')
    assert.equal(result.value.pagesExported, 2)
    assert.equal(result.value.databasesExported, 0)
    assert.equal(result.value.assetsCopied, 1)
    assert.equal(result.value.filesWritten, 3)
    const bundleDir = result.value.outputPath
    assert.equal(path.dirname(bundleDir), targetDir)
    assert.equal(path.basename(bundleDir), 'Parent Notes draft')
    // No loose files spilled directly into targetDir.
    assert.deepEqual(readdirSync(targetDir), ['Parent Notes draft'])
    assert.deepEqual(walkFiles(bundleDir), [
      `Parent Notes draft.md`,
      `Parent Notes draft/Child Page.md`,
      `assets/${assetId}`,
    ].sort())

    const parentMarkdown = readFileSync(path.join(bundleDir, 'Parent Notes draft.md'), 'utf8')
    const parsed = parseFrontmatter(parentMarkdown)
    assert.equal(parsed.meta.id, parent.id)
    assert.equal(parsed.meta.title, 'Parent: "Notes" <draft>')
    assert.equal(parsed.meta.space, 'Export Space')
    assert.equal(parsed.meta.icon, null)
    assert.match(parentMarkdown, /^---\n/)
    assert.ok(parentMarkdown.includes('createdAt:'))
    assert.ok(parentMarkdown.includes('updatedAt:'))
    assert.ok(parsed.body.includes('## Overview'))
    assert.ok(parsed.body.includes('![diagram](assets/' + assetId + ')'))
    assert.ok(parsed.body.includes(`[asset](assets/${assetId})`))
    assert.equal(parsed.body.includes('/api/dsh-my-notion/asset'), false)

    const childMarkdown = readFileSync(path.join(bundleDir, 'Parent Notes draft', 'Child Page.md'), 'utf8')
    assert.ok(childMarkdown.includes(`assets/${assetId}`) === false)
    assert.ok(childMarkdown.includes('Child body'))
    assert.deepEqual(readFileSync(path.join(bundleDir, 'assets', assetId)), png)
    assert.equal(store.getPageRaw(child.id).parentId, parent.id)

    // Default format is ZIP: single self-contained archive inside targetDir.
    const zipTargetDir = path.join(tmpRoot, 'single-page-zip-export')
    const zipRes = exportToFolder(store, {
      scope: 'page',
      pageId: parent.id,
      targetDir: zipTargetDir,
      includeAssets: true,
    })
    assert.equal(zipRes.ok, true)
    assert.equal(zipRes.value.format, 'zip')
    assert.equal(path.basename(zipRes.value.outputPath), 'Parent Notes draft.zip')
    assert.ok(zipRes.value.bundleBytes > 0)
    assert.deepEqual(readdirSync(zipTargetDir), ['Parent Notes draft.zip'])
    const parsedZip = readZipBuffer(readFileSync(zipRes.value.outputPath))
    assert.equal(parsedZip.ok, true)
    assert.deepEqual(
      parsedZip.value.entries.map(e => e.path).sort(),
      ['Parent Notes draft.md', 'Parent Notes draft/Child Page.md', `assets/${assetId}`].sort(),
    )

    // Second export to the same directory deduplicates with (2) suffix.
    const zipRes2 = exportToFolder(store, {
      scope: 'page',
      pageId: parent.id,
      targetDir: zipTargetDir,
      includeAssets: true,
    })
    assert.equal(zipRes2.ok, true)
    assert.equal(path.basename(zipRes2.value.outputPath), 'Parent Notes draft (2).zip')
  })

  it('exports a space and all spaces with nested folder hierarchy', () => {
    const work = store.createSpace({ name: 'Work Space', icon: '💼' })
    const project = store.createPage({
      spaceId: work.id,
      title: 'Project',
      contentJson: textDoc('Project body'),
    })
    store.createPage({
      spaceId: work.id,
      parentId: project.id,
      title: 'Design',
      contentJson: textDoc('Design body'),
    })

    const spaceDir = path.join(tmpRoot, 'space-export')
    const spaceResult = exportToFolder(store, {
      scope: 'space',
      spaceId: work.id,
      targetDir: spaceDir,
      includeAssets: false,
      format: 'folder',
    })
    assert.equal(spaceResult.ok, true)
    assert.equal(spaceResult.value.pagesExported, 2)
    assert.deepEqual(walkFiles(spaceResult.value.outputPath), [
      'Project.md',
      'Project/Design.md',
    ])

    const allDir = path.join(tmpRoot, 'all-export')
    const allResult = exportToFolder(store, {
      scope: 'all',
      targetDir: allDir,
      includeAssets: false,
      format: 'folder',
    })
    assert.equal(allResult.ok, true)
    assert.equal(allResult.value.pagesExported, 3)
    const allFiles = walkFiles(allResult.value.outputPath)
    assert.ok(allFiles.includes('Work Space/Project.md'))
    assert.ok(allFiles.includes('Work Space/Project/Design.md'))
    assert.ok(allFiles.includes('Personal/Welcome to My Notion.md'))
  })

  it('deduplicates sibling filenames deterministically', () => {
    const space = store.createSpace({ name: 'Collisions', icon: '📁' })
    store.createPage({ spaceId: space.id, title: 'Duplicate: Page*', contentJson: textDoc('one') })
    store.createPage({ spaceId: space.id, title: 'Duplicate Page?', contentJson: textDoc('two') })
    store.createPage({ spaceId: space.id, title: 'Duplicate "Page"', contentJson: textDoc('three') })

    const targetDir = path.join(tmpRoot, 'collision-export')
    const result = exportToFolder(store, {
      scope: 'space',
      spaceId: space.id,
      targetDir,
      includeAssets: false,
      format: 'folder',
    })
    assert.equal(result.ok, true)
    assert.deepEqual(walkFiles(result.value.outputPath), [
      'Duplicate Page (2).md',
      'Duplicate Page (3).md',
      'Duplicate Page.md',
    ])
    assert.ok(readFileSync(path.join(result.value.outputPath, 'Duplicate Page.md'), 'utf8').includes('one'))
    assert.ok(readFileSync(path.join(result.value.outputPath, 'Duplicate Page (2).md'), 'utf8').includes('two'))
    assert.ok(readFileSync(path.join(result.value.outputPath, 'Duplicate Page (3).md'), 'utf8').includes('three'))
  })

  it('exports a database page as Markdown plus an RFC 4180 CSV sibling', () => {
    const space = store.createSpace({ name: 'Databases', icon: '🗃️' })
    const created = store.createDatabase({
      spaceId: space.id,
      title: 'CSV Database',
      template: 'blank',
    })
    assert.equal(created.ok, true)
    const database = created.value.database
    const rowTitle = 'Comma, "quote"\nline'
    const rowText = 'alpha, "beta"\nline'
    const row = store.createDatabaseRow({
      databaseId: database.id,
      title: rowTitle,
      properties: {
        text: rowText,
        done: true,
      },
    })
    assert.equal(row.ok, true)

    const targetDir = path.join(tmpRoot, 'database-export')
    const result = exportToFolder(store, {
      scope: 'space',
      spaceId: space.id,
      targetDir,
      includeAssets: false,
      format: 'folder',
    })
    assert.equal(result.ok, true)
    assert.equal(result.value.databasesExported, 1)
    assert.ok(walkFiles(result.value.outputPath).includes('CSV Database.md'))
    assert.ok(walkFiles(result.value.outputPath).includes('CSV Database.csv'))

    const markdown = readFileSync(path.join(result.value.outputPath, 'CSV Database.md'), 'utf8')
    assert.equal(parseFrontmatter(markdown).meta.title, 'CSV Database')

    const csvText = readFileSync(path.join(result.value.outputPath, 'CSV Database.csv'), 'utf8')
    assert.ok(csvText.includes('"Comma, ""quote""\nline"'))
    assert.ok(csvText.includes('"alpha, ""beta""\nline"'))
    const rows = parseCsv(csvText)
    assert.deepEqual(rows[0], ['Title', 'Text', 'Select', 'Date', 'Done'])
    assert.equal(rows.length, 2)
    assert.deepEqual(rows[1], [rowTitle, rowText, '', '', 'true'])
  })

  it('rejects invalid scopes, missing identifiers, and root/empty targets', () => {
    assert.equal(exportToFolder(store, { scope: 'bogus', targetDir: path.join(tmpRoot, 'x') }).ok, false)
    assert.equal(exportToFolder(store, { scope: 'page', targetDir: path.join(tmpRoot, 'x') }).ok, false)
    assert.equal(exportToFolder(store, { scope: 'space', targetDir: path.join(tmpRoot, 'x') }).ok, false)
    assert.equal(exportToFolder(store, { scope: 'all', targetDir: '' }).ok, false)
    assert.equal(exportToFolder(store, {
      scope: 'all',
      targetDir: path.parse(tmpRoot).root,
    }).ok, false)
    assert.equal(exportToFolder(store, {
      scope: 'all',
      targetDir: '/etc/dsh-my-notion-export-test',
    }).error.code, 'unsafe-target-dir')
  })
})

describe('syncMirror', () => {
  it('writes a manifest, skips unchanged files, prunes stale files/dirs, and preserves user files', () => {
    const space = store.createSpace({ name: 'Mirror', icon: '🪞' })
    const parent = store.createPage({
      spaceId: space.id,
      title: 'Mirror Root',
      contentJson: textDoc('root body'),
    })
    const child = store.createPage({
      spaceId: space.id,
      parentId: parent.id,
      title: 'Old Child',
      contentJson: textDoc('child body'),
    })
    const targetDir = path.join(tmpRoot, 'mirror-target')
    mkdirSync(targetDir, { recursive: true })
    writeText(path.join(targetDir, 'keep-me.txt'), 'unrelated user content')

    const first = syncMirror(store, {
      scope: 'space',
      spaceId: space.id,
      targetDir,
      includeAssets: false,
    })
    assert.equal(first.ok, true)
    assert.equal(first.value.written, 2)
    assert.equal(first.value.unchanged, 0)
    assert.equal(first.value.pruned, 0)
    assert.equal(existsSync(first.value.manifestPath), true)
    assert.equal(readFileSync(path.join(targetDir, 'Mirror Root.md'), 'utf8').includes('root body'), true)
    assert.equal(existsSync(path.join(targetDir, 'Mirror Root', 'Old Child.md')), true)

    const manifest = JSON.parse(readFileSync(first.value.manifestPath, 'utf8'))
    assert.equal(manifest.version, 1)
    for (const digest of Object.values(manifest.files)) {
      assert.match(String(digest), /^[a-f0-9]{64}$/)
    }
    assert.equal(Object.keys(manifest.files).some(file => file === 'keep-me.txt'), false)

    const second = syncMirror(store, {
      scope: 'space',
      spaceId: space.id,
      targetDir,
      includeAssets: false,
    })
    assert.equal(second.ok, true)
    assert.equal(second.value.written, 0)
    assert.equal(second.value.unchanged, 2)
    assert.equal(second.value.pruned, 0)
    assert.equal(readFileSync(path.join(targetDir, 'keep-me.txt'), 'utf8'), 'unrelated user content')

    store.savePage(child.id, { title: 'Renamed Child' })
    const renamed = syncMirror(store, {
      scope: 'space',
      spaceId: space.id,
      targetDir,
      includeAssets: false,
    })
    assert.equal(renamed.ok, true)
    assert.equal(renamed.value.written, 1)
    assert.equal(renamed.value.pruned, 1)
    assert.equal(existsSync(path.join(targetDir, 'Mirror Root', 'Old Child.md')), false)
    assert.equal(existsSync(path.join(targetDir, 'Mirror Root', 'Renamed Child.md')), true)
    assert.equal(existsSync(path.join(targetDir, 'keep-me.txt')), true)

    store.trashPage(child.id)
    const trashed = syncMirror(store, {
      scope: 'space',
      spaceId: space.id,
      targetDir,
      includeAssets: false,
    })
    assert.equal(trashed.ok, true)
    assert.equal(trashed.value.pruned, 1)
    assert.equal(existsSync(path.join(targetDir, 'Mirror Root', 'Renamed Child.md')), false)
    assert.equal(existsSync(path.join(targetDir, 'Mirror Root')), false)
    assert.equal(existsSync(path.join(targetDir, 'keep-me.txt')), true)

    const traversalTarget = path.join(tmpRoot, 'outside.txt')
    writeText(traversalTarget, 'must survive')
    const currentManifest = JSON.parse(readFileSync(trashed.value.manifestPath, 'utf8'))
    currentManifest.files['../outside.txt'] = sha256(Buffer.from('must survive'))
    writeText(trashed.value.manifestPath, JSON.stringify(currentManifest))
    const traversalSync = syncMirror(store, {
      scope: 'space',
      spaceId: space.id,
      targetDir,
      includeAssets: false,
    })
    assert.equal(traversalSync.ok, true)
    assert.equal(existsSync(traversalTarget), true)
  })

  it('rejects empty, root, UNC root, and system paths safely', () => {
    assert.equal(syncMirror(store, { scope: 'all', targetDir: '' }).ok, false)
    assert.equal(syncMirror(store, {
      scope: 'all',
      targetDir: path.parse(tmpRoot).root,
    }).error.code, 'unsafe-target-dir')
    assert.equal(syncMirror(store, {
      scope: 'all',
      targetDir: '\\\\server\\share',
    }).error.code, 'unsafe-target-dir')
    assert.equal(syncMirror(store, {
      scope: 'all',
      targetDir: '/etc/dsh-my-notion-mirror-test',
    }).error.code, 'unsafe-target-dir')
  })
})

describe('Markdown import helpers', () => {
  it('parses frontmatter with CRLF, quoted scalars, booleans, numbers, and empty values', () => {
    const markdown = '\uFEFF---\r\n'
      + 'title: "Quoted: title"\r\n'
      + "icon: '📝'\r\n"
      + 'published: true\r\n'
      + 'draft: false\r\n'
      + 'count: 42\r\n'
      + 'ratio: -1.5e2\r\n'
      + 'empty:\r\n'
      + 'nothing: null\r\n'
      + 'escaped: "line\\nnext"\r\n'
      + '---\r\n'
      + 'Body line\r\n'
    const parsed = parseFrontmatter(markdown)
    assert.equal(parsed.meta.title, 'Quoted: title')
    assert.equal(parsed.meta.icon, '📝')
    assert.equal(parsed.meta.published, true)
    assert.equal(parsed.meta.draft, false)
    assert.equal(parsed.meta.count, 42)
    assert.equal(parsed.meta.ratio, -150)
    assert.equal(parsed.meta.empty, '')
    assert.equal(parsed.meta.nothing, null)
    assert.equal(parsed.meta.escaped, 'line\nnext')
    assert.equal(parsed.body, 'Body line\r\n')

    const emptyFrontmatter = parseFrontmatter('---\n---\nBody')
    assert.deepEqual(emptyFrontmatter.meta, {})
    assert.equal(emptyFrontmatter.body, 'Body')

    const noFrontmatter = '# Plain\n\nText'
    const plain = parseFrontmatter(noFrontmatter)
    assert.deepEqual(plain.meta, {})
    assert.equal(plain.body, noFrontmatter)
  })

  it('converts headings, paragraphs, inline marks, lists, callouts, code, rules, and images', () => {
    const markdown = [
      '# H1',
      '## H2',
      '### H3',
      '#### H4',
      '',
      '**bold** *italic* _ital2_ ~~strike~~ `code` [link](https://example.com/path?q=1)',
      '',
      '- one',
      '  - nested',
      '- two',
      '',
      '3. third',
      '4. fourth',
      '',
      '- [x] done',
      '- [ ] open',
      '',
      '> [!NOTE]',
      '> callout **body**',
      '',
      '> [!WARNING]',
      '> careful',
      '',
      '> plain quote',
      '',
      '```js',
      'const value = 1',
      '```',
      '',
      '---',
      '',
      '![alt](local.png)',
    ].join('\n')

    const doc = markdownToDoc(markdown, {
      resolveImage(src, alt) {
        assert.equal(src, 'local.png')
        assert.equal(alt, 'alt')
        return '/api/dsh-my-notion/asset?id=resolved.png'
      },
    })
    assert.equal(doc.type, 'doc')
    const headings = doc.content.filter(node => node.type === 'heading')
    assert.deepEqual(headings.map(node => node.attrs.level), [1, 2, 3, 3])

    const textNodes = findAll(doc.content, node => node.type === 'text')
    const byText = new Map(textNodes.map(node => [node.text, node]))
    assert.equal(byText.get('bold').marks[0].type, 'bold')
    assert.equal(byText.get('italic').marks[0].type, 'italic')
    assert.equal(byText.get('ital2').marks[0].type, 'italic')
    assert.equal(byText.get('strike').marks[0].type, 'strike')
    assert.equal(byText.get('code').marks[0].type, 'code')
    assert.equal(byText.get('link').marks[0].type, 'link')
    assert.equal(byText.get('link').marks[0].attrs.href, 'https://example.com/path?q=1')

    const bullet = doc.content.find(node => node.type === 'bulletList')
    assert.ok(bullet)
    assert.equal(bullet.content[0].type, 'listItem')
    assert.ok(findAll(bullet.content[0].content, node => node.type === 'bulletList').length > 0)
    const ordered = doc.content.find(node => node.type === 'orderedList')
    assert.equal(ordered.attrs.start, 3)
    assert.equal(ordered.content[0].type, 'listItem')
    const task = doc.content.find(node => node.type === 'taskList')
    assert.equal(task.content[0].type, 'taskItem')
    assert.equal(task.content[0].attrs.checked, true)
    assert.equal(task.content[1].attrs.checked, false)

    const callouts = doc.content.filter(node => node.type === 'callout')
    assert.equal(callouts.length, 2)
    assert.equal(callouts[0].attrs.emoji, '💡')
    assert.ok(JSON.stringify(callouts[0]).includes('callout'))
    assert.equal(callouts[1].attrs.emoji, '⚠️')
    const quote = doc.content.find(node => node.type === 'blockquote')
    assert.ok(quote)
    assert.ok(JSON.stringify(quote).includes('plain quote'))

    const code = doc.content.find(node => node.type === 'codeBlock')
    assert.equal(code.attrs.language, 'js')
    assert.equal(code.content[0].text, 'const value = 1')
    assert.ok(doc.content.some(node => node.type === 'horizontalRule'))
    const image = doc.content.find(node => node.type === 'image')
    assert.equal(image.attrs.src, '/api/dsh-my-notion/asset?id=resolved.png')
    assert.equal(image.attrs.alt, 'alt')
  })

  it('always returns a valid empty document and clamps unsupported heading levels', () => {
    assert.deepEqual(markdownToDoc(''), {
      type: 'doc',
      content: [{ type: 'paragraph' }],
    })
    const doc = markdownToDoc('---\ntitle: Hidden\n---\n\n###### Deep')
    assert.deepEqual(doc, {
      type: 'doc',
      content: [{
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Deep' }],
      }],
    })
  })
})

describe('importMarkdownFolder', () => {
  it('imports nested Markdown folders, ingests safe local images, and blocks traversal', () => {
    const sourceDir = path.join(tmpRoot, 'fixture', 'source')
    const pngBytes = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 21, 22, 23])
    const secretBytes = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 99, 100])
    writeBytes(path.join(sourceDir, 'assets', 'pic.png'), pngBytes)
    writeBytes(path.join(tmpRoot, 'secret.png'), secretBytes)

    writeText(path.join(sourceDir, 'index.md'), [
      '---',
      'title: "Imported Home"',
      'icon: "🏠"',
      '---',
      '# Imported Home',
      '',
      'Local ![pic](assets/pic.png)',
      '',
      'Duplicate ![again](./assets/pic.png)',
      '',
      'Traversal ![secret](../../secret.png)',
      '',
      'Remote ![remote](https://example.com/pic.png)',
      '',
      'Data ![data](data:image/png;base64,AAAA)',
      '',
      'API ![api](/api/dsh-my-notion/asset?id=not-local)',
    ].join('\n'))
    writeText(path.join(sourceDir, 'extra.md'), [
      '# Extra Page',
      '',
      '![cached](assets/pic.png)',
    ].join('\n'))
    writeText(path.join(sourceDir, 'guide', 'README.md'), [
      '---',
      'title: "Guide"',
      'icon: "📘"',
      '---',
      '## Guide body',
    ].join('\n'))
    writeText(path.join(sourceDir, 'guide', 'detail.md'), '# Detail')
    writeText(path.join(sourceDir, 'notes', 'child.md'), '# Child')
    writeText(path.join(sourceDir, '.git', 'hidden.md'), '# Hidden Git Page')
    writeText(path.join(sourceDir, 'assets', 'ignored.md'), '# Ignored Assets Page')

    const space = store.createSpace({ name: 'Import Space', icon: '📥' })
    const result = importMarkdownFolder(store, {
      spaceId: space.id,
      sourceDir,
    })
    assert.equal(result.ok, true)
    assert.equal(result.value.importedPages, 6)
    assert.equal(result.value.assetsImported, 1)
    assert.ok(result.value.skipped > 0)

    const pages = store.listPagesMeta({ spaceId: space.id, includeInlineDatabases: true })
    assert.equal(pages.length, 6)
    const byTitle = new Map(pages.map(page => [page.title, page]))
    for (const title of ['Imported Home', 'Extra Page', 'Guide', 'Detail', 'notes', 'Child']) {
      assert.ok(byTitle.has(title), `missing imported page ${title}`)
    }
    assert.equal(byTitle.has('Hidden Git Page'), false)
    assert.equal(byTitle.has('Ignored Assets Page'), false)

    const home = byTitle.get('Imported Home')
    const extra = byTitle.get('Extra Page')
    const guide = byTitle.get('Guide')
    const notes = byTitle.get('notes')
    const child = byTitle.get('Child')
    assert.equal(home.parentId, null)
    assert.equal(home.icon, '🏠')
    assert.equal(extra.parentId, home.id)
    assert.equal(guide.parentId, home.id)
    assert.equal(guide.icon, '📘')
    assert.equal(notes.parentId, home.id)
    assert.equal(child.parentId, notes.id)

    const homeDoc = store.getPageRaw(home.id).contentJson
    const images = findAll(homeDoc.content, node => node.type === 'image')
    assert.equal(images.length, 6)
    const localImages = images.filter((node) => {
      if (!String(node.attrs.src).includes('/api/dsh-my-notion/asset?')) return false
      const id = new URL(node.attrs.src, 'http://localhost').searchParams.get('id')
      return /^[a-f0-9]{64}\.png$/.test(String(id))
    })
    assert.equal(localImages.length, 2)
    assert.equal(localImages[0].attrs.src, localImages[1].attrs.src)

    const assetId = new URL(localImages[0].attrs.src, 'http://localhost').searchParams.get('id')
    assert.match(assetId, /^[a-f0-9]{64}\.png$/)
    assert.equal(assetId, `${sha256(pngBytes)}.png`)
    const storedAsset = store.readAsset(assetId)
    assert.equal(storedAsset.ok, true)
    assert.deepEqual(storedAsset.value.bytes, pngBytes)

    assert.equal(images.some(node => node.attrs.src === '../../secret.png'), true)
    assert.equal(images.some(node => node.attrs.src === 'https://example.com/pic.png'), true)
    assert.equal(images.some(node => node.attrs.src.startsWith('data:image/png')), true)
    assert.equal(images.some(node => node.attrs.src === '/api/dsh-my-notion/asset?id=not-local'), true)

    const extraDoc = store.getPageRaw(extra.id).contentJson
    const extraImage = findAll(extraDoc.content, node => node.type === 'image')[0]
    assert.equal(extraImage.attrs.src, localImages[0].attrs.src)

    const assetFiles = readdirSync(store.assetsDir).sort()
    assert.deepEqual(assetFiles, [assetId])
    assert.equal(existsSync(path.join(store.assetsDir, `${sha256(secretBytes)}.png`)), false)
  })

  it('validates source directories and space identifiers', () => {
    const space = store.createSpace({ name: 'Validation', icon: '✅' })
    const missing = importMarkdownFolder(store, {
      spaceId: space.id,
      sourceDir: path.join(tmpRoot, 'does-not-exist'),
    })
    assert.equal(missing.ok, false)

    const sourceDir = path.join(tmpRoot, 'empty-source')
    mkdirSync(sourceDir, { recursive: true })
    const noSpace = importMarkdownFolder(store, {
      spaceId: 'sp_missing',
      sourceDir,
    })
    assert.equal(noSpace.ok, false)
    assert.equal(noSpace.error.code, 'space-not-found')
  })

  it('roundtrips Export ZIP -> Import ZIP and Export Folder -> Import Folder without duplicate parents', () => {
    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 42, 43, 44])
    const saved = store.saveAsset(png, 'image/png')
    assert.equal(saved.ok, true)
    const srcSpace = store.createSpace({ name: 'Roundtrip Src', icon: '🔁' })
    const parent = store.createPage({
      spaceId: srcSpace.id,
      title: 'Parent Doc',
      contentJson: makeDoc([
        { type: 'paragraph', content: [{ type: 'text', text: 'Parent intro' }] },
        { type: 'image', attrs: { src: `/api/dsh-my-notion/asset?id=${saved.value.assetId}`, alt: 'pic' } },
      ]),
    })
    store.createPage({
      spaceId: srcSpace.id,
      parentId: parent.id,
      title: 'Child Doc',
      contentJson: textDoc('Child content'),
    })

    const outDir = path.join(tmpRoot, 'rt-out')
    const zipExport = exportToFolder(store, { scope: 'page', pageId: parent.id, targetDir: outDir, includeAssets: true, format: 'zip' })
    assert.equal(zipExport.ok, true)

    const zipTarget = store.createSpace({ name: 'RT Zip Target', icon: '📦' })
    const zipImport = importMarkdownFolder(store, { spaceId: zipTarget.id, sourcePath: zipExport.value.outputPath })
    assert.equal(zipImport.ok, true)
    assert.equal(zipImport.value.sourceKind, 'zip')
    assert.equal(zipImport.value.importedPages, 2)
    assert.equal(zipImport.value.assetsImported, 1)

    const zipPages = store.listPagesMeta({ spaceId: zipTarget.id })
    assert.equal(zipPages.length, 2)
    const zp = zipPages.find(p => p.title === 'Parent Doc')
    const zc = zipPages.find(p => p.title === 'Child Doc')
    assert.ok(zp && zc)
    assert.equal(zp.parentId, null)
    assert.equal(zc.parentId, zp.id)
    const zpImgs = findAll(store.getPageRaw(zp.id).contentJson.content, n => n.type === 'image')
    assert.equal(zpImgs.length, 1)
    assert.match(zpImgs[0].attrs.src, /^\/api\/dsh-my-notion\/asset\?id=/)

    const folderExport = exportToFolder(store, { scope: 'page', pageId: parent.id, targetDir: outDir, includeAssets: true, format: 'folder' })
    assert.equal(folderExport.ok, true)
    const folderTarget = store.createSpace({ name: 'RT Folder Target', icon: '📁' })
    const folderImport = importMarkdownFolder(store, { spaceId: folderTarget.id, sourcePath: folderExport.value.outputPath })
    assert.equal(folderImport.ok, true)
    assert.equal(folderImport.value.sourceKind, 'folder')
    assert.equal(folderImport.value.importedPages, 2)
    const fPages = store.listPagesMeta({ spaceId: folderTarget.id })
    assert.equal(fPages.length, 2)
    assert.equal(fPages.find(p => p.title === 'Child Doc').parentId, fPages.find(p => p.title === 'Parent Doc').id)
  })

  it('imports a single .md file with relative local image', () => {
    const dir = path.join(tmpRoot, 'single-md')
    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 7, 8, 9])
    writeBytes(path.join(dir, 'hero.png'), png)
    const mdFile = path.join(dir, 'Standalone Note.md')
    writeText(mdFile, 'Some body\n\n![hero](hero.png)\n')

    const space = store.createSpace({ name: 'Single File', icon: '📄' })
    const result = importMarkdownFolder(store, { spaceId: space.id, sourcePath: mdFile })
    assert.equal(result.ok, true)
    assert.equal(result.value.sourceKind, 'file')
    assert.equal(result.value.importedPages, 1)
    assert.equal(result.value.assetsImported, 1)

    const pages = store.listPagesMeta({ spaceId: space.id })
    assert.equal(pages.length, 1)
    assert.equal(pages[0].title, 'Standalone Note')
    const imgs = findAll(store.getPageRaw(pages[0].id).contentJson.content, n => n.type === 'image')
    assert.equal(imgs.length, 1)
    assert.match(imgs[0].attrs.src, /^\/api\/dsh-my-notion\/asset\?id=/)
  })

  it('imports a Notion-style nested ZIP, unwraps Export wrapper, strips UUIDs, and skips asset-only folders', () => {
    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 11, 22, 33])
    const uuid1 = '0123456789abcdef0123456789abcdef'
    const uuid2 = 'fedcba9876543210fedcba9876543210'
    const innerZip = createZipBuffer([
      {
        name: `Export-11112222-3333-4444-5555-666677778888/Project Plan ${uuid1}.md`,
        data: Buffer.from(`Plan text\n\n![shot](Project%20Plan%20${uuid1}/shot.png)\n`, 'utf8'),
      },
      {
        name: `Export-11112222-3333-4444-5555-666677778888/Project Plan ${uuid1}/shot.png`,
        data: png,
      },
      {
        name: `Export-11112222-3333-4444-5555-666677778888/Project Plan ${uuid1}/Sub Task ${uuid2}.md`,
        data: Buffer.from('Sub task detail\n', 'utf8'),
      },
      {
        name: `Export-11112222-3333-4444-5555-666677778888/MediaOnlyFolder/only.png`,
        data: png,
      },
    ])
    const outerZip = createZipBuffer([
      { name: 'Export-11112222-3333-4444-5555-666677778888-Part-1.zip', data: innerZip },
    ])
    const zipPath = path.join(tmpRoot, 'notion-export.zip')
    writeBytes(zipPath, outerZip)

    const space = store.createSpace({ name: 'Notion Import', icon: '📥' })
    const result = importMarkdownFolder(store, { spaceId: space.id, sourcePath: zipPath })
    assert.equal(result.ok, true)
    assert.equal(result.value.sourceKind, 'zip')
    assert.equal(result.value.importedPages, 2)
    assert.equal(result.value.assetsImported, 1)

    const pages = store.listPagesMeta({ spaceId: space.id })
    const plan = pages.find(p => p.title === 'Project Plan')
    const sub = pages.find(p => p.title === 'Sub Task')
    assert.ok(plan, 'expected stripped title Project Plan')
    assert.ok(sub, 'expected stripped title Sub Task')
    assert.equal(plan.parentId, null)
    assert.equal(sub.parentId, plan.id)
    assert.equal(pages.some(p => p.title === 'MediaOnlyFolder'), false)
  })
})

describe('importMarkdownBuffer', () => {
  it('imports ZIP buffer, folder bundle ZIP buffer, and single .md buffer', () => {
    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 51, 52, 53])
    const saved = store.saveAsset(png, 'image/png')
    assert.equal(saved.ok, true)
    const srcSpace = store.createSpace({ name: 'BufSrc', icon: '📤' })
    const parent = store.createPage({
      spaceId: srcSpace.id,
      title: 'Buffer Parent',
      contentJson: makeDoc([
        { type: 'paragraph', content: [{ type: 'text', text: 'Buffer body' }] },
        { type: 'image', attrs: { src: `/api/dsh-my-notion/asset?id=${saved.value.assetId}`, alt: 'img' } },
      ]),
    })
    store.createPage({
      spaceId: srcSpace.id,
      parentId: parent.id,
      title: 'Buffer Child',
      contentJson: textDoc('Child text'),
    })

    const outDir = path.join(tmpRoot, 'buf-export')
    const exported = exportToFolder(store, {
      scope: 'page',
      pageId: parent.id,
      targetDir: outDir,
      includeAssets: true,
      format: 'zip',
    })
    assert.equal(exported.ok, true)
    const zipBytes = readFileSync(exported.value.outputPath)

    const zipTarget = store.createSpace({ name: 'BufZipTarget', icon: '📥' })
    const zipRes = importMarkdownBuffer(store, {
      spaceId: zipTarget.id,
      filename: 'Buffer Parent.zip',
      kind: 'zip',
      buffer: zipBytes,
    })
    assert.equal(zipRes.ok, true)
    assert.equal(zipRes.value.sourceKind, 'zip')
    assert.equal(zipRes.value.importedPages, 2)
    assert.equal(zipRes.value.assetsImported, 1)
    const zipPages = store.listPagesMeta({ spaceId: zipTarget.id })
    assert.equal(zipPages.length, 2)
    assert.equal(zipPages.find(p => p.title === 'Buffer Child').parentId, zipPages.find(p => p.title === 'Buffer Parent').id)

    const folderTarget = store.createSpace({ name: 'BufFolderTarget', icon: '📁' })
    const folderRes = importMarkdownBuffer(store, {
      spaceId: folderTarget.id,
      filename: 'dropped-folder.zip',
      kind: 'folder',
      buffer: zipBytes,
    })
    assert.equal(folderRes.ok, true)
    assert.equal(folderRes.value.sourceKind, 'folder')
    assert.equal(folderRes.value.importedPages, 2)

    const mdTarget = store.createSpace({ name: 'BufMdTarget', icon: '📄' })
    const mdRes = importMarkdownBuffer(store, {
      spaceId: mdTarget.id,
      filename: 'Standalone Buffer.md',
      kind: 'file',
      buffer: Buffer.from('Hello buffer markdown\n', 'utf8'),
    })
    assert.equal(mdRes.ok, true)
    assert.equal(mdRes.value.sourceKind, 'file')
    assert.equal(mdRes.value.importedPages, 1)
    assert.equal(store.listPagesMeta({ spaceId: mdTarget.id })[0].title, 'Standalone Buffer')
  })

  it('rejects empty buffers and unsupported filenames', () => {
    const space = store.createSpace({ name: 'BufErr', icon: '⚠️' })
    assert.equal(importMarkdownBuffer(store, { spaceId: space.id, filename: 'a.md', buffer: Buffer.alloc(0) }).ok, false)
    assert.equal(importMarkdownBuffer(store, { spaceId: space.id, filename: 'a.txt', buffer: Buffer.from('x') }).error.code, 'unsupported-source')
  })

  it('imports exported database ZIP back as a real database without duplicate stub page', () => {
    const srcSpace = store.createSpace({ name: 'CsvSrc', icon: '🗃️' })
    const created = store.createDatabase({ spaceId: srcSpace.id, title: 'Roadmap DB', icon: '📊', template: 'blank' })
    assert.equal(created.ok, true)
    store.createDatabaseRow({
      databaseId: created.value.database.id,
      title: 'Alpha, "One"',
      properties: { text: 'First\nLine', done: true },
    })
    store.createDatabaseRow({
      databaseId: created.value.database.id,
      title: 'Beta',
      properties: { text: 'Second', done: false },
    })

    const outDir = path.join(tmpRoot, 'csv-rt')
    const exported = exportToFolder(store, {
      scope: 'space',
      spaceId: srcSpace.id,
      targetDir: outDir,
      includeAssets: false,
      format: 'zip',
    })
    assert.equal(exported.ok, true)

    const dstSpace = store.createSpace({ name: 'CsvDst', icon: '📥' })
    const imported = importMarkdownFolder(store, { spaceId: dstSpace.id, sourcePath: exported.value.outputPath })
    assert.equal(imported.ok, true)
    assert.equal(imported.value.importedDatabases, 1)
    assert.equal(imported.value.importedPages, 1)

    const pages = store.listPagesMeta({ spaceId: dstSpace.id, includeInlineDatabases: true })
    assert.equal(pages.length, 1)
    assert.equal(pages[0].kind, 'database')
    assert.equal(pages[0].title, 'Roadmap DB')
    assert.equal(pages[0].icon, '📊')

    const dbSummary = store.listDatabases().find(d => d.pageId === pages[0].id)
    assert.ok(dbSummary)
    const queried = store.queryDatabase({ databaseId: dbSummary.id })
    assert.equal(queried.ok, true)
    assert.equal(queried.value.totalCount, 2)
    const doneProp = queried.value.database.properties.find(p => p.name === 'Done')
    assert.equal(doneProp.type, 'checkbox')
    const rowAlpha = queried.value.rows.find(r => r.title === 'Alpha, "One"')
    assert.ok(rowAlpha)
    assert.equal(rowAlpha.properties[doneProp.id], true)
    const textProp = queried.value.database.properties.find(p => p.name === 'Text')
    assert.equal(rowAlpha.properties[textProp.id], 'First\nLine')
  })

  it('imports standalone CSV with type inference and Notion-style row Markdown bodies', () => {
    const space = store.createSpace({ name: 'CsvStandalone', icon: '📑' })
    const csv = [
      '\uFEFFName,Score,Done,Link,Due',
      'Task One,95,true,https://example.com,2026-12-27',
      'Task Two,42.5,false,https://openai.com,2026-12-30',
    ].join('\r\n')

    const res = importMarkdownBuffer(store, {
      spaceId: space.id,
      filename: 'Scores.csv',
      kind: 'file',
      buffer: Buffer.from(csv, 'utf8'),
    })
    assert.equal(res.ok, true)
    assert.equal(res.value.importedDatabases, 1)
    assert.equal(res.value.importedPages, 1)
    const dbPage = store.listPagesMeta({ spaceId: space.id, includeInlineDatabases: true })[0]
    const db = store.getDatabase(store.listDatabases().find(d => d.pageId === dbPage.id).id)
    const typeByName = Object.fromEntries(db.properties.map(p => [p.name, p.type]))
    assert.deepEqual(typeByName, {
      Name: 'title',
      Score: 'number',
      Done: 'checkbox',
      Link: 'url',
      Due: 'date',
    })

    // Notion-style ZIP with CSV + sibling folder containing per-row .md body.
    const uuid = '0123456789abcdef0123456789abcdef'
    const notionCsv = Buffer.from('Name,Done\r\nAlpha,true\r\nBeta,false\r\n', 'utf8')
    const notionZip = createZipBuffer([
      { name: `Tasks ${uuid}.csv`, data: notionCsv },
      { name: `Tasks ${uuid}/Alpha ${uuid}.md`, data: Buffer.from('# Alpha\n\nDetailed Alpha body.\n', 'utf8') },
      { name: `Tasks ${uuid}/Extra Note ${uuid}.md`, data: Buffer.from('# Extra Note\n\nNot a row.\n', 'utf8') },
    ])
    const notionSpace = store.createSpace({ name: 'NotionCsv', icon: '🗂️' })
    const nRes = importMarkdownBuffer(store, {
      spaceId: notionSpace.id,
      filename: 'notion.zip',
      kind: 'zip',
      buffer: notionZip,
    })
    assert.equal(nRes.ok, true)
    assert.equal(nRes.value.importedDatabases, 1)
    const nPages = store.listPagesMeta({ spaceId: notionSpace.id, includeInlineDatabases: true })
    const nDbPage = nPages.find(p => p.kind === 'database')
    assert.ok(nDbPage)
    assert.equal(nDbPage.title, 'Tasks')
    assert.ok(nPages.some(p => p.title === 'Extra Note' && p.parentId === nDbPage.id))
    const nDbId = store.listDatabases().find(d => d.pageId === nDbPage.id).id
    const nRows = store.queryDatabase({ databaseId: nDbId }).value.rows
    const alphaRow = nRows.find(r => r.title === 'Alpha')
    assert.ok(alphaRow)
    const alphaPageId = alphaRow.pageId ?? alphaRow.id
    assert.ok(JSON.stringify(store.getPageRaw(alphaPageId).contentJson).includes('Detailed Alpha body.'))
  })
})

describe('backup helpers', () => {
  it('creates a timestamped snapshot with manifest, database, and assets; inspects and validates it', () => {
    const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 31, 32, 33])
    const saved = store.saveAsset(png, 'image/png')
    assert.equal(saved.ok, true)
    const space = store.createSpace({ name: 'Backup Space', icon: '💾' })
    store.createPage({ spaceId: space.id, title: 'Backed Up Page', contentJson: textDoc('body') })

    const targetDir = path.join(tmpRoot, 'backups')
    const created = createBackup(store, { targetDir })
    assert.equal(created.ok, true)
    const { backupDir, manifestPath, manifest } = created.value
    assert.match(path.basename(backupDir), /^my-notion-backup-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z(?:-\d+)?$/)
    assert.equal(existsSync(manifestPath), true)
    assert.equal(existsSync(path.join(backupDir, 'workspace.sqlite')), true)
    assert.equal(existsSync(path.join(backupDir, 'assets', saved.value.assetId)), true)
    assert.equal(manifest.version, 1)
    assert.equal(manifest.sqliteSha256, sha256(readFileSync(path.join(backupDir, 'workspace.sqlite'))))
    assert.ok(manifest.spaceCount >= 2)
    assert.ok(manifest.pageCount >= 2)
    assert.equal(manifest.assetCount, 1)
    assert.equal(manifest.assets.length, 1)
    assert.equal(manifest.assets[0].path, saved.value.assetId)
    assert.equal(manifest.assets[0].sha256, saved.value.sha256)
    assert.equal(manifest.assets[0].size, png.length)

    const inspected = inspectBackup(backupDir)
    assert.equal(inspected.ok, true)
    assert.equal(inspected.value.sqliteExists, true)
    assert.equal(inspected.value.assetsDirExists, true)
    assert.deepEqual(inspected.value.manifest, manifest)

    const validated = validateBackupIntegrity(backupDir)
    assert.equal(validated.ok, true)
    assert.equal(validated.value.valid, true)
    assert.equal(validated.value.integrityCheck, 'ok')
    assert.equal(validated.value.sqliteSha256, manifest.sqliteSha256)
    assert.equal(validated.value.assetsChecked, 1)

    const second = createBackup(store, { targetDir })
    assert.equal(second.ok, true)
    assert.notEqual(second.value.backupDir, backupDir)
  })

  it('fails validation for a tampered database or asset', () => {
    const saved = store.saveAsset(Buffer.from([137, 80, 78, 71, 1, 2, 3]), 'image/png')
    const created = createBackup(store, { targetDir: path.join(tmpRoot, 'tamper-backups') })
    assert.equal(created.ok, true)

    appendFileSync(path.join(created.value.backupDir, 'workspace.sqlite'), Buffer.from('tampered'))
    const tamperedDb = validateBackupIntegrity(created.value.backupDir)
    assert.equal(tamperedDb.ok, false)
    assert.equal(tamperedDb.error.code, 'sqlite-hash-mismatch')

    const second = createBackup(store, { targetDir: path.join(tmpRoot, 'tamper-backups') })
    assert.equal(second.ok, true)
    writeFileSync(
      path.join(second.value.backupDir, 'assets', saved.value.assetId),
      Buffer.from([137, 80, 78, 71, 9, 9, 9]),
    )
    const tamperedAsset = validateBackupIntegrity(second.value.backupDir)
    assert.equal(tamperedAsset.ok, false)
    assert.equal(tamperedAsset.error.code, 'asset-hash-mismatch')
  })

  it('reports missing and corrupt manifests, and rejects invalid target directories', () => {
    const created = createBackup(store, { targetDir: path.join(tmpRoot, 'manifest-backups') })
    assert.equal(created.ok, true)
    const { backupDir, manifestPath } = created.value

    unlinkSync(manifestPath)
    const missing = inspectBackup(backupDir)
    assert.equal(missing.ok, false)
    assert.equal(missing.error.code, 'manifest-invalid')

    writeText(manifestPath, '{not json')
    const corrupt = inspectBackup(backupDir)
    assert.equal(corrupt.ok, false)
    assert.equal(corrupt.error.code, 'manifest-invalid')

    writeText(manifestPath, JSON.stringify({ version: 1 }))
    const incomplete = inspectBackup(backupDir)
    assert.equal(incomplete.ok, false)
    assert.equal(incomplete.error.code, 'manifest-invalid')

    assert.equal(createBackup(store, { targetDir: '' }).ok, false)
    assert.equal(createBackup(store, { targetDir: path.parse(tmpRoot).root }).ok, false)

    const sysDir = process.platform === 'win32'
      ? path.join(process.env.SystemRoot || 'C:\\Windows', 'Temp', 'dsh-my-notion-blocked-backup')
      : '/etc/dsh-my-notion-blocked-backup'
    const sysBlocked = createBackup(store, { targetDir: sysDir })
    assert.equal(sysBlocked.ok, false)
    assert.equal(sysBlocked.error.code, 'invalid-target-dir')

    const uncBlocked = createBackup(store, { targetDir: '\\\\server\\share' })
    assert.equal(uncBlocked.ok, false)
    assert.equal(uncBlocked.error.code, 'invalid-target-dir')
  })

  it('captures freshly committed WAL writes through store.backupTo and passes integrity check', () => {
    const space = store.createSpace({ name: 'Live WAL Space', icon: '⚡' })
    const page = store.createPage({
      spaceId: space.id,
      title: 'Fresh WAL Page',
      contentJson: textDoc('committed right before backup'),
    })
    assert.equal(typeof store.backupTo, 'function')

    const targetDir = path.join(tmpRoot, 'live-wal-backups')
    const created = createBackup(store, { targetDir })
    assert.equal(created.ok, true)

    const validated = validateBackupIntegrity(created.value.backupDir)
    assert.equal(validated.ok, true)
    assert.equal(validated.value.valid, true)

    const restoredDir = path.join(tmpRoot, 'restored-check')
    mkdirSync(restoredDir, { recursive: true })
    writeFileSync(
      path.join(restoredDir, 'workspace.sqlite'),
      readFileSync(path.join(created.value.backupDir, 'workspace.sqlite')),
    )
    const reopened = createNotionStore(restoredDir)
    try {
      const found = reopened.getPageRaw(page.id)
      assert.ok(found)
      assert.equal(found.title, 'Fresh WAL Page')
    } finally {
      reopened.close()
    }
  })

  it('exports ZIP buffers, writes direct outputPath, and validates unsafe output paths', () => {
    const space = store.createSpace({ name: 'Direct Export Space', icon: '🗜' })
    store.createPage({
      spaceId: space.id,
      title: 'Direct Note',
      contentJson: textDoc('exported via buffer and outputPath'),
    })

    const built = exportToZipBuffer(store, {
      scope: 'space',
      spaceId: space.id,
      includeAssets: false,
    })
    assert.equal(built.ok, true)
    assert.equal(built.value.format, 'zip')
    assert.equal(built.value.filename, 'Direct Export Space.zip')
    const parsedBuilt = readZipBuffer(built.value.buffer)
    assert.equal(parsedBuilt.ok, true)
    assert.ok(parsedBuilt.value.entries.some(entry => entry.path === 'Direct Note.md'))

    const directPath = path.join(tmpRoot, 'custom-dir', 'my-custom-name.zip')
    const directRes = exportToFolder(store, {
      scope: 'space',
      spaceId: space.id,
      outputPath: directPath,
      format: 'zip',
      includeAssets: false,
    })
    assert.equal(directRes.ok, true)
    assert.equal(directRes.value.outputPath, path.resolve(directPath))
    assert.equal(existsSync(directPath), true)
    const parsedDisk = readZipBuffer(readFileSync(directPath))
    assert.equal(parsedDisk.ok, true)
    assert.ok(parsedDisk.value.entries.some(entry => entry.path === 'Direct Note.md'))

    const dirAsFile = validateOutputFilePath(tmpRoot)
    assert.equal(dirAsFile.ok, false)
    assert.equal(dirAsFile.error.code, 'invalid-output-path')

    const systemFile = process.platform === 'win32'
      ? 'C:\\Windows\\System32\\bad.zip'
      : '/etc/bad.zip'
    const sysRes = validateOutputFilePath(systemFile, { rejectSystem: true })
    assert.equal(sysRes.ok, false)
    assert.equal(sysRes.error.code, 'unsafe-output-path')
  })
})
