<p align="left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/logo-light.svg" />
    <img alt="Design Audit" src="./assets/logo-light.svg" width="320" />
  </picture>
</p>

Conjunto de skills globales para **Google Antigravity** diseñadas bajo criterio de **Diseñador Senior UI/UX, Diseño Gráfico e Identidad de Marca** para auditar presentaciones en PDF, decks, manuales de marca, pantallas Web/App y piezas gráficas, generando automáticamente un **reporte entregable en PDF horizontal (A4 Landscape), formal y minimalista**.

## Qué incluye

- **`/design-audit`** (`skills/design-audit/`):
  - **Entrevista interactiva paso a paso (`ask_question`)** antes de revisar archivos: nombre del proyecto/marca, tipo de entregable y objetivo, soportes digitales/impresos, **rangos de edad y comportamiento del usuario frente a la marca**, tono, rigor WCAG y paleta de colores del entregable.
  - **Compendio completo de leyes y normas**:
    - Diseño Gráfico, Editorial e Identidad de Marca: 9 Leyes de la Gestalt, retícula suiza/modular, espacio negativo, patrones de lectura (Z, F, Gutenberg), proporción áurea, tipografía/lecturabilidad, teoría del color (60-30-10, CMYK/RGB/Pantone), sistemas de marca y relación datos-tinta de Tufte.
    - Diseño Web, Apps Móviles y UI/UX: Leyes de UX (Fitts, Hick-Hyman, Jakob, Miller, Tesler, Doherty, Postel, Estética-Usabilidad, Posición Serial, Von Restorff, Zeigarnik, Gradiente de Meta, Pico-Fin, Carga Cognitiva, Occam, Pareto, Parkinson), 10 Heurísticas de Nielsen, sistemas 4px/8px, *Thumb Zone* (Apple HIG / Material 3) y detección de *Dark Patterns*.
    - **Matriz por Grupos Etarios + WCAG 2.2 (POUR)**: calibración específica para Niños (6–12), Gen Z (13–24), Millennials (25–40), Gen X (41–60), Seniors (60+) y público mixto.
  - **Auditoría exhaustiva diapositiva por diapositiva / pantalla por pantalla** con severidades (`CRÍTICO`, `ALTO`, `MEDIO`, `MEJORA`), ley infringida, impacto por edad y solución técnica concreta.
- **`/design-pdf-report`** (`skills/design-pdf-report/`):
  - Trigger dedicado (y disparo automático al concluir `/design-audit`) para compilar el reporte final en **PDF horizontal A4 Landscape (`297×210 mm`)** sin dependencias externas (usa Chrome o Microsoft Edge headless).
  - Estética editorial suiza minimalista: sin tarjetas innecesarias, sin encabezados repetitivos ni líneas divisorias decorativas, títulos y subtítulos agrupados por proximidad y separados del desarrollo, con pie de página `Auditoría Identidad - UX/UI` y soporte para 5 paletas minimalistas o colores HEX personalizados.

---

## PDF de Referencia (Ejemplo Real)

Puedes ver el resultado compilado con la plantilla minimalista horizontal aquí:

- **Reporte PDF de ejemplo**: [`examples/sample-audit-report.pdf`](./examples/sample-audit-report.pdf)
- **JSON de entrada de ejemplo**: [`examples/sample-audit.json`](./examples/sample-audit.json)

---

## Instalación en Antigravity

Copia las dos carpetas dentro de `skills/` en tu directorio global de skills de Antigravity:

### Windows (PowerShell)
```powershell
Copy-Item -Path ".\skills\design-audit" -Destination "$env:USERPROFILE\.gemini\config\skills\design-audit" -Recurse -Force
Copy-Item -Path ".\skills\design-pdf-report" -Destination "$env:USERPROFILE\.gemini\config\skills\design-pdf-report" -Recurse -Force
```

### macOS / Linux
```bash
mkdir -p ~/.gemini/config/skills
cp -r ./skills/design-audit ~/.gemini/config/skills/
cp -r ./skills/design-pdf-report ~/.gemini/config/skills/
```

### Requisitos para compilar el PDF
- **Node.js** (v18+)
- **Google Chrome** o **Microsoft Edge** (usado en modo headless para renderizar el PDF horizontal sin dependencias adicionales).

---

## Uso

1. **Auditar una presentación PDF o imágenes**:
   - Invoca `/design-audit` o pide *"Audita esta presentación / pantallas con design-audit"*.
   - Responde las 4 rondas breves en el selector interactivo (`ask_question`).
   - Recibe el reporte técnico exhaustivo compilado automáticamente en PDF horizontal.
2. **Re-exportar o generar solo el PDF entregable**:
   - Invoca `/design-pdf-report` para generar el PDF horizontal a partir de una auditoría existente o cambiar su combinación de colores.

---

## Estructura del Repositorio

```text
design-audit-antigravity/
├── assets/
│   ├── logo-dark.svg
│   └── logo-light.svg
├── examples/
│   ├── sample-audit.json
│   └── sample-audit-report.pdf
└── skills/
    ├── design-audit/
    │   ├── SKILL.md
    │   ├── references/
    │   │   ├── audience-age-accessibility.md
    │   │   ├── intake-protocol.md
    │   │   ├── laws-graphic-and-brand.md
    │   │   ├── laws-web-and-app-ui.md
    │   │   └── report-template.md
    │   └── scripts/
    │       └── generate-pdf.mjs
    └── design-pdf-report/
        └── SKILL.md
```

## Licencia

MIT
