/**
 * Host OS native file & folder dialog runner (`save` / `open` / `folder`).
 *
 * Keeps all dynamic user input out of shell/script source by passing values
 * through environment variables (Base64-UTF8 on Windows to avoid GBK/CP936
 * mojibake in PowerShell stdout/env).
 *
 * @module dsh-my-notion/lib/native-dialog
 */

import { execFile as nodeExecFile } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import path from 'node:path'

const DIALOG_TIMEOUT_MS = 300_000
const MAX_TITLE_LEN = 120
const MAX_NAME_LEN = 160
const SAFE_EXT_RE = /^[a-z0-9]{1,10}$/i
const CONTROL_CHARS_RE = /[\u0000-\u001f\u007f]+/g

const ok = value => ({ ok: true, value })
const fail = (code, message) => ({ ok: false, error: { code, message } })

let activeDialog = false

const WIN32_SCRIPT = `
$ErrorActionPreference = 'Stop'
function Decode-B64([string]$name) {
  $raw = [Environment]::GetEnvironmentVariable($name)
  if ([string]::IsNullOrEmpty($raw)) { return '' }
  return [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($raw))
}
try {
  Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public static class MnDpi {
  [DllImport("user32.dll")]
  public static extern bool SetProcessDpiAwarenessContext(IntPtr value);
}
"@ -ErrorAction Stop
  [void][MnDpi]::SetProcessDpiAwarenessContext([IntPtr](-4))
} catch {
  # Ignore DPI awareness failure on older Windows builds.
}
Add-Type -AssemblyName System.Windows.Forms
[System.Windows.Forms.Application]::EnableVisualStyles()

$mode = [Environment]::GetEnvironmentVariable('MN_DLG_MODE')
$title = Decode-B64 'MN_DLG_TITLE_B64'
$defaultName = Decode-B64 'MN_DLG_NAME_B64'
$initialDir = Decode-B64 'MN_DLG_DIR_B64'
$filter = Decode-B64 'MN_DLG_FILTER_B64'
$defaultExt = Decode-B64 'MN_DLG_EXT_B64'

$owner = New-Object System.Windows.Forms.Form
$owner.TopMost = $true
$owner.Opacity = 0
$owner.ShowInTaskbar = $false
$owner.FormBorderStyle = [System.Windows.Forms.FormBorderStyle]::None
$owner.StartPosition = [System.Windows.Forms.FormStartPosition]::CenterScreen
$owner.Size = New-Object System.Drawing.Size(1, 1)

$dlg = $null
try {
  $owner.Show()
  $owner.Activate()
  $selected = $null

  if ($mode -eq 'save') {
    $dlg = New-Object System.Windows.Forms.SaveFileDialog
    $dlg.OverwritePrompt = $true
    $dlg.AddExtension = $true
    if ($title) { $dlg.Title = $title }
    if ($defaultName) { $dlg.FileName = $defaultName }
    if ($initialDir) { $dlg.InitialDirectory = $initialDir }
    if ($filter) { $dlg.Filter = $filter }
    if ($defaultExt) { $dlg.DefaultExt = $defaultExt }
    if ($dlg.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) {
      $selected = $dlg.FileName
    }
  } elseif ($mode -eq 'open') {
    $dlg = New-Object System.Windows.Forms.OpenFileDialog
    $dlg.CheckFileExists = $true
    $dlg.Multiselect = $false
    if ($title) { $dlg.Title = $title }
    if ($initialDir) { $dlg.InitialDirectory = $initialDir }
    if ($filter) { $dlg.Filter = $filter }
    if ($dlg.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) {
      $selected = $dlg.FileName
    }
  } else {
    $dlg = New-Object System.Windows.Forms.FolderBrowserDialog
    $dlg.ShowNewFolderButton = $true
    if ($title) { $dlg.Description = $title }
    if ($initialDir) { $dlg.SelectedPath = $initialDir }
    if ($dlg.ShowDialog($owner) -eq [System.Windows.Forms.DialogResult]::OK) {
      $selected = $dlg.SelectedPath
    }
  }

  if ([string]::IsNullOrEmpty($selected)) {
    [Console]::Out.WriteLine('CANCEL')
  } else {
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($selected)
    [Console]::Out.WriteLine('OK:' + [Convert]::ToBase64String($bytes))
  }
} finally {
  if ($dlg -ne $null) { $dlg.Dispose() }
  $owner.Close()
  $owner.Dispose()
}
`

