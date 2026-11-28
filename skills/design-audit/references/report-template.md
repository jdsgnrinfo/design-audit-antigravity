# Plantilla de Reporte Técnico Exhaustivo de Auditoría de Diseño

Genera el reporte final siguiendo exactamente esta estructura. Adapta las secciones de UI/UX si el proyecto es 100% impreso/gráfico (marca `N/A` en el pilar correspondiente y redistribuye el peso sobre los pilares activos).

---

```markdown
# Reporte Técnico de Auditoría de Diseño — [Nombre del Proyecto / Marca]

## 1. Ficha Técnica y Perfil de Calibración
- **Proyecto / Marca**: [Nombre] ([Sector / Industria])
- **Tipo de Entregable**: [PDF / Presentación / Manual de Marca / Pantallas Web-App / Piezas Gráficas]
- **Objetivo Principal**: [Objetivo declarado]
- **Soportes de Aplicación**: [Lista exacta de canales digitales e impresos]
- **Audiencia y Rangos de Edad**: [Edades exactas y perfil digital/contexto de uso]
- **Personalidad de Marca Esperada**: [3–4 adjetivos]
- **Alcance Revisado**: [Número exacto de diapositivas / pantallas / imágenes analizadas]

---

## 2. Resumen Ejecutivo y Scorecard

**Índice Global de Madurez de Diseño**: **[XX / 100]** — *[Veredicto ejecutivo en 1 línea: ej. Apto con ajustes menores / Requiere correcciones críticas antes de presentar / Requiere rediseño estructural]*

| Pilar de Auditoría | Peso | Puntuación | Estado | Hallazgo Principal |
| :--- | :---: | :---: | :---: | :--- |
| 1. Identidad y Consistencia de Marca | XX% | XX/100 | 🟢 / 🟡 / 🔴 | [Resumen en 1 frase] |
| 2. Composición, Retícula y Jerarquía | XX% | XX/100 | 🟢 / 🟡 / 🔴 | [Resumen en 1 frase] |
| 3. Tipografía y Sistema Cromático | XX% | XX/100 | 🟢 / 🟡 / 🔴 | [Resumen en 1 frase] |
| 4. Usabilidad, UI y Leyes de UX | XX% | XX/100 | 🟢 / 🟡 / 🔴 | [Resumen en 1 frase o N/A] |
| 5. Accesibilidad y Adecuación Etaria | XX% | XX/100 | 🟢 / 🟡 / 🔴 | [Resumen en 1 frase] |
| 6. Preparación para Producción / Soporte | XX% | XX/100 | 🟢 / 🟡 / 🔴 | [Resumen en 1 frase] |

*(Escala de estado: 🟢 80–100 Sólido | 🟡 60–79 Mejorable | 🔴 0–59 Crítico)*

---

## 3. Diagnóstico de Comportamiento de Marca frente a la Audiencia y Edades
- **Alineación perceptual y de tono**: [Cómo percibirá la marca el rango de edad declarado frente al tono buscado].
- **Ergonomía visual, cognitiva y motriz**: [Riesgos específicos para las edades declaradas: legibilidad, contraste, densidad de información, comprensión de íconos/controles].
- **Adecuación a los soportes reales**: [Cómo responderá el diseño en los canales donde vivirá realmente].

---

## 4. Auditoría Exhaustiva Diapositiva por Diapositiva / Pantalla por Pantalla

*(Repetir este bloque por CADA diapositiva, página o pantalla revisada sin omitir ninguna)*

### [Diapositiva / Pantalla 01] — [Título o función de la vista]
- **Estado**: `🟢 Aprobada` / `🟡 Con observaciones` / `🔴 Requiere corrección crítica`
- **Fortalezas**:
  - [Aspecto bien resuelto y por qué funciona]
- **Hallazgos Técnicos**:

| ID | Severidad | Pilar | Evidencia Visual Observada | Ley / Norma Infringida | Impacto en Usuario / Edad | Solución Técnica Concreta |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| `S01-01` | `[CRÍTICO]` | Accesibilidad / Color | [Ej. Texto gris claro sobre fondo blanco en subtítulo inferior] | WCAG 2.2 SC 1.4.3 (Contraste <4.5:1) + Ley Figura-Fondo | [Ej. Ilegible para adultos 45+ y en proyector] | [Ej. Oscurecer texto a #333333 o superior (contraste ≥7:1) y subir tamaño a 18px] |
| `S01-02` | `[ALTO]` | Composición | [Evidencia exacta] | [Ley exacta] | [Impacto concreto] | [Acción directa] |

*(Si una diapositiva/pantalla no tiene hallazgos críticos ni altos, indicarlo explícitamente y registrar mejoras menores si existen).*

---

## 5. Patrones Sistémicos Transversales
Problemas repetidos a lo largo de múltiples diapositivas o pantallas que deben corregirse a nivel de plantilla, sistema de diseño o guía de estilo:
1. **[Patrón sistémico 1]**: [Dónde ocurre, qué ley rompe y cómo corregirlo de raíz en el master/design system].
2. **[Patrón sistémico 2]**: [...]

---

## 6. Hoja de Ruta Priorizada de Corrección

### P0 — Bloqueantes (Corregir antes de entregar, publicar o presentar)
- [ ] `[IDs]` — [Acción concreta y resultado esperado]

### P1 — Alto Impacto (Elevan significativamente claridad, usabilidad y marca)
- [ ] `[IDs]` — [Acción concreta y resultado esperado]

### P2 — Refinamiento y Pulido Senior (Consistencia fina y excelencia visual)
- [ ] `[IDs]` — [Acción concreta y resultado esperado]
```

