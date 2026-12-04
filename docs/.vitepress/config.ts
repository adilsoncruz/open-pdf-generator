import { defineConfig, type HeadConfig, type PageData } from 'vitepress'

const siteUrl = 'https://adilsoncruz.github.io/open-pdf-generator'
const githubLink = 'https://github.com/adilsoncruz/open-pdf-generator'

const localeDefaults: Record<string, { description: string; ogLocale: string }> = {
  en: {
    description: 'Fast, open-source JSON-to-PDF engine for Kotlin/Java, zero-Java native CLI (Go, Node.js, Python), and visual template editor.',
    ogLocale: 'en_US'
  },
  'pt-BR': {
    description: 'Engine open-source de alta performance para gerar PDFs a partir de templates JSON em Kotlin/Java, CLI nativa (Go, Node.js, Python) e editor visual.',
    ogLocale: 'pt_BR'
  },
  es: {
    description: 'Motor open source de alto rendimiento para generar PDFs desde plantillas JSON en Kotlin/Java, CLI nativa (Go, Node.js, Python) y editor visual.',
    ogLocale: 'es_ES'
  }
}

function resolveLocale(relativePath: string): string {
  if (relativePath.startsWith('pt/')) return 'pt-BR'
  if (relativePath.startsWith('es/')) return 'es'
  return 'en'
}

function toCanonicalUrl(relativePath: string): string {
  if (relativePath === 'index.md') return `${siteUrl}/`
  if (relativePath.endsWith('/index.md')) {
    return `${siteUrl}/${relativePath.slice(0, -'index.md'.length)}`
  }
  return `${siteUrl}/${relativePath.replace(/\.md$/, '.html')}`
}

function isHomePath(relativePath: string): boolean {
  return relativePath === 'index.md' || relativePath === 'pt/index.md' || relativePath === 'es/index.md'
}

function buildJsonLd(
  pageData: PageData,
  canonicalUrl: string,
  title: string,
  description: string,
  lang: string
): Record<string, unknown> {
  const author = { '@type': 'Person', name: 'Adilson Cruz', url: 'https://github.com/adilsoncruz' }

  if (isHomePath(pageData.relativePath)) {
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Open PDF Generator',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Linux, macOS, Windows, JVM',
      softwareVersion: '1.0.0',
      license: 'https://www.gnu.org/licenses/agpl-3.0.en.html',
      url: canonicalUrl,
      codeRepository: githubLink,
      description,
      inLanguage: lang,
      programmingLanguage: ['Kotlin', 'Java', 'Go', 'Node.js', 'Python'],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author
    }
  }

  const faqItems = pageData.frontmatter?.faq
  if (Array.isArray(faqItems) && faqItems.length > 0) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: title,
      description,
      url: canonicalUrl,
      inLanguage: lang,
      mainEntity: faqItems.map((item: { question: string; answer: string }) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description,
    url: canonicalUrl,
    inLanguage: lang,
    author,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Open PDF Generator',
      url: `${siteUrl}/`
    }
  }
}

