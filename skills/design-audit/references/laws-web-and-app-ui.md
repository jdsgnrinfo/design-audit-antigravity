# Compendio de Leyes y Normas: Diseño Web, Aplicaciones Móviles y UI/UX

Utiliza este marco normativo al auditar pantallas web, apps móviles, dashboards, prototipos digitales, landing pages o presentaciones de productos digitales. Cita siempre la ley o heurística exacta.

---

## 1. Leyes Fundamentales de UX (Laws of UX)

1. **Ley de Fitts**: El tiempo para alcanzar un objetivo depende de la distancia y el tamaño del objetivo.
   - *Aplicación*: Botones primarios (CTAs) grandes y ubicados en zonas de fácil alcance; acciones destructivas separadas de las primarias.
2. **Ley de Hick-Hyman**: El tiempo de decisión aumenta logarítmicamente con el número y la complejidad de las opciones.
   - *Aplicación*: Simplificar menús de navegación, limitar opciones simultáneas, usar divulgación progresiva (progressive disclosure) y destacar una opción recomendada.
3. **Ley de Jakob**: Los usuarios pasan la mayor parte de su tiempo en otros sitios/apps y prefieren que el tuyo funcione de manera similar a lo que ya conocen.
   - *Aplicación*: Respetar convenciones mentales (logo arriba-izquierda vuelve a inicio, carrito arriba-derecha, barra inferior de 3–5 tabs en móvil, lupa para buscar). Innovar en valor, no en reinventar controles básicos.
4. **Ley de Miller**: La memoria de trabajo humana retiene alrededor de $7 \pm 2$ elementos (en la práctica UI, agrupar en bloques de 3–5).
   - *Aplicación*: **Chunking (Fragmentación)** de formularios, navegación, precios y datos complejos en grupos digeribles.
5. **Ley de Tesler (Conservación de la Complejidad)**: Todo sistema tiene una complejidad irreducible; o la absorbe el diseño/sistema o la sufre el usuario.
   - *Aplicación*: Automatizar valores por defecto inteligentes, autocompletado y pasos internos en lugar de trasladar campos técnicos al usuario.
6. **Umbral de Doherty**: La productividad se dispara cuando la interacción sistema-usuario ocurre en $< 400\text{ ms}$.
   - *Aplicación*: En prototipos/pantallas, verificar presencia de estados de carga percibida (skeleton screens, feedback optimista, barras de progreso).
7. **Ley de Postel (Principio de Robustez)**: Sé flexible con lo que aceptas del usuario y estricto/claro con lo que entregas.
   - *Aplicación*: Formularios tolerantes (aceptar teléfonos/tarjetas con o sin espacios/guiones), búsquedas tolerantes a errores tipográficos, salidas limpias y predecibles.
8. **Efecto de Estética-Usabilidad**: Los usuarios perciben los diseños estéticamente cuidados como más usables y confiables, tolerando pequeñas fricciones; sin embargo, la estética nunca salva fallos graves de usabilidad.
9. **Efecto de Posición Serial**: Los usuarios recuerdan mejor el primer elemento (primacía) y el último (recencia) de una serie.
   - *Aplicación*: Ubicar las acciones más importantes en los extremos de barras de navegación, listas o secuencias de onboarding.
10. **Efecto Von Restorff (Efecto de Aislamiento)**: Cuando hay varios objetos similares, el que difiere del resto es el más recordado y percibido primero.
    - *Aplicación*: Un solo CTA primario visualmente dominante por pantalla/sección; destacar el plan recomendado en tablas de precios sin saturar con múltiples "destacados".
11. **Efecto Zeigarnik**: Las personas recuerdan mejor las tareas incompletas o interrumpidas que las completadas.
    - *Aplicación*: Indicadores de progreso en onboarding, perfiles incompletos o flujos multipaso ("Paso 2 de 4").
12. **Efecto de Gradiente de Meta (Goal-Gradient)**: La motivación aumenta a medida que el usuario se acerca a completar un objetivo.
    - *Aplicación*: Mostrar progreso inicial logrado o barras de avance claras en checkouts y registros.
13. **Regla Pico-Fin (Peak-End Rule)**: Los usuarios juzgan una experiencia por su momento emocional más intenso (pico) y por cómo termina (fin).
    - *Aplicación*: Cuidar especialmente pantallas de éxito, confirmación, estados de error y cierre de flujos clave.
14. **Carga Cognitiva (Cognitive Load — Intrínseca, Ajena y Pertinente)**:
    - Eliminar carga cognitiva ajena (ruido visual, textos redundantes, pasos innecesarios, iconos sin etiqueta ambigua).
