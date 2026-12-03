<script setup>
import { computed } from 'vue'
import { E, ir, seguir, otraPropuesta, abrirChatDesde, SECCIONES } from '../estado'
import CampoChat from './atomos/CampoChat.vue'
import CandadoCampo from './atomos/CandadoCampo.vue'
const regenerable = computed(() => [3, 4, 5, 6, 7, 8].includes(E.paso))
const bloqueado = computed({ get: () => !!E.locks[E.paso], set: v => { E.locks[E.paso] = v } })
</script>
<template>
  <v-footer app tag="nav" aria-label="Pasos" border="t" color="background" class="nav px-0 py-3">
    <v-container class="contenedor py-0">
      <!-- Con IA: el chat está en todas las secciones; al tocarlo se abre el chat con el contexto de esta sección -->
      <CampoChat v-if="E.usarIA" class="mb-3 chat-seccion" :placeholder="'Pide un cambio en ' + SECCIONES[E.paso] + '…'" @foco="abrirChatDesde" />
      <div class="fila d-flex align-center ga-2">
        <v-btn class="atras" icon="lucide:arrow-left" size="44" aria-label="Atrás" title="Atrás" @click="ir(Math.max(1, E.paso - 1))" />
        <v-btn v-if="regenerable" class="otra" icon="lucide:refresh-cw" size="44" aria-label="Otra propuesta" title="Otra propuesta" @click="otraPropuesta" />
        <CandadoCampo v-if="regenerable" v-model="bloqueado" que="este paso" :tamano="44" contorno class="candado-paso" />
        <v-btn v-if="E.paso < 10" variant="flat" color="primary" class="seguir ml-auto" width="152" append-icon="lucide:arrow-right" @click="seguir">{{ E.paso === 9 ? 'Exportar' : E.paso === 8 ? 'Validar' : 'Seguir' }}</v-btn>
      </div>
    </v-container>
  </v-footer>
</template>
<style scoped>
.nav { padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px)) !important; }
</style>
