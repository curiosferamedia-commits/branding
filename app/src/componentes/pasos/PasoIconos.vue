<script setup>
import { computed, watchEffect } from 'vue'
import { FAMILIAS } from '../../logica/marca'
import MUESTRAS from '../../logica/muestras-iconos.json'
import { E } from '../../estado'
// Se enseñan los iconos de verdad: el nombre de una familia no le dice nada a quien no sabe de diseño.
const fam = computed(() => FAMILIAS.find(f => f.id === E.familia))
watchEffect(() => { if (!fam.value.modos.includes(E.modo)) E.modo = fam.value.modos[0] })
const iconos = computed(() => MUESTRAS[E.familia]?.[E.modo] || [])
const primero = id => MUESTRAS[id].lineal[0]
</script>
<template>
  <section class="paso-actual">
    <h1>6. Iconos</h1>
    <p>Elige la familia y cómo se dibujan. Abajo ves cómo quedan.</p>
    <v-select v-model="E.familia" :items="FAMILIAS" item-title="n" item-value="id" label="Familia de iconos">
      <template #item="{ props, item }">
        <v-list-item v-bind="props">
          <template #prepend><svg class="mini mr-3" :viewBox="primero(item.raw.id).vb" aria-hidden="true" v-html="primero(item.raw.id).b" /></template>
        </v-list-item>
      </template>
    </v-select>
    <v-card class="mt-4">
      <v-tabs v-model="E.modo" color="primary" aria-label="Modo de los iconos">
        <v-tab v-for="m in fam.modos" :key="m" :value="m" width="120">{{ m }}</v-tab>
      </v-tabs>
      <v-divider />
      <div class="rejilla pa-4" role="list" :aria-label="`Muestra de ${fam.n}, modo ${E.modo}`">
        <v-sheet v-for="ic in iconos" :key="ic.c" role="listitem" class="celda" rounded color="surface-variant" :title="ic.c">
          <svg width="28" height="28" :viewBox="ic.vb" :aria-label="ic.c" role="img" v-html="ic.b" />
        </v-sheet>
      </div>
    </v-card>
    <p class="mt-4 mb-2">Elegido: {{ fam.n }}, modo {{ E.modo }}.</p>
    <v-btn :href="fam.url" target="_blank" rel="noopener" append-icon="lucide:external-link">Ver la familia completa</v-btn>
  </section>
</template>
<style scoped>
/* Celdas de tamaño fijo (56 px) para que todos los iconos caigan en píxel entero a cualquier ancho */
.rejilla { display: grid; grid-template-columns: repeat(auto-fill, 56px); gap: 8px; }
.celda { width: 56px; height: 56px; display: grid; place-items: center; color: rgb(var(--v-theme-on-surface)); }
.mini { width: 20px; height: 20px; flex: none; }
</style>
