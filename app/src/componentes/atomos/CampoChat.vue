<script setup>
import { ref, watch } from 'vue'
// Campo del chat al estilo de las apps de chat: v-textarea que crece solo, con + (imágenes) y enviar redondo.
const props = defineProps({ secundario: Boolean, placeholder: { type: String, default: 'Cuéntame tu idea…' } })
const emit = defineEmits(['enviar', 'archivos', 'foco', 'escribiendo', 'sin-escribir'])
const texto = ref(''), area = ref(null), selector = ref(null)
watch(texto, v => { if (v) emit('escribiendo') })
function enviar() { const t = texto.value.trim(); if (!t) return; emit('enviar', t); texto.value = '' }
function tecla(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviar() } }
defineExpose({ enfocar: () => area.value?.focus() })
</script>
<template>
  <v-form class="campo-chat" @submit.prevent="enviar">
    <v-textarea id="idea" ref="area" v-model="texto" :placeholder="props.placeholder" aria-label="Tu respuesta"
      rows="1" auto-grow max-rows="5" @focus="emit('foco')" @blur="emit('sin-escribir', !texto.trim())" rounded="xl" variant="outlined" bg-color="surface" hide-details @keydown="tecla">
      <template #prepend-inner>
        <v-btn icon="lucide:plus" variant="tonal" color="on-surface" size="48" aria-label="Añadir imágenes de referencia (opcional)" title="Añadir imágenes de referencia (opcional)" @click="selector?.click()" />
        <!-- Vuetify no tiene botón de solo-icono para elegir archivos: se usa el selector del sistema, oculto, detrás de un v-btn -->
        <input ref="selector" class="sr" type="file" accept="image/*" multiple tabindex="-1" aria-hidden="true" @change="emit('archivos', [...$event.target.files].map(f => f.name))">
      </template>
      <template #append-inner>
        <v-btn class="enviar" @click="enviar" icon="lucide:arrow-up" size="48" :disabled="!texto.trim()"
          :variant="!texto.trim() ? 'tonal' : secundario ? 'outlined' : 'flat'" :color="!texto.trim() ? undefined : secundario ? 'secondary' : 'primary'" aria-label="Enviar" title="Enviar" />
      </template>
    </v-textarea>
  </v-form>
</template>
<style scoped>
.campo-chat :deep(.v-field) { padding-inline: 6px; box-shadow: 0 2px 10px rgb(0 0 0 / .06); border-radius: 28px; }
.campo-chat :deep(.v-field__prepend-inner), .campo-chat :deep(.v-field__append-inner) { align-items: flex-end; padding: 6px 0; }
.campo-chat :deep(textarea) { padding: 18px 8px 18px; line-height: 24px; min-height: 60px; mask-image: none; -webkit-mask-image: none; }
.campo-chat :deep(.v-field__outline) { --v-field-border-opacity: .2; }
.enviar.v-btn--variant-outlined { color: rgb(var(--v-theme-on-surface)) !important; }
</style>