const shared = {
  description: localeDefaults.en.description,

  // Base path for GitHub Pages (repo name)
  base: '/open-pdf-generator/',

  ignoreDeadLinks: [
    /^\/playground/,
    /^\/open-pdf-generator\/playground/,
  ],

  head: [
    ['link', { rel: 'icon', href: '/open-pdf-generator/icon.png' }],
    ['link', { rel: 'alternate', type: 'text/plain', title: 'LLMs.txt', href: `${siteUrl}/llms.txt` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Open PDF Generator' }],
    ['meta', { property: 'og:image', content: `${siteUrl}/icon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${siteUrl}/icon.png` }],
    ['meta', { name: 'keywords', content: 'pdf generator, jasperreports alternative, kotlin pdf, java pdf template, open source pdf editor, json to pdf, go pdf cli, nodejs pdf generator' }],
    ['meta', { name: 'google-site-verification', content: 'OAJZChC0yLVqvLDqnZikKZ-RvgmLSce1RKzVGWZFFUA' }]
  ] as HeadConfig[],

  appearance: 'dark',

  themeConfig: {
    logo: '/icon.png',

    socialLinks: [{ icon: 'github', link: githubLink }],

    search: {
      provider: 'local'
    }
  }
}

// English (root)
const en = {
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Library', link: '/lib/' },
      { text: 'CLI', link: '/cli/' },
      { text: 'Editor', link: '/editor/' },
      { text: 'FAQ', link: '/faq' },
      { text: '🎮 Playground', link: '/playground/', target: '_blank' },
      {
        text: '⚡ Benchmark',
        items: [
          { text: 'vs JasperReports (JVM)', link: '/lib/benchmark' },
          { text: 'vs Go (Maroto) & Node (pdfmake)', link: '/lib/benchmark-multilang' }
        ]
      },
      {
        text: '💖 Donate',
        items: [
          { text: 'GitHub Sponsors', link: 'https://github.com/sponsors/adilsoncruz' },
          { text: 'Buy Me a Coffee', link: 'https://buymeacoffee.com/adilsoncruz' }
        ]
      },
      {
        text: 'GitHub',
        link: githubLink
      }
    ],

    sidebar: {
      '/lib/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'What is Open PDF Generator?', link: '/lib/guide/what-is' },
            { text: 'Installation', link: '/lib/guide/installation' },
            { text: 'First Steps', link: '/lib/guide/first-steps' },
            { text: 'Templates', link: '/lib/guide/templates' },
            { text: 'Templates & Examples', link: '/lib/examples/' },
            { text: 'FAQ & Comparisons', link: '/faq' }
          ]
        },
        {
          text: 'Elements',
          items: [
            { text: 'Text', link: '/lib/guide/elements/text' },
            { text: 'Rich Text', link: '/lib/guide/elements/rich-text' },
            { text: 'Link', link: '/lib/guide/elements/link' },
            { text: 'Image', link: '/lib/guide/elements/image' },
            { text: 'Table', link: '/lib/guide/elements/table' },
            { text: 'Container', link: '/lib/guide/elements/container' },
            { text: 'Spacer', link: '/lib/guide/elements/spacer' },
            { text: 'Rectangle', link: '/lib/guide/elements/rectangle' },
            { text: 'Line', link: '/lib/guide/elements/line' },
            { text: 'Barcode', link: '/lib/guide/elements/barcode' },
            { text: 'Loop', link: '/lib/guide/elements/loop' },
            { text: 'Conditional', link: '/lib/guide/elements/conditional' },
            { text: 'List', link: '/lib/guide/elements/list' },
            { text: 'Checklist', link: '/lib/guide/elements/check-list' }
          ]
        },
        {
          text: 'Features',
          items: [
            { text: 'Data Binding', link: '/lib/guide/data-binding' },
            { text: 'Conditions', link: '/lib/guide/conditions' },
            { text: 'Transformations', link: '/lib/guide/transformations' },
            { text: 'Schema Validation', link: '/lib/guide/schema-validation' }
          ]
        },
        {
          text: 'Advanced',
          items: [
            { text: 'Header & Footer', link: '/lib/guide/advanced/header-footer' },
            { text: 'Watermark', link: '/lib/guide/advanced/watermark' },
            { text: 'Summary Page', link: '/lib/guide/advanced/summary-page' },
            { text: 'Groups', link: '/lib/guide/advanced/groups' },
            { text: 'Pagination', link: '/lib/guide/advanced/pagination' },
            { text: 'Positioning', link: '/lib/guide/advanced/positioning' },
            { text: 'Performance', link: '/lib/guide/advanced/performance' },
            { text: 'Benchmark (vs Jasper)', link: '/lib/benchmark' },
            { text: 'Benchmark (Go/Node/Docker)', link: '/lib/benchmark-multilang' }
          ]
        },
        {
          text: 'API Reference',
          items: [
            { text: 'PDFGenerator', link: '/lib/api/pdf-generator' },
            { text: 'Template', link: '/lib/api/template' },
            { text: 'TemplateBuilder', link: '/lib/api/template-builder' },
            { text: 'Elements', link: '/lib/api/elements' },
            { text: 'Configuration', link: '/lib/api/configuration' }
          ]
        }
      ],
      '/cli/': [
        {
          text: 'CLI',
          items: [
            { text: 'Overview', link: '/cli/' },
            { text: 'Installation', link: '/cli/installation' },
            { text: 'Commands', link: '/cli/commands' },
            { text: 'Multi-Language Integration', link: '/cli/polyglot' },
            { text: 'Examples', link: '/cli/examples' },
            { text: '⚡ Benchmark (Go / Node / Docker)', link: '/lib/benchmark-multilang' }
          ]
        }
      ],
      '/editor/': [
        {
          text: 'Editor',
          items: [{ text: 'Overview & Download', link: '/editor/' }]
        }
      ]
    },

    footer: {
      message: 'Released under the AGPL-3.0 License.',
      copyright: 'Copyright © 2024 Adilson Cruz'
    },

    editLink: {
      pattern: 'https://github.com/adilsoncruz/open-pdf-generator/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    }
  }
}

