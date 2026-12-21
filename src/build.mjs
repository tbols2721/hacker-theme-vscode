import { createWriteStream, readFileSync, writeFileSync } from 'node:fs'
import { finished } from 'node:stream/promises'
import PDFDocument from 'pdfkit'
import { guides } from './guides.mjs'
import { highlight } from './highlight.mjs'
import { palette as p, theme } from './theme.mjs'

const labels = {
  cyan: 'Electric cyan', blue: 'Electric blue', sky: 'Sky blue', lime: 'Acid lime',
  green: 'Hacker green', neon: 'Neon green',
}
const textColor = '#E3F4F0'
const muted = '#A0B9B4'

async function renderGuide(key, { label, lang, file, rows, title, sample, notes }) {
  const heading = label + ' color cheat sheet'
  const pdf = new PDFDocument({
    size: 'LETTER', margin: 0,
    // Use the release date so that identical input produces identical files.
    info: { Title: heading + ' | ' + theme.name, CreationDate: new Date('2026-12-21T00:00:00Z') },
  })
  const output = createWriteStream('docs/' + key + '-color-cheat-sheet.pdf')
  pdf.pipe(output)
  const text = (str, x, y, size, color = textColor, font = 'Helvetica', width = 580 - x) => {
    pdf.font(font).fontSize(size)
    if (pdf.widthOfString(str) > width) pdf.fontSize(size * width / pdf.widthOfString(str))
    pdf.fillColor(color).text(str, x, y, { lineBreak: false })
  }
  function codeLine(parts, x, y, size) {
    const length = parts.reduce((sum, token) => sum + token.text.length, 0)
    size = Math.min(size, (579 - x) / (0.6 * length))
    for (const token of parts) {
      text(token.text, x, y, size, token.color, 'Courier-Bold')
      x += token.text.length * size * 0.6
    }
  }

  pdf.rect(0, 0, 612, 792).fill('#050A0A')
  pdf.rect(0, 0, 612, 4).fill(p.cyan)
  text('VS CODE   /   PRO HACKER THEME ELECTRIC', 32, 24, 10.5, p.cyan, 'Courier-Bold')
  text('COLOR GUIDE  /  01', 474, 24, 10, muted, 'Courier')
  text(heading, 32, 46, 29, textColor, 'Helvetica-Bold')
  for (const [name, x] of [['COLOR  /  HEX', 32], ['WHAT TO LOOK FOR', 170], ['EXAMPLE', 362]]) {
    text(name, x, 90, 10, muted, 'Courier-Bold')
  }

  const rowHeight = 405 / rows.length
  for (const [i, [key, role, snippet]] of rows.entries()) {
    const y = 109 + i * rowHeight
    const mid = y + rowHeight / 2
    const color = p[key]
    pdf.rect(32, y, 548, 0.6).fill('#263636')
    pdf.roundedRect(32, mid - 8, 16, 16, 3).fill(color)
    text(labels[key] ?? key[0].toUpperCase() + key.slice(1), 58, mid - 11, 10.5, color, 'Helvetica-Bold')
    text(color, 58, mid + 2, 9, muted, 'Courier')
    text(role, 170, mid - 5, 10.5, textColor, 'Helvetica', 185)
    // Give standalone JSON members an object context, then omit the braces.
    const member = lang === 'json' && snippet.startsWith('"')
    const language = snippet.startsWith('//') && lang === 'json' ? 'jsonc' : lang
    const [parts] = await highlight(language, member ? '{' + snippet + '}' : snippet)
    if (lang === 'python' && snippet === 'import math') parts.at(-1).color = theme.semanticTokenColors['module:python']
    codeLine(member ? parts.slice(1, -1) : parts, 362, mid - 5, 10)
  }
  pdf.rect(32, 514, 548, 0.6).fill('#263636')
  text(title, 32, 529, 17, textColor, 'Helvetica-Bold', 340)
  text(file, 580 - file.length * 6, 535, 10, p.cyan, 'Courier')
  pdf.roundedRect(32, 556, 548, 160, 6).fill(p.black)
  const source = sample ?? readFileSync('examples/' + file, 'utf8').trimEnd()
  const lines = await highlight(lang, source)
  const step = Math.min(18, 144 / lines.length)
  const size = Math.min(11, step * 0.78)
  lines.forEach((tokens, i) => {
    const y = 563 + i * step + (step - size) / 2
    text(String(i + 1).padStart(2), 43, y, size - 1, muted, 'Courier')
    codeLine(tokens, 70, y, size)
  })
  notes.forEach(([topic, detail], i) => {
    text(topic, 32, 732 + i * 21, 10, i ? muted : p.cyan, 'Courier-Bold')
    text(detail, 109, 731 + i * 21, 10.5)
  })
  pdf.end()
  await finished(output)
}

writeFileSync('themes/Electric-color-theme.json', JSON.stringify(theme, null, 2) + '\n')
for (const [key, guide] of Object.entries(guides)) await renderGuide(key, guide)