15. **Paradoja de la Elección**: Demasiadas opciones generan parálisis y menor satisfacción.
16. **Navaja de Occam**: Entre soluciones igualmente efectivas, preferir la más simple con menos elementos y reglas.
17. **Principio de Pareto (80/20)**: El 80% del uso proviene del 20% de las funciones. Priorizar visualmente ese 20% crítico.
18. **Ley de Parkinson**: Una tarea se expande para llenar el tiempo/espacio disponible; limitar pasos y campos innecesarios acelera la finalización.

---

## 2. Las 10 Heurísticas de Usabilidad de Jakob Nielsen

1. **Visibilidad del estado del sistema**: El usuario siempre debe saber dónde está, qué pasó y qué está ocurriendo (breadcrumbs, tab activo, estados loading/guardado).
2. **Correspondencia entre el sistema y el mundo real**: Lenguaje, íconos y metáforas familiares para la audiencia, sin jerga interna técnica.
3. **Control y libertad del usuario**: Salidas de emergencia claras (Cancelar, Volver, Deshacer, cerrar modal visible).
4. **Consistencia y estándares**: Misma palabra, color, icono y ubicación para la misma acción en todas las pantallas (consistencia interna y externa con iOS/Android/Web).
5. **Prevención de errores**: Diseñar para evitar que el error ocurra (restricciones de entrada, confirmaciones en acciones destructivas, deshabilitar solo con explicación clara).
6. **Reconocimiento antes que recuerdo**: Hacer visibles opciones, instrucciones y contexto en lugar de exigir al usuario memorizar datos de pantallas anteriores.
7. **Flexibilidad y eficiencia de uso**: Atajos, filtros rápidos o acciones frecuentes para usuarios expertos sin estorbar a principiantes.
8. **Diseño estético y minimalista**: Cada elemento extra en la interfaz compite con la información relevante y reduce su visibilidad relativa.
9. **Ayuda a reconocer, diagnosticar y recuperar errores**: Mensajes en lenguaje humano (sin códigos crípticos), indicando qué falló y cómo solucionarlo.
10. **Ayuda y documentación**: Tooltips contextuales, placeholders útiles (que no reemplacen al label) y soporte accesible cuando sea necesario.

---

## 3. Arquitectura UI, Sistemas de Diseño y Ergonomía Digital

1. **Sistema Espacial y Escala Consistente (4px / 8px Grid)**:
   - Espaciados, paddings, gaps y radios de borde consistentes (ej. 4, 8, 12, 16, 24, 32, 48, 64px). Detectar espaciados arbitrarios o rotura de alineación vertical.
2. **Affordances y Signifiers (Don Norman)**:
   - Lo clicable debe parecer clicable (contraste, elevación, subrayado, forma de botón); lo estático no debe parecer botón (evitar badges o etiquetas idénticas a botones primarios).
3. **Completitud de Estados Interactivos**:
   - Verificar si el diseño contempla: `Default`, `Hover`, `Focus` (teclado), `Active/Pressed`, `Disabled`, `Loading`, `Empty State` (estado vacío útil), `Error` y `Success`.
4. **Ergonomía Móvil y Zona del Pulgar (Thumb Zone)**:
   - En smartphones, las acciones primarias frecuentes deben situarse en el tercio inferior (alcance natural del pulgar); acciones destructivas o infrecuentes en la zona superior.
   - **Áreas táctiles mínimas**: `44×44 pt` (Apple HIG) / `48×48 dp` (Material Design 3), con separación mínima de `8px` entre controles adyacentes para evitar toques accidentales.
5. **Safe Areas y Diseño Responsive**:
   - Respetar notch/Dynamic Island, barra de estado superior e indicador Home inferior en móviles.
   - Verificar adaptación lógica entre breakpoints (desktop → tablet → mobile): sin scroll horizontal accidental, sin tablas ilegibles sin adaptación, sin texto microscópico.
6. **Formularios y Microcopy**:
   - Labels siempre visibles fuera del input (nunca usar solo `placeholder` como etiqueta, pues desaparece al escribir).
   - Agrupación lógica, una sola columna para escaneo rápido, validación inline clara y CTAs específicos ("Crear cuenta" en lugar de "Enviar").
7. **Modo Claro / Modo Oscuro (Light & Dark Mode)**:
   - En Dark Mode, usar grises oscuros elevados por capas en lugar de negro puro `#000000` con blanco puro `#FFFFFF` (que provoca halación y fatiga visual); desaturar colores vibrantes para mantener confort y contraste.
8. **Auditoría Ética — Patrones Oscuros (Dark Patterns)**:
   - Señalar y penalizar como hallazgo grave cualquier práctica engañosa: costos ocultos, confirmación avergonzante (confirmshaming), cancelación difícil (roach motel), casillas premarcadas engañosas o falsa urgencia.