const DARWIN_SCRIPT = `
on run
  set dlgMode to system attribute "MN_DLG_MODE"
  set dlgTitle to system attribute "MN_DLG_TITLE"
  set dlgName to system attribute "MN_DLG_NAME"
  set dlgDir to system attribute "MN_DLG_DIR"
  set hasDir to dlgDir is not ""
  if dlgMode is "save" then
    if hasDir then
      set targetPath to choose file name with prompt dlgTitle default name dlgName default location (POSIX file dlgDir)
    else
      set targetPath to choose file name with prompt dlgTitle default name dlgName
    end if
  else if dlgMode is "open" then
    if hasDir then
      set targetPath to choose file with prompt dlgTitle default location (POSIX file dlgDir)
    else
      set targetPath to choose file with prompt dlgTitle
    end if
  else
    if hasDir then
      set targetPath to choose folder with prompt dlgTitle default location (POSIX file dlgDir)
    else
      set targetPath to choose folder with prompt dlgTitle
    end if
  end if
  return POSIX path of targetPath
end run
`

function toUtf8Base64(text) {
  return text ? Buffer.from(text, 'utf8').toString('base64') : ''
}

function sanitizeTitle(raw) {
  if (typeof raw !== 'string') return ''
  return raw.replace(CONTROL_CHARS_RE, ' ').trim().slice(0, MAX_TITLE_LEN)
}

function sanitizeDefaultName(raw) {
  if (typeof raw !== 'string') return ''
  return raw
    .replace(CONTROL_CHARS_RE, '')
    .replace(/[/\\]+/g, '_')
    .trim()
    .slice(0, MAX_NAME_LEN)
}

function resolveInitialDir(raw, fsCheck) {
  if (typeof raw !== 'string' || !raw.trim()) return ''
  const resolved = path.resolve(raw.trim())
  try {
    if (fsCheck.existsSync(resolved) && fsCheck.statSync(resolved).isDirectory()) {
      return resolved
    }
  } catch {
    return ''
  }
  return ''
}

function sanitizeFilters(rawFilters) {
  if (!Array.isArray(rawFilters)) return []
  const cleaned = []
  for (const item of rawFilters) {
    if (!item || typeof item !== 'object') continue
    const name = typeof item.name === 'string'
      ? item.name.replace(CONTROL_CHARS_RE, ' ').replace(/\|/g, ' ').trim().slice(0, 64)
      : ''
    const extensions = []
    if (Array.isArray(item.extensions)) {
      for (const extRaw of item.extensions) {
        if (typeof extRaw !== 'string') continue
        const ext = extRaw.trim().replace(/^\.+/, '').toLowerCase()
        if (SAFE_EXT_RE.test(ext)) extensions.push(ext)
      }
    }
    if (extensions.length > 0) {
      cleaned.push({ name: name || extensions.join(', ').toUpperCase(), extensions })
    }
  }
  return cleaned
}

function buildWinFilterString(filters) {
  const parts = []
  for (const filter of filters) {
    const patterns = filter.extensions.map(ext => `*.${ext}`).join(';')
    parts.push(`${filter.name} (${patterns})|${patterns}`)
  }
  parts.push('All files (*.*)|*.*')
  return parts.join('|')
}

function execAsync(execFileFn, command, args, options) {
  return new Promise((resolve) => {
    try {
      execFileFn(command, args, options, (error, stdout, stderr) => {
        resolve({ error: error || null, stdout: String(stdout ?? ''), stderr: String(stderr ?? '') })
      })
    } catch (error) {
      resolve({ error, stdout: '', stderr: '' })
    }
  })
}

