<script setup>
import { cuenta, salir } from '../../cuenta'
import SelectorFoto from '../atomos/SelectorFoto.vue'
import { E } from '../../estado'
// Perfil: los mismos ajustes de la bienvenida, juntos y editables.
function volver() { E.usarIA = cuenta.perfil.usarIA; cuenta.vista = 'app' }
</script>
<template>
  <section class="paso-actual perfil">
    <h1>Mi perfil</h1>
    <p class="text-medium-emphasis">{{ cuenta.email }}</p>
    <v-card class="pa-4 mt-4"><SelectorFoto /></v-card>
    <v-card class="pa-4 mt-4">
      <v-text-field v-model="cuenta.perfil.nombre" label="Tu nombre" autocomplete="given-name" />
      <v-switch v-model="cuenta.perfil.usarIA" color="primary" inset hide-details class="mt-4" label="Usar inteligencia artificial" />
      <p class="text-body-2 text-medium-emphasis mb-4">{{ cuenta.perfil.usarIA ? 'Te propongo ideas con IA cuando esté conectada.' : 'Uso mis propias reglas, sin IA.' }}</p>
      <p class="font-weight-bold mb-2">Aspecto</p>
      <v-btn-toggle v-model="cuenta.perfil.tema" mandatory color="primary" variant="outlined" divided rounded="lg" class="tema">
        <v-btn value="sistema" width="104" prepend-icon="lucide:monitor">Auto</v-btn>
        <v-btn value="claro" width="104" prepend-icon="lucide:sun">Claro</v-btn>
        <v-btn value="oscuro" width="104" prepend-icon="lucide:moon">Oscuro</v-btn>
      </v-btn-toggle>
    </v-card>
    <div class="d-flex flex-wrap align-center ga-2 mt-6">
      <v-btn width="176" variant="flat" color="primary" prepend-icon="lucide:arrow-left" @click="volver">Volver a mi marca</v-btn>
      <v-btn width="176" variant="text" color="secondary" class="ml-auto" prepend-icon="lucide:log-out" @click="salir">Cerrar sesión</v-btn>
    </div>
  </section>
</template>

