import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { palette as p, theme } from '../src/theme.mjs'
import { highlight } from '../src/highlight.mjs'
import { guides } from '../src/guides.mjs'

const read = path => readFileSync(path, 'utf8')

test('the shipped theme matches its source and all contributions exist', () => {
  const { contributes } = JSON.parse(read('package.json'))
  assert.deepEqual(JSON.parse(read(contributes.themes[0].path)), theme)
  assert.equal(contributes.themes[0].label, theme.name)
  for (const { path, scopeName } of contributes.grammars) {
    assert.equal(JSON.parse(read(path)).scopeName, scopeName)
  }
  assert.equal(theme.semanticHighlighting, true)
  assert.equal(theme.semanticTokenColors['selfParameter:python'], p.orange)
  assert.equal(theme.semanticTokenColors['interface:typescript'], p.violet)
})

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(part => {
    const c = parseInt(part, 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

test('text and block cursors stay legible on the green and white surfaces', () => {
  const c = theme.colors
  for (const key of ['editorCursor', 'terminalCursor', 'button', 'list.activeSelection',
    'activityBarBadge', 'statusBar.debugging', 'tab.active']) {
    const pair = ['Foreground', 'Background'].map(suffix => {
      const name = key.includes('.') ? key + suffix : key + '.' + suffix.toLowerCase()
      return luminance(c[name])
    })
    assert.ok((Math.max(...pair) + 0.05) / (Math.min(...pair) + 0.05) >= 4.5, key)
  }
  const ansi = ['Red', 'Green', 'Blue', 'Yellow', 'Magenta', 'Cyan', 'White', 'Black']
  assert.equal(new Set(ansi.map(name => c['terminal.ansi' + name])).size, 8)
  assert.notEqual(c['terminal.ansiBrightBlack'], c['terminal.background'])
})

function expectColors(lines, expected) {
  for (const [token, color] of Object.entries(expected)) {
    assert.ok(lines.flat().some(part => part.text.trim() === token && part.color === p[color]),
      JSON.stringify(token) + ' should be ' + color)
  }
}

const samples = {
  jinja: { defined: 'violet', upper: 'cyan', set: 'neon' },
  json: { id: 'cyan', null: 'orange', '11.242': 'lime' },
  markdown: { 'VS Code Terminal': 'violet', 'Find a command': 'blue', 'Theme guide': 'cyan' },
  python: { def: 'neon', self: 'orange', cls: 'orange', '==': 'magenta', '=': 'blue', ready: 'cyan' },
  shell: { grep: 'cyan', '-i': 'lime', '|': 'magenta', '$HOME': 'sky', '$location': 'blue', '$(': 'cyan' },
  toml: { '[[runs]]': 'violet', '2026-12-19': 'sky', retries: 'cyan' },
  yaml: { defaults: 'cyan', '*defaults': 'neon', alpha: 'mint', true: 'lime' },
  powershell: { 'Get-ChildItem': 'cyan', '-Path': 'lime', '-gt': 'magenta', '|': 'magenta' },
  dockerfile: { FROM: 'neon', build: 'violet', '$MODEL': 'sky', REPORT: 'sky' },
  terraform: { resource: 'violet', provider: 'violet', input: 'cyan', '${': 'magenta' },
  javascript: { readFile: 'sky', summary: 'cyan', await: 'neon' },
  typescript: { interface: 'neon', Run: 'violet', label: 'cyan', async: 'neon' },
}
for (const [key, guide] of Object.entries(guides)) {
  test(guide.label + ' example and swatches', async () => {
    const source = read('examples/' + guide.file)
    expectColors(await highlight(guide.lang, source), samples[key])
    for (const [color] of guide.rows) assert.ok(p[color])
  })
}

test('Jinja tests require is or is not and quoted newlines preserve later tags', async () => {
  for (const quote of ["'", '"']) {
    const lines = await highlight('jinja', '{{ ' + quote + 'a\nb' + quote +
      ' | upper }}\n{{ user.number }} {{ number is not lower }} {{ item is none }} {{ obj.is }}')
    expectColors(lines.slice(1, 2), { upper: 'cyan', '}}': 'magenta' })
    expectColors(lines.slice(2), { number: 'sky', is: 'sky', lower: 'violet', none: 'violet' })
    expectColors(lines.slice(2), { number: 'blue', is: 'magenta' })
  }
})

test('TOML nested arrays do not become table headers and Unicode escapes stop at their width', async () => {
  const lines = await highlight('toml', 'a = [\n [1],\n [2]\n]\n[settings]\ns = "\\u0041dead\\U00000041face"')
  expectColors(lines.slice(2, 3), { '[': 'magenta', 2: 'lime', ']': 'magenta' })
  expectColors(lines, { '[settings]': 'violet', '\\u0041': 'sky', dead: 'turquoise', '\\U00000041': 'sky' })
})

test('extra syntax rules respect quoted strings and comments', async () => {
  expectColors(await highlight('shellscript', "echo '$HOME'"), { '$HOME': 'turquoise' })
  expectColors(await highlight('powershell', "' -Path' # -Skip"), { '-Path': 'turquoise', '# -Skip': 'sage' })
  expectColors(await highlight('docker', 'RUN echo "as text"'), { '"as text"': 'turquoise' })
})

test('JSONC, JSON Lines and HCL use the same key colors', async () => {
  for (const language of ['jsonc', 'jsonl']) {
    expectColors(await highlight(language, '{"root":{"key":"value"}}'), { root: 'cyan', key: 'cyan' })
  }
  expectColors(await highlight('jsonc', '// note'), { '// note': 'sage' })
  expectColors(await highlight('hcl', 'input = "value"'), { input: 'cyan' })
})
