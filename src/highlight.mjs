// Offline TextMate rendering shared by the PDF guides and regression tests.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { parse } from 'jsonc-parser'
import textmate from 'vscode-textmate'
import oniguruma from 'vscode-oniguruma'
import { theme } from './theme.mjs'

const read = path => readFileSync(path, 'utf8')
const base = parse(read('themes/' + theme.include))
const { grammars } = JSON.parse(read('package.json')).contributes
const languages = [
  'python', 'shellscript', 'markdown', 'json', 'jsonc', 'jsonl', 'yaml',
  'javascript', 'typescript', 'powershell', 'docker', 'terraform', 'hcl',
]
const scopes = new Map()
const sources = new Map()
for (const name of languages) {
  const { default: definitions } = await import('@shikijs/langs/' + name)
  for (const definition of definitions) sources.set(definition.scopeName, definition)
  scopes.set(name, definitions.at(-1).scopeName)
}
for (const { scopeName, path, language } of grammars) {
  sources.set(scopeName, JSON.parse(read(path)))
  if (language) scopes.set(language, scopeName)
}

const wasm = createRequire(import.meta.url).resolve('vscode-oniguruma/release/onig.wasm')
await oniguruma.loadWASM(readFileSync(wasm))
const registry = new textmate.Registry({
  onigLib: Promise.resolve(oniguruma),
  loadGrammar: async scope => sources.get(scope) ?? null,
  getInjections: scope => grammars.filter(g => g.injectTo?.includes(scope)).map(g => g.scopeName),
  theme: { settings: [
    { settings: { foreground: theme.colors['editor.foreground'], background: theme.colors['editor.background'] } },
    ...base.tokenColors, ...theme.tokenColors,
  ] },
})

export async function highlight(language, code) {
  const grammar = await registry.loadGrammar(scopes.get(language))
  const colors = registry.getColorMap()
  let state = textmate.INITIAL
  return code.split('\n').map(line => {
    const { tokens, ruleStack } = grammar.tokenizeLine2(line, state)
    state = ruleStack
    const segments = []
    // TextMate packs foreground into bits 15–23 of each token's metadata.
    for (let i = 0; i < tokens.length; i += 2) {
      const text = line.slice(tokens[i], tokens[i + 2])
      const color = colors[(tokens[i + 1] >>> 15) & 0x1ff]
      if (text) segments.push({ text, color })
    }
    return segments
  })
}
