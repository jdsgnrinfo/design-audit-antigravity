# Matriz de Comportamiento por Edades y Estándares de Accesibilidad (WCAG 2.2)

Esta referencia calibra cómo se comportará la marca y la interfaz con los usuarios reales según su edad, capacidades perceptivas/motrices y entorno de uso.

---

## 1. Matriz de Comportamiento de Marca y UI por Grupos Etarios

| Grupo Etario | Características Perceptivas y Cognitivas | Comportamiento frente a Marca y UI | Requisitos Mínimos de Auditoría |
| :--- | :--- | :--- | :--- |
| **Niños / Gen Alpha (6–12 años)** | Motricidad fina en desarrollo; lectura en consolidación; atención visual inmediata; pensamiento concreto/literal. | Exploran tocando todo; no leen instrucciones largas; responden a feedback inmediato, personajes e íconos literales. | Targets táctiles grandes (`≥56–64px`), tipografía geométrica/humanista clara (`≥18px`), vocabulario simple, íconos literales + etiquetas, colores claros sin saturación caótica. |
| **Adolescentes / Gen Z (13–24 años)** | Nativos mobile-first; escaneo ultrarrápido (`<3s`); alta alfabetización visual y gestual; tolerancia casi nula a la fricción. | Detectan falsedad corporativa al instante; valoran autenticidad, dinamismo, estética editorial/moderna y modo oscuro; abandonan flujos largos o lentos. | Jerarquía ultraescaneable, microcopy directo y honesto, diseño mobile-first impecable, ritmo visual fuerte, diferenciación de marca (evitar stock genérico). |
| **Adultos Jóvenes / Millennials (25–40 años)** | Multidispositivo; orientados a eficiencia y valor; alta exigencia estética y funcional; comparan con apps líderes (benchmark alto). | Evalúan credibilidad en segundos por la calidad visual (Efecto Estética-Usabilidad); buscan claridad de propuesta, transparencia y rapidez. | Balance estética/utilidad, señales de confianza claras, sistema tipográfico limpio (`≥16px` cuerpo web), consistencia estricta de marca entre canales. |
| **Adultos / Gen X (41–60 años)** | Inicio de presbicia (desde ~45 años); lectura más analítica y orientada a detalles; menor paciencia con interfaces crípticas o "demasiado minimalistas". | Prefieren controles explícitos (ícono + texto) antes que gestos ocultos; valoran estabilidad, estructura clara y lenguaje sin jerga innecesaria. | Cuerpo mínimo `16–18px` en digital (`≥11–12pt` impreso), pesos tipográficos regulares/medios (evitar Thin/UltraLight), contraste sólido (≥4.5:1 real, evitar gris claro sobre blanco), navegación explícita. |
| **Adultos Mayores / Seniors (60+ años)** | Presbicia avanzada; reducción de agudeza visual y sensibilidad al contraste; amarilleamiento del cristalino (cuesta distinguir azul/verde/violeta oscuro); menor precisión motriz fina y posible temblor; mayor carga cognitiva ante novedades simultáneas. | Temen "romper algo" o cometer errores irreversibles; necesitan confirmación clara, botones evidentes y rutas lineales sin ambigüedad. | Cuerpo `≥18px` digital (`≥12–14pt` impreso), interlineado `≥1.5`, contraste **WCAG AAA (≥7:1 ideal)**, targets `≥48–56px` con separación `≥12–16px`, cero gestos ocultos (todo swipe debe tener botón visible), baja densidad por pantalla/diapositiva, mensajes de confirmación tranquilizadores. |
| **Público Mixto / Masivo** | Conviven nativos digitales con usuarios mayores o con baja alfabetización digital. | Si el diseño solo satisface al segmento joven, excluye al adulto/senior; si es excesivamente básico, puede percibirse obsoleto. | Aplicar **Diseño Universal**: estética contemporánea y limpia que respete mínimo `16–18px`, WCAG AA/AAA, etiquetas explícitas y jerarquía inequívoca sin sacrificar elegancia. |

---

## 2. Estándares de Accesibilidad WCAG 2.2 (Principios POUR)

### P — Perceptible
1. **Contraste de Texto (SC 1.4.3 / 1.4.6)**:
   - Texto normal (`<18pt` / `<24px`, o `<14pt` / `<18.66px` negrita): mínimo **4.5:1 (AA)**, recomendado **7:1 (AAA)** para textos largos o público 45+.
   - Texto grande (`≥18pt` / `≥24px` regular, o `≥14pt` / `≥18.66px` negrita): mínimo **3:1 (AA)**, recomendado **4.5:1 (AAA)**.
2. **Contraste No Textual (SC 1.4.11)**:
   - Componentes de interfaz (bordes de inputs, switches, botones, estados activos) y elementos gráficos informativos (barras, líneas de datos, íconos funcionales): mínimo **3:1** contra el fondo adyacente.
3. **Uso del Color (SC 1.4.1)**:
   - **Nunca usar el color como único medio** para transmitir información, estado de error, éxito o series en gráficos. Combinar siempre con íconos, texto, patrones, formas o subrayados (protege a usuarios con daltonismo: protanopía, deuteranopía, tritanopía).
4. **Imágenes de Texto (SC 1.4.5)**:
   - Evitar incrustar párrafos como imagen plana en web/apps (impide escalado y lectura por lectores de pantalla). En PDFs, asegurar texto seleccionable y buen contraste sobre fotografías.
5. **Espaciado de Texto (SC 1.4.12)**:
   - Interlineado al menos `1.5×`, espacio entre párrafos al menos `2×` el tamaño de fuente, sin cortes ni solapamientos al escalar texto hasta 200%.

### O — Operable
1. **Tamaño de Objetivo Táctil / Clicable (SC 2.5.8)**:
   - Mínimo absoluto WCAG 2.2 AA: `24×24 CSS px` con espaciado adecuado.
   - Estándar Senior UI / Móvil recomendado: **`44×44 pt` (iOS) / `48×48 dp` (Android)**, y `≥56px` para niños o adultos mayores.
2. **Foco Visible (SC 2.4.7 / 2.4.11)**:
   - En diseños web/desktop, todo elemento interactivo debe prever un anillo de foco claro y no quedar oculto bajo barras fijas (sticky headers/footers).
3. **Evitar Movimientos Arrastrados Obligatorios (SC 2.5.7)**:
   - Cualquier acción por arrastre (drag, slider, carrusel swipe) debe ofrecer alternativa de un solo toque/clic (flechas, botones +/-).

### U — Comprensible (Understandable)
1. **Claridad y Consistencia (SC 3.2.3 / 3.2.4)**:
   - Navegación en la misma posición relativa; íconos y componentes con la misma función etiquetados igual en todo el sistema.
2. **Prevención y Ayuda de Errores (SC 3.3.1 / 3.3.2 / 3.3.3)**:
   - Campos obligatorios claramente marcados, instrucciones visibles antes del error y sugerencias claras para corregirlo.

### R — Robusto y Condiciones Ambientales
1. **Entorno de Proyección (Sala / Auditorio)**:
   - Los proyectores lavan los colores pastel y reducen el contraste real hasta en 40–50%. Exigir alto contraste, fondos limpios y tipografía grande (`≥20–24pt` cuerpo en slides de proyección).
2. **Entorno Móvil en Exteriores**:
   - El reflejo solar destruye textos grises suaves y trazos finos.
3. **Entorno Impreso**:
   - Textos blancos calados (negativos) sobre fondos oscuros de cuatricromía (4 tintas) corren riesgo de cierre de tinta si la fuente es `<8–9pt` o demasiado fina.
