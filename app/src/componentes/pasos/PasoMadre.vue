<script setup>
import { MADRES } from '../../logica/marca'
import { E, cambiarMadre } from '../../estado'
</script>
<template>
  <section class="paso-actual">
    <h1>2. Marca madre</h1>
    <p>La marca nueva puede heredar las reglas de un sistema de Quantiverso.</p>
    <v-radio-group :model-value="E.madre" label="¿De dónde hereda?" @update:model-value="cambiarMadre">
      <v-radio value="artehelio" label="Art[He]lio · sistema solar de apps para profesionales" />
      <v-radio value="libre" label="Libre · sin herencia" />
    </v-radio-group>
    <v-card class="pa-4 mt-4">
      <v-card-title class="pa-0 titulo-reglas">Reglas que hereda</v-card-title>
      <v-list density="compact" class="pa-0 lista-texto" bg-color="transparent">
        <v-list-item v-for="r in MADRES[E.madre].reglas" :key="r" class="px-0" prepend-icon="lucide:check" :title="r" />
      </v-list>
    </v-card>
  </section>
</template>
<style scoped>.titulo-reglas { font-size: 16px; line-height: 24px !important; font-weight: 700; }</style>
