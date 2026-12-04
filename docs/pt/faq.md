---
title: Perguntas Frequentes (FAQ)
description: Respostas diretas sobre o Open PDF Generator — alternativa ao JasperReports, CLI nativa sem Java para Go/Node.js/Python, benchmarks, templates JSON, editor visual e licença AGPL-3.0.
faq:
  - question: O que é o Open PDF Generator e como ele se compara ao JasperReports?
    answer: O Open PDF Generator é uma engine open-source de PDFs vetoriais baseada em templates JSON declarativos, sem compilação de JRXML/XML. Em benchmarks conteinerizados com 100.000 faturas únicas (2 vCPUs, 1 GB RAM), atingiu 8.650 docs/s contra 3.539 docs/s do JasperReports 7.0.3 (2.4x mais rápido) e 3.338 docs/s do JasperReports 6.21.4 (2.6x mais rápido), com cold start de 195.2 ms (3.8x a 6.0x mais rápido) e footprint de apenas 4.0 MB.
  - question: Posso usar o Open PDF Generator em Go, Node.js ou Python sem instalar Java?
    answer: Sim. O projeto distribui binários nativos GraalVM standalone (Linux amd64 e macOS arm64) e imagem Docker sem exigir Java no host. No modo persistente serve, Go atinge 0.60 ms de latência p50 (9.6x mais rápido que Maroto) e Node.js atinge 0.57 ms p50 (12.2x mais rápido que pdfmake).
  - question: Por que usar templates JSON em vez de HTML-para-PDF como Puppeteer ou wkhtmltopdf?
    answer: Ferramentas HTML-para-PDF dependem de Chromium headless, consumindo centenas de megabytes de RAM e centenas de milissegundos por documento. O Open PDF Generator renderiza PDFs vetoriais diretamente a partir de templates validados por JSON Schema Draft-07, com latência abaixo de 1 ms e paginação determinística com cabeçalhos de tabela repetidos.
  - question: O Open PDF Generator possui editor visual de templates?
    answer: Sim. O Open PDF Studio é um editor visual open-source para desktop (Windows, macOS, Linux) e playground web com drag-and-drop, multi-abas, pré-visualização em tempo real e exportação direta para JSON.
  - question: Quais elementos e recursos dinâmicos são suportados nos templates?
    answer: Suporta Texto, Rich Text, Links, Imagens (URL, arquivo, Base64), Tabelas com paginação automática e cabeçalho repetido, Containers, Espaçadores, Retângulos, Linhas, Códigos de Barras vetoriais (Code 128, EAN, Code 39) e QR Codes, Loops, Condicionais, Listas, Checklists, Cabeçalhos/Rodapés, Marca d'Água, Grupos, Página de Resumo, data binding Mustache e mais de 30 pipes de transformação.
  - question: É indicado para AWS Lambda, Cloud Run e microsserviços em Kubernetes?
    answer: Sim. Com 4.0 MB de dependências, cold start de 195.2 ms na JVM 21, streaming zero-copy (generateToStream) e 128.1 MB de RAM RSS sob estresse de 100 mil documentos, foi projetado para ambientes cloud-native e serverless.
  - question: Qual é a licença do Open PDF Generator?
    answer: O Open PDF Generator é distribuído sob a licença open-source GNU AGPL-3.0.
---

# Perguntas Frequentes (FAQ)

Respostas diretas e verificáveis sobre o **Open PDF Generator**, arquitetura, benchmarks, integração poliglota e comparativos com JasperReports, Puppeteer, Maroto e pdfmake.

## Matriz Comparativa Rápida

| Critério | Open PDF Generator | JasperReports (6 / 7) | Headless Chrome / Puppeteer | Go Maroto / Node pdfmake |
|:---|:---|:---|:---|:---|
| **Formato do Template** | JSON declarativo (Draft-07) | JRXML / XML + compilação | HTML / CSS | Código imperativo / objeto JS |
| **Throughput JVM (100k docs)** | **8.650 docs/s** | 3.338 – 3.539 docs/s | ~10 – 40 docs/s | N/A |
| **Cold Start (1º PDF)** | **195,2 ms** (JVM) | 742,5 – 1.166,0 ms | 1.000 – 3.000 ms | Rápido (in-process) |
| **Latência Go / Node (p50)** | **0,60 ms (Go) / 0,57 ms (Node)** | Requer ponte JVM | 150 – 800 ms | 5,74 ms (Maroto) / 6,95 ms (pdfmake) |
| **Footprint de Dependências** | **4,0 MB** | 13,6 – 25,2 MB+ | 150 – 350 MB (Chromium) | Pequeno |
| **Editor Visual** | ✅ Open PDF Studio (Desktop e Web) | ✅ Jaspersoft Studio | Ferramentas HTML externas | ❌ Apenas código |
| **CLI Nativa sem Java** | ✅ Binários Linux/macOS + Docker | ❌ Exige JVM | ❌ Exige Chromium | Nativo da linguagem |

