# Protocolo de Entrevista de Contexto (Paso a Paso con `ask_question`)

Antes de inspeccionar o emitir cualquier veredicto sobre un PDF o conjunto de imágenes, el auditor DEBE ejecutar esta entrevista **paso a paso usando la herramienta `ask_question`**, de modo que el usuario responda mediante el selector interactivo de Antigravity (con selección única, selección múltiple y opción nativa de respuesta personalizada).

## Reglas de Conducción con `ask_question`

1. **Usa `ask_question` en cada ronda**: No envíes listas largas de preguntas en texto plano. Presenta las preguntas a través del selector interactivo `ask_question`.
2. **Aprovecha la opción personalizada integrada**: La UI de `ask_question` agrega automáticamente una opción de respuesta libre (*Other*). No agregues manualmente una opción `"Otro"` en el arreglo `options`; en su lugar, redacta opciones claras y directas sabiendo que el usuario siempre puede escribir su respuesta personalizada.
3. **Respeta el orden paso a paso (4 rondas cortas)**:
   - **Ronda 1**: Identidad del proyecto, tipo de entregable y objetivo.
   - **Ronda 2**: Soportes, canales y condiciones reales de aplicación.
   - **Ronda 3**: Audiencia, rangos de edad, alfabetización digital, tono y rigor de accesibilidad.
   - **Ronda 4**: Estilo visual y combinación de colores del **reporte final en PDF horizontal** (entregable formal y minimalista).
4. **No repitas datos ya conocidos**: Si el usuario ya dio algún dato en su prompt inicial (ej. nombre de la marca o tipo de pieza), reconócelo y omite esa pregunta específica en la ronda correspondiente.
5. **Cierre antes de auditar**: Al terminar la Ronda 4, presenta el **Perfil de Calibración** y procede a recibir o inspeccionar los archivos.

---

## Guion de Rondas para `ask_question`

### Ronda 1: Proyecto, Marca y Entregable
*(Si el usuario aún no dijo el nombre exacto de la empresa/agencia/proyecto, inclúyelo como primera pregunta invitándole a escribirlo en la opción personalizada, o pídelo en una línea previa mientras el selector recoge los demás campos).*

Llama a `ask_question` con estas preguntas:

1. **Nombre del proyecto / empresa / agencia y sector** *(si no lo ha indicado aún)* (`is_multi_select: false`):
   - Pregunta: `"¿Cuál es el nombre de la empresa, agencia o proyecto y su sector? (Usa 'Other' para escribirlo)"`
   - Opciones:
     - `"Marca comercial / Startup (escribir nombre y sector en Other)"`
     - `"Agencia o estudio de diseño (escribir nombre en Other)"`
     - `"Proyecto interno / Producto propio (escribir nombre en Other)"`
     - `"Institución / Educación / Gobierno (escribir nombre en Other)"`
2. **Tipo de entregable a auditar** (`is_multi_select: true`):
   - Pregunta: `"¿Qué tipo de pieza o presentación vamos a auditar?"`
   - Opciones:
     - `"Propuesta o manual de identidad de marca"`
     - `"Presentación comercial / Pitch deck en PDF"`
     - `"Diseño UI Web / Landing / Dashboard"`
     - `"Diseño UI de aplicación móvil (iOS / Android)"`
     - `"Diseño gráfico, editorial, campaña o packaging"`
3. **Objetivo principal de la pieza** (`is_multi_select: false`):
   - Pregunta: `"¿Cuál es el objetivo principal que debe lograr este entregable?"`
   - Opciones:
     - `"Aprobar una identidad de marca o rebranding con cliente"`
     - `"Vender, convencer o levantar inversión (pitch / dossier)"`
     - `"Convertir, guiar o retener usuarios en un producto digital"`
     - `"Comunicar información técnica o editorial con máxima claridad"`

---

### Ronda 2: Soportes, Canales y Entorno Real de Uso

Llama a `ask_question` con estas preguntas:

1. **Dónde se aplicará la marca o diseño** (`is_multi_select: true`):
   - Pregunta: `"¿En qué soportes o canales se aplicará este proyecto?"`
   - Opciones:
     - `"Web Desktop y Web Mobile"`
     - `"App móvil nativa (iOS / Android)"`
     - `"Presentación en proyector / sala o videollamada (PDF/Deck)"`
     - `"Redes sociales y piezas digitales"`
     - `"Impreso (papelería, editorial, packaging, gran formato)"`
2. **Condiciones críticas de visualización o uso** (`is_multi_select: true`):
   - Pregunta: `"¿Bajo qué condiciones reales lo verán o usarán las personas?"`
   - Opciones:
     - `"Pantallas estándar en oficina / hogar"`
     - `"Móvil en movimiento o en exteriores con luz solar"`
     - `"Proyector en sala con luz ambiental (riesgo de bajo contraste)"`
     - `"Impresión física (requiere control CMYK, sangrado y reducción mínima)"`

---

### Ronda 3: Audiencia, Rangos de Edad, Personalidad y Rigor

Llama a `ask_question` con estas preguntas:

