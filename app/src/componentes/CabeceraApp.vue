<script setup>
import { computed } from 'vue'
import LogoMarca from './atomos/LogoMarca.vue'
import { E, ia } from '../estado'
const estadoIA = computed(() => !E.iaElegida ? '' : !E.usarIA ? 'Sin IA · elegido por ti' : ia.disponible ? 'Con IA' : 'Sin IA · reglas propias')
</script>
<template>
  <v-app-bar flat border="b" color="background" height="56" class="cabecera">
    <v-container class="contenedor fila d-flex align-center ga-2 py-0">
      <LogoMarca />
      <v-spacer />
      <span class="text-body-2 text-medium-emphasis">{{ estadoIA }}</span>
    </v-container>
  </v-app-bar>
</template>
