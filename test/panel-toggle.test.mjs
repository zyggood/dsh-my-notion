import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { describe, it } from 'node:test'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function loadClientModule(reactStub) {
  const code = readFileSync(path.join(ROOT, 'lib/client.js'), 'utf8')
  let loaded = null
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    window: {
      __ModuleLoader__: {
        load(spec) {
          loaded = spec
        },
      },
      addEventListener() {},
      removeEventListener() {},
    },
    document: {
      head: { appendChild() {} },
      createElement() {
        return { dataset: {}, textContent: '', remove() {} }
      },
      querySelector() { return null },
    },
  }
  vm.runInNewContext(code, sandbox, { filename: 'lib/client.js' })
  assert.ok(loaded && typeof loaded.factory === 'function', 'lib/client.js must call __ModuleLoader__.load')
  const req = (specifier) => {
    if (specifier === 'react') return reactStub
    if (specifier === 'react/jsx-runtime') {
      return {
        Fragment: Symbol('Fragment'),
        jsx: (type, props) => ({ type, props }),
        jsxs: (type, props) => ({ type, props }),
      }
    }
    throw new Error(`Unexpected require: ${specifier}`)
  }
  return loaded.factory(req)
}

function createMockCtx(initialActivePanelId = null) {
  let activePanelId = initialActivePanelId
  const selectedCalls = []
  const registered = new Map()
  const effects = []
  const dicts = new Map()
  const ctx = {
    slots: {
      inject(_name, factory) { return factory() },
      register(options, component) {
        registered.set(options.name, { options, component })
        return () => { registered.delete(options.name) }
      },
    },
    locale: {
      register(ns, d) {
        dicts.set(ns, d)
        return () => { dicts.delete(ns) }
      },
      bind(ns) {
        return (key) => dicts.get(ns)?.en?.[key] ?? key
      },
    },
    layout: {
      panelInfo: {
        getSnapshot() { return { activePanelId } },
      },
      selectPanel(id) {
        selectedCalls.push(id)
        activePanelId = id
      },
    },
    effect(fn) {
      const dispose = fn()
      if (typeof dispose === 'function') effects.push(dispose)
      return dispose
    },
  }
  return {
    ctx,
    registered,
    selectedCalls,
    setActive(id) { activePanelId = id },
    getActive() { return activePanelId },
    dispose() { for (const fn of effects.reverse()) fn() },
  }
}

function createReactMock() {
  const refValues = []
  const effects = []
  return {
    Component: class Component {},
    useCallback: fn => fn,
    useState: init => [typeof init === 'function' ? init() : init, () => {}],
    useRef: (init) => {
      const ref = { current: init }
      refValues.push(ref)
      return ref
    },
    useEffect: (fn) => {
      effects.push(fn)
    },
    _flushEffects() {
      const cleanups = []
      for (const fn of effects.splice(0)) {
        const c = fn()
        if (typeof c === 'function') cleanups.push(c)
      }
      return cleanups
    },
    _refValues: refValues,
  }
}

function createFakeButton({ role = null, inMenu = false } = {}) {
  const listeners = new Map()
  return {
    getAttribute(attr) { return attr === 'role' ? role : null },
    closest(sel) {
      if (sel === '[role="menu"]') return inMenu ? {} : null
      if (sel === 'button') return this
      return null
    },
    addEventListener(type, fn, capture) {
      listeners.set(`${type}:${Boolean(capture)}`, fn)
    },
    removeEventListener(type, fn, capture) {
      const key = `${type}:${Boolean(capture)}`
      if (listeners.get(key) === fn) listeners.delete(key)
    },
    dispatchClickCapture() {
      const fn = listeners.get('click:true')
      let prevented = false
      let stopped = false
      const event = {
        preventDefault() { prevented = true },
        stopPropagation() { stopped = true },
      }
      if (fn) fn(event)
      return { hasListener: Boolean(fn), prevented, stopped }
    },
    listenerCount() { return listeners.size },
  }
}