---

## Esquema JSON para Compilación del PDF Horizontal (`scripts/generate-pdf.mjs`)

Al finalizar la evaluación, serializa el reporte en este esquema JSON exacto y pásalo a `scripts/generate-pdf.mjs` para producir el **PDF horizontal (A4 Landscape)** formal y minimalista:

```json
{
  "theme": {
    "preset": "obsidian-editorial",
    "coverBg": "#111315",
    "coverText": "#F7F7F5",
    "primary": "#141619",
    "accent": "#C85A32",
    "bg": "#FAFAF8"
  },
  "meta": {
    "projectName": "Nombre del Proyecto / Marca",
    "sector": "Sector / Industria",
    "deliverableType": "Tipo de entregable auditado",
    "objective": "Objetivo principal de la pieza",
    "touchpoints": "Web Desktop, App iOS/Android, Proyector",
    "audienceAges": "Adultos 41–60 y Seniors 60+",
    "brandTone": "Sobria, confiable, clara",
    "accessibilityTarget": "WCAG 2.2 AAA",
    "scope": "12 diapositivas / pantallas analizadas",
    "preparedBy": "Auditoría Identidad - UX/UI",
    "date": "2026-11-27"
  },
  "summary": {
    "globalScore": 74,
    "verdict": "Apto con correcciones críticas en contraste y jerarquía antes de presentar.",
    "pillars": [
      {
        "name": "1. Identidad y Consistencia de Marca",
        "weight": "20%",
        "score": 84,
        "mainFinding": "Sistema visual coherente, pero falta versión monocroma reducida."
      },
      {
        "name": "2. Composición, Retícula y Jerarquía",
        "weight": "20%",
        "score": 72,
        "mainFinding": "Márgenes inconsistentes entre diapositivas 4 y 7."
      },
      {
        "name": "3. Tipografía y Sistema Cromático",
        "weight": "15%",
        "score": 70,
        "mainFinding": "Cuerpo de texto demasiado fino para lectura prolongada."
      },
      {
        "name": "4. Usabilidad, UI y Leyes de UX",
        "weight": "15%",
        "score": 76,
        "mainFinding": "CTAs secundarios compiten visualmente con la acción principal."
      },
      {
        "name": "5. Accesibilidad y Adecuación Etaria",
        "weight": "20%",
        "score": 62,
        "mainFinding": "Contraste insuficiente (<3.5:1) para usuarios 45+."
      },
      {
        "name": "6. Preparación para Producción / Soporte",
        "weight": "10%",
        "score": 82,
        "mainFinding": "Buena resolución, revisar márgenes de proyección."
      }
    ]
  },
  "audienceDiagnosis": {
    "perceptualAlignment": "Análisis de cómo percibe la marca el rango de edad declarado...",
    "ergonomics": "Análisis de legibilidad, contraste, carga cognitiva y motricidad...",
    "mediumReadiness": "Comportamiento esperado en proyector, móvil, web o impreso..."
  },
  "slides": [
    {
      "label": "Diapositiva 01",
      "title": "Portada y Propuesta de Valor",
      "status": "Con observaciones",
      "strengths": [
        "Espacio negativo equilibrado (40%)",
        "Punto focal claro en el logotipo"
      ],
      "findings": [
        {
          "id": "S01-01",
          "severity": "CRÍTICO",
          "pillar": "Accesibilidad / Color",
          "evidence": "Subtítulo en gris #9CA3AF sobre fondo blanco #FFFFFF.",
          "law": "WCAG 2.2 SC 1.4.3 (Contraste <4.5:1) + Ley Figura-Fondo",
          "impact": "Dificulta la lectura inmediata para usuarios 45+ y se lava en proyector.",
          "fix": "Cambiar el subtítulo a #374151 (contraste >10:1) y aumentar tamaño a 20pt."
        }
      ]
    }
  ],
  "systemicPatterns": [
    {
      "title": "Uso reiterado de texto gris claro",
      "description": "Se repite en 6 de 12 vistas; corregir en el token de color secundario del master."
    }
  ],
  "roadmap": {
    "p0": ["[S01-01, S04-02] Corregir contraste de subtítulos y botones primarios a ≥7:1."],
    "p1": ["[S02-01] Unificar retícula de 12 columnas y márgenes laterales en todo el deck."],
    "p2": ["[S05-03] Pulir tracking en etiquetas en mayúsculas sostenidas."]
  }
}
```

### Presets disponibles para `theme.preset`
- `obsidian-editorial` (Negro tinta `#141619` + Marfil `#FAFAF8` + Terracota `#C85A32`)
- `swiss-navy` (Azul marino `#0F1C2E` + Blanco `#FFFFFF` + Azul cobalto `#2563EB`)
- `monochrome-gallery` (Escala de grises arquitectónica `#18181B` + `#FFFFFF` + `#3F3F46`)
- `forest-minimal` (Verde bosque `#142822` + Arena `#FBFAF7` + Oro viejo `#A8843E`)
- `studio-slate` (Grafito suave `#1E222D` + Blanco `#FAFAFC` + Índigo `#4F46E5`)

*(Cualquier campo HEX individual en `theme` — `coverBg`, `coverText`, `primary`, `accent`, `bg`, `surface`, `muted`, `border`, `softBg` — sobrescribe el preset, permitiendo usar exactamente la paleta que el usuario o la marca pidan).*
