<script setup>
// Candado dentro de un campo (ranura append-inner): bloquea ese campo para que «Otra propuesta» no lo cambie.
const props = defineProps({ modelValue: Boolean, que: { type: String, required: true }, tamano: { type: [Number, String], default: 32 }, contorno: Boolean })
const emit = defineEmits(['update:modelValue'])
</script>
<template>
  <v-btn :icon="modelValue ? 'lucide:lock' : 'lucide:lock-open'" :variant="contorno ? 'outlined' : 'text'" :size="tamano" :density="contorno ? 'default' : 'comfortable'"
    :color="modelValue ? 'primary' : contorno ? 'secondary' : 'on-surface-variant'"
    :aria-label="(modelValue ? 'Desbloquear ' : 'Bloquear ') + que" :aria-pressed="modelValue" :title="modelValue ? 'Bloqueado: no cambia con «Otra propuesta»' : 'Bloquear este campo'"
    @click.stop="emit('update:modelValue', !modelValue)" />
</template>
