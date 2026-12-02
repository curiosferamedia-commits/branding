<script setup>
defineProps({ quien: { type: String, required: true }, texto: { type: String, required: true } })
</script>
<template>
  <v-sheet class="burbuja" :class="quien" :color="quien === 'bot' ? 'surface-variant' : 'tinte-primario'">
    <b>{{ quien === 'bot' ? '[Br]andisfera' : 'Tú' }}</b>
    <span>{{ texto }}</span>
  </v-sheet>
</template>
<style scoped>
/* Forma de bocadillo (esquina de la cola): Vuetify no trae burbuja de chat, solo se ajusta el radio de v-sheet */
.burbuja { max-width: 85%; padding: 10px 14px; border-radius: 18px 18px 18px 4px; animation: sube .25s ease-out both; }
.burbuja.bot { align-self: flex-start; }
.burbuja.yo { align-self: flex-end; border-radius: 18px 18px 4px 18px; }
b { display: block; font: 800 13px/16px 'Nunito', sans-serif; color: rgb(var(--v-theme-on-surface-variant)); margin-bottom: 2px; }
@keyframes sube { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .burbuja { animation: none; } }
</style>