// Portuguese (pt-BR) — /pt/
const pt = {
  label: 'Português',
  lang: 'pt-BR',

  themeConfig: {
    nav: [
      { text: 'Início', link: '/pt/' },
      { text: 'Biblioteca', link: '/pt/lib/' },
      { text: 'CLI', link: '/pt/cli/' },
      { text: 'Editor', link: '/pt/editor/' },
      { text: 'FAQ', link: '/pt/faq' },
      { text: '🎮 Playground Web', link: '/playground/', target: '_blank' },
      {
        text: '⚡ Benchmark',
        items: [
          { text: 'vs JasperReports (JVM)', link: '/pt/lib/benchmark' },
          { text: 'vs Go (Maroto) & Node (pdfmake)', link: '/lib/benchmark-multilang' }
        ]
      },
      {
        text: '💖 Doe',
        items: [
          { text: 'GitHub Sponsors', link: 'https://github.com/sponsors/adilsoncruz' },
          { text: 'Buy Me a Coffee', link: 'https://buymeacoffee.com/adilsoncruz' }
        ]
      },
      {
        text: 'GitHub',
        link: githubLink
      }
    ],

    sidebar: {
      '/pt/lib/': [
        {
          text: 'Primeiros Passos',
          items: [
            { text: 'O que é o Open PDF Generator?', link: '/pt/lib/guide/what-is' },
            { text: 'Instalação', link: '/pt/lib/guide/installation' },
            { text: 'Primeiros Passos', link: '/pt/lib/guide/first-steps' },
            { text: 'Início rápido', link: '/pt/lib/guide/getting-started' },
            { text: 'Templates', link: '/pt/lib/guide/templates' },
            { text: 'Exemplos e Modelos Prontos', link: '/pt/lib/examples/' },
            { text: 'FAQ e Comparativos', link: '/pt/faq' }
          ]
        },
        {
          text: 'Elementos',
          items: [
            { text: 'Text', link: '/pt/lib/guide/elements/text' },
            { text: 'Rich Text', link: '/pt/lib/guide/elements/rich-text' },
            { text: 'Link', link: '/pt/lib/guide/elements/link' },
            { text: 'Image', link: '/pt/lib/guide/elements/image' },
            { text: 'Table', link: '/pt/lib/guide/elements/table' },
            { text: 'Container', link: '/pt/lib/guide/elements/container' },
            { text: 'Spacer', link: '/pt/lib/guide/elements/spacer' },
            { text: 'Rectangle', link: '/pt/lib/guide/elements/rectangle' },
            { text: 'Line', link: '/pt/lib/guide/elements/line' },
            { text: 'Barcode', link: '/pt/lib/guide/elements/barcode' },
            { text: 'Loop', link: '/pt/lib/guide/elements/loop' },
            { text: 'Conditional', link: '/pt/lib/guide/elements/conditional' },
            { text: 'Lista', link: '/pt/lib/guide/elements/list' },
            { text: 'Checklist', link: '/pt/lib/guide/elements/check-list' }
          ]
        },
        {
          text: 'Recursos',
          items: [
            { text: 'Data Binding', link: '/pt/lib/guide/data-binding' },
            { text: 'Condições', link: '/pt/lib/guide/conditions' },
            { text: 'Transformações', link: '/pt/lib/guide/transformations' },
            { text: 'Validação de Schema', link: '/pt/lib/guide/schema-validation' }
          ]
        },
        {
          text: 'Avançado',
          items: [
            { text: 'Cabeçalho & Rodapé', link: '/pt/lib/guide/advanced/header-footer' },
            { text: 'Marca d\u2019Água', link: '/pt/lib/guide/advanced/watermark' },
            { text: 'Página de Resumo', link: '/pt/lib/guide/advanced/summary-page' },
            { text: 'Grupos', link: '/pt/lib/guide/advanced/groups' },
            { text: 'Paginação', link: '/pt/lib/guide/advanced/pagination' },
            { text: 'Posicionamento', link: '/pt/lib/guide/advanced/positioning' },
            { text: 'Desempenho', link: '/pt/lib/guide/advanced/performance' },
            { text: 'Benchmark (vs Jasper)', link: '/pt/lib/benchmark' }
          ]
        },
        {
          text: 'API Reference',
          items: [
            { text: 'PDFGenerator', link: '/pt/lib/api/pdf-generator' },
            { text: 'Template', link: '/pt/lib/api/template' },
            { text: 'TemplateBuilder', link: '/pt/lib/api/template-builder' },
            { text: 'Elements', link: '/pt/lib/api/elements' },
            { text: 'Configuration', link: '/pt/lib/api/configuration' }
          ]
        }
      ],
      '/pt/cli/': [
        {
          text: 'CLI',
          items: [
            { text: 'Visão Geral', link: '/pt/cli/' },
            { text: 'Instalação', link: '/pt/cli/installation' },
            { text: 'Comandos', link: '/pt/cli/commands' },
            { text: 'Uso em Outras Linguagens', link: '/pt/cli/polyglot' },
            { text: 'Exemplos', link: '/pt/cli/examples' },
            { text: '⚡ Benchmark (Go / Node / Docker)', link: '/lib/benchmark-multilang' }
          ]
        }
      ],
      '/pt/editor/': [
        {
          text: 'Editor',
          items: [{ text: 'Visão Geral & Download', link: '/pt/editor/' }]
        }
      ]
    },

    footer: {
      message: 'Publicado sob a licença AGPL-3.0.',
      copyright: 'Copyright © 2024 Adilson Cruz'
    },

    editLink: {
      pattern: 'https://github.com/adilsoncruz/open-pdf-generator/edit/main/docs/:path',
      text: 'Edite esta página no GitHub'
    },

    outline: [{ level: [2, 3], label: 'Nesta página' }],

    docFooter: {
      prev: 'Anterior',
      next: 'Próxima'
    }
  }
}

