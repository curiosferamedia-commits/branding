<script setup>
import { ref } from 'vue'
import { TIPOS, CATALOGO_FUENTES } from '../../logica/marca'
import { E } from '../../estado'
import TarjetaOpcion from '../atomos/TarjetaOpcion.vue'
const personalizar = ref(E.tipo === 'propio')
const elegirPropia = () => { E.tipo = 'propio' }
function alternar() { personalizar.value = !personalizar.value; if (personalizar.value) elegirPropia(); else if (E.tipo === 'propio') E.tipo = 0 }
</script>
<template>
  <section class="paso-actual">
    <h1>6. Tipografía</h1>
    <p>Elige la pareja: una letra para títulos y otra para el texto.</p>
    <v-item-group v-model="E.tipo" mandatory class="lista" role="radiogroup" aria-label="Parejas tipográficas">
      <TarjetaOpcion v-for="(t, i) in TIPOS" :key="i" :valor="i">
        <span class="muestra-t" :style="{ fontFamily: `'${t.t}', sans-serif` }">Tu marca, lista</span>
        <span class="muestra-x" :style="{ fontFamily: `'${t.x}', sans-serif` }">Así se leerá el texto de tu app, cómodo y claro.</span>
        <span class="pie"><b>{{ t.t }}</b> + {{ t.x }}</span>
        <span class="nota">{{ t.p }}</span>
      </TarjetaOpcion>
      <TarjetaOpcion v-if="personalizar" valor="propio">
        <span class="muestra-t" :style="{ fontFamily: `'${E.tipoPropio.t}', sans-serif` }">Tu marca, lista</span>
        <span class="muestra-x" :style="{ fontFamily: `'${E.tipoPropio.x}', sans-serif` }">Así se leerá el texto de tu app, cómodo y claro.</span>
        <span class="pie"><b>{{ E.tipoPropio.t }}</b> + {{ E.tipoPropio.x }}</span>
        <span class="nota">Elegida por ti</span>
      </TarjetaOpcion>
    </v-item-group>
    <v-btn class="mt-4" prepend-icon="lucide:sliders-horizontal" :aria-expanded="personalizar" @click="alternar">Personalizar</v-btn>
    <v-card v-if="personalizar" class="pa-4 mt-4 d-flex flex-column ga-3">
      <v-select v-model="E.tipoPropio.t" :items="CATALOGO_FUENTES" label="Letra de títulos" @update:model-value="elegirPropia">
        <template #item="{ props, item }"><v-list-item v-bind="props" :style="{ fontFamily: `'${item.raw}', sans-serif`, fontSize: '18px' }" /></template>
      </v-select>
      <v-select v-model="E.tipoPropio.x" :items="CATALOGO_FUENTES" label="Letra de texto" @update:model-value="elegirPropia">
        <template #item="{ props, item }"><v-list-item v-bind="props" :style="{ fontFamily: `'${item.raw}', sans-serif`, fontSize: '18px' }" /></template>
      </v-select>
    </v-card>
  </section>
</template>
<style scoped>
.lista { display: grid; gap: 8px; }
.lista :deep(.cuerpo) { display: grid; gap: 4px; }
.muestra-t { font-size: 28px; line-height: 32px; font-weight: 700; }
.muestra-x { font-size: 17px; line-height: 24px; }
.pie { font-size: 14px; line-height: 20px; margin-top: 4px; }
.nota { font-size: 14px; line-height: 20px; color: rgb(var(--v-theme-on-surface-variant)); }
</style>
