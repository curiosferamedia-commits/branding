<script setup>
// Opción seleccionable: v-item + v-card dentro de un v-item-group del padre (se comporta como radio accesible).
defineProps({ valor: { required: true } })
</script>
<template>
  <v-item v-slot="{ isSelected, toggle }" :value="valor">
    <v-card class="opcion d-flex align-center ga-3 px-4 py-3" :class="{ activa: isSelected }" rounded="lg"
      role="radio" :aria-checked="isSelected" tabindex="0" @click="!isSelected && toggle()" @keydown.enter.space.prevent="!isSelected && toggle()">
      <v-icon :icon="isSelected ? '$radioOn' : '$radioOff'" :color="isSelected ? 'primary' : undefined" size="24" aria-hidden="true" />
      <div class="cuerpo flex-grow-1"><slot /></div>
    </v-card>
  </v-item>
</template>
<style scoped>
.opcion { min-height: 56px; cursor: pointer; }
.opcion.activa { border-color: rgb(var(--v-theme-primary)) !important; box-shadow: 0 0 0 1px rgb(var(--v-theme-primary)); }
.opcion:focus-visible { outline: 3px solid rgb(var(--v-theme-on-background)); outline-offset: 2px; }
</style>
