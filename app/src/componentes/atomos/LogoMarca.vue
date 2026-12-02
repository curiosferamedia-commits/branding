<script setup>
// Logotipo validado en la fase 3: hexágono + aguja de brújula. «variante»: simbolo | horizontal | vertical.
defineProps({ variante: { type: String, default: 'horizontal' }, tamano: { type: Number, default: 32 } })
</script>
<template>
  <span class="logo" :class="variante" role="img" aria-label="[Br]andisfera">
    <svg :width="tamano" :height="tamano" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 9.5 85.1 29.75v40.5L50 90.5 14.9 70.25v-40.5Z" fill="none" stroke="rgb(var(--v-theme-primary))" stroke-width="7" stroke-linejoin="round" />
      <g class="aguja">
        <path d="M70 27.65 44.04 44.66 50 50Z" fill="rgb(var(--v-theme-primary))" />
        <path d="M70 27.65 55.96 55.34 50 50Z" fill="rgb(var(--v-theme-primary-darken-1))" />
        <path d="M30 72.35 44.04 44.66 50 50Z" fill="rgb(var(--v-theme-secondary))" />
        <path d="M30 72.35 55.96 55.34 50 50Z" fill="rgb(var(--v-theme-secondary-darken-1))" />
      </g>
    </svg>
    <span v-if="variante !== 'simbolo'" class="nombre" aria-hidden="true"><b>[Br]</b>andisfera</span>
  </span>
</template>
<style scoped>
.logo { display: inline-flex; align-items: center; gap: 8px; }
.logo.vertical { flex-direction: column; gap: 12px; }
.nombre { font: 900 20px/1 'Nunito', ui-rounded, sans-serif; letter-spacing: -.02em; color: rgb(var(--v-theme-on-background)); }
.vertical .nombre { font-size: 24px; }
.nombre b { color: rgb(var(--v-theme-secondary)); }
.aguja { transform-origin: 50px 50px; }
</style>
