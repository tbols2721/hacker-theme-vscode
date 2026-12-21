// Build-time source for the Electric overrides. Keep the upstream base intact.
export const palette = {
  black: '#000000', white: '#FFFFFF', gray: '#AAAAAA', navy: '#202743',
  green: '#11C700', darkGreen: '#0DA100', neon: '#39FF14', sage: '#81A58B',
  cyan: '#00E5FF', blue: '#50ABFF', sky: '#72D2FF', turquoise: '#00FFB3',
  mint: '#86FFAD', lime: '#E0FF24', violet: '#C182FF', magenta: '#FF2BEB',
  coral: '#FF726D', orange: '#FF983D',
}

const p = palette
const colors = {
  'editor.background': p.black,
  'editor.foreground': p.green,
  'editor.selectionBackground': p.navy,
  'editorCursor.foreground': p.white,
  'editorCursor.background': p.black,
  'terminalCursor.foreground': p.white,
  'terminalCursor.background': p.black,
  'button.background': p.green,
  'button.hoverBackground': p.darkGreen,
  'button.foreground': p.black,
  'activityBarBadge.background': p.green,
  'activityBarBadge.foreground': p.black,
  'list.activeSelectionBackground': p.green,
  'list.activeSelectionForeground': p.black,
  'list.activeSelectionIconForeground': p.black,
  'statusBar.debuggingBackground': p.darkGreen,
  'statusBar.debuggingForeground': p.black,
  'tab.activeBackground': p.darkGreen,
  'tab.activeForeground': p.black,
  'terminal.background': p.black,
  'terminal.foreground': p.green,
  'terminal.ansiBlack': p.black,
  'terminal.ansiBrightBlack': p.sage,
  'terminal.ansiRed': p.coral,
  'terminal.ansiBrightRed': p.orange,
  'terminal.ansiGreen': p.green,
  'terminal.ansiBrightGreen': p.neon,
  'terminal.ansiYellow': p.lime,
  'terminal.ansiBrightYellow': p.lime,
  'terminal.ansiBlue': p.blue,
  'terminal.ansiBrightBlue': p.sky,
  'terminal.ansiMagenta': p.magenta,
  'terminal.ansiBrightMagenta': p.violet,
  'terminal.ansiCyan': p.cyan,
  'terminal.ansiBrightCyan': p.turquoise,
  'terminal.ansiWhite': p.gray,
  'terminal.ansiBrightWhite': p.white,
}

const call = { foreground: p.cyan, bold: true }
const semanticTokenColors = {
  'parameter:python': p.blue,
  'selfParameter:python': p.orange,
  'clsParameter:python': p.orange,
  'module:python': p.sky,
  'namespace:python': p.sky,
  'function:python': call,
  'method:python': call,
  'magicFunction:python': call,
  'class:python': p.violet,
  'type:python': p.violet,
  'class.builtin:python': p.coral,
  'class.typeHint:python': p.violet,
  'class.builtin.typeHint:python': p.violet,
  'function.decorator:python': p.violet,
  'class.decorator:python': p.violet,
  'class.builtin.decorator:python': p.violet,
  'method.decorator:python': p.violet,
  'variable.readonly:python': p.lime,
  'builtinConstant:python': p.lime,
}
for (const language of ['javascript', 'javascriptreact', 'typescript', 'typescriptreact']) {
  for (const [type, style] of Object.entries({
    function: call, method: call, parameter: p.blue, class: p.violet,
    interface: p.violet, type: p.violet, typeParameter: p.violet,
  })) semanticTokenColors[type + ':' + language] = style
}

const tokenColors = []
function rule(name, foreground, scope, fontStyle) {
  tokenColors.push({ name, scope, settings: { foreground, ...(fontStyle && { fontStyle }) } })
}

// Match the base theme's more specific selectors at every depth it overrides.
const jsonKeys = Array.from({ length: 9 }, (_, level) =>
  'source.json meta.structure.dictionary.json ' +
  'meta.structure.dictionary.value.json meta.structure.dictionary.json '.repeat(level) +
  'support.type.property-name.json'
)