// Spanish (es) — /es/
const es = {
  label: 'Español',
  lang: 'es',

  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/es/' },
      { text: 'Biblioteca', link: '/es/lib/' },
      { text: 'CLI', link: '/es/cli/' },
      { text: 'Editor', link: '/es/editor/' },
      { text: 'FAQ', link: '/es/faq' },
      { text: '🎮 Playground Web', link: '/playground/', target: '_blank' },
      {
        text: '⚡ Benchmark',
        items: [
          { text: 'vs JasperReports (JVM)', link: '/es/lib/benchmark' },
          { text: 'vs Go (Maroto) & Node (pdfmake)', link: '/lib/benchmark-multilang' }
        ]
      },
      {
        text: '💖 Donar',
        items: [
          { text: 'GitHub Sponsors', link: 'https://github.com/sponsors/adilsoncruz' },
          { text: 'Buy Me a Coffee', link: 'https://buymeacoffee.com/adilsoncruz' }
        ]
      },
      {
        text: 'GitHub',
        link: githubLink
      }
    ],

    sidebar: {
      '/es/lib/': [
        {
          text: 'Primeros Pasos',
          items: [
            { text: '¿Qué es Open PDF Generator?', link: '/es/lib/guide/what-is' },
            { text: 'Instalación', link: '/es/lib/guide/installation' },
            { text: 'Primeros Pasos', link: '/es/lib/guide/first-steps' },
            { text: 'Inicio rápido', link: '/es/lib/guide/getting-started' },
            { text: 'Plantillas', link: '/es/lib/guide/templates' },
            { text: 'Ejemplos y Plantillas Listas', link: '/es/lib/examples/' },
            { text: 'FAQ y Comparativas', link: '/es/faq' }
          ]
        },
        {
          text: 'Elementos',
          items: [
            { text: 'Text', link: '/es/lib/guide/elements/text' },
            { text: 'Rich Text', link: '/es/lib/guide/elements/rich-text' },
            { text: 'Link', link: '/es/lib/guide/elements/link' },
            { text: 'Image', link: '/es/lib/guide/elements/image' },
            { text: 'Table', link: '/es/lib/guide/elements/table' },
            { text: 'Container', link: '/es/lib/guide/elements/container' },
            { text: 'Spacer', link: '/es/lib/guide/elements/spacer' },
            { text: 'Rectangle', link: '/es/lib/guide/elements/rectangle' },
            { text: 'Line', link: '/es/lib/guide/elements/line' },
            { text: 'Barcode', link: '/es/lib/guide/elements/barcode' },
            { text: 'Loop', link: '/es/lib/guide/elements/loop' },
            { text: 'Conditional', link: '/es/lib/guide/elements/conditional' },
            { text: 'Lista', link: '/es/lib/guide/elements/list' },
            { text: 'Checklist', link: '/es/lib/guide/elements/check-list' }
          ]
        },
        {
          text: 'Características',
          items: [
            { text: 'Data Binding', link: '/es/lib/guide/data-binding' },
            { text: 'Condiciones', link: '/es/lib/guide/conditions' },
            { text: 'Transformaciones', link: '/es/lib/guide/transformations' },
            { text: 'Validación de Esquema', link: '/es/lib/guide/schema-validation' }
          ]
        },
        {
          text: 'Avanzado',
          items: [
            { text: 'Encabezado y Pie de Página', link: '/es/lib/guide/advanced/header-footer' },
            { text: 'Marca de Agua', link: '/es/lib/guide/advanced/watermark' },
            { text: 'Página de Resumen', link: '/es/lib/guide/advanced/summary-page' },
            { text: 'Grupos', link: '/es/lib/guide/advanced/groups' },
            { text: 'Paginación', link: '/es/lib/guide/advanced/pagination' },
            { text: 'Posicionamiento', link: '/es/lib/guide/advanced/positioning' },
            { text: 'Rendimiento', link: '/es/lib/guide/advanced/performance' },
            { text: 'Benchmark (vs Jasper)', link: '/es/lib/benchmark' }
          ]
        },
        {
          text: 'API Reference',
          items: [
            { text: 'PDFGenerator', link: '/es/lib/api/pdf-generator' },
            { text: 'Template', link: '/es/lib/api/template' },
            { text: 'TemplateBuilder', link: '/es/lib/api/template-builder' },
            { text: 'Elements', link: '/es/lib/api/elements' },
            { text: 'Configuration', link: '/es/lib/api/configuration' }
          ]
        }
      ],
      '/es/cli/': [
        {
          text: 'CLI',
          items: [
            { text: 'Visión General', link: '/es/cli/' },
            { text: 'Instalación', link: '/es/cli/installation' },
            { text: 'Comandos', link: '/es/cli/commands' },
            { text: 'Integración Multilenguaje', link: '/es/cli/polyglot' },
            { text: 'Ejemplos', link: '/es/cli/examples' },
            { text: '⚡ Benchmark (Go / Node / Docker)', link: '/lib/benchmark-multilang' }
          ]
        }
      ],
      '/es/editor/': [
        {
          text: 'Editor',
          items: [{ text: 'Visión General y Descarga', link: '/es/editor/' }]
        }
      ]
    },

    footer: {
      message: 'Publicado bajo la licencia AGPL-3.0.',
      copyright: 'Copyright © 2024 Adilson Cruz'
    },

    editLink: {
      pattern: 'https://github.com/adilsoncruz/open-pdf-generator/edit/main/docs/:path',
      text: 'Edita esta página en GitHub'
    },

    outline: [{ level: [2, 3], label: 'En esta página' }],

    docFooter: {
      prev: 'Anterior',
      next: 'Siguiente'
    }
  }
}

export default defineConfig({
  ...shared,
  title: 'Open PDF Generator',
  sitemap: {
    hostname: `${siteUrl}/`
  },
  transformHead({ pageData }) {
    const lang = resolveLocale(pageData.relativePath)
    const fallback = localeDefaults[lang] ?? localeDefaults.en
    const canonicalUrl = toCanonicalUrl(pageData.relativePath)
    const rawTitle = pageData.frontmatter?.title || pageData.title || 'Open PDF Generator'
    const pageTitle = rawTitle === 'Open PDF Generator'
      ? 'Open PDF Generator - Open Source JSON-to-PDF Engine'
      : `${rawTitle} | Open PDF Generator`
    const pageDescription = pageData.frontmatter?.description || pageData.description || fallback.description
    const jsonLd = buildJsonLd(pageData, canonicalUrl, pageTitle, pageDescription, lang)

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:locale', content: fallback.ogLocale }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)]
    ]
  },
  locales: {
    root: { label: 'English', lang: 'en', ...en },
    pt,
    es
  }
})
