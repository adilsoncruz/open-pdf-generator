---
title: Frequently Asked Questions (FAQ)
description: Answers to common questions about Open PDF Generator — JasperReports alternative, Go/Node.js/Python zero-Java CLI, benchmarks, JSON templates, visual editor, and AGPL-3.0 licensing.
faq:
  - question: What is Open PDF Generator and how does it compare to JasperReports?
    answer: Open PDF Generator is an open-source vector PDF engine driven by declarative JSON templates instead of compiled JRXML/XML files. In containerized 100,000-invoice benchmarks (2 vCPU, 1 GB RAM), it reaches 8,650 docs/sec vs 3,539 docs/sec for JasperReports 7.0.3 (2.4x faster) and 3,338 docs/sec for JasperReports 6.21.4 (2.6x faster), with a 195.2 ms cold start (3.8x to 6.0x faster) and a 4.0 MB dependency footprint.
  - question: Can I use Open PDF Generator from Go, Node.js, or Python without installing Java?
    answer: Yes. Open PDF Generator ships standalone GraalVM native binaries (Linux amd64 and macOS arm64) and a Docker image with zero host Java requirement. Using the persistent serve mode, Go achieves 0.60 ms p50 latency (9.6x faster than Maroto) and Node.js achieves 0.57 ms p50 latency (12.2x faster than pdfmake).
  - question: Why use declarative JSON templates instead of HTML-to-PDF tools like Puppeteer or wkhtmltopdf?
    answer: HTML-to-PDF engines launch headless Chromium instances that consume hundreds of megabytes of RAM and take hundreds of milliseconds per render. Open PDF Generator renders vector PDFs directly via OpenPDF 2.x from validated JSON Schema Draft-07 templates, achieving sub-millisecond latency and predictable multi-page pagination with repeated table headers and footers.
  - question: Does Open PDF Generator include a visual template designer?
    answer: Yes. Open PDF Studio is an open-source desktop application (Windows, macOS, Linux) and web playground featuring drag-and-drop layout editing, multi-tab support, data binding preview, and direct JSON template export.
  - question: What elements and dynamic features are supported in JSON templates?
    answer: Templates support Text, Rich Text, Links, Images (URL, file, Base64), auto-paginating Tables with repeated headers, Containers, Spacers, Rectangles, Lines, Vector Barcodes (Code 128, EAN, Code 39) and QR Codes, Loops, Conditionals, Lists, Checklists, Headers/Footers, Watermarks, Groups, Summary Pages, Mustache data binding, and 30+ transformation pipes.
  - question: Is Open PDF Generator suitable for AWS Lambda, Cloud Run, and Kubernetes microservices?
    answer: Yes. With a 4.0 MB runtime footprint, 195.2 ms cold start on JVM 21, zero-copy OutputStream streaming (generateToStream), and 128.1 MB RSS under 100,000-document stress, it is designed specifically for serverless and containerized workloads.
  - question: What license does Open PDF Generator use?
    answer: Open PDF Generator is open source under the GNU AGPL-3.0 license. It is free to use, modify, and self-host under AGPL-3.0 terms.
---

# Frequently Asked Questions (FAQ)

Direct, verifiable answers about **Open PDF Generator**, its architecture, benchmarks, multi-language support, and how it compares to JasperReports, Puppeteer, Maroto, and pdfmake.

## Quick Comparison Matrix

| Criterion | Open PDF Generator | JasperReports (6 / 7) | Headless Chrome / Puppeteer | Go Maroto / Node pdfmake |
|:---|:---|:---|:---|:---|
| **Template Format** | Declarative JSON (Draft-07) | JRXML / XML + compilation | HTML / CSS | Imperative code / JS object |
| **JVM Throughput (100k docs)** | **8,650 docs/sec** | 3,338 – 3,539 docs/sec | ~10 – 40 docs/sec | N/A |
| **Cold Start (1st PDF)** | **195.2 ms** (JVM) | 742.5 – 1,166.0 ms | 1,000 – 3,000 ms | Fast (in-process) |
| **Go / Node Latency (p50)** | **0.60 ms (Go) / 0.57 ms (Node)** | Requires JVM bridge | 150 – 800 ms | 5.74 ms (Maroto) / 6.95 ms (pdfmake) |
| **Dependency Footprint** | **4.0 MB** | 13.6 – 25.2 MB+ | 150 – 350 MB (Chromium) | Small |
| **Visual Template Editor** | ✅ Open PDF Studio (Desktop & Web) | ✅ Jaspersoft Studio | External HTML tools | ❌ Code only |
| **Zero-Java Native CLI** | ✅ Linux & macOS binaries + Docker | ❌ Requires JVM | ❌ Requires Chromium | Native to host language |

