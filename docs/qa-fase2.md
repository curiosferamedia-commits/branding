# QA · Fase 2 (prototipo funcional)

**Veredicto: aprobado con mejoras (ya aplicadas).** Ningún error bloqueante abierto.

Probado con Playwright (Chromium) a 390 px en claro y 1440 px en oscuro: el flujo completo de 10 pasos, validaciones, candado, «Otra propuesta» + «Deshacer», volver atrás, cambiar de marca madre, nombre escrito a mano, las 5 descargas y «Empezar otra marca». Sin errores de consola y sin scroll horizontal.

## Problemas encontrados y corregidos
| # | Gravedad | Pasos | Esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| 1 | Bloqueante | 390 px, paso 5, «Otra propuesta» y luego «Deshacer» | Se puede pulsar «Deshacer» | La barra de pasos tapaba el aviso | Corregido: el aviso va dentro de la barra |
| 2 | Seguridad | Paso 3, escribir `<img src=x onerror=…>` como nombre | Se muestra como texto | El nombre entraba sin escapar en el SVG del logotipo | Corregido: se escapa y se quitan `<>` |
| 3 | Menor | Paso 3 con idea larga | Nombres pronunciables y elemento natural | Salían «P[La]ejerci» o mezclas de dos palabras | Corregido: sin mezclas; el elemento prefiere el inicio |
| 4 | Accesibilidad | Radios y casillas | Objetivo táctil de 44 px | Unos 13 px | Corregido: la etiqueta entera mide 44 px |
| 5 | Usabilidad | Heredar de Art[He]lio y escribir un nombre sin elemento | Aviso | Se aceptaba sin decir nada | Corregido: aviso |
| 6 | Usabilidad | Cambiar la marca madre después del paso 3 | Saber qué ha cambiado | Cambiaba en silencio | Corregido: aviso |

## Qué funciona y se conserva
- Una acción primaria por pantalla («Seguir» / «Ir a exportar»), «Paso X de 10» y barra de progreso.
- Candado por paso: lo bloqueado nunca cambia con «Otra propuesta».
- Tabla de contraste WCAG AA con la variante calculada para claro y oscuro; el export usa siempre la variante que cumple.
- Exportación real: tokens DTCG, CSS con modo oscuro, tema de Vuetify 3 (claro y oscuro), 6 SVG y PDF por impresión.
- Nada se guarda en el navegador ni en un servidor.

## Pendiente para fases siguientes (no bloquea)
- Las imágenes de referencia solo se cuentan; se analizan cuando haya IA conectada.
- El gato escondido es provisional (orejas sobre el símbolo): se diseña en la fase 3.
- La capa de IA (`api/ia/*`) existe pero no hay servidor en GitHub Pages.

## Revisión 2 (2026-12-02): inicio como chatbot y pregunta de IA
Cambios pedidos por Moli: la app se presenta al principio como un chatbot, y lo primero que pregunta es si quieres usar IA.
- Paso 1 es ahora una conversación: el bot saluda, pregunta «¿Quieres usar IA?» (Sí / No) y luego pide la idea. Enter envía; «Seguir» se activa solo con una idea válida.
- Si eliges IA y no hay modelo conectado, el bot lo dice y sigue con reglas; la etiqueta de la cabecera refleja la elección.
- QA repetido (390 px claro, 1440 px oscuro): flujo completo, idea demasiado corta (el bot pide más), «Sin IA» elegido, «Empezar otra marca» reinicia el chat. Sin errores ni scroll horizontal. **Veredicto: aprobado.**

## Revisión 3 (2026-12-02): estilo Quantiverso opcional
- El elemento químico entre corchetes y el gato escondido son de la marca de la propia app, no del branding del usuario.
- **Sin IA** (reglas propias): el elemento entre corchetes va activado por defecto y se puede quitar en el paso 3. **Con IA**: desactivado, se puede activar.
- El gato escondido es una casilla opcional en el paso 8, desactivada por defecto.
- QA: con y sin elemento, con y sin gato, flujo completo a 390 y 1440 px sin errores. **Veredicto: aprobado.**

## Revisión 4 (2026-12-02): el chat es lo primero
- Moli no veía la pregunta de IA al principio. Ahora el paso 1 es solo el chat: sin título, barra de pasos ni botones de navegación. Lo primero en pantalla es el saludo y «¿Quieres que use inteligencia artificial?» con dos botones. La etiqueta de IA de la cabecera no aparece hasta elegir.
- Tras la idea aparece «Crear mi marca» dentro del chat; desde ahí empiezan los pasos con su barra.
- QA (390 y 1440 px): primera pantalla comprobada con captura, flujo completo, volver atrás al chat, reinicio. Sin errores. **Veredicto: liberada**, pendiente del visto bueno de Moli.
