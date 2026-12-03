<script setup>
import { ref, reactive, computed } from 'vue'
import { NOMBRES_COLOR, contraste, variante, tonosDe, texto, FONDO_CLARO, FONDO_OSCURO } from '../../logica/marca'
import { E, corregirContraste } from '../../estado'
import SelectorColor from '../atomos/SelectorColor.vue'
import CandadoCampo from '../atomos/CandadoCampo.vue'
const abierto = ref(false), editando = ref('primario'), abiertos = reactive({})
const editar = k => { editando.value = k; abierto.value = true }
const cc = k => contraste(E.colores[k], FONDO_CLARO), co = k => contraste(E.colores[k], FONDO_OSCURO)
// Cuenta el uso como texto sobre fondo claro; en modo oscuro la app ya exporta una variante más clara que cumple.
const cumple = k => cc(k) >= 4.5
const pendientes = computed(() => Object.keys(NOMBRES_COLOR).filter(k => !cumple(k) && !E.bloqColores[k]))
const tono = (k, lado, v) => { E.tonos[k] = { claro: 30, oscuro: 30, ...E.tonos[k], [lado]: v } }
const fila = k => ({ cc: cc(k), co: co(k), vc: variante(E.colores[k], FONDO_CLARO), vo: variante(E.colores[k], FONDO_OSCURO) })
</script>
<template>
  <section class="paso-actual">
    <h1>4. Colores</h1>
    <p>Toca un color para ver sus tonos claro y oscuro. Con el candado, ese color no cambia al pedir otra propuesta.</p>
    <div class="lista d-flex flex-column ga-2">
      <v-card v-for="(n, k) in NOMBRES_COLOR" :key="k" class="color">
        <div class="d-flex align-center ga-3 py-2 pl-3 pr-2">
          <!-- Aviso de contraste dentro del círculo: al pulsarlo explica el motivo -->
          <v-avatar :color="E.colores[k]" size="40" border class="flex-shrink-0">
            <v-menu v-if="!cumple(k)" location="bottom start" max-width="320">
              <template #activator="{ props }">
                <v-btn v-bind="props" icon="lucide:triangle-alert" size="40" variant="text" class="aviso"
                  :color="texto(E.colores[k])" :aria-label="'Por qué hay un aviso en ' + n" />
              </template>
              <v-card class="pa-4">
                <p class="font-weight-bold mb-2">Este color cuesta leerlo como texto</p>
                <p class="text-body-2 mb-2">Como texto sobre fondo blanco llega a {{ cc(k).toFixed(1) }}:1, y para leerse bien (WCAG AA) hacen falta 4,5:1.</p>
                <p class="text-body-2 mb-0">Pulsa «Corregir contraste» y lo ajusto a {{ fila(k).vc }}. Como fondo o adorno puedes dejarlo tal cual. En modo oscuro ya uso una versión más clara que se lee bien.</p>
              </v-card>
            </v-menu>
          </v-avatar>
          <div class="flex-grow-1">
            <div class="font-weight-bold nombre">{{ n }}</div>
            <div class="hex text-medium-emphasis">{{ E.colores[k] }}</div>
          </div>
          <CandadoCampo :model-value="!!E.bloqColores[k]" :que="'el color ' + n" @update:model-value="E.bloqColores[k] = $event" />
          <v-btn icon="lucide:pipette" size="32" variant="text" color="on-surface-variant" class="editar-color" :aria-label="'Cambiar ' + n" @click="editar(k)" />
          <v-btn :icon="abiertos[k] ? 'lucide:chevron-up' : 'lucide:chevron-down'" size="32" variant="text" color="on-surface-variant" class="desplegar"
            :aria-expanded="!!abiertos[k]" :aria-label="'Tonos de ' + n" @click="abiertos[k] = !abiertos[k]" />
        </div>
        <v-expand-transition>
          <div v-if="abiertos[k]" class="px-3 pb-3">
            <v-divider class="mb-2" />
            <div v-for="lado in ['claro', 'oscuro']" :key="lado" class="tono d-flex align-center ga-3">
              <v-avatar :color="tonosDe(k)[lado]" size="32" border class="flex-shrink-0" />
              <div class="etiqueta">
                <div class="font-weight-bold">Tono {{ lado }}</div>
                <div class="hex text-medium-emphasis">{{ tonosDe(k)[lado] }}</div>
              </div>
              <v-slider :model-value="lado === 'claro' ? tonosDe(k).pctClaro : tonosDe(k).pctOscuro" :min="5" :max="90" :step="5" color="primary"
                hide-details class="flex-grow-1" :aria-label="'Porcentaje de ' + (lado === 'claro' ? 'blanco' : 'negro') + ' en ' + n"
                @update:model-value="tono(k, lado, $event)" />
              <span class="pct text-body-2">{{ lado === 'claro' ? tonosDe(k).pctClaro : tonosDe(k).pctOscuro }} %</span>
            </div>
          </div>
        </v-expand-transition>
      </v-card>
    </div>
    <SelectorColor v-model="abierto" :color="E.colores[editando]" :nombre="NOMBRES_COLOR[editando]" @elegir="E.colores[editando] = $event" />
    <div v-if="pendientes.length" class="mt-4">
      <v-btn variant="flat" color="primary" prepend-icon="lucide:wand-sparkles" class="corregir" @click="corregirContraste">Corregir contraste</v-btn>
      <p class="text-body-2 text-medium-emphasis mt-2 mb-0">{{ pendientes.length === 1 ? 'Un color no se lee' : pendientes.length + ' colores no se leen' }} bien como texto. Lo ajusto lo justo; los que tienen candado no se tocan.</p>
    </div>
  </section>
</template>
<style scoped>
.nombre { line-height: 20px; }
.hex { font-size: 13px; line-height: 20px; font-family: ui-monospace, monospace; }
.aviso { pointer-events: auto; }
.tono { min-height: 48px; }
.etiqueta { width: 104px; flex: none; line-height: 20px; }
.pct { width: 40px; flex: none; text-align: right; }
</style>
