---
title: Preguntas Frecuentes (FAQ)
description: Respuestas directas sobre Open PDF Generator — alternativa a JasperReports, CLI nativa sin Java para Go/Node.js/Python, benchmarks, plantillas JSON, editor visual y licencia AGPL-3.0.
faq:
  - question: ¿Qué es Open PDF Generator y cómo se compara con JasperReports?
    answer: Open PDF Generator es un motor open source de PDFs vectoriales basado en plantillas JSON declarativas en lugar de archivos JRXML/XML compilados. En benchmarks en contenedor con 100,000 facturas únicas (2 vCPUs, 1 GB RAM), alcanzó 8,650 docs/s frente a 3,539 docs/s de JasperReports 7.0.3 (2.4x más rápido) y 3,338 docs/s de JasperReports 6.21.4 (2.6x más rápido), con arranque en frío de 195.2 ms (3.8x a 6.0x más rápido) y una huella de 4.0 MB.
  - question: ¿Puedo usar Open PDF Generator desde Go, Node.js o Python sin instalar Java?
    answer: Sí. Incluye binarios nativos GraalVM standalone (Linux amd64 y macOS arm64) e imagen Docker sin requerir Java en el host. En modo persistente serve, Go logra 0.60 ms de latencia p50 (9.6x más rápido que Maroto) y Node.js logra 0.57 ms p50 (12.2x más rápido que pdfmake).
  - question: ¿Por qué usar plantillas JSON en lugar de HTML-a-PDF como Puppeteer o wkhtmltopdf?
    answer: Los motores HTML-a-PDF ejecutan Chromium headless consumiendo cientos de MB de RAM y cientos de milisegundos por documento. Open PDF Generator genera PDFs vectoriales directamente desde JSON validado por JSON Schema Draft-07 con latencia sub-milisegundo y paginación determinista.
  - question: ¿Open PDF Generator incluye un editor visual de plantillas?
    answer: Sí. Open PDF Studio es una aplicación de escritorio open source (Windows, macOS, Linux) y playground web con drag-and-drop, múltiples pestañas, vista previa en tiempo real y exportación directa a JSON.
  - question: ¿Qué elementos y funciones dinámicas soportan las plantillas?
    answer: Soporta Texto, Rich Text, Enlaces, Imágenes (URL, archivo, Base64), Tablas con paginación automática y encabezados repetidos, Contenedores, Espaciadores, Rectángulos, Líneas, Códigos de Barras vectoriales (Code 128, EAN, Code 39) y QR, Loops, Condicionales, Listas, Checklists, Encabezados/Pies, Marcas de Agua, Grupos, Página de Resumen, data binding Mustache y más de 30 pipes de transformación.
  - question: ¿Es adecuado para AWS Lambda, Cloud Run y microservicios en Kubernetes?
    answer: Sí. Su huella de 4.0 MB, arranque en frío de 195.2 ms en JVM 21, streaming zero-copy (generateToStream) y 128.1 MB de RSS bajo estrés de 100,000 documentos lo hacen ideal para serverless y contenedores.
  - question: ¿Qué licencia utiliza Open PDF Generator?
    answer: Open PDF Generator se distribuye bajo la licencia open source GNU AGPL-3.0.
---

# Preguntas Frecuentes (FAQ)

Respuestas directas y verificables sobre **Open PDF Generator**, su arquitectura, benchmarks, soporte multilenguaje y comparativas frente a JasperReports, Puppeteer, Maroto y pdfmake.

## Matriz Comparativa Rápida

| Criterio | Open PDF Generator | JasperReports (6 / 7) | Headless Chrome / Puppeteer | Go Maroto / Node pdfmake |
|:---|:---|:---|:---|:---|
| **Formato de Plantilla** | JSON declarativo (Draft-07) | JRXML / XML + compilación | HTML / CSS | Código imperativo / objeto JS |
| **Throughput JVM (100k docs)** | **8,650 docs/s** | 3,338 – 3,539 docs/s | ~10 – 40 docs/s | N/A |
| **Arranque en frío (1er PDF)** | **195.2 ms** (JVM) | 742.5 – 1,166.0 ms | 1,000 – 3,000 ms | Rápido (in-process) |
| **Latencia Go / Node (p50)** | **0.60 ms (Go) / 0.57 ms (Node)** | Requiere puente JVM | 150 – 800 ms | 5.74 ms (Maroto) / 6.95 ms (pdfmake) |
| **Huella de Dependencias** | **4.0 MB** | 13.6 – 25.2 MB+ | 150 – 350 MB (Chromium) | Pequeña |
| **Editor Visual** | ✅ Open PDF Studio (Desktop y Web) | ✅ Jaspersoft Studio | Herramientas HTML externas | ❌ Solo código |
| **CLI Nativa sin Java** | ✅ Binarios Linux/macOS + Docker | ❌ Requiere JVM | ❌ Requiere Chromium | Nativo del lenguaje |

