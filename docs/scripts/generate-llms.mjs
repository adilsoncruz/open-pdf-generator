import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DOCS_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist')
const SITE_URL = 'https://adilsoncruz.github.io/open-pdf-generator'

const SECTIONS = [
  {
    title: 'Core Overview & FAQ',
    files: [
      'index.md',
      'faq.md',
      'lib/index.md',
      'lib/guide/what-is.md',
      'lib/guide/getting-started.md',
      'lib/guide/installation.md',
      'lib/guide/first-steps.md',
      'lib/guide/templates.md',
      'lib/examples/index.md',
    ],
  },
  {
    title: 'Benchmarks & Comparisons',
    files: [
      'lib/benchmark.md',
      'lib/benchmark-multilang.md',
    ],
  },
  {
    title: 'CLI & Multi-Language Integration (Go, Node.js, Python, Docker)',
    files: [
      'cli/index.md',
      'cli/installation.md',
      'cli/commands.md',
      'cli/polyglot.md',
      'cli/examples.md',
    ],
  },
  {
    title: 'Visual Template Editor',
    files: [
      'editor/index.md',
    ],
  },
  {
    title: 'Template Elements',
    files: [
      'lib/guide/elements/text.md',
      'lib/guide/elements/rich-text.md',
      'lib/guide/elements/link.md',
      'lib/guide/elements/image.md',
      'lib/guide/elements/table.md',
      'lib/guide/elements/container.md',
      'lib/guide/elements/spacer.md',
      'lib/guide/elements/rectangle.md',
      'lib/guide/elements/line.md',
      'lib/guide/elements/barcode.md',
      'lib/guide/elements/loop.md',
      'lib/guide/elements/conditional.md',
      'lib/guide/elements/list.md',
      'lib/guide/elements/check-list.md',
    ],
  },
  {
    title: 'Features & Data Binding',
    files: [
      'lib/guide/data-binding.md',
      'lib/guide/conditions.md',
      'lib/guide/transformations.md',
      'lib/guide/schema-validation.md',
    ],
  },
  {
    title: 'Advanced Layout & Performance',
    files: [
      'lib/guide/advanced/header-footer.md',
      'lib/guide/advanced/watermark.md',
      'lib/guide/advanced/summary-page.md',
      'lib/guide/advanced/groups.md',
      'lib/guide/advanced/pagination.md',
      'lib/guide/advanced/positioning.md',
      'lib/guide/advanced/performance.md',
    ],
  },
  {
    title: 'API Reference (Kotlin / Java)',
    files: [
      'lib/api/pdf-generator.md',
      'lib/api/template.md',
      'lib/api/template-builder.md',
      'lib/api/elements.md',
      'lib/api/configuration.md',
    ],
  },
]

const OPTIONAL_LOCALE_LINKS = [
  { title: 'Documentação em Português (PT-BR)', path: 'pt/index.md', desc: 'Página inicial da documentação em português.' },
  { title: 'FAQ em Português (PT-BR)', path: 'pt/faq.md', desc: 'Perguntas frequentes e comparativos em português.' },
  { title: 'Benchmark vs JasperReports (PT-BR)', path: 'pt/lib/benchmark.md', desc: 'Relatório de benchmark em português.' },
  { title: 'Documentación en Español (ES)', path: 'es/index.md', desc: 'Página principal de la documentación en español.' },
  { title: 'FAQ en Español (ES)', path: 'es/faq.md', desc: 'Preguntas frecuentes y comparativas en español.' },
  { title: 'Benchmark vs JasperReports (ES)', path: 'es/lib/benchmark.md', desc: 'Reporte de benchmark en español.' },
]

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { meta: {}, body: raw }

  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^(title|description):\s*(.+)$/)
    if (!kv) continue
    meta[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, '')
  }

  return { meta, body: raw.slice(match[0].length) }
}

function toPublicUrl(relPath) {
  if (relPath === 'index.md') return `${SITE_URL}/`
  if (relPath.endsWith('/index.md')) return `${SITE_URL}/${relPath.slice(0, -'index.md'.length)}`
  return `${SITE_URL}/${relPath.replace(/\.md$/, '.html')}`
}

