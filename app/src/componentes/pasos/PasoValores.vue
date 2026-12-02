<script setup>
import { E } from '../../estado'
</script>
<template>
  <section class="paso-actual">
    <h1>4. Valores</h1>
    <p>Cinco valores con tres satélites cada uno. Todo se puede editar.</p>
    <v-card v-for="(v, i) in E.valores" :key="i" class="pa-4 mb-4">
      <h2 class="mt-0">Valor {{ i + 1 }}</h2>
      <v-text-field v-model="v.nombre" label="Nombre" class="mb-6" />
      <div class="d-flex flex-column ga-6">
        <v-text-field v-for="(s, j) in v.satelites" :key="j" v-model="v.satelites[j]" :label="'Satélite ' + (j + 1)" />
      </div>
    </v-card>
  </section>
</template>
