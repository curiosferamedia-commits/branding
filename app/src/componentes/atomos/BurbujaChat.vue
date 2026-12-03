<script setup>
defineProps({ quien: { type: String, required: true }, texto: { type: String, default: '' }, escribiendo: Boolean })
</script>
<template>
  <v-sheet class="burbuja" :class="quien" :color="quien === 'bot' ? 'surface-variant' : 'tinte-primario'">
    <b>{{ quien === 'bot' ? '[Br]andisfera' : 'Tú' }}</b>
    <span v-if="escribiendo" class="puntos" role="status" aria-label="Escribiendo"><i /><i /><i /></span>
    <span v-else>{{ texto }}</span>
  </v-sheet>
</template>
<style scoped>
/* Forma de bocadillo (esquina de la cola): Vuetify no trae burbuja de chat, solo se ajusta el radio de v-sheet */
.burbuja { max-width: 85%; padding: 10px 14px; border-radius: 18px 18px 18px 4px; animation: sube .25s ease-out both; }
.burbuja.bot { align-self: flex-start; }
.burbuja.yo { align-self: flex-end; border-radius: 18px 18px 4px 18px; }
b { display: block; font: 800 13px/16px 'Nunito', sans-serif; color: rgb(var(--v-theme-on-surface-variant)); margin-bottom: 2px; }
.puntos { display: inline-flex; gap: 4px; height: 24px; align-items: center; }
.puntos i { width: 8px; height: 8px; border-radius: 50%; background: rgb(var(--v-theme-on-surface-variant)); animation: punto 1s infinite ease-in-out; }
.puntos i:nth-child(2) { animation-delay: .15s; } .puntos i:nth-child(3) { animation-delay: .3s; }
@keyframes punto { 0%, 80%, 100% { opacity: .3; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
@keyframes sube { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .burbuja, .puntos i { animation: none; } .puntos i { opacity: .6; } }
</style>
