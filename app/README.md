# [Br]andisfera · app (fase 4 de I+D)

Vue 3 + Vuetify 3 + Vite. El tema de Vuetify lleva la marca (paleta Sol de taller, Nunito + Atkinson Hyperlegible, iconos Lucide), así que los componentes por defecto ya salen con ella.

- `npm install` · `npm run dev` · `npm test` · `npm run build` (publica en `../prototipos/fase4/` para GitHub Pages).
- `src/plugins/vuetify.js`: temas claro y oscuro y valores por defecto. `src/plugins/iconos.js`: Lucide como set de iconos de Vuetify.
- `src/logica/marca.js`: lógica de la fase 3 (generadores, contraste AA, exportaciones), sin cambios de comportamiento.
- `src/componentes/atomos/`: LogoMarca, BurbujaChat, CampoChat, MuestraColor, TarjetaOpcion.
- `src/componentes/CargaQuantiverso.vue`: carga ligada a la carga real (fuentes + comprobación de IA) con mínimo de 1,6 s; sin partículas con «reducir movimiento».
