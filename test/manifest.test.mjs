import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, it } from 'node:test'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

describe('DSH plugin manifest, metadata, and bundle safety', () => {
  it('has valid package.json matching DSH 0.3.0-rc.4 checklist', () => {
    const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
    assert.equal(pkg.name, 'dsh-my-notion')
    assert.equal(pkg.type, 'module')
    assert.equal(pkg.icon, 'icon.svg')
    assert.ok(pkg.engines?.node)
    assert.ok(pkg.engines?.dsh?.includes('0.3.0-rc.4'))
    assert.ok(pkg.engines?.dsh?.includes('0.4.0-alpha.1'))
    assert.equal(pkg.exports['.'], './lib/index.js')
    assert.equal(pkg.exports['./client'], './lib/client.js')
    assert.equal(pkg.exports['./icon'], './icon.svg')
    assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml')
    assert.equal(pkg.dsh?.client?.platform, 'web')
    assert.deepEqual(pkg.dsh?.client?.inject, [
      '@deepseek-ai/dsh-client-connection',
      '@deepseek-ai/dsh-client-locale',
    ])
    for (const needed of ['lib', 'shared', 'client', 'assets', 'cordis.patch.yml', 'locale/*.json', 'docs', 'icon.svg', 'README.md', 'README.zh-CN.md', 'LICENSE']) {
      assert.ok(pkg.files.includes(needed), `files array missing ${needed}`)
    }
    assert.ok(existsSync(path.join(ROOT, 'assets', 'icon-180.png')), 'assets/icon-180.png missing')
    for (const sharedFile of ['markdown-doc.js', 'mermaid-render.js', 'rollup.js', 'db-aggregations.js', 'mention-utils.js', 'sidebar-mode.js']) {
      const fullPath = path.join(ROOT, 'shared', sharedFile)
      assert.ok(existsSync(fullPath), `shared/${sharedFile} missing`)
      const src = readFileSync(fullPath, 'utf8')
      assert.ok(!/from\s+['"]node:/.test(src), `shared/${sharedFile} must not import node:* modules`)
    }
  })

  it('has valid cordis.patch.yml, icon.svg (< 256 KiB), locales with 100% key parity, docs, and READMEs', () => {
    const patch = readFileSync(path.join(ROOT, 'cordis.patch.yml'), 'utf8')
    assert.ok(patch.includes('my-notion'))
    assert.ok(patch.includes('dsh-my-notion'))

    const iconPath = path.join(ROOT, 'icon.svg')
    assert.ok(existsSync(iconPath))
    assert.ok(statSync(iconPath).size < 256 * 1024)
    const iconSvg = readFileSync(iconPath, 'utf8')
    assert.ok(iconSvg.includes('<svg') && iconSvg.includes('</svg>'))

    const parsedLocales = {}
    for (const localeFile of ['locale/en.json', 'locale/zh.json']) {
      const data = JSON.parse(readFileSync(path.join(ROOT, localeFile), 'utf8'))
      assert.ok(data.meta?.title)
      assert.ok(data.meta?.description)
      assert.ok(data.meta?.detail)
      assert.ok(existsSync(path.join(ROOT, data.meta.detail)), `missing detail doc ${data.meta.detail}`)
      assert.ok(data.client && Object.keys(data.client).length > 30)
      parsedLocales[localeFile] = Object.keys(data.client).sort()
    }
    assert.deepEqual(parsedLocales['locale/en.json'], parsedLocales['locale/zh.json'], 'en/zh locale keys must have 100% parity')

    for (const file of ['README.md', 'README.zh-CN.md', 'LICENSE']) {
      assert.ok(existsSync(path.join(ROOT, file)), `missing ${file}`)
    }
  })

  it('builds clean lib/client.js (< 40 KB, zero TipTap/ProseMirror) and lib/editor-chunk.js with zero forbidden imports or eval', () => {
    const clientPath = path.join(ROOT, 'lib/client.js')
    const chunkPath = path.join(ROOT, 'lib/editor-chunk.js')
    assert.ok(existsSync(clientPath), 'lib/client.js missing')
    assert.ok(existsSync(chunkPath), 'lib/editor-chunk.js missing')

    const clientBytes = statSync(clientPath).size
    const clientCode = readFileSync(clientPath, 'utf8')
    const chunkCode = readFileSync(chunkPath, 'utf8')

    // Boot shell must stay tiny and wrapped for __ModuleLoader__.
    assert.ok(clientBytes < 40 * 1024, `lib/client.js too large: ${clientBytes} bytes`)
    assert.ok(clientCode.includes('window.__ModuleLoader__.load'))
    assert.ok(!/prosemirror|tiptap/i.test(clientCode), 'lib/client.js must not contain TipTap/ProseMirror')

    // Editor chunk must register into __DSH_MY_NOTION_CHUNKS__.
    assert.ok(chunkCode.includes('window.__DSH_MY_NOTION_CHUNKS__'))

    // Zero forbidden @deepseek-ai/dsh-client-* runtime imports and zero eval / new Function.
    for (const [label, code] of [['lib/client.js', clientCode], ['lib/editor-chunk.js', chunkCode]]) {
      assert.ok(!code.includes('dsh-client-ui-primitives'), `${label} references dsh-client-ui-primitives`)
      assert.ok(!/require\(["'`]@deepseek-ai\/dsh-client-/.test(code), `${label} requires @deepseek-ai/dsh-client-*`)
      assert.ok(!/\beval\s*\(/.test(code), `${label} contains eval(`)
      assert.ok(!/\bnew\s+Function\b/.test(code), `${label} contains new Function`)
    }
  })

  it('registers list/hoc slots with options.id, keyed slots with options.key, omits fake-session slots, and registers contextMenus', () => {
    const clientCode = readFileSync(path.join(ROOT, 'lib/client.js'), 'utf8')
    for (const slot of ['sidebar.panellist', 'sidebar.panellist.trailing', 'shell.overlay', 'sidebar.footer.action']) {
      assert.match(clientCode, new RegExp(`name:["'\`]${slot.replace(/\./g, '\\.')}["'\`],\\s*id:`))
      assert.doesNotMatch(clientCode, new RegExp(`name:["'\`]${slot.replace(/\./g, '\\.')}["'\`],\\s*key:`))
    }
    for (const keyedSlot of ['main', 'plugins.bundle.config', 'conversation.user.text.node']) {
      assert.match(clientCode, new RegExp(`name:["'\`]${keyedSlot.replace(/\./g, '\\.')}["'\`],\\s*key:`))
    }
    // Route A: zero fake-session slot registrations.
    for (const removedSlot of ['conversation.view', 'sidebar.session.action', 'sidebar.session.row.leading']) {
      assert.ok(!clientCode.includes(removedSlot), `lib/client.js must not register removed slot ${removedSlot}`)
    }
    // Route A: optional workspace `...` context menu contribution is present.
    assert.ok(clientCode.includes('contextMenus'), 'lib/client.js must register contextMenus contribution')
    assert.ok(clientCode.includes('open-workspace'), 'lib/client.js must register open-workspace menu item')
    assert.ok(clientCode.includes('new-workspace-page'), 'lib/client.js must register new-workspace-page menu item')
    // Phase 4 @My Notion mention source & sent-bubble reference chip.
    assert.ok(clientCode.includes('inputTriggers'), 'lib/client.js must register inputTriggers source')
    assert.ok(clientCode.includes('my-notion-ref'), 'lib/client.js must register my-notion-ref rule and chip slot')
  })
})