1. **Rangos de edad del público objetivo** (`is_multi_select: true`):
   - Pregunta: `"¿Qué rangos de edad usarán o interactuarán con esta marca/pieza?"`
   - Opciones:
     - `"Niños / Gen Alpha (6–12 años)"`
     - `"Adolescentes / Gen Z (13–24 años)"`
     - `"Adultos jóvenes / Millennials (25–40 años)"`
     - `"Adultos / Gen X (41–60 años)"`
     - `"Adultos mayores / Seniors (60+ años)"`
     - `"Público masivo / Mixto (todas las edades)"`
2. **Nivel de familiaridad digital y contexto del usuario** (`is_multi_select: false`):
   - Pregunta: `"¿Qué nivel de alfabetización digital tiene la audiencia principal?"`
   - Opciones:
     - `"Alto (nativos digitales, perfiles técnicos o usuarios frecuentes de apps)"`
     - `"Medio (usuarios cotidianos de web/móvil sin perfil técnico)"`
     - `"Bajo o mixto (público general con posible fricción tecnológica o presbicia)"`
     - `"Ejecutivo / Decisores con muy poco tiempo de lectura (escaneo rápido)"`
3. **Personalidad que debe proyectar la marca** (`is_multi_select: true`):
   - Pregunta: `"¿Qué personalidad o percepción debe transmitir la marca?"`
   - Opciones:
     - `"Moderna, tecnológica y disruptiva"`
     - `"Sobria, corporativa y confiable"`
     - `"Cercana, humana y amigable"`
     - `"Premium, editorial o minimalista"`
     - `"Vibrante, juvenil y expresiva"`
4. **Nivel de rigor en accesibilidad y restricciones** (`is_multi_select: false`):
   - Pregunta: `"¿Qué nivel de exigencia de accesibilidad y restricciones aplicamos?"`
   - Opciones:
     - `"(Recommended) Estándar profesional estricto (WCAG 2.2 AA + calibración por edad)"`
     - `"Máximo rigor inclusivo (WCAG 2.2 AAA — ideal para 45+, salud, banca o gobierno)"`
     - `"Enfoque balanceado entre impacto creativo/editorial y legibilidad base"`

---

### Ronda 4: Estética y Paleta de Colores del PDF Entregable Horizontal

Llama a `ask_question` con estas preguntas para configurar el diseño formal y minimalista del PDF final:

1. **Combinación de colores del reporte PDF** (`is_multi_select: false`):
   - Pregunta: `"¿Qué combinación de colores formal y minimalista prefieres para el PDF horizontal del reporte? (O escribe tus HEX exactos en 'Other')"`
   - Opciones:
     - `"(Recommended) Obsidian Editorial — Negro tinta (#141619) + Marfil (#FAFAF8) + Terracota (#C85A32)"`
     - `"Swiss Navy — Azul marino (#0F1C2E) + Blanco puro (#FFFFFF) + Azul cobalto (#2563EB)"`
     - `"Monochrome Gallery — Escala de grises arquitectónica (#18181B + #FFFFFF + #3F3F46)"`
     - `"Forest Minimal — Verde bosque (#142822) + Arena (#FBFAF7) + Oro viejo (#A8843E)"`
     - `"Studio Slate — Grafito suave (#1E222D) + Blanco (#FAFAFC) + Índigo (#4F46E5)"`
     - `"Adaptar automáticamente a los colores de la marca auditada"`
2. **Firma o encabezado del documento entregable** (`is_multi_select: false`):
   - Pregunta: `"¿Qué firma o nombre de estudio/auditor debe aparecer en la portada y pie de página del PDF? (Usa 'Other' para poner tu nombre o agencia)"`
   - Opciones:
     - `"(Recommended) Auditoría Identidad - UX/UI"`
     - `"Dirección Creativa & Diseño de Producto"`
     - `"Sin firma adicional (solo nombre del proyecto)"`

---

## Calibración Automática de la Auditoría

Al terminar la Ronda 4, sintetiza el **Perfil de Calibración** antes de abrir los archivos:

```markdown
### Perfil de Calibración de Auditoría
- **Proyecto / Marca**: [Nombre] ([Sector])
- **Entregable y Objetivo**: [Tipo de pieza] — [Objetivo]
- **Soportes de Aplicación**: [Lista de canales digitales/impresos]
- **Audiencia y Edades**: [Rangos de edad] | [Perfil digital/contexto]
- **Tono Esperado**: [Adjetivos]
- **Prioridades de Rigor Calibradas**:
  - [Ej.: Contraste WCAG AAA y cuerpo mínimo 18px por público 55+]
  - [Ej.: Escalabilidad de isotipo a 16px favicon y bordado]
  - [Ej.: Escaneabilidad en 3 segundos por uso en proyector / pitch ejecutivo]
```

### Tabla Rápida de Ponderación según Disciplina

| Tipo de Proyecto | Identidad & Marca | Composición & Gráfica | Tipografía & Color | UI/UX & Leyes Digitales | Accesibilidad & Edades | Producción & Soporte |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Manual / Propuesta de Marca** | 30% | 20% | 20% | 5% | 15% | 10% |
| **Web / App / Producto UI** | 10% | 15% | 15% | 30% | 20% | 10% |
| **Presentación / Pitch Deck** | 15% | 25% | 20% | 10% | 15% | 15% |
| **Diseño Gráfico / Editorial** | 15% | 25% | 25% | 0% | 15% | 20% |
| **Sistema Híbrido (Marca + Web/App)** | 20% | 15% | 15% | 20% | 20% | 10% |
