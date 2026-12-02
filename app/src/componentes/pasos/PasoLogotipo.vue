<script setup>
import { SIMBOLOS, logoSVG } from '../../logica/marca'
import { E } from '../../estado'
</script>
<template>
  <section class="paso-actual">
    <h1>8. Logotipo</h1>
    <p>Horizontal, vertical e icono, en claro y oscuro.</p>
    <v-checkbox v-model="E.gato" label="Esconder un gato sutil en el símbolo, como en Quantiverso (opcional)" />
    <v-radio-group v-model="E.simbolo" label="Símbolo" inline>
      <v-radio v-for="s in SIMBOLOS" :key="s" :value="s" :label="s" />
    </v-radio-group>
    <v-row dense class="logos mt-3">
      <template v-for="v in ['horizontal', 'vertical', 'icono']" :key="v">
        <v-col v-for="m in ['claro', 'oscuro']" :key="v + m" cols="6">
          <v-card class="caja pa-2" rounded="lg">
            <v-card-subtitle class="pa-0 mb-1 text-caption">{{ v }} · {{ m }}</v-card-subtitle>
            <div v-html="logoSVG(v, m)" />
          </v-card>
        </v-col>
      </template>
    </v-row>
  </section>
</template>
<style scoped>
.caja :deep(svg) { display: block; width: 100%; height: 96px; }
.caja .v-card-subtitle { line-height: 20px; opacity: 1; color: rgb(var(--v-theme-on-surface-variant)); }
</style>
