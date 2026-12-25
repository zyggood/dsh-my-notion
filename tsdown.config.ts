import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { defineConfig } from 'tsdown'

// Read from cwd: a tsdown config's own URL is not guaranteed to sit at the package root.
const pkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'))

/**
 * Only React is kept external so it resolves from the DSH browser module table
 * (never bundling a second React instance). No `@deepseek-ai/dsh-client-*`
 * package is imported or externalized at runtime.
 */
const PLATFORM_MODULES = ['react', 'react/jsx-runtime', 'react-dom']
const requested = new Set(PLATFORM_MODULES)
const isExternal = (specifier: string): boolean => requested.has(specifier)

const commonDefine = {
  'process.env': '{}',
  'process.env.NODE_ENV': '"production"',
  'import.meta.env': '{}',
}

export default defineConfig([
  // 1. Tiny boot registration shell (< 40 KB minified; zero TipTap/ProseMirror).
  {
    name: `${pkg.name}/client`,
    entry: { client: 'client/index.tsx' },
    outDir: 'lib',
    format: 'cjs',
    platform: 'browser',
    inputOptions: { platform: 'browser' },
    target: 'es2022',
    dts: false,
    sourcemap: false,
    clean: false,
    minify: true,
    deps: {
      neverBundle: isExternal,
      alwaysBundle: (specifier: string) => !isExternal(specifier),
    },
    define: commonDefine,
    outputOptions: {
      codeSplitting: false,
      comments: { legal: true, annotation: false, jsdoc: false },
      entryFileNames: 'client.js',
      banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(pkg.name)}, factory: (require) => {\n/* ${pkg.name} v${pkg.version} client shell — MIT */`,
      intro: 'var module = { exports: {} }; var exports = module.exports;',
      footer: 'if (module.exports && typeof module.exports.__bindRequire === "function") { module.exports.__bindRequire(require); }\nreturn module.exports; } });',
    },
  },
  // 2. Lazy-loaded full TipTap Notion editor chunk.
  {
    name: `${pkg.name}/editor-chunk`,
    entry: { 'editor-chunk': 'client/editor-entry.tsx' },
    outDir: 'lib',
    format: 'cjs',
    platform: 'browser',
    inputOptions: { platform: 'browser' },
    target: 'es2022',
    dts: false,
    sourcemap: false,
    clean: false,
    minify: true,
    deps: {
      neverBundle: isExternal,
      alwaysBundle: (specifier: string) => !isExternal(specifier),
    },
    define: commonDefine,
    outputOptions: {
      codeSplitting: false,
      comments: { legal: true, annotation: false, jsdoc: false },
      entryFileNames: 'editor-chunk.js',
      banner: `(function(){\nvar reg = (window.__DSH_MY_NOTION_CHUNKS__ = window.__DSH_MY_NOTION_CHUNKS__ || { factories: {}, register: function(v, f){ this.factories[v] = f; } });\nreg.register(${JSON.stringify(pkg.version)}, function(require) {\n/* ${pkg.name} v${pkg.version} editor chunk — MIT */`,
      intro: 'var module = { exports: {} }; var exports = module.exports;',
      footer: 'return module.exports;\n});\n})();',
    },
  },
])
