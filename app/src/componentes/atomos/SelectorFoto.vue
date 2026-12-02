<script setup>
import { ref } from 'vue'
import { cuenta } from '../../cuenta'
import AvatarCuenta from './AvatarCuenta.vue'
// Foto de perfil: se recorta en cuadrado y se reduce a 192 px antes de guardarla (cabe en el navegador).
const selector = ref(null), error = ref('')
function elegir(e) {
  const f = e.target.files?.[0]; e.target.value = ''; if (!f) return
  if (!f.type.startsWith('image/')) { error.value = 'Elige una imagen (JPG, PNG o WebP).'; return }
  error.value = ''; const img = new Image()
  img.onload = () => {
    const l = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 192
    c.getContext('2d').drawImage(img, (img.width - l) / 2, (img.height - l) / 2, l, l, 0, 0, 192, 192)
    cuenta.perfil.foto = c.toDataURL('image/jpeg', .85); URL.revokeObjectURL(img.src)
  }
  img.src = URL.createObjectURL(f)
}
</script>
<template>
  <div class="d-flex align-center ga-4">
    <AvatarCuenta :tamano="96" />
    <div class="d-flex flex-column ga-2">
      <v-btn prepend-icon="lucide:upload" width="168" @click="selector?.click()">{{ cuenta.perfil.foto ? 'Cambiar foto' : 'Subir foto' }}</v-btn>
      <v-btn v-if="cuenta.perfil.foto" variant="text" width="168" @click="cuenta.perfil.foto = ''">Quitar foto</v-btn>
      <!-- Vuetify no trae un botón de solo elegir imagen: selector del sistema oculto detrás del v-btn -->
      <input ref="selector" class="sr" type="file" accept="image/*" tabindex="-1" aria-hidden="true" @change="elegir">
    </div>
  </div>
  <v-alert v-if="error" type="error" variant="tonal" density="compact" class="mt-3">{{ error }}</v-alert>
</template>
