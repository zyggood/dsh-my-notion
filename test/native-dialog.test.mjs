import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { showNativeDialog } from '../lib/native-dialog.js'

const fakeFs = {
  existsSync: (p) => String(p).includes('existing'),
  statSync: () => ({ isDirectory: () => true }),
}

describe('lib/native-dialog', () => {
  it('rejects invalid mode with bad-request before spawning', async () => {
    let called = false
    const res = await showNativeDialog(
      { mode: 'bogus' },
      {
        platform: 'win32',
        execFile: () => { called = true },
      },
    )
    assert.equal(res.ok, false)
    assert.equal(res.error.code, 'bad-request')
    assert.equal(called, false)
  })

  it('win32: uses EncodedCommand + Hidden + Base64-UTF8 env and decodes CJK stdout', async () => {
    const selectedPath = 'C:\\Users\\测试\\文档\\导出.zip'
    const encodedOut = `OK:${Buffer.from(selectedPath, 'utf8').toString('base64')}\r\n`
    let captured = null

    const res = await showNativeDialog(
      {
        mode: 'save',
        title: '保存导出文件',
        defaultName: '我的文档/导出.zip',
        initialDir: 'C:\\existing\\exports',
        filters: [{ name: 'ZIP|Archive', extensions: ['.zip', 'bad ext!', 'md'] }],
      },
      {
        platform: 'win32',
        env: { PATH: 'C:\\Windows\\System32' },
        fs: fakeFs,
        execFile: (cmd, args, opts, cb) => {
          captured = { cmd, args, opts }
          cb(null, encodedOut, '')
        },
      },
    )

    assert.equal(res.ok, true)
    assert.deepEqual(res.value, { cancelled: false, path: selectedPath })
    assert.equal(captured.cmd, 'powershell.exe')
    assert.ok(captured.args.includes('-EncodedCommand'))
    assert.ok(captured.args.includes('-WindowStyle'))
    assert.ok(captured.args.includes('Hidden'))
    assert.equal(captured.opts.env.MN_DLG_MODE, 'save')
    assert.equal(
      Buffer.from(captured.opts.env.MN_DLG_TITLE_B64, 'base64').toString('utf8'),
      '保存导出文件',
    )
    assert.equal(
      Buffer.from(captured.opts.env.MN_DLG_NAME_B64, 'base64').toString('utf8'),
      '我的文档_导出.zip',
    )
    const filterStr = Buffer.from(captured.opts.env.MN_DLG_FILTER_B64, 'base64').toString('utf8')
    assert.ok(filterStr.includes('ZIP Archive (*.zip;*.md)|*.zip;*.md'))
    assert.ok(!filterStr.includes('bad ext'))
    assert.equal(Buffer.from(captured.opts.env.MN_DLG_EXT_B64, 'base64').toString('utf8'), 'zip')
  })

  it('win32: handles CANCEL output cleanly', async () => {
    const res = await showNativeDialog(
      { mode: 'folder', title: 'Choose folder' },
      {
        platform: 'win32',
        env: {},
        fs: fakeFs,
        execFile: (_cmd, _args, _opts, cb) => cb(null, 'CANCEL\r\n', ''),
      },
    )
    assert.equal(res.ok, true)
    assert.deepEqual(res.value, { cancelled: true, path: null })
  })

  it('darwin: returns selected path and treats -128 as cancellation', async () => {
    const okRes = await showNativeDialog(
      { mode: 'save', title: 'Save', defaultName: 'note.md' },
      {
        platform: 'darwin',
        env: {},
        fs: fakeFs,
        execFile: (cmd, _args, opts, cb) => {
          assert.equal(cmd, 'osascript')
          assert.equal(opts.env.MN_DLG_MODE, 'save')
          assert.equal(opts.env.MN_DLG_NAME, 'note.md')
          cb(null, '/Users/demo/note.md\n', '')
        },
      },
    )
    assert.equal(okRes.ok, true)
    assert.deepEqual(okRes.value, { cancelled: false, path: '/Users/demo/note.md' })

    const cancelRes = await showNativeDialog(
      { mode: 'open' },
      {
        platform: 'darwin',
        env: {},
        fs: fakeFs,
        execFile: (_cmd, _args, _opts, cb) => cb(new Error('User canceled. (-128)'), '', ''),
      },
    )
    assert.equal(cancelRes.ok, true)
    assert.deepEqual(cancelRes.value, { cancelled: true, path: null })
  })

  it('linux: returns dialog-unavailable without DISPLAY/WAYLAND_DISPLAY and runs zenity otherwise', async () => {
    const headless = await showNativeDialog(
      { mode: 'save', defaultName: 'export.zip' },
      {
        platform: 'linux',
        env: {},
        fs: fakeFs,
        execFile: () => { throw new Error('should not be called') },
      },
    )
    assert.equal(headless.ok, false)
    assert.equal(headless.error.code, 'dialog-unavailable')

    const picked = await showNativeDialog(
      { mode: 'save', title: 'Export', defaultName: 'export.zip', filters: [{ name: 'ZIP', extensions: ['zip'] }] },
      {
        platform: 'linux',
        env: { DISPLAY: ':0' },
        fs: fakeFs,
        execFile: (cmd, args, _opts, cb) => {
          assert.equal(cmd, 'zenity')
          assert.ok(args.includes('--save'))
          assert.ok(args.includes('--confirm-overwrite'))
          cb(null, '/home/user/export.zip\n', '')
        },
      },
    )
    assert.equal(picked.ok, true)
    assert.deepEqual(picked.value, { cancelled: false, path: '/home/user/export.zip' })

    const cancelled = await showNativeDialog(
      { mode: 'folder' },
      {
        platform: 'linux',
        env: { WAYLAND_DISPLAY: 'wayland-0' },
        fs: fakeFs,
        execFile: (_cmd, _args, _opts, cb) => {
          const err = new Error('cancelled')
          err.code = 1
          cb(err, '', '')
        },
      },
    )
    assert.equal(cancelled.ok, true)
    assert.deepEqual(cancelled.value, { cancelled: true, path: null })
  })

  it('enforces concurrency guard and returns dialog-busy for overlapping dialogs', async () => {
    let releaseFirst
    const firstPromise = showNativeDialog(
      { mode: 'save', defaultName: 'a.zip' },
      {
        platform: 'win32',
        env: {},
        fs: fakeFs,
        execFile: (_cmd, _args, _opts, cb) => {
          releaseFirst = () => cb(null, 'CANCEL\n', '')
        },
      },
    )

    const second = await showNativeDialog(
      { mode: 'save', defaultName: 'b.zip' },
      {
        platform: 'win32',
        env: {},
        fs: fakeFs,
        execFile: () => { throw new Error('must not launch second dialog') },
      },
    )
    assert.equal(second.ok, false)
    assert.equal(second.error.code, 'dialog-busy')

    releaseFirst()
    const first = await firstPromise
    assert.equal(first.ok, true)
    assert.equal(first.value.cancelled, true)
  })
})
