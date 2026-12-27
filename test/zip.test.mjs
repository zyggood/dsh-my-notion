import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { describe, it } from 'node:test'

import { createZipBuffer, readZipBuffer } from '../lib/zip.js'

describe('lib/zip (zero-dependency PKZIP 2.0)', () => {
  it('roundtrips STORE and DEFLATE entries, UTF-8 Chinese paths, and nested folders', () => {
    const textData = Buffer.from('Hello My Notion! '.repeat(200), 'utf8')
    const binaryData = randomBytes(512)
    const emptyData = Buffer.alloc(0)

    const zip = createZipBuffer([
      { name: '知识库/父页面.md', data: textData },
      { name: 'assets/random.bin', data: binaryData },
      { name: 'empty.txt', data: emptyData },
    ])

    const parsed = readZipBuffer(zip)
    assert.equal(parsed.ok, true)
    assert.equal(parsed.value.entries.length, 3)

    const byPath = new Map(parsed.value.entries.map(e => [e.path, e.data]))
    assert.deepEqual(byPath.get('知识库/父页面.md'), textData)
    assert.deepEqual(byPath.get('assets/random.bin'), binaryData)
    assert.deepEqual(byPath.get('empty.txt'), emptyData)
  })

  it('detects CRC-32 corruption', () => {
    const zip = createZipBuffer([{ name: 'note.md', data: Buffer.from('original content', 'utf8') }])
    // Flip a byte in the compressed/stored payload region.
    const tampered = Buffer.from(zip)
    const payloadOffset = 30 + Buffer.byteLength('note.md', 'utf8')
    tampered[payloadOffset] ^= 0xff

    const parsed = readZipBuffer(tampered)
    assert.equal(parsed.ok, false)
    assert.equal(parsed.error.code, 'zip-corrupt')
  })

  it('rejects Zip-Slip traversal and absolute paths on create and read', () => {
    assert.throws(() => createZipBuffer([{ name: '../evil.md', data: Buffer.from('x') }]))
    assert.throws(() => createZipBuffer([{ name: '/abs.md', data: Buffer.from('x') }]))
    assert.throws(() => createZipBuffer([{ name: 'C:\\win.md', data: Buffer.from('x') }]))

    // Manually craft a ZIP with an unsafe entry name in both headers.
    const unsafeName = Buffer.from('../evil.md', 'utf8')
    const data = Buffer.from('bad', 'utf8')
    const local = Buffer.alloc(30)
    local.writeUInt32LE(0x04034b50, 0)
    local.writeUInt16LE(20, 4)
    local.writeUInt16LE(0x0800, 6)
    local.writeUInt16LE(0, 8)
    local.writeUInt32LE(0, 14)
    local.writeUInt32LE(data.length, 18)
    local.writeUInt32LE(data.length, 22)
    local.writeUInt16LE(unsafeName.length, 26)
    const central = Buffer.alloc(46)
    central.writeUInt32LE(0x02014b50, 0)
    central.writeUInt16LE(20, 4)
    central.writeUInt16LE(20, 6)
    central.writeUInt16LE(0x0800, 8)
    central.writeUInt16LE(0, 10)
    central.writeUInt32LE(0, 16)
    central.writeUInt32LE(data.length, 20)
    central.writeUInt32LE(data.length, 24)
    central.writeUInt16LE(unsafeName.length, 28)
    central.writeUInt32LE(0, 42)
    const eocd = Buffer.alloc(22)
    eocd.writeUInt32LE(0x06054b50, 0)
    eocd.writeUInt16LE(1, 8)
    eocd.writeUInt16LE(1, 10)
    eocd.writeUInt32LE(central.length + unsafeName.length, 12)
    eocd.writeUInt32LE(local.length + unsafeName.length + data.length, 16)

    const malicious = Buffer.concat([local, unsafeName, data, central, unsafeName, eocd])
    const parsed = readZipBuffer(malicious)
    assert.equal(parsed.ok, false)
    assert.equal(parsed.error.code, 'zip-unsafe-path')
  })

  it('skips macOS __MACOSX and .DS_Store junk entries', () => {
    const zip = createZipBuffer([
      { name: 'Notes/hello.md', data: Buffer.from('# Hello', 'utf8') },
      { name: '__MACOSX/Notes/._hello.md', data: Buffer.from('junk', 'utf8') },
      { name: '.DS_Store', data: Buffer.from('junk', 'utf8') },
      { name: 'Notes/.DS_Store', data: Buffer.from('junk', 'utf8') },
    ])
    const parsed = readZipBuffer(zip)
    assert.equal(parsed.ok, true)
    assert.deepEqual(parsed.value.entries.map(e => e.path), ['Notes/hello.md'])
  })

  it('rejects non-ZIP garbage bytes', () => {
    const parsed = readZipBuffer(Buffer.from('not a zip archive at all', 'utf8'))
    assert.equal(parsed.ok, false)
    assert.equal(parsed.error.code, 'zip-corrupt')
  })
})