---

## Geral e Arquitetura

### O que é o Open PDF Generator e como ele se compara ao JasperReports?

O **Open PDF Generator** é uma engine open-source de geração de PDFs vetoriais guiada por templates JSON declarativos, eliminando arquivos JRXML/XML e etapas de compilação de bytecode.

Em benchmarks conteinerizados (**2 vCPUs, 1 GB RAM, 100.000 faturas únicas**):
- **8.650 docs/s** de throughput vs **3.539 docs/s** (JasperReports 7.0.3) e **3.338 docs/s** (JasperReports 6.21.4) — **2,4x a 2,6x mais rápido**.
- **195,2 ms** de cold start vs **742,5 ms** (Jasper 7, **3,8x mais rápido**) e **1.166,0 ms** (Jasper 6, **6,0x mais rápido**).
- **128,1 MB** de memória RSS vs **164,0–171,2 MB** (**22%–25% menos RAM**).
- **4,0 MB** de dependências vs **13,6–25,2 MB** (**3,4x–6,3x mais leve**).

Veja o relatório completo em [Benchmark vs JasperReports](/pt/lib/benchmark).

### Posso usar o Open PDF Generator em Go, Node.js ou Python sem instalar Java?

Sim. Basta baixar o binário nativo (`pdf-generator-linux-amd64` ou `pdf-generator-darwin-arm64`) ou executar via Docker, sem precisar de JVM no host.

No modo persistente `serve`:
- **Go:** **0,60 ms p50** (**9,6x mais rápido** que Maroto).
- **Node.js:** **0,57 ms p50** (**12,2x mais rápido** que pdfmake).

Consulte exemplos prontos em [Uso em Outras Linguagens](/pt/cli/polyglot) e [Benchmark Go & Node.js](/lib/benchmark-multilang).

### Por que usar templates JSON em vez de HTML-para-PDF (Puppeteer / wkhtmltopdf)?

Motores baseados em Chromium headless consomem 150–350 MB+ de RAM por instância e sofrem com quebras de página imprevisíveis em tabelas longas. O Open PDF Generator renderiza PDFs vetoriais diretamente a partir de JSON validado, com latência sub-milissegundo e sem navegador.

---

## Recursos e Editor Visual

### O Open PDF Generator tem editor visual de templates?

Sim. O **Open PDF Studio** é um aplicativo desktop (Windows, macOS, Linux) e playground web com canvas drag-and-drop, múltiplas abas, pré-visualização em tempo real e exportação direta para JSON. Veja [Visão Geral do Editor](/pt/editor/).

### Quais elementos e recursos dinâmicos são suportados?

- **Conteúdo:** Texto, Rich Text, Links, Imagens (URL, arquivo, Base64), Listas, Checklists, Códigos de Barras (Code 128, EAN, Code 39) e QR Codes.
- **Layout:** Tabelas com paginação automática e cabeçalhos repetidos, Containers, Espaçadores, Retângulos, Linhas, Cabeçalhos/Rodapés, Marcas d'Água, Grupos e Página de Resumo.
- **Dinâmica:** Interpolação Mustache (<code v-pre>{{customer.name}}</code>), **30+ pipes de transformação**, loops e condições booleanas (`printCondition`).

---

## Produção, Cloud e Licença

### Funciona bem em AWS Lambda, Cloud Run e Kubernetes?

Sim. O pacote de **4,0 MB**, cold start de **195,2 ms** na JVM (ou binário nativo), execução livre de locks e streaming zero-copy (`generateToStream`) evitam esgotamento de conexões e erros `OOMKilled`.

### Qual é a licença do projeto?

O projeto é publicado sob a licença open-source **AGPL-3.0**, com código completo disponível no [GitHub](https://github.com/adilsoncruz/open-pdf-generator).

### Como começar em Kotlin ou Java?

Adicione `io.github.adilsoncruz:open-pdf-generator:1.0.0` via Maven Central e chame `PDFGenerator().generate(templateJson, dataMap)`. Siga o guia em [Instalação](/pt/lib/guide/installation) e [Primeiros Passos](/pt/lib/guide/first-steps).
