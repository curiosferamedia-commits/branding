<script setup>
defineProps({ color: { type: String, required: true }, tamano: { type: Number, default: 44 } })
</script>
<template><v-avatar :color="color" :size="tamano" border class="muestra" aria-hidden="true" /></template>