function extractTitle(meta, body, relPath) {
  if (meta.title) return meta.title
  const heading = body.match(/^#\s+(.+)$/m)
  if (heading) return heading[1].replace(/[*`]/g, '').trim()
  return relPath.replace(/\.md$/, '')
}

function extractDescription(meta, body) {
  if (meta.description) return meta.description

  const cleaned = body
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^#+\s+.+$/gm, '')
    .replace(/^:::.*$/gm, '')
    .replace(/^>\s*/gm, '')
    .trim()

  const firstParagraph = cleaned
    .split(/\r?\n\r?\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .find((p) => p.length > 25 && !p.startsWith('|') && !p.startsWith('---'))

  if (!firstParagraph) return 'Open PDF Generator documentation page.'
  const plain = firstParagraph.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '')
  return plain.length > 180 ? `${plain.slice(0, 177)}...` : plain
}

function cleanMarkdownForLlm(body) {
  return body
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[A-Z][A-Za-z0-9]*\s*\/>/g, '')
    .replace(/<div[^>]*style=[^>]*>[\s\S]*?<\/div>/g, (block) => {
      if (block.includes('Sponsor on GitHub') || block.includes('Buy Me a Coffee')) return ''
      return block.replace(/<[^>]+>/g, ' ').replace(/\s{2,}/g, ' ').trim()
    })
    .replace(/<\/?div[^>]*>/g, '')
    .replace(/<code v-pre>([\s\S]*?)<\/code>/g, '`$1`')
    .replace(/^:::\s*code-group\s*$/gm, '')
    .replace(/^:::\s*(tip|info|warning|danger)\s*(.*)$/gm, (_, kind, heading) =>
      `> **${kind.toUpperCase()}${heading ? `: ${heading}` : ''}**`
    )
    .replace(/^:::\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function buildLlmsTxt(entriesBySection) {
  const lines = [
    '# Open PDF Generator',
    '',
    '> Open-source, high-throughput engine for generating vector PDF documents from declarative JSON templates. Available as a Kotlin/Java library (4.0 MB footprint), a zero-Java native CLI/serve binary for Go, Node.js, Python, and Docker, plus a visual desktop and web template editor.',
    '',
    'Key verified facts:',
    '- Throughput (100,000 unique invoices, 2 vCPU / 1 GB container): 8,650 docs/sec (11.56s) vs JasperReports 7.0.3 (3,539 docs/sec) and JasperReports 6.21.4 (3,338 docs/sec) — 2.4x–2.6x faster.',
    '- Cold start (1st PDF): 195.2 ms vs JasperReports 7.0.3 (742.5 ms, 3.8x faster) and JasperReports 6.21.4 (1,166.0 ms, 6.0x faster).',
    '- Multi-language native CLI (`serve` mode, zero Java on host): 0.60 ms p50 from Go (9.6x faster than Maroto) and 0.57 ms p50 from Node.js (12.2x faster than pdfmake).',
    '- Runtime footprint: 4.0 MB JAR (3.4x–6.3x smaller than JasperReports), 128.1 MB RSS under 100k-doc stress.',
    '- License: AGPL-3.0 | Repository: https://github.com/adilsoncruz/open-pdf-generator | Maven Central: `io.github.adilsoncruz:open-pdf-generator:1.0.0`.',
    `- Complete consolidated documentation for single-shot LLM ingestion: ${SITE_URL}/llms-full.txt`,
    '',
  ]

  for (const section of entriesBySection) {
    lines.push(`## ${section.title}`, '')
    for (const entry of section.entries) {
      lines.push(`- [${entry.title}](${entry.url}): ${entry.description}`)
    }
    lines.push('')
  }

  lines.push('## Optional', '')
  lines.push(`- [Full Documentation Corpus (llms-full.txt)](${SITE_URL}/llms-full.txt): Single-file clean Markdown dump of all English guides, benchmarks, CLI docs, API reference, and FAQ.`)
  for (const loc of OPTIONAL_LOCALE_LINKS) {
    if (!fs.existsSync(path.join(DOCS_DIR, loc.path))) continue
    lines.push(`- [${loc.title}](${toPublicUrl(loc.path)}): ${loc.desc}`)
  }
  lines.push('')

  return lines.join('\n')
}

function buildLlmsFullTxt(entriesBySection) {
  const blocks = [
    '# Open PDF Generator — Full Documentation Corpus',
    '',
    `Source index: ${SITE_URL}/llms.txt`,
    `Repository: https://github.com/adilsoncruz/open-pdf-generator`,
    '',
  ]

  for (const section of entriesBySection) {
    blocks.push(`================================================================================`)
    blocks.push(`SECTION: ${section.title}`)
    blocks.push(`================================================================================`, '')

    for (const entry of section.entries) {
      blocks.push(`<!-- source: ${entry.url} -->`)
      blocks.push(`# ${entry.title}`)
      blocks.push(`URL: ${entry.url}`)
      blocks.push('')
      blocks.push(entry.cleanBody)
      blocks.push('', '---', '')
    }
  }

  return blocks.join('\n')
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    fs.mkdirSync(DIST_DIR, { recursive: true })
  }

  const entriesBySection = []

  for (const section of SECTIONS) {
    const entries = []
    for (const relPath of section.files) {
      const fullPath = path.join(DOCS_DIR, relPath)
      if (!fs.existsSync(fullPath)) continue

      const raw = fs.readFileSync(fullPath, 'utf8')
      const { meta, body } = parseFrontmatter(raw)
      const title = extractTitle(meta, body, relPath)
      const description = extractDescription(meta, body)
      const url = toPublicUrl(relPath)
      const cleanBody = cleanMarkdownForLlm(body)

      entries.push({ relPath, title, description, url, cleanBody })
    }
    if (entries.length > 0) {
      entriesBySection.push({ title: section.title, entries })
    }
  }

  const llmsTxt = buildLlmsTxt(entriesBySection)
  const llmsFullTxt = buildLlmsFullTxt(entriesBySection)

  const llmsOut = path.join(DIST_DIR, 'llms.txt')
  const llmsFullOut = path.join(DIST_DIR, 'llms-full.txt')

  fs.writeFileSync(llmsOut, llmsTxt, 'utf8')
  fs.writeFileSync(llmsFullOut, llmsFullTxt, 'utf8')

  const totalDocs = entriesBySection.reduce((sum, s) => sum + s.entries.length, 0)
  console.log(
    `[llms] Generated llms.txt (${llmsTxt.length} chars) and llms-full.txt (${llmsFullTxt.length} chars) from ${totalDocs} docs.`
  )
}

main()