---

## General & Architecture

### What is Open PDF Generator and how does it compare to JasperReports?

**Open PDF Generator** is an open-source vector PDF generation toolkit powered by declarative JSON templates instead of XML/JRXML compilation pipelines.

In isolated Linux container benchmarks (**2 vCPUs, 1 GB RAM, 100,000 unique invoices**), Open PDF Generator achieved:
- **8,650 docs/sec** throughput vs **3,539 docs/sec** (JasperReports 7.0.3) and **3,338 docs/sec** (JasperReports 6.21.4) — **2.4x to 2.6x faster**.
- **195.2 ms** cold start vs **742.5 ms** (Jasper 7, **3.8x faster**) and **1,166.0 ms** (Jasper 6, **6.0x faster**).
- **128.1 MB** process RSS vs **164.0–171.2 MB** (**22%–25% lower memory**).
- **4.0 MB** dependency footprint vs **13.6–25.2 MB** (**3.4x–6.3x smaller**).

Read the full report in [Benchmark vs JasperReports](/lib/benchmark).

### Can I use Open PDF Generator from Go, Node.js, or Python without installing Java?

Yes. Download the standalone native CLI binary (`pdf-generator-linux-amd64` or `pdf-generator-darwin-arm64`) or run the official Docker image. No JVM installation is required on the host.

For high-throughput APIs, use persistent `serve` mode over Unix sockets or stdin/stdout:
- **Go:** **0.60 ms p50** latency (**9.6x faster** than Maroto).
- **Node.js:** **0.57 ms p50** latency (**12.2x faster** than pdfmake).

See working client examples in [Multi-Language Integration](/cli/polyglot) and [Benchmark vs Go & Node.js](/lib/benchmark-multilang).

### Why use declarative JSON templates instead of HTML-to-PDF (Puppeteer / Playwright / wkhtmltopdf)?

Headless browser PDF pipelines spawn Chromium processes that consume 150–350 MB+ RAM per container and struggle with deterministic table page breaks and repeated headers. Open PDF Generator renders vector PDFs directly from validated JSON Schema templates in sub-millisecond time, without a browser runtime.

---

## Features & Visual Studio

### Does Open PDF Generator include a visual template designer?

Yes. **Open PDF Studio** is an open-source desktop editor (Windows, macOS, Linux) and browser playground with drag-and-drop positioning, property inspection, multi-tab editing, live PDF preview, and direct JSON export. See [Editor Overview & Download](/editor/).

### What elements and dynamic features are supported?

Templates support:
- **Content:** Text, Rich Text, Links, Images (URL, file, Base64), Lists, Checklists, Barcodes (Code 128, EAN, Code 39), and QR Codes.
- **Layout:** Tables with automatic pagination and repeated headers, Containers, Spacers, Rectangles, Lines, Headers/Footers, Watermarks, Groups, and Summary Pages.
- **Dynamic Logic:** Mustache data binding (<code v-pre>{{customer.name}}</code>), **30+ transformation pipes** (currency, date, uppercase, number formatting), `loop` iterations, and boolean `printCondition` expressions.

---

## Production, Cloud & Licensing

### Is Open PDF Generator suitable for AWS Lambda, Google Cloud Run, and Kubernetes?

Yes. The **4.0 MB** footprint, **195.2 ms** JVM cold start (or native binary CLI), lock-free multi-core scaling, and zero-copy streaming API (`generateToStream`) prevent socket exhaustion and OOMKilled pods under traffic spikes.

### What license does Open PDF Generator use?

Open PDF Generator is released under the **AGPL-3.0** license. Source code, CLI, and Open PDF Studio are publicly available on [GitHub](https://github.com/adilsoncruz/open-pdf-generator).

### How do I integrate it into a Kotlin or Java project?

Add `io.github.adilsoncruz:open-pdf-generator:1.0.0` from Maven Central and call `PDFGenerator().generate(templateJson, dataMap)`. Follow the step-by-step setup in [Installation](/lib/guide/installation) and [First Steps](/lib/guide/first-steps).
