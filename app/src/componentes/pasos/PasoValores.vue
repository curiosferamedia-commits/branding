<script setup>
import { E } from '../../estado'
</script>
<template>
  <section class="paso-actual">
    <h1>4. Valores</h1>
    <p>Cinco valores con tres satélites cada uno. Todo se puede editar.</p>
    <v-card v-for="(v, i) in E.valores" :key="i" class="pa-4 mb-3">
      <h2 class="mt-0">Valor {{ i + 1 }}</h2>
      <v-text-field v-model="v.nombre" label="Nombre" class="mb-3" />
      <v-row dense>
        <v-col v-for="(s, j) in v.satelites" :key="j" cols="12" sm="4">
          <v-text-field v-model="v.satelites[j]" :label="'Satélite ' + (j + 1)" density="comfortable" />
        </v-col>
      </v-row>
    </v-card>
  </section>
</template>
