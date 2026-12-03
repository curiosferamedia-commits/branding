# QA fase 4: prototipo en Vue 3 + Vuetify 3

Fecha: 2026-12-02. Código en `app/`, compilado en `prototipos/fase4/`.

## Veredicto
**Liberada.** Falta el visto bueno de Moli para cerrar la fase.

## Qué se comprobó (Playwright, navegador real)
- Recorrido completo a 390 px en claro y 1440 px en oscuro: chat, IA sí/no, validaciones, bloqueo de paso, otra propuesta y deshacer, selector de color propio, «Personalizar» tipografía, iconos dentro/fuera e izquierda/derecha, descargas (tokens, CSS, tema Vuetify). Sin errores de consola.
- Carga ligada a la app real (fuentes + comprobación de IA): unos 2,4 s; con reducir movimiento, 0,6 s.
- Pruebas unitarias (vitest): 3 de 3.

## Cambios de Moli (2026-12-02 tarde)
- Valores con más aire entre campos; radios de tarjetas más sutiles (raíz de 4 px en el tema).
- Iconos: selector de familia (8 familias), pestañas de modo y rejilla con 12 iconos reales.
- Campo del chat fijo abajo (v-footer app); el chat se mantiene pegado al final.
- Cuenta: entrar o crear cuenta con correo o Google (simulado en este navegador), bienvenida de una pregunta por pantalla (nombre, foto, IA, tema), perfil editable y avatar con foto en la cabecera. Comprobado: error de contraseña, cerrar sesión y volver a entrar directo al chat.

## Componentes de Vuetify (regla de Moli, 2026-12-02)
Todo se compone con componentes de Vuetify: v-app-bar, v-footer, v-container/v-row/v-col, v-sheet (burbujas), v-textarea auto-grow con v-btn (campo del chat), v-item-group + v-item + v-card (tarjetas de opción), v-list (colores, resumen, reglas), v-avatar (muestras), v-expansion-panels (contraste), v-chip, v-alert, v-color-picker en v-bottom-sheet, v-select, v-radio-group, v-checkbox, v-switch, v-table, v-progress-linear, v-snackbar.

Hecho a mano solo lo que Vuetify no trae: la pantalla de carga con partículas (canvas), la forma de bocadillo de las burbujas (radio de v-sheet) y el selector de archivos del sistema, oculto detrás de un v-btn.

## Pixel perfect (i-d-pixel-perfect, medido)
Auditoría a 360, 390, 768, 1024 y 1440 px en las 10 pantallas más el selector de color: posiciones y altos enteros, borde izquierdo alineado, separaciones en múltiplos de 4, columnas internas de listas alineadas y sin desborde horizontal.

| Ronda | Desajustes |
|---|---|
| Primera medición | 142 |
| Tras arreglos | 1 justificado |
| Tras migrar a Vuetify | 1 justificado |
| Con cuenta y bienvenida (15 pantallas) | 1 justificado |

Excepción justificada: la burbuja del usuario va alineada a la derecha y su ancho depende del texto, así que su x puede ser decimal. No desenfoca nada porque el texto se pinta en la caja.
