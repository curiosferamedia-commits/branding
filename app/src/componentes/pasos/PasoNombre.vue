<script setup>
import { formatoNombre, generar } from '../../logica/marca'
import { E, errores, nombreMano } from '../../estado'
import TarjetaOpcion from '../atomos/TarjetaOpcion.vue'
function elemento(v) { E.elemento = v; if (!E.locks[3]) generar([3]) }
function elegir(base) { E.nombre = base; nombreMano.value = ''; errores.nombre = false }
</script>
<template>
  <section class="paso-actual">
    <h1>3. Nombre</h1>
    <p>Elige uno.</p>
    <v-checkbox :model-value="E.elemento" label="Destacar un elemento químico entre corchetes, como [Br]andisfera (opcional)" @update:model-value="elemento" />
    <v-item-group :model-value="E.nombre" class="lista" role="radiogroup" aria-label="Nombres propuestos" @update:model-value="elegir">
      <TarjetaOpcion v-for="n in E.nombres" :key="n.base" :valor="n.base">
        <strong class="titulo" v-html="formatoNombre(n.base, E.elemento).html" /> <span class="motivo">· {{ n.motivo }}</span>
      </TarjetaOpcion>
    </v-item-group>
    <v-text-field v-model="nombreMano" label="O escribe el tuyo" class="mt-4" />
    <v-alert v-if="errores.nombre" type="error" variant="tonal" density="compact" class="mt-3" role="alert">Elige un nombre o escribe el tuyo para seguir.</v-alert>
  </section>
</template>
<style scoped>
.lista { display: grid; gap: 8px; margin-top: 8px; }
.titulo { font-size: 18px; }
.motivo { color: rgb(var(--v-theme-on-surface-variant)); font-size: 15px; line-height: 24px; }
</style>
