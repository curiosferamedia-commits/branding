<script setup>
import { computed } from 'vue'
import LogoMarca from './atomos/LogoMarca.vue'
import AvatarCuenta from './atomos/AvatarCuenta.vue'
import { E, ia } from '../estado'
import { cuenta, salir } from '../cuenta'
const estadoIA = computed(() => !E.iaElegida ? '' : !E.usarIA ? 'Sin IA' : ia.disponible ? 'Con IA' : 'IA sin conexión')
</script>
<template>
  <v-app-bar flat border="b" color="background" height="56" class="cabecera">
    <v-container class="contenedor fila d-flex align-center ga-2 py-0">
      <LogoMarca />
      <v-spacer />
      <span v-if="cuenta.vista === 'app'" class="text-body-2 text-medium-emphasis text-no-wrap mr-2">{{ estadoIA }}</span>
      <v-menu v-if="cuenta.email" location="bottom end">
        <template #activator="{ props }">
          <v-btn v-bind="props" icon variant="text" size="40" class="cuenta-btn" aria-label="Tu cuenta"><AvatarCuenta :tamano="36" /></v-btn>
        </template>
        <v-list density="comfortable" min-width="208" rounded="lg">
          <v-list-item :title="cuenta.perfil.nombre || 'Tu cuenta'" :subtitle="cuenta.email" />
          <v-divider />
          <v-list-item prepend-icon="lucide:user-round" title="Mi perfil" @click="cuenta.vista = 'perfil'" />
          <v-list-item prepend-icon="lucide:log-out" title="Cerrar sesión" @click="salir" />
        </v-list>
      </v-menu>
    </v-container>
  </v-app-bar>
</template>