async function runWin32Dialog(params, { env, execFileFn, signal }) {
  const encodedScript = Buffer.from(WIN32_SCRIPT, 'utf16le').toString('base64')
  const filterString = params.mode === 'folder' ? '' : buildWinFilterString(params.filters)
  const defaultExt = params.mode === 'save' ? (params.filters[0]?.extensions[0] ?? '') : ''

  const result = await execAsync(
    execFileFn,
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-STA', '-WindowStyle', 'Hidden', '-EncodedCommand', encodedScript],
    {
      env: {
        ...env,
        MN_DLG_MODE: params.mode,
        MN_DLG_TITLE_B64: toUtf8Base64(params.title),
        MN_DLG_NAME_B64: toUtf8Base64(params.defaultName),
        MN_DLG_DIR_B64: toUtf8Base64(params.initialDir),
        MN_DLG_FILTER_B64: toUtf8Base64(filterString),
        MN_DLG_EXT_B64: toUtf8Base64(defaultExt),
      },
      timeout: DIALOG_TIMEOUT_MS,
      windowsHide: true,
      maxBuffer: 1024 * 1024,
      signal,
    },
  )

  if (result.error) {
    if (result.error.code === 'ENOENT') {
      return fail('dialog-unavailable', 'PowerShell is not available for native file dialog')
    }
    if (result.error.name === 'AbortError' || result.error.code === 'ABORT_ERR') {
      return ok({ cancelled: true, path: null })
    }
    return fail('dialog-failed', result.stderr.trim() || result.error.message || 'Native file dialog failed')
  }

  const lines = result.stdout
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean)

  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i]
    if (line.startsWith('OK:')) {
      const b64 = line.slice(3).trim()
      if (!b64) return ok({ cancelled: true, path: null })
      try {
        const decoded = Buffer.from(b64, 'base64').toString('utf8')
        return decoded ? ok({ cancelled: false, path: decoded }) : ok({ cancelled: true, path: null })
      } catch {
        return fail('dialog-failed', 'Failed to decode selected path from native dialog')
      }
    }
    if (line === 'CANCEL') {
      return ok({ cancelled: true, path: null })
    }
  }

  return ok({ cancelled: true, path: null })
}

async function runDarwinDialog(params, { env, execFileFn, signal }) {
  const result = await execAsync(
    execFileFn,
    'osascript',
    ['-e', DARWIN_SCRIPT],
    {
      env: {
        ...env,
        MN_DLG_MODE: params.mode,
        MN_DLG_TITLE: params.title || (params.mode === 'save' ? 'Save' : params.mode === 'open' ? 'Open' : 'Choose Folder'),
        MN_DLG_NAME: params.defaultName || '',
        MN_DLG_DIR: params.initialDir || '',
      },
      timeout: DIALOG_TIMEOUT_MS,
      maxBuffer: 1024 * 1024,
      signal,
    },
  )

  if (result.error) {
    if (result.error.code === 'ENOENT') {
      return fail('dialog-unavailable', 'osascript is not available for native file dialog')
    }
    const detail = `${result.stderr}\n${result.error.message || ''}`
    if (detail.includes('-128') || /user canceled/i.test(detail) || result.error.name === 'AbortError' || result.error.code === 'ABORT_ERR') {
      return ok({ cancelled: true, path: null })
    }
    return fail('dialog-failed', result.stderr.trim() || result.error.message || 'Native file dialog failed')
  }

  const selected = result.stdout.trim()
  if (!selected) return ok({ cancelled: true, path: null })
  return ok({ cancelled: false, path: selected })
}

function buildZenityArgs(params) {
  const args = ['--file-selection']
  if (params.title) args.push(`--title=${params.title}`)
  if (params.mode === 'save') {
    args.push('--save', '--confirm-overwrite')
    if (params.defaultName) {
      const target = params.initialDir ? path.join(params.initialDir, params.defaultName) : params.defaultName
      args.push(`--filename=${target}`)
    } else if (params.initialDir) {
      args.push(`--filename=${params.initialDir.endsWith('/') ? params.initialDir : `${params.initialDir}/`}`)
    }
  } else if (params.mode === 'folder') {
    args.push('--directory')
    if (params.initialDir) {
      args.push(`--filename=${params.initialDir.endsWith('/') ? params.initialDir : `${params.initialDir}/`}`)
    }
  } else if (params.initialDir) {
    args.push(`--filename=${params.initialDir.endsWith('/') ? params.initialDir : `${params.initialDir}/`}`)
  }
  if (params.mode !== 'folder') {
    for (const filter of params.filters) {
      const patterns = filter.extensions.map(ext => `*.${ext}`).join(' ')
      args.push(`--file-filter=${filter.name} | ${patterns}`)
    }
  }
  return args
}

function buildKdialogArgs(params) {
  const args = []
  if (params.mode === 'save') {
    args.push('--getsavefilename', params.initialDir && params.defaultName ? path.join(params.initialDir, params.defaultName) : (params.defaultName || params.initialDir || '.'))
    if (params.filters.length > 0) {
      const patterns = params.filters.flatMap(f => f.extensions.map(ext => `*.${ext}`)).join(' ')
      args.push(patterns)
    }
  } else if (params.mode === 'folder') {
    args.push('--getexistingdirectory', params.initialDir || '.')
  } else {
    args.push('--getopenfilename', params.initialDir || '.')
    if (params.filters.length > 0) {
      const patterns = params.filters.flatMap(f => f.extensions.map(ext => `*.${ext}`)).join(' ')
      args.push(patterns)
    }
  }
  if (params.title) args.push('--title', params.title)
  return args
}

