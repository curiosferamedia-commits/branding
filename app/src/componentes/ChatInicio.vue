<script setup>
import { ref, nextTick, onMounted, watch } from 'vue'
import BurbujaChat from './atomos/BurbujaChat.vue'
import CampoChat from './atomos/CampoChat.vue'
import { E, ia, errores, ir, validar } from '../estado'
// Paso 1: la app arranca como un chatbot. Lo primero es preguntar si usar IA.
const mensajes = ref([]), campo = ref(null), mostrarIA = ref(false), mostrarCampo = ref(false), refsInfo = ref('')
const bot = t => mensajes.value.push({ quien: 'bot', texto: t })
const yo = t => mensajes.value.push({ quien: 'yo', texto: t })
function iniciar() {
  mensajes.value = []; E.chatListo = false; mostrarCampo.value = false; mostrarIA.value = true
  bot('¡Hola! Te ayudo a crear la marca de tu app, paso a paso.')
  bot('Antes de nada: ¿quieres que use inteligencia artificial para proponerte ideas?')
}
onMounted(iniciar)
watch(() => E.iaElegida, v => { if (!v) iniciar() })
function elegirIA(si) {
  E.usarIA = si; E.iaElegida = true; yo(si ? 'Sí, con IA (recomendado)' : 'No, sin IA'); mostrarIA.value = false
  E.elemento = !si // sin IA: reglas propias, el elemento químico entre corchetes va activado
  if (!si) bot('Perfecto. Sin IA uso mis propias reglas: tu nombre destacará un elemento químico entre corchetes, como [Br]andisfera. Podrás quitarlo en el paso del nombre.')
  if (si && !ia.disponible) bot('Ahora mismo la IA no está conectada, así que usaré mis reglas. Me acuerdo de tu elección por si se conecta.')
  bot('Cuéntame de qué va tu aplicación, en una o dos frases.')
  mostrarCampo.value = true; nextTick(() => campo.value?.enfocar())
}
function recibir(txt) {
  yo(txt)
  if (txt.split(/\s+/).length < 4) { bot('Necesito un poco más: al menos cuatro palabras sobre qué hace la app y para quién.'); return }
  E.idea = txt; E.chatListo = true; errores.idea = false
  bot('¡Entendido! Pulsa «Crear mi marca» y te guío en 9 pasos hasta tenerla lista para programar. Si quieres cambiar la idea, escríbela otra vez.')
}
function archivos(lista) { E.refs = lista; refsInfo.value = lista.length ? `${lista.length} imagen(es) añadida(s). Sin IA no se analizan; con IA conectada se envían al modelo.` : '' }
watch(() => mensajes.value.length, () => nextTick(() => document.querySelector('.chat > :last-child')?.scrollIntoView({ block: 'nearest' })))
</script>
<template>
  <section class="paso-actual">
    <h1 class="sr">1. Tu idea</h1>
    <div class="chat" role="log" aria-live="polite" aria-label="Conversación con [Br]andisfera">
      <BurbujaChat v-for="(m, i) in mensajes" :key="i" :quien="m.quien" :texto="m.texto" />
    </div>
    <v-row v-if="mostrarIA" dense class="respuestas mt-0 mb-2">
      <v-col cols="12" sm="6"><v-btn block variant="flat" color="primary" @click="elegirIA(true)">Sí, con IA (recomendado)</v-btn></v-col>
      <v-col cols="12" sm="6"><v-btn block @click="elegirIA(false)">No, sin IA</v-btn></v-col>
    </v-row>
    <v-alert v-if="errores.idea" type="error" variant="tonal" density="compact" class="mb-3" role="alert">Contesta en el chat para poder seguir.</v-alert>
    <div v-if="E.chatListo" class="arrancar d-flex justify-center mt-2 mb-4">
      <v-btn variant="flat" color="primary" size="large" width="232" height="52" prepend-icon="lucide:sparkles" @click="validar() && ir(2)">Crear mi marca</v-btn>
    </div>
    <div v-if="mostrarCampo" class="pie-chat">
      <p v-if="refsInfo" class="refs" aria-live="polite">{{ refsInfo }}</p>
      <CampoChat ref="campo" :secundario="E.chatListo" @enviar="recibir" @archivos="archivos" />
    </div>
  </section>
</template>
<style scoped>
.chat { display: flex; flex-direction: column; gap: 10px; margin: 16px 0; }
.arrancar .v-btn { font-size: 18px; }
.pie-chat { position: sticky; bottom: 0; background: rgb(var(--v-theme-background)); padding: 8px 0 calc(12px + env(safe-area-inset-bottom, 0px)); z-index: 4; }
.refs { margin: 0 0 8px 8px; font-size: 14px; line-height: 20px; color: rgb(var(--v-theme-on-surface-variant)); }
</style>