rule('Markdown • Code', p.cyan, [
  'markup.inline.raw.string.markdown',
  'markup.fenced_code.block.markdown',
  'markup.fenced_code.block.markdown meta.embedded.block',
  'markup.fenced_code.block.markdown entity.name',
  'markup.fenced_code.block.markdown entity.name.function',
  'markup.fenced_code.block.markdown support.function',
  'markup.fenced_code.block.markdown meta.function-call',
  'markup.fenced_code.block.markdown variable',
  'markup.fenced_code.block.markdown keyword',
  'markup.fenced_code.block.markdown string',
  'markup.fenced_code.block.markdown constant.numeric',
  'markup.fenced_code.block.markdown constant.language',
  'markup.fenced_code.block.markdown storage.type',
  'markup.fenced_code.block.markdown storage.modifier',
  'markup.fenced_code.block.markdown support.type',
  'markup.raw.block.markdown',
])
rule('Markdown • Heading 1', p.cyan, ['heading.1.markdown entity.name.section.markdown'], 'bold')
rule('Markdown • Heading 2', p.violet, ['heading.2.markdown entity.name.section.markdown'], 'bold')
rule('Markdown • Heading 3', p.blue, ['heading.3.markdown entity.name.section.markdown'], 'bold')
rule('Markdown • Heading 4, 5, 6', p.neon, [
  'heading.4.markdown entity.name.section.markdown',
  'heading.5.markdown entity.name.section.markdown',
  'heading.6.markdown entity.name.section.markdown',
], 'bold')
rule('Markdown • Strong emphasis', p.lime, ['markup.bold.markdown'], 'bold')
rule('Markdown • Emphasis', p.turquoise, ['markup.italic.markdown'], 'italic')
rule('Markdown • Combined emphasis', p.lime, [
  'markup.bold.markdown markup.italic.markdown',
  'markup.italic.markdown markup.bold.markdown',
], 'bold italic')
rule('Markdown • Heading and list markers, dividers', p.magenta, [
  'punctuation.definition.list.begin.markdown',
  'meta.separator.markdown',
  'markup.heading.markdown punctuation.definition.heading.markdown',
], 'bold')
rule('Markdown • Quotations', p.orange, [
  'markup.quote.markdown',
  'punctuation.definition.quote.begin.markdown',
], 'italic')
rule('Markdown • Link labels and image descriptions', p.cyan, [
  'string.other.link.title.markdown',
  'string.other.link.description.markdown',
  'constant.other.reference.link.markdown',
], 'bold')
rule('Markdown • Link targets', p.sky, [
  'markup.underline.link.markdown',
  'markup.underline.link.image.markdown',
], 'underline')
rule('Markdown • Tables', p.green, ['markup.table.markdown'])
rule('Markdown • Table separators', p.magenta, [
  'punctuation.definition.table.markdown',
  'punctuation.separator.table.markdown',
])
rule('Markdown • Code delimiters', p.magenta, [
  'punctuation.definition.raw.markdown',
  'markup.fenced_code.block.markdown punctuation.definition.markdown',
])
rule('Markdown • Code languages', p.lime, [
  'markup.fenced_code.block.markdown fenced_code.block.language',
], 'bold')
rule('Markdown • Strikethrough', p.sage, ['markup.strikethrough.markdown'], 'strikethrough')
rule('Markdown • Comments', p.sage, [
  'text.html.markdown comment.block.html',
  'text.html.markdown punctuation.definition.comment.html',
], 'italic')
rule('Control flow and declarations', p.neon, [
  'source.shell keyword.control',
  'source.python keyword.control',
  'source.python storage.type.function',
  'source.python storage.type.class',
  'source.python storage.modifier',
], 'bold')
rule('Commands and functions', p.cyan, [
  'source.shell support.function',
  'source.shell entity.name.command',
  'source.shell entity.name.function',
  'source.python entity.name.function',
  'source.python support.function',
  'source.python meta.function-call.generic',
], 'bold')
rule('Quoted text', p.turquoise, ['source.shell string.quoted', 'source.python string.quoted'])
rule('Variables and parameters', p.blue, [
  'source.shell variable',
  'source.shell variable.parameter',
  'source.shell punctuation.definition.variable',
  'source.python variable.parameter',
  'source.python support.variable',
  'source.python meta.fstring',
])
rule('Options, numbers and constants', p.lime, [
  'source.shell constant.other.option',
  'source.shell constant.numeric',
  'source.python constant.numeric',
  'source.python constant.language',
  'source.python constant.other.caps',
])
rule('Types and classes', p.violet, ['source.python support.type', 'source.python entity.name.type'])
rule('Operators', p.magenta, [
  'source.shell keyword.operator',
  'source.python keyword.operator',
], 'bold')
rule('Escapes and interpolation', p.cyan, [
  'source.shell constant.character.escape',
  'source.shell punctuation.definition.subshell',
  'source.python constant.character.escape',
  'source.python constant.character.format.placeholder',
  'source.python storage.type.string.python',
])
rule('Comments and docstrings', p.sage, [
  'source.shell comment',
  'source.shell punctuation.definition.comment',
  'source.shell meta.shebang',
  'source.python comment',
  'source.python punctuation.definition.comment',
  'source.python string.quoted.docstring',
], 'italic')
rule('YAML keys', p.cyan, ['source.yaml entity.name.tag.yaml'], 'bold')
rule('YAML list markers and anchors', p.neon, [
  'source.yaml punctuation.definition.block.sequence.item.yaml',
  'source.yaml punctuation.definition.anchor.yaml',
  'source.yaml punctuation.definition.alias.yaml',
  'source.yaml variable.other.anchor.yaml',
  'source.yaml entity.name.type.anchor.yaml',
  'source.yaml variable.other.alias.yaml',
], 'bold')
rule('YAML quoted and multiline strings', p.mint, [
  'source.yaml string.quoted',
  'source.yaml string.unquoted.block',
])
rule('YAML numbers, booleans and null', p.lime, [
  'source.yaml constant.numeric',
  'source.yaml constant.language',
])
rule('YAML comments', p.sage, [
  'source.yaml comment',
  'source.yaml punctuation.definition.comment',
], 'italic')
rule('Python assignments', p.blue, [
  'source.python keyword.operator.assignment',
  'source.python meta.function.parameters.python keyword.operator.python',
], 'bold')
rule('Python instance and class parameters', p.orange, [
  'source.python variable.language.special.self',
  'source.python variable.language.special.cls',
  'source.python variable.parameter.function.language.special.self',
  'source.python variable.parameter.function.language.special.cls',
])
rule('Python decorators', p.violet, [
  'source.python entity.name.function.decorator',
  'source.python punctuation.definition.decorator',
])
rule('Python built-in exceptions', p.coral, ['source.python support.type.exception'])
rule('Configuration keys', p.cyan, ['source.toml support.type.property-name', ...jsonKeys], 'bold')
rule('Text values', p.turquoise, [
  'source.json string.quoted',
  'source.toml string.quoted',
  'text.jinja string.quoted',
])
rule('Numbers', p.lime, [
  'source.json constant.numeric',
  'source.toml constant.numeric',
  'text.jinja constant.numeric',
])
rule('Booleans and null', p.orange, [
  'source.json constant.language',
  'source.toml constant.language',
  'text.jinja constant.language',
], 'bold')
rule('Escapes', p.sky, [
  'source.json constant.character.escape',
  'source.toml constant.character.escape',
  'text.jinja constant.character.escape',
])
rule('Structure', p.magenta, [
  'source.json punctuation.definition.dictionary',
  'source.json punctuation.definition.array',
  'source.toml punctuation.definition.collection',
  'text.jinja punctuation.definition.tag',
  'text.jinja keyword.operator',
], 'bold')
rule('Assignments', p.blue, [
  'source.json punctuation.separator.dictionary.key-value',
  'source.toml keyword.operator.assignment',
  'text.jinja keyword.operator.assignment',
], 'bold')
rule('Comments', p.sage, [
  'source.json comment',
  'source.json punctuation.definition.comment',
  'source.toml comment',
  'text.jinja comment',
], 'italic')
rule('TOML sections', p.violet, ['source.toml entity.name.section'], 'bold')
rule('TOML dates and times', p.sky, ['source.toml constant.other.datetime'])
rule('Jinja control flow', p.neon, ['text.jinja keyword.control'], 'bold')
rule('Jinja variables', p.blue, ['text.jinja variable.other'])
rule('Jinja properties', p.sky, ['text.jinja variable.other.property'])
rule('Jinja filters and calls', p.cyan, [
  'text.jinja support.function.filter',
  'text.jinja entity.name.function',
], 'bold')
rule('Jinja tests', p.violet, ['text.jinja support.type.test'], 'bold')

