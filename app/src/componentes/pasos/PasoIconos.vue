<script setup>
import { computed, watchEffect } from 'vue'
import { FAMILIAS } from '../../logica/marca'
import { E } from '../../estado'
const fam = computed(() => FAMILIAS.find(f => f.id === E.familia))
watchEffect(() => { if (!fam.value.modos.includes(E.modo)) E.modo = fam.value.modos[0] })
</script>
<template>
  <section class="paso-actual">
    <h1>7. Iconos</h1>
    <v-radio-group v-model="E.familia" label="Familia">
      <v-radio v-for="f in FAMILIAS" :key="f.id" :value="f.id" :label="f.n" />
    </v-radio-group>
    <v-radio-group v-model="E.modo" label="Modo" class="mt-4">
      <v-radio v-for="m in fam.modos" :key="m" :value="m" :label="m" />
    </v-radio-group>
    <p class="mt-4">Elegido: {{ fam.n }}, modo {{ E.modo }}.</p>
    <v-btn :href="fam.url" target="_blank" rel="noopener" append-icon="lucide:external-link">Ver la familia</v-btn>
  </section>
</template>
