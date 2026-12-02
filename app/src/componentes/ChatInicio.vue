<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'
import BurbujaChat from './atomos/BurbujaChat.vue'
import CampoChat from './atomos/CampoChat.vue'
import { E, ia, errores, ir, validar } from '../estado'
import { cuenta } from '../cuenta'
// Paso 1: la app arranca como un chatbot. La IA ya se eligió en el perfil (bienvenida), así que va directo a la idea.
const mensajes = ref([]), campo = ref(null), mostrarCampo = ref(false), refsInfo = ref('')
const bot = t => mensajes.value.push({ quien: 'bot', texto: t })
const yo = t => mensajes.value.push({ quien: 'yo', texto: t })
function iniciar() {
  mensajes.value = []; E.chatListo = false
  E.usarIA = cuenta.perfil.usarIA; E.iaElegida = true
  E.elemento = !E.usarIA // sin IA: reglas propias, el elemento químico entre corchetes va activado
  const nombre = cuenta.perfil.nombre.trim().split(/\s+/)[0]
  bot(`¡Hola${nombre ? ', ' + nombre : ''}! Te ayudo a crear la marca de tu app, paso a paso.`)
  if (!E.usarIA) bot('Trabajo sin IA, con mis propias reglas: tu nombre destacará un elemento químico entre corchetes, como [Br]andisfera. Lo cambias en tu perfil.')
  else if (!ia.disponible) bot('Ahora mismo la IA no está conectada, así que usaré mis reglas. Me acuerdo de tu elección por si se conecta.')
  bot('Cuéntame de qué va tu aplicación, en una o dos frases.')
  if (E.idea) recibir(E.idea) // al volver del perfil se conserva la idea
  mostrarCampo.value = true; nextTick(() => campo.value?.enfocar())
}
onMounted(iniciar)
watch(() => E.iaElegida, v => { if (!v) iniciar() })
function recibir(txt) {
  yo(txt)
  if (txt.split(/\s+/).length < 4) { bot('Necesito un poco más: al menos cuatro palabras sobre qué hace la app y para quién.'); return }
  E.idea = txt; E.chatListo = true; errores.idea = false
  bot('¡Entendido! Pulsa «Crear mi marca» y te guío en 9 pasos hasta tenerla lista para programar. Si quieres cambiar la idea, escríbela otra vez.')
}
function archivos(lista) { E.refs = lista; refsInfo.value = lista.length ? `${lista.length} imagen(es) añadida(s). Sin IA no se analizan; con IA conectada se envían al modelo.` : '' }
// Con el campo fijo abajo, se baja hasta el final para que el último mensaje (y «Crear mi marca») quede visible encima del campo.
// Con el campo fijo abajo, el chat se mantiene pegado al final: el último mensaje y «Crear mi marca» quedan siempre encima del campo.
// Se vuelve a bajar cada vez que cambia el alto de la página (mensaje nuevo, botón, alto del campo), igual que en las apps de chat.
const suave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
const bajar = (behavior = suave()) => window.scrollTo({ top: document.documentElement.scrollHeight, behavior })
let observador = null
onMounted(() => { observador = new ResizeObserver(() => bajar()); observador.observe(document.querySelector('.v-main')); observador.observe(document.querySelector('.chat')) })
onBeforeUnmount(() => observador?.disconnect())
</script>
<template>
  <section class="paso-actual">
    <h1 class="sr">1. Tu idea</h1>
    <div class="chat" role="log" aria-live="polite" aria-label="Conversación con [Br]andisfera">
      <BurbujaChat v-for="(m, i) in mensajes" :key="i" :quien="m.quien" :texto="m.texto" />
    </div>
    <v-alert v-if="errores.idea" type="error" variant="tonal" density="compact" class="mb-3" role="alert">Contesta en el chat para poder seguir.</v-alert>
    <div v-if="E.chatListo" class="arrancar d-flex justify-center mt-2 mb-4">
      <v-btn variant="flat" color="primary" size="large" width="232" height="52" prepend-icon="lucide:sparkles" @click="validar() && ir(2)">Crear mi marca</v-btn>
    </div>
    <!-- Campo del chat fijo abajo (v-footer app): v-main reserva su alto, así los mensajes nunca quedan tapados -->
    <v-footer v-if="mostrarCampo" app color="background" class="pie-chat px-0 pt-2">
      <v-container class="contenedor py-0">
        <p v-if="refsInfo" class="refs" aria-live="polite">{{ refsInfo }}</p>
        <CampoChat ref="campo" :secundario="E.chatListo" @enviar="recibir" @archivos="archivos" />
      </v-container>
    </v-footer>
  </section>
</template>
<style scoped>
.chat { display: flex; flex-direction: column; gap: 10px; margin: 16px 0; }
.arrancar .v-btn { font-size: 18px; }
.pie-chat { padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px)) !important; }
.refs { margin: 0 0 8px 8px; font-size: 14px; line-height: 20px; color: rgb(var(--v-theme-on-surface-variant)); }
</style>