rule('Shell environment references', p.sky, ['source.shell variable.other.environment'])
rule('Shell local declarations', p.neon, ['source.shell storage.modifier.local'], 'bold')
rule('Shell exported declarations', p.sky, ['source.shell storage.modifier.export'], 'bold')
rule('Shell command substitution', p.cyan, ['source.shell punctuation.definition.evaluation.backticks'])

rule('Docker instructions', p.neon, [
  'source.dockerfile keyword.other.special-method',
  'source.dockerfile keyword.control',
], 'bold')
rule('Docker build stages', p.violet, ['source.dockerfile entity.name.type.stage'], 'bold')
rule('Docker environment', p.sky, ['source.dockerfile variable.other'])

// Shared selectors also cover React and source.hcl.terraform.
function languages(roots) {
  return (name, color, scopes, style) =>
    rule(name, color, roots.flatMap(root => scopes.map(scope => 'source.' + root + ' ' + scope)), style)
}
const scripts = languages(['js', 'jsx', 'ts', 'tsx'])
scripts('JS and TS declarations', p.neon, ['storage.type', 'storage.modifier', 'keyword.control'], 'bold')
scripts('JS and TS functions', p.cyan, ['entity.name.function', 'support.function'], 'bold')
scripts('JS and TS types', p.violet, ['entity.name.type', 'support.type', 'support.class'])
scripts('JS and TS imports', p.sky, ['meta.import variable.other'])
scripts('JS and TS parameters', p.blue, ['variable.parameter'])
scripts('JS and TS interpolation', p.cyan, ['punctuation.definition.template-expression'])

