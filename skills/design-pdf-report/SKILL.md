---
name: design-pdf-report
description: >-
  Genera y compila el documento entregable final de auditoría de diseño en
  formato PDF horizontal (A4 Landscape), formal y minimalista. Usar cuando el
  usuario escriba /design-pdf-report, pida exportar o maquetar un reporte de
  auditoría en PDF horizontal, quiera cambiar la paleta de colores del PDF, o
  como trigger final automático tras completar design-audit.
---

# Design PDF Report (`/design-pdf-report`)

Trigger especializado para diseñar y compilar el **reporte entregable final en PDF horizontal (A4 Landscape 297×210 mm)** con estética formal, minimalista y editorial.

## Estándares Visuales Obligatorios del Entregable

Todo PDF generado por este trigger debe respetar estrictamente estas reglas (ya implementadas en el compilador):
- **Formato horizontal**: A4 Landscape (`297mm × 210mm`), sin encabezados ni pies automáticos del navegador.
- **Sin tarjetas ni cajas innecesarias**: retícula tipográfica abierta y limpia sobre el lienzo.
- **Sin encabezados repetitivos ni líneas divisorias decorativas** en páginas internas ni portada.
- **Jerarquía por proximidad**: títulos y subtítulos unidos como un solo bloque visual (`1–2.8 mm`), y amplio espacio negativo (`10.5–14 mm`) separándolos del apartado de desarrollo.
- **Pie de página limpio**: por defecto **`Auditoría Identidad - UX/UI`** (o la firma que indique el usuario) junto a fecha y numeración discreta.

---

## Flujo de Ejecución

### Paso 1: Verificar Fuente de Datos y Configuración Visual
1. Identifica el contenido de auditoría disponible en la conversación actual (o en el archivo Markdown/JSON que señale el usuario).
2. Si en esta conversación **aún no se eligió la combinación de colores ni la firma** (por ejemplo, si el usuario ejecutó `/design-pdf-report` de forma independiente o quiere cambiar el estilo), usa **`ask_question`** para preguntar:
   - **Combinación de colores del PDF** (`is_multi_select: false`):
     - `(Recommended) Obsidian Editorial — Negro tinta (#141619) + Marfil (#FAFAF8) + Terracota (#C85A32)`
     - `Swiss Navy — Azul marino (#0F1C2E) + Blanco puro (#FFFFFF) + Azul cobalto (#2563EB)`
     - `Monochrome Gallery — Escala de grises arquitectónica (#18181B + #FFFFFF + #3F3F46)`
     - `Forest Minimal — Verde bosque (#142822) + Arena (#FBFAF7) + Oro viejo (#A8843E)`
     - `Studio Slate — Grafito suave (#1E222D) + Blanco (#FAFAFC) + Índigo (#4F46E5)`
     - `Adaptar automáticamente a los colores de la marca auditada`
     *(El usuario siempre puede escribir sus HEX exactos usando `Other`).*
   - **Firma en pie de página y portada** (`is_multi_select: false`):
     - `(Recommended) Auditoría Identidad - UX/UI`
     - `Dirección Creativa & Diseño de Producto`
     *(O nombre de agencia personalizado en `Other`).*

### Paso 2: Serializar el Reporte en JSON
Lee el esquema exacto en [report-template.md](../design-audit/references/report-template.md) y guarda el JSON estructurado (ej. `audit-report-data.json` en la carpeta del proyecto activo o en el directorio `scratch/` de la conversación).

### Paso 3: Compilar el PDF Horizontal
Ejecuta el compilador con `run_command`:

```powershell
node "$env:USERPROFILE\.gemini\config\skills\design-audit\scripts\generate-pdf.mjs" "<ruta-del-json>" "<ruta-del-reporte.pdf>"
```

### Paso 4: Verificar y Entregar
1. Confirma que la salida del comando empiece por `PDF_OK:` y que el archivo `.pdf` exista.
2. Entrega al usuario el **enlace clicable al PDF horizontal generado** y recuerda que puede volver a invocar `/design-pdf-report` si desea re-exportarlo con otra paleta de colores o ajustes de contenido.
