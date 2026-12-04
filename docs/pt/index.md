---
layout: home
title: Open PDF Generator
description: Engine open-source JSON-para-PDF de alta performance (8.650 docs/s, cold start de 195 ms, 4.0 MB). Alternativa ao JasperReports em Kotlin/Java, CLI nativa para Go/Node/Python e editor visual.

hero:
  name: Open PDF Generator
  text: Gere PDFs a partir de Templates JSON
  tagline: Um poderoso toolkit open-source para criar PDFs dinâmicos com Kotlin/Java
  image:
    src: /icon.png
    alt: Open PDF Generator
  actions:
    - theme: brand
      text: Começar Agora
      link: /pt/lib/guide/getting-started
    - theme: alt
      text: ⚡ Benchmark 2.5x vs Jasper
      link: /pt/lib/benchmark
    - theme: alt
      text: 🚀 Guia Go & Node
      link: /pt/cli/examples
    - theme: alt
      text: GitHub
      link: https://github.com/adilsoncruz/open-pdf-generator

features:
  - icon:
      src: /icons/library.svg
    title: Biblioteca Geradora de PDF
    details: Biblioteca Kotlin/Java de alta performance para gerar PDFs a partir de templates JSON, com data binding e conteúdo dinâmico.
    link: /pt/lib/
    linkText: Explorar a Biblioteca

  - icon:
      src: /icons/editor.svg
    title: Editor Visual de Templates
    details: Aplicação desktop com o design system Studio Slate, multi-abas, canvas com arrastar e soltar e pré-visualização de PDF em tempo real.
    link: /pt/editor/
    linkText: Explorar o Editor

  - icon:
      src: /icons/terminal.svg
    title: CLI Poliglota (Zero Java no Host)
    details: Execute via container Docker ou JAR standalone. Integre perfeitamente com Go, Node.js, Python ou scripts bash.
    link: /pt/cli/examples
    linkText: Guia Go & Node

  - icon:
      src: /icons/speed.svg
    title: 2.5x Mais Rápido que JasperReports
    details: 8.650 docs/seg em containers, cold-start de 195,2ms (3.8x–6.0x mais rápido) e footprint de 4.0MB. Zero travamentos de GC sob estresse de 100 mil documentos.
    link: /pt/lib/benchmark
    linkText: Ver Relatório de Benchmark

  - icon:
      src: /icons/code.svg
    title: Data Binding & Condições
    details: Use sintaxe mustache e pipes para formatar dados, além de condições booleanas para exibir ou ocultar elementos e grupos dinamicamente.

  - icon:
      src: /icons/grid.svg
    title: Elementos & Layouts Ricos
    details: Containers, tabelas, textos, loops, quebras de página, formas, códigos de barra, marcas d'água e páginas de resumo com estilização completa.
---

## Exemplo Rápido

Crie um PDF de fatura simples com apenas algumas linhas de código:

::: code-group

```kotlin [Kotlin]
val template = """
{
  "page": { "format": "A4" },
  "body": {
    "elements": [
      { "type": "text", "x": 10, "y": 10, "text": "Invoice #{{invoiceNumber}}" },
      { "type": "text", "x": 10, "y": 25, "text": "Customer: {{customer.name}}" }
    ]
  }
}
"""

val data = mapOf(
  "invoiceNumber" to "INV-001",
  "customer" to mapOf("name" to "John Doe")
)

val pdf = PDFGenerator().generate(template, data)
File("invoice.pdf").writeBytes(pdf)
```

```java [Java]
String template = """
{
  "page": { "format": "A4" },
  "body": {
    "elements": [
      { "type": "text", "x": 10, "y": 10, "text": "Invoice #{{invoiceNumber}}" },
      { "type": "text", "x": 10, "y": 25, "text": "Customer: {{customer.name}}" }
    ]
  }
}
""";

Map<String, Object> data = Map.of(
  "invoiceNumber", "INV-001",
  "customer", Map.of("name", "John Doe")
);

byte[] pdf = new PDFGenerator().generate(template, data);
Files.write(Path.of("invoice.pdf"), pdf);
```

```go [Go (Native Serve)]
// Zero Java necessário! Usa binário nativo autônomo com ~0.60ms de latência (9.6x mais rápido que Maroto)
package main

import (
    "os/exec"
    "log"
)

func main() {
    cmd := exec.Command("pdf-generator", "generate", "invoice.json", "-d", "data.json", "-o", "invoice.pdf")
    if err := cmd.Run(); err != nil {
        log.Fatal(err)
    }
}
```

```javascript [Node.js (Native Serve)]
// Zero Java necessário! Usa binário nativo autônomo com ~0.57ms de latência (12.2x mais rápido que pdfmake)
import { execFileSync } from 'node:child_process';

execFileSync('pdf-generator', [
  'generate', 'invoice.json',
  '-d', 'data.json',
  '-o', 'invoice.pdf'
]);
```