---

## General y Arquitectura

### ¿Qué es Open PDF Generator y cómo se compara con JasperReports?

**Open PDF Generator** es un motor open source de generación de PDFs vectoriales basado en plantillas JSON declarativas, sin archivos JRXML ni compilación de bytecode.

En benchmarks en contenedor Linux (**2 vCPUs, 1 GB RAM, 100,000 facturas únicas**):
- **8,650 docs/s** frente a **3,539 docs/s** (JasperReports 7.0.3) y **3,338 docs/s** (JasperReports 6.21.4) — **2.4x a 2.6x más rápido**.
- **195.2 ms** de arranque en frío frente a **742.5 ms** (Jasper 7, **3.8x más rápido**) y **1,166.0 ms** (Jasper 6, **6.0x más rápido**).
- **128.1 MB** de RSS frente a **164.0–171.2 MB** (**22%–25% menos RAM**).
- **4.0 MB** de dependencias frente a **13.6–25.2 MB** (**3.4x–6.3x más ligero**).

Consulta el reporte completo en [Benchmark vs JasperReports](/es/lib/benchmark).

### ¿Puedo usar Open PDF Generator desde Go, Node.js o Python sin instalar Java?

Sí. Descarga el binario nativo (`pdf-generator-linux-amd64` o `pdf-generator-darwin-arm64`) o utiliza la imagen Docker oficial sin instalar JVM.

En modo persistente `serve`:
- **Go:** **0.60 ms p50** (**9.6x más rápido** que Maroto).
- **Node.js:** **0.57 ms p50** (**12.2x más rápido** que pdfmake).

Revisa ejemplos listos en [Integración Multilenguaje](/es/cli/polyglot) y [Benchmark Go & Node.js](/lib/benchmark-multilang).

### ¿Por qué usar plantillas JSON en lugar de HTML-a-PDF (Puppeteer / wkhtmltopdf)?

Los motores basados en Chromium headless consumen 150–350 MB+ de RAM por proceso y dificultan saltos de página precisos en tablas largas. Open PDF Generator renderiza PDFs vectoriales directamente desde JSON validado en menos de 1 ms sin navegador.

---

## Características y Editor Visual

### ¿Open PDF Generator incluye un editor visual de plantillas?

Sí. **Open PDF Studio** es un editor de escritorio (Windows, macOS, Linux) y playground web con drag-and-drop, pestañas múltiples, vista previa en vivo y exportación directa a JSON. Consulta [Editor Overview](/es/editor/).

### ¿Qué elementos y funciones dinámicas soporta?

- **Contenido:** Texto, Rich Text, Enlaces, Imágenes (URL, archivo, Base64), Listas, Checklists, Códigos de Barras (Code 128, EAN, Code 39) y QR.
- **Diseño:** Tablas con paginación automática y encabezados repetidos, Contenedores, Espaciadores, Rectángulos, Líneas, Encabezados/Pies, Marcas de Agua, Grupos y Página de Resumen.
- **Dinámica:** Interpolación Mustache (<code v-pre>{{customer.name}}</code>), **30+ pipes de transformación**, loops y condiciones booleanas (`printCondition`).

---

## Producción, Nube y Licencia

### ¿Funciona bien en AWS Lambda, Cloud Run y Kubernetes?

Sí. Su tamaño de **4.0 MB**, arranque en frío de **195.2 ms** en JVM (o binario nativo), ejecución sin bloqueos y streaming zero-copy (`generateToStream`) evitan saturación de conexiones y errores `OOMKilled`.

### ¿Qué licencia usa el proyecto?

El proyecto se publica bajo la licencia open source **AGPL-3.0**, disponible en [GitHub](https://github.com/adilsoncruz/open-pdf-generator).

### ¿Cómo empezar en Kotlin o Java?

Agrega `io.github.adilsoncruz:open-pdf-generator:1.0.0` desde Maven Central y llama a `PDFGenerator().generate(templateJson, dataMap)`. Consulta [Instalación](/es/lib/guide/installation) y [Primeros Pasos](/es/lib/guide/first-steps).
