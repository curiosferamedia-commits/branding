<script setup>
import { ref, computed } from 'vue'
import { cuenta, entrar, crearCuenta, entrarConGoogle, correoValido } from '../../cuenta'
import LogoMarca from '../atomos/LogoMarca.vue'
import LogoGoogle from '../atomos/LogoGoogle.vue'
// Dos pantallas concretas: «Entrar» y «Crear cuenta». Correo y contraseña, o Google.
const crear = computed(() => cuenta.vista === 'registro')
const email = ref(''), clave = ref(''), ver = ref(false), error = ref(''), enviando = ref(false), formulario = ref(null)
const reglasCorreo = [v => !!v || 'Escribe tu correo.', v => correoValido(v) || 'Ese correo no parece válido.']
const reglasClave = computed(() => [v => !!v || 'Escribe tu contraseña.', ...(crear.value ? [v => v.length >= 8 || 'Mínimo 8 caracteres.'] : [])])
async function enviar() {
  const { valid } = await formulario.value.validate(); if (!valid) return
  enviando.value = true; error.value = await (crear.value ? crearCuenta(email.value, clave.value) : entrar(email.value, clave.value)); enviando.value = false
}
function cambiar() { cuenta.vista = crear.value ? 'acceso' : 'registro'; error.value = ''; formulario.value?.resetValidation() }
</script>
<template>
  <section class="paso-actual acceso">
    <div class="d-flex justify-center mt-8 mb-6"><LogoMarca variante="vertical" :tamano="64" /></div>
    <h1 class="text-center">{{ crear ? 'Crea tu cuenta' : 'Entra en tu cuenta' }}</h1>
    <p class="text-center text-medium-emphasis">{{ crear ? 'Tus marcas quedarán guardadas en tu cuenta.' : 'Sigue con tus marcas donde las dejaste.' }}</p>
    <v-card class="pa-4 mt-6">
      <v-btn block variant="outlined" class="google" @click="entrarConGoogle"><LogoGoogle class="mr-3" />Continuar con Google</v-btn>
      <div class="d-flex align-center ga-3 my-4"><v-divider /><span class="text-body-2 text-medium-emphasis text-no-wrap flex-shrink-0">o con tu correo</span><v-divider /></div>
      <v-form ref="formulario" class="d-flex flex-column ga-4" @submit.prevent="enviar">
        <v-text-field v-model="email" label="Correo" type="email" autocomplete="email" prepend-inner-icon="lucide:mail" :rules="reglasCorreo" />
        <v-text-field v-model="clave" label="Contraseña" :type="ver ? 'text' : 'password'" :autocomplete="crear ? 'new-password' : 'current-password'"
          :rules="reglasClave" :hint="crear ? 'Mínimo 8 caracteres' : ''" persistent-hint
          :append-inner-icon="ver ? 'lucide:eye-off' : 'lucide:eye'" @click:append-inner="ver = !ver" />
        <v-alert v-if="error" type="error" variant="tonal" density="compact" role="alert">{{ error }}</v-alert>
        <v-btn type="submit" block variant="flat" color="primary" :loading="enviando" class="enviar-acceso">{{ crear ? 'Crear cuenta' : 'Entrar' }}</v-btn>
      </v-form>
    </v-card>
    <v-btn block variant="text" class="cambiar mt-6" @click="cambiar">{{ crear ? '¿Ya tienes cuenta?' : '¿Aún no tienes cuenta?' }}&nbsp;<span class="text-secondary font-weight-bold">{{ crear ? 'Entra' : 'Crea una' }}</span></v-btn>
    <p class="text-center text-body-2 text-medium-emphasis mt-4">Prototipo: la cuenta aún no se guarda (llega con la base de datos).</p>
  </section>
</template>
<style scoped>

.google { border-color: rgba(var(--v-border-color), .45) !important; color: rgb(var(--v-theme-on-surface)) !important; }
</style>
