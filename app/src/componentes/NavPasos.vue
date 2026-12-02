<script setup>
import { computed } from 'vue'
import { E, ir, seguir, otraPropuesta } from '../estado'
const regenerable = computed(() => [3, 4, 5, 6, 7, 8].includes(E.paso))
const bloqueado = computed({ get: () => !!E.locks[E.paso], set: v => { E.locks[E.paso] = v } })
</script>
<template>
  <v-footer app tag="nav" aria-label="Pasos" border="t" color="background" class="nav px-0 py-3">
    <v-container class="contenedor fila d-flex flex-wrap align-center ga-2 py-0">
      <v-btn class="atras" width="120" prepend-icon="lucide:arrow-left" @click="ir(Math.max(1, E.paso - 1))">Atrás</v-btn>
      <v-btn v-if="regenerable" class="otra" width="200" prepend-icon="lucide:refresh-cw" @click="otraPropuesta">Otra propuesta</v-btn>
      <v-checkbox v-if="regenerable" v-model="bloqueado" label="Bloquear este paso" class="flex-grow-0" />
      <v-btn v-if="E.paso < 10" variant="flat" color="primary" class="seguir ml-auto" width="176" append-icon="lucide:arrow-right" @click="seguir">{{ E.paso === 9 ? 'Ir a exportar' : 'Seguir' }}</v-btn>
    </v-container>
  </v-footer>
</template>
<style scoped>
.nav { padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px)) !important; }
.nav .v-btn { min-width: 0; }
</style>