:::

## Performance entre Ecossistemas

Compare o Open PDF Generator com as principais ferramentas em **Java**, **Go** e **Node.js**:

<UnifiedBenchmarkChart />

<div class="vp-doc">

| Ecossistema | Carga de Teste | Open PDF Generator | Ferramenta Base | Ganho |
|:---|:---|:---|:---|:---|
| **Java / Kotlin (JVM)** | 100k faturas (2 vCPU) | **8.650 docs/s** (`195,2 ms` cold start) | JasperReports 7 (`3.539/s`) / 6 (`3.338/s`) | **2,4x – 2,6x mais rápido** |
| **Go (CLI Nativa)** | Fatura PDF (`serve`) | **0,60 ms p50** (zero Java) | Maroto (`5,74 ms p50`) | **9,6x mais rápido** |
| **Node.js (CLI Nativa)** | Fatura PDF (`serve`) | **0,57 ms p50** (zero Java) | pdfmake (`6,95 ms p50`) | **12,2x mais rápido** |

</div>

## Instalação

Adicione ao seu projeto via Gradle, Maven ou baixe o binário nativo autônomo diretamente:

::: code-group

```bash [CLI Nativa (Go / Node / Python)]
# Linux (amd64) — Zero Java necessário
curl -sSL -o /usr/local/bin/pdf-generator https://github.com/adilsoncruz/open-pdf-generator/releases/latest/download/pdf-generator-linux-amd64 && chmod +x /usr/local/bin/pdf-generator

# macOS (Apple Silicon arm64) — Zero Java necessário
curl -sSL -o /usr/local/bin/pdf-generator https://github.com/adilsoncruz/open-pdf-generator/releases/latest/download/pdf-generator-darwin-arm64 && chmod +x /usr/local/bin/pdf-generator

# Docker
docker run --rm -v $(pwd):/work -w /work open-pdf-generator:cli generate template.json -d data.json -o out.pdf
```

```kotlin [Gradle (Kotlin)]
repositories {
    mavenCentral()
}

dependencies {
    implementation("io.github.adilsoncruz:open-pdf-generator:1.0.0")
}
```

```groovy [Gradle (Groovy)]
repositories {
    mavenCentral()
}

dependencies {
    implementation 'io.github.adilsoncruz:open-pdf-generator:1.0.0'
}
```

```xml [Maven]
<repositories>
    <repository>
        <id>jitpack.io</id>
        <url>https://jitpack.io</url>
    </repository>
</repositories>

<dependency>
    <groupId>io.github.adilsoncruz</groupId>
    <artifactId>open-pdf-generator</artifactId>
    <version>1.0.0</version>
</dependency>
```

:::

## Próximos Passos

<div class="vp-doc">

| Caminho | Descrição |
|---------|-----------|
| [⚡ Benchmark (vs JasperReports)](/lib/benchmark) | Teste de estresse com 100 mil faturas, latência, throughput, memória e economia FinOps |
| [⚡ Benchmark (vs Go & Node.js)](/lib/benchmark-multilang) | Latência sub-milissegundo vs Maroto (Go) e pdfmake (Node.js) |
| [Guia Poliglota (Go, Node, Python)](/pt/cli/examples) | Código cliente pronto para ambientes fora da JVM |
| [Documentação da Engine](/pt/lib/) | Aprenda a usar a biblioteca PDF Generator |
| [Documentação do Editor](/editor/index.html) | Crie templates visualmente com o aplicativo desktop |
| [Exemplos](/lib/examples/) | Exemplos de templates do mundo real |

</div>

## Apoie o Projeto

O Open PDF Generator é totalmente gratuito e de código aberto. Se este projeto ajuda você ou sua equipe a criar documentos melhores, considere patrocinar o desenvolvimento contínuo:

<div style="margin: 20px 0; display: flex; gap: 12px; flex-wrap: wrap;">
  <a 
    href="https://github.com/sponsors/adilsoncruz" 
    target="_blank"
    rel="noopener noreferrer"
    style="display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; background: linear-gradient(135deg, #ec4899, #db2777); color: white; border-radius: 10px; font-weight: 600; text-decoration: none; box-shadow: 0 4px 14px rgba(219, 39, 119, 0.35);"
  >
    💖 Patrocinar no GitHub
  </a>
  <a 
    href="https://buymeacoffee.com/adilsoncruz" 
    target="_blank"
    rel="noopener noreferrer"
    style="display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; background: linear-gradient(135deg, #FFDD00, #FBBF24); color: #000000; border-radius: 10px; font-weight: 600; text-decoration: none; box-shadow: 0 4px 14px rgba(251, 191, 36, 0.35);"
  >
    ☕ Buy Me a Coffee
  </a>
</div>