rule('PowerShell commands', p.cyan, [
  'source.powershell support.function', 'source.powershell entity.name.function',
], 'bold')
rule('PowerShell parameters and variables', p.blue, [
  'source.powershell variable', 'source.powershell support.variable',
  'source.powershell punctuation.definition.variable',
])
rule('PowerShell switches', p.lime, ['source.powershell constant.other.parameter'])
rule('PowerShell types', p.violet, ['source.powershell storage.type'])
rule('PowerShell control flow', p.neon, [
  'source.powershell keyword.control', 'source.powershell meta.function storage.type.powershell',
], 'bold')

const infra = languages(['hcl', 'terraform'])
infra('HCL block types', p.violet, ['entity.name.type', 'storage.type'], 'bold')
infra('HCL block labels', p.sky, ['variable.other.enummember'])
infra('HCL attributes', p.cyan, ['variable.declaration variable.other.readwrite', 'meta.mapping.key variable.other.readwrite'], 'bold')
infra('HCL calls', p.cyan, ['support.function'], 'bold')
infra('HCL references', p.blue, ['variable.other.readwrite', 'variable.other.member'])
infra('HCL interpolation', p.magenta, ['keyword.other.interpolation'], 'bold')

const common = languages(['js', 'jsx', 'ts', 'tsx', 'powershell', 'hcl', 'terraform', 'dockerfile'])
common('Script and infrastructure strings', p.turquoise, ['string.quoted', 'string.template', 'string.unquoted.heredoc'])
common('Script and infrastructure constants', p.lime, ['constant.numeric', 'constant.language'])
common('Script and infrastructure operators', p.magenta, ['keyword.operator'], 'bold')
common('Script and infrastructure assignments', p.blue, ['keyword.operator.assignment'], 'bold')
common('Script and infrastructure comments', p.sage, ['comment', 'punctuation.definition.comment'], 'italic')

export const theme = {
  name: 'Pro Hacker Theme Electric',
  type: 'dark',
  include: './Hacker Theme-color-theme.json',
  colors, semanticHighlighting: true, semanticTokenColors, tokenColors,
}
