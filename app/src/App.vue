<script setup>
import { ref, computed, onMounted, watch, watchEffect } from 'vue'
import 'vuetify/lib/components/VWindow/VWindow.css'
import { useTheme } from 'vuetify'
import CargaQuantiverso from './componentes/CargaQuantiverso.vue'
import CabeceraApp from './componentes/CabeceraApp.vue'
import ChatInicio from './componentes/ChatInicio.vue'
import NavPasos from './componentes/NavPasos.vue'
import PasoNombre from './componentes/pasos/PasoNombre.vue'
import PasoValores from './componentes/pasos/PasoValores.vue'
import PasoColores from './componentes/pasos/PasoColores.vue'
import PasoTipografia from './componentes/pasos/PasoTipografia.vue'
import PasoIconos from './componentes/pasos/PasoIconos.vue'
import PasoLogotipo from './componentes/pasos/PasoLogotipo.vue'
import PasoComponentes from './componentes/pasos/PasoComponentes.vue'
import PasoExportar from './componentes/pasos/PasoExportar.vue'
import { E, aviso, deshacer, comprobarIA, chat, seguir, ir } from './estado'
import { estadoInicial } from './logica/marca'
import { cuenta } from './cuenta'
import PantallaAcceso from './componentes/cuenta/PantallaAcceso.vue'
import PantallaBienvenida from './componentes/cuenta/PantallaBienvenida.vue'
import PantallaPerfil from './componentes/cuenta/PantallaPerfil.vue'
import { URL_FUENTES } from './logica/marca'

const PASOS = { 3: PasoNombre, 4: PasoValores, 5: PasoColores, 6: PasoTipografia, 7: PasoIconos, 8: PasoLogotipo, 9: PasoComponentes, 10: PasoExportar }
const actual = computed(() => PASOS[E.paso])
// Transición de desplazamiento entre secciones: avanzar entra por la derecha, volver por la izquierda
const haciaAtras = ref(false)
watch(() => E.paso, (n, v) => { haciaAtras.value = n < v })
// Se usan las transiciones de v-window de Vuetify (desplazamiento a todo el ancho)
const transicion = computed(() => haciaAtras.value ? 'v-window-x-reverse-transition' : 'v-window-x-transition')
// La carga se cierra cuando la app está lista de verdad: fuentes cargadas y estado de la IA comprobado.
const listo = ref(false)
// Gestos: deslizar a la izquierda pasa a la sección siguiente (solo si la actual es válida); a la derecha, vuelve.
// Se ignoran si empiezan en controles que ya se arrastran (deslizadores, selector de color, campos, pestañas, menús).
// (Eventos táctiles propios: la directiva v-touch de Vuetify no se registra en componentes con <script setup>.)
const ARRASTRABLES = '.v-slider, .v-color-picker, input, textarea, .v-tabs, .v-btn-toggle, .v-overlay, .v-window'
let gesto = null
function gestoInicio(e) {
  const t = e.changedTouches[0]
  gesto = e.target.closest?.(ARRASTRABLES) || E.paso < 2 ? null : { x: t.clientX, y: t.clientY }
}
function gestoFin(e) {
  if (!gesto) return
  const t = e.changedTouches[0], dx = t.clientX - gesto.x, dy = t.clientY - gesto.y; gesto = null
  if (Math.abs(dx) < 64 || Math.abs(dy) > Math.abs(dx) * 0.5) return // corto o demasiado vertical: es un desplazamiento, no un gesto
  if (dx < 0 && E.paso < 10) seguir() // seguir() solo avanza si la sección es válida
  if (dx > 0) ir(E.paso - 1)
}
// Qué pantalla toca: sin sesión, acceso; perfil nuevo, bienvenida; si no, la app (o el perfil si se abre desde la cabecera).
if (cuenta.email) cuenta.vista = 'app'
const vista = computed(() => !cuenta.email ? 'acceso' : !cuenta.perfil.completo ? 'bienvenida' : cuenta.vista === 'perfil' ? 'perfil' : 'app')
// Al cerrar sesión, la marca en curso se descarta.
watchEffect(() => { if (!cuenta.email) { Object.assign(E, estadoInicial()); chat.mensajes = []; chat.origen = null } })
// Tema elegido en el perfil.
const tema = useTheme(), oscuroSistema = matchMedia('(prefers-color-scheme: dark)')
const aplicarTema = () => { const t = cuenta.perfil.tema; tema.global.name.value = (t === 'oscuro' || (t === 'sistema' && oscuroSistema.matches)) ? 'brandisferaOscuro' : 'brandisferaClaro' }
watchEffect(aplicarTema); oscuroSistema.addEventListener?.('change', aplicarTema)
onMounted(async () => {
  // Fuentes de las propuestas (para ver la letra real); no bloquean la carga.
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = URL_FUENTES; document.head.appendChild(l)
 await Promise.allSettled([document.fonts?.ready, comprobarIA()]); listo.value = true })
</script>
<template>
  <v-app>
    <CargaQuantiverso :listo="listo" />
    <CabeceraApp />
    <v-main scrollable>
      <v-container v-if="vista !== 'app'" class="contenedor pb-8">
        <PantallaAcceso v-if="vista === 'acceso'" />
        <PantallaBienvenida v-else-if="vista === 'bienvenida'" />
        <PantallaPerfil v-else />
      </v-container>
      <v-container v-else class="contenedor pb-8" @touchstart.passive="gestoInicio" @touchend.passive="gestoFin">
        <template v-if="E.paso > 1">
          <p class="paso-texto" aria-live="polite">Paso {{ E.paso - 1 }} de 9</p>
          <v-progress-linear :model-value="(E.paso - 1) / 9 * 100" aria-label="Progreso" />
        </template>
        <div class="secciones position-relative">
          <Transition :name="transicion">
            <ChatInicio v-if="E.paso === 1" key="chat" />
            <component :is="actual" v-else :key="E.paso" />
          </Transition>
        </div>
      </v-container>
      <NavPasos v-if="vista === 'app' && E.paso > 1" />
    </v-main>
    <v-snackbar v-model="aviso.visible">
      {{ aviso.texto }}
      <template #actions><v-btn v-if="aviso.deshacer" variant="text" color="primary" @click="deshacer">Deshacer</v-btn></template>
    </v-snackbar>
  </v-app>
</template>
<style scoped>
.paso-texto { margin: 12px 0 4px; font-size: 14px; line-height: 20px; color: rgb(var(--v-theme-on-surface-variant)); font-weight: 700; }
</style>
