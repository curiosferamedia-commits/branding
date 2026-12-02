<script setup>
import { ref } from 'vue'
import { NOMBRES_COLOR, contraste, variante, FONDO_CLARO, FONDO_OSCURO } from '../../logica/marca'
import { E } from '../../estado'
import MuestraColor from '../atomos/MuestraColor.vue'
import SelectorColor from '../atomos/SelectorColor.vue'
const abierto = ref(false), editando = ref('primario')
const editar = k => { editando.value = k; abierto.value = true }
const cumple = k => contraste(E.colores[k], FONDO_CLARO) >= 4.5 && contraste(E.colores[k], FONDO_OSCURO) >= 4.5
const fila = k => { const c = E.colores[k], cc = contraste(c, FONDO_CLARO), co = contraste(c, FONDO_OSCURO); return { cc, co, vc: variante(c, FONDO_CLARO), vo: variante(c, FONDO_OSCURO) } }
</script>
<template>
  <section class="paso-actual">
    <h1>5. Colores</h1>
    <p>Toca un color para cambiarlo.</p>
    <v-list class="lista pa-2" rounded="xl" border bg-color="surface">
      <v-list-item v-for="(n, k) in NOMBRES_COLOR" :key="k" class="color" rounded="lg" min-height="56" :title="n" :subtitle="E.colores[k]"
        :aria-label="'Cambiar ' + n + ', ' + E.colores[k]" @click="editar(k)">
        <template #prepend><MuestraColor :color="E.colores[k]" :tamano="40" class="mr-3" /></template>
        <template #append>
          <v-icon :icon="cumple(k) ? 'lucide:check' : 'lucide:triangle-alert'" :color="cumple(k) ? 'success' : 'warning'" size="16" class="mr-3"
            :title="cumple(k) ? 'Cumple AA en claro y oscuro' : 'Se ajusta solo al exportar'" />
          <v-icon icon="lucide:pipette" size="20" class="text-medium-emphasis" />
        </template>
      </v-list-item>
    </v-list>
    <SelectorColor v-model="abierto" :color="E.colores[editando]" :nombre="NOMBRES_COLOR[editando]" @elegir="E.colores[editando] = $event" />
    <v-expansion-panels class="detalle mt-6" flat rounded="xl">
      <v-expansion-panel class="border" title="Ver contraste (WCAG AA)">
        <v-expansion-panel-text>
          <p>Como texto sobre fondo claro y oscuro. Si no llega a 4,5:1, la app calcula la variante que sí llega y la exporta sola.</p>
          <v-table density="comfortable" class="tabla">
            <thead><tr><th>Color</th><th>Claro</th><th>Oscuro</th></tr></thead>
            <tbody>
              <tr v-for="(n, k) in NOMBRES_COLOR" :key="k">
                <th>{{ n }}</th>
                <td>{{ fila(k).cc.toFixed(1) }}:1 · {{ fila(k).cc >= 4.5 ? 'Cumple' : 'No llega' }}<template v-if="fila(k).cc < 4.5"> → usa <code>{{ fila(k).vc }}</code></template></td>
                <td>{{ fila(k).co.toFixed(1) }}:1 · {{ fila(k).co >= 4.5 ? 'Cumple' : 'No llega' }}<template v-if="fila(k).co < 4.5"> → usa <code>{{ fila(k).vo }}</code></template></td>
              </tr>
            </tbody>
          </v-table>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </section>
</template>
<style scoped>
.color :deep(.v-list-item-title) { font-weight: 700; line-height: 20px; }
.color :deep(.v-list-item-subtitle) { font-size: 13px; line-height: 20px; font-family: ui-monospace, monospace; }
.tabla { font-size: 14px; line-height: 20px; }
.detalle :deep(.v-expansion-panel-title) { min-height: 56px; font-weight: 700; }
</style>
