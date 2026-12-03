<script setup>
import { ref, computed, watch } from 'vue'
import { hexHsl, hslHex, contraste, FONDO_CLARO, FONDO_OSCURO } from '../../logica/marca'
// Selector de color con v-color-picker de Vuetify (tema de la marca), tonos sugeridos y contraste AA en vivo.
const props = defineProps({ modelValue: Boolean, color: { type: String, default: '#C34E00' }, nombre: { type: String, default: 'Color' } })
const emit = defineEmits(['update:modelValue', 'elegir'])
const actual = ref('#C34E00')
watch(() => props.modelValue, v => { if (v) actual.value = props.color.toUpperCase() }, { immediate: true })
const tonos = computed(() => { const [h, s] = hexHsl(/^#[0-9A-F]{6}$/i.test(actual.value) ? actual.value : props.color); return [28, 36, 44, 52, 60, 68].map(l => [hslHex(h, s, l)]) })
const cc = computed(() => contraste(actual.value, FONDO_CLARO)), co = computed(() => contraste(actual.value, FONDO_OSCURO))
const cerrar = () => emit('update:modelValue', false)
function usar() { emit('elegir', actual.value.toUpperCase().slice(0, 7)); cerrar() }
</script>
<template>
  <v-bottom-sheet :model-value="modelValue" max-width="520" @update:model-value="emit('update:modelValue', $event)">
    <v-card class="pa-4" rounded="t-xl">
      <h2 class="mt-0 mb-4">{{ nombre }}</h2>
      <v-color-picker v-model="actual" mode="hex" :modes="['hex', 'rgb', 'hsl']" show-swatches :swatches="tonos" swatches-max-height="56"
        elevation="0" width="100%" canvas-height="160" dot-size="24" class="picker" />
      <div class="d-flex flex-wrap ga-2 mt-4">
        <v-chip v-for="[t, v] in [['Sobre claro', cc], ['Sobre oscuro', co]]" :key="t" label variant="tonal" :color="v >= 4.5 ? 'success' : 'warning'"
          :prepend-icon="v >= 4.5 ? 'lucide:check' : 'lucide:triangle-alert'" class="font-weight-bold">{{ t }} {{ v.toFixed(1) }}:1</v-chip>
      </div>
      <div class="d-flex justify-end ga-2 mt-6">
        <v-btn width="128" @click="cerrar">Cancelar</v-btn>
        <v-btn variant="flat" color="primary" width="192" @click="usar">Usar este color</v-btn>
      </div>
    </v-card>
  </v-bottom-sheet>
</template>
<style scoped>
.picker { background: transparent; }
</style>
