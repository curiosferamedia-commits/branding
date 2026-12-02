<script setup>
import { computed } from 'vue'
import { cuenta } from '../../cuenta'
defineProps({ tamano: { type: Number, default: 40 } })
const iniciales = computed(() => (cuenta.perfil.nombre || cuenta.email || '?').trim().split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase())
</script>
<template>
  <v-avatar :size="tamano" color="tinte-primario" class="avatar-cuenta">
    <v-img v-if="cuenta.perfil.foto" :src="cuenta.perfil.foto" alt="" cover />
    <span v-else class="font-weight-bold" :style="{ fontSize: Math.round(tamano * .4) + 'px' }">{{ iniciales }}</span>
  </v-avatar>
</template>
