<script setup>
import { E } from '../../estado'
import CandadoCampo from '../atomos/CandadoCampo.vue'
const bloq = v => (v.bloq ??= { nombre: false, sat: [false, false, false] })
</script>
<template>
  <section class="paso-actual">
    <h1>3. Valores</h1>
    <p>Cinco valores con tres satélites cada uno. Todo se puede editar; con el candado, un campo no cambia al pedir otra propuesta.</p>
    <v-card v-for="(v, i) in E.valores" :key="i" class="pa-4 mb-4">
      <h2 class="mt-0">Valor {{ i + 1 }}</h2>
      <v-text-field v-model="v.nombre" label="Nombre" class="mb-6">
        <template #append-inner><CandadoCampo v-model="bloq(v).nombre" :que="'el valor ' + (i + 1)" /></template>
      </v-text-field>
      <div class="d-flex flex-column ga-6">
        <v-text-field v-for="(s, j) in v.satelites" :key="j" v-model="v.satelites[j]" :label="'Satélite ' + (j + 1)">
          <template #append-inner><CandadoCampo v-model="bloq(v).sat[j]" :que="'el satélite ' + (j + 1) + ' del valor ' + (i + 1)" /></template>
        </v-text-field>
      </div>
    </v-card>
  </section>
</template>
