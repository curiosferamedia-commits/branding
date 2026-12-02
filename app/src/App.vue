<script setup>
import { ref, computed, onMounted } from 'vue'
import CargaQuantiverso from './componentes/CargaQuantiverso.vue'
import CabeceraApp from './componentes/CabeceraApp.vue'
import ChatInicio from './componentes/ChatInicio.vue'
import NavPasos from './componentes/NavPasos.vue'
import PasoMadre from './componentes/pasos/PasoMadre.vue'
import PasoNombre from './componentes/pasos/PasoNombre.vue'
import PasoValores from './componentes/pasos/PasoValores.vue'
import PasoColores from './componentes/pasos/PasoColores.vue'
import PasoTipografia from './componentes/pasos/PasoTipografia.vue'
import PasoIconos from './componentes/pasos/PasoIconos.vue'
import PasoLogotipo from './componentes/pasos/PasoLogotipo.vue'
import PasoComponentes from './componentes/pasos/PasoComponentes.vue'
import PasoExportar from './componentes/pasos/PasoExportar.vue'
import { E, aviso, deshacer, comprobarIA } from './estado'
import { URL_FUENTES } from './logica/marca'

const PASOS = { 2: PasoMadre, 3: PasoNombre, 4: PasoValores, 5: PasoColores, 6: PasoTipografia, 7: PasoIconos, 8: PasoLogotipo, 9: PasoComponentes, 10: PasoExportar }
const actual = computed(() => PASOS[E.paso])
// La carga se cierra cuando la app está lista de verdad: fuentes cargadas y estado de la IA comprobado.
const listo = ref(false)
onMounted(async () => {
  // Fuentes de las propuestas (para ver la letra real); no bloquean la carga.
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = URL_FUENTES; document.head.appendChild(l)
 await Promise.allSettled([document.fonts?.ready, comprobarIA()]); listo.value = true })
</script>
<template>
  <v-app>
    <CargaQuantiverso :listo="listo" />
    <CabeceraApp />
    <v-main>
      <v-container class="contenedor">
        <template v-if="E.paso > 1">
          <p class="paso-texto" aria-live="polite">Paso {{ E.paso }} de 10</p>
          <v-progress-linear :model-value="E.paso * 10" aria-label="Progreso" />
        </template>
        <ChatInicio v-if="E.paso === 1" />
        <component :is="actual" v-else :key="E.paso" />
      </v-container>
      <NavPasos v-if="E.paso > 1" />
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