describe('sidebar panel toggle & trailing hint', () => {
  it('registers sidebar.panellist and sidebar.panellist.trailing with id=dsh-my-notion', () => {
    const mod = loadClientModule(createReactMock())
    const mock = createMockCtx(null)
    mod.apply(mock.ctx)

    const launcher = mock.registered.get('sidebar.panellist')
    const trailing = mock.registered.get('sidebar.panellist.trailing')
    assert.ok(launcher, 'sidebar.panellist must be registered')
    assert.ok(trailing, 'sidebar.panellist.trailing must be registered')
    assert.equal(launcher.options.id, 'dsh-my-notion')
    assert.equal(trailing.options.id, 'dsh-my-notion')
    assert.equal('key' in launcher.options, false)
    assert.equal('key' in trailing.options, false)
    mock.dispose()
  })

  it('trailing hint renders only when wide && active and contains no interactive elements', () => {
    const mod = loadClientModule(createReactMock())
    const mock = createMockCtx('dsh-my-notion')
    mod.apply(mock.ctx)

    const trailing = mock.registered.get('sidebar.panellist.trailing')
    assert.equal(trailing.component({ wide: false, active: true }), null)
    assert.equal(trailing.component({ wide: true, active: false }), null)
    assert.equal(trailing.component({ wide: false, active: false }), null)

    const el = trailing.component({ wide: true, active: true })
    assert.ok(el && typeof el === 'object', 'expected hint element when wide && active')
    assert.equal(el.type, 'span')
    assert.equal(el.props.className, 'mn-panel-toggle-hint')
    const serialized = JSON.stringify(el)
    assert.ok(serialized.includes('Chat'))
    assert.ok(!serialized.includes('"button"') && !serialized.includes('"a"'))
    mock.dispose()
  })

  it('capture-phase click closes active My Notion panel, passes through when inactive, and ignores menu items', () => {
    const react = createReactMock()
    const mod = loadClientModule(react)
    const mock = createMockCtx(null)
    mod.apply(mock.ctx)

    const launcher = mock.registered.get('sidebar.panellist')
    const el = launcher.component({ size: 16, active: false })
    assert.equal(typeof el.type, 'function')

    // Render SidebarPanelLauncherIcon for a regular sidebar button.
    const rendered = el.type(el.props)
    const hostRef = rendered.props.ref
    const btn = createFakeButton()
    hostRef.current = { closest: sel => (sel === 'button' ? btn : null) }
    const cleanups = react._flushEffects()
    assert.equal(btn.listenerCount(), 1)

    // Inactive: capture listener does NOT intercept click, letting DSH open My Notion.
    const inactiveClick = btn.dispatchClickCapture()
    assert.equal(inactiveClick.hasListener, true)
    assert.equal(inactiveClick.prevented, false)
    assert.equal(inactiveClick.stopped, false)
    assert.deepEqual(mock.selectedCalls, [])

    // Active: capture listener intercepts click and selects null to return to AI conversation.
    mock.setActive('dsh-my-notion')
    const activeClick = btn.dispatchClickCapture()
    assert.equal(activeClick.prevented, true)
    assert.equal(activeClick.stopped, true)
    assert.deepEqual(mock.selectedCalls, [null])
    assert.equal(mock.getActive(), null)

    // Cleanup removes listener.
    for (const c of cleanups) c()
    assert.equal(btn.listenerCount(), 0)

    // Menuitem inside DSH "More" menu is never hijacked.
    const menuEl = launcher.component({ size: 16, active: true })
    const menuRendered = menuEl.type(menuEl.props)
    const menuBtn = createFakeButton({ role: 'menuitem', inMenu: true })
    menuRendered.props.ref.current = { closest: sel => (sel === 'button' ? menuBtn : null) }
    react._flushEffects()
    assert.equal(menuBtn.listenerCount(), 0)

    mock.dispose()
  })

  it('persists last page and space keys in lib/editor-chunk.js', () => {
    const chunkCode = readFileSync(path.join(ROOT, 'lib/editor-chunk.js'), 'utf8')
    assert.ok(chunkCode.includes('dsh-my-notion.last-page-id'))
    assert.ok(chunkCode.includes('dsh-my-notion.last-space-id'))
  })
})