async function runLinuxDialog(params, { env, execFileFn, signal }) {
  if (!env.DISPLAY && !env.WAYLAND_DISPLAY) {
    return fail('dialog-unavailable', 'No graphical display available for native file dialog')
  }

  const zenityRes = await execAsync(execFileFn, 'zenity', buildZenityArgs(params), {
    env,
    timeout: DIALOG_TIMEOUT_MS,
    maxBuffer: 1024 * 1024,
    signal,
  })
  if (!zenityRes.error) {
    const selected = zenityRes.stdout.trim()
    return selected ? ok({ cancelled: false, path: selected }) : ok({ cancelled: true, path: null })
  }
  if (zenityRes.error.code === 1 || zenityRes.error.name === 'AbortError' || zenityRes.error.code === 'ABORT_ERR') {
    return ok({ cancelled: true, path: null })
  }
  if (zenityRes.error.code !== 'ENOENT') {
    return fail('dialog-failed', zenityRes.stderr.trim() || zenityRes.error.message || 'zenity dialog failed')
  }

  const kdialogRes = await execAsync(execFileFn, 'kdialog', buildKdialogArgs(params), {
    env,
    timeout: DIALOG_TIMEOUT_MS,
    maxBuffer: 1024 * 1024,
    signal,
  })
  if (!kdialogRes.error) {
    const selected = kdialogRes.stdout.trim()
    return selected ? ok({ cancelled: false, path: selected }) : ok({ cancelled: true, path: null })
  }
  if (kdialogRes.error.code === 1 || kdialogRes.error.name === 'AbortError' || kdialogRes.error.code === 'ABORT_ERR') {
    return ok({ cancelled: true, path: null })
  }
  if (kdialogRes.error.code === 'ENOENT') {
    return fail('dialog-unavailable', 'Neither zenity nor kdialog is installed for native file dialog')
  }
  return fail('dialog-failed', kdialogRes.stderr.trim() || kdialogRes.error.message || 'kdialog dialog failed')
}

/**
 * Open a native OS file/folder dialog and return `{ cancelled, path }`.
 *
 * @param {object} [options]
 * @param {'save'|'open'|'folder'} [options.mode]
 * @param {string} [options.title]
 * @param {string} [options.defaultName]
 * @param {string} [options.initialDir]
 * @param {{ name: string, extensions: string[] }[]} [options.filters]
 * @param {AbortSignal} [options.signal]
 * @param {object} [deps]
 * @param {NodeJS.Platform} [deps.platform]
 * @param {NodeJS.ProcessEnv} [deps.env]
 * @param {typeof nodeExecFile} [deps.execFile]
 * @param {{ existsSync: typeof existsSync, statSync: typeof statSync }} [deps.fs]
 */
export async function showNativeDialog(options = {}, deps = {}) {
  const mode = options?.mode
  if (mode !== 'save' && mode !== 'open' && mode !== 'folder') {
    return fail('bad-request', "mode must be 'save', 'open', or 'folder'")
  }
  if (activeDialog) {
    return fail('dialog-busy', 'A system file dialog is already open')
  }

  const platform = deps.platform ?? process.platform
  const env = deps.env ?? process.env
  const execFileFn = deps.execFile ?? nodeExecFile
  const fsCheck = deps.fs ?? { existsSync, statSync }
  const params = {
    mode,
    title: sanitizeTitle(options.title),
    defaultName: mode === 'save' ? sanitizeDefaultName(options.defaultName) : '',
    initialDir: resolveInitialDir(options.initialDir, fsCheck),
    filters: sanitizeFilters(options.filters),
  }

  activeDialog = true
  try {
    if (platform === 'win32') {
      return await runWin32Dialog(params, { env, execFileFn, signal: options.signal })
    }
    if (platform === 'darwin') {
      return await runDarwinDialog(params, { env, execFileFn, signal: options.signal })
    }
    if (platform === 'linux') {
      return await runLinuxDialog(params, { env, execFileFn, signal: options.signal })
    }
    return fail('dialog-unavailable', `Native file dialog is not supported on platform: ${platform}`)
  } finally {
    activeDialog = false
  }
}
