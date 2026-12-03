<script setup>
// Logotipo: tres versiones a la vez (horizontal, vertical e icono). No se elige entre ellas:
// el usuario las valida con «Validar» o pide cambios en el chat, que las regenera con la IA de imágenes (ComfyUI).
// Con IA, al entrar se generan solas; mientras tanto (o si el generador no responde) se ven las versiones SVG propias.
import { ref, onMounted } from 'vue'
import { logoSVG, peticionLogo } from '../../logica/marca'
import { generarLogos, LOGO_IA } from '../../logica/ia'
import { E } from '../../estado'
const VERSIONES = [{ v: 'horizontal', t: 'Horizontal' }, { v: 'vertical', t: 'Vertical' }, { v: 'icono', t: 'Icono' }]
const generando = ref(false)
onMounted(async () => {
  if (!E.usarIA || !LOGO_IA.url || E.logoIA || E.locks[8]) return
  generando.value = true
  try { E.logoIA = await generarLogos(peticionLogo()) } catch { /* se quedan los SVG propios */ }
  generando.value = false
})
</script>
<template>
  <section class="paso-actual">
    <h1>7. Logotipo</h1>
    <p>Tu logotipo en sus tres versiones. Si te gusta, valídalo; si no, pide el cambio en el chat.</p>
    <p v-if="generando" class="d-flex align-center ga-2 text-body-2 text-medium-emphasis mt-2" role="status">
      <v-progress-circular indeterminate size="20" width="2" color="primary" /> Dibujando tu logotipo con IA…
    </p>
    <div class="d-flex flex-column ga-4 mt-4">
      <v-card v-for="x in VERSIONES" :key="x.v" :class="['logo-' + x.v, 'pa-4']" variant="outlined">
        <v-card-subtitle class="pa-0 mb-2">{{ x.t }}</v-card-subtitle>
        <v-img v-if="E.logoIA" :src="E.logoIA[x.v]" :alt="`Logotipo ${x.t.toLowerCase()}`" height="120" contain />
        <div v-else class="lienzo" v-html="logoSVG(x.v, 'claro')" />
      </v-card>
    </div>
  </section>
</template>
<style scoped>
.lienzo :deep(svg) { display: block; width: 100%; height: 120px; }
.v-card-subtitle { line-height: 20px; opacity: 1; color: rgb(var(--v-theme-on-surface-variant)); }
</style>
