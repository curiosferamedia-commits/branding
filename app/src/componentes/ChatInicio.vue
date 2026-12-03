<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount, computed } from 'vue'
import BurbujaChat from './atomos/BurbujaChat.vue'
import CampoChat from './atomos/CampoChat.vue'
import { E, ia, errores, ir, validar, zonaScroll, chat, SECCIONES, volverASeccion, contextoIA } from '../estado'
import { pedirTexto, generarLogos, leerJSON } from '../logica/ia'
import { peticionLogo, aplicarCambios, FORMATO_CAMBIOS } from '../logica/marca'
import { cuenta } from '../cuenta'
// Paso 1: la app arranca como un chatbot. La IA ya se eligió en el perfil (bienvenida), así que va directo a la idea.
// Desde otra sección (con IA) se vuelve aquí con su contexto; al contestar, o si no escribes, vuelve a esa sección.
const campo = ref(null), refsInfo = ref(''), pensando = ref(false)
// Los mensajes del asistente salen de uno en uno, con «escribiendo…» antes de cada uno, como en un chat de IA.
const escribiendo = ref(false)
const espera = ms => new Promise(r => setTimeout(r, ms))
let cola = Promise.resolve()
const bot = t => (cola = cola.then(async () => {
  escribiendo.value = true; await espera(Math.min(1400, 450 + t.length * 12))
  escribiendo.value = false; chat.mensajes.push({ quien: 'bot', texto: t }); await espera(120)
}))
const yo = t => chat.mensajes.push({ quien: 'yo', texto: t })
const seccion = computed(() => SECCIONES[chat.origen])
let regreso = null
const programarRegreso = ms => { clearTimeout(regreso); regreso = setTimeout(volverASeccion, ms) }
const cancelarRegreso = () => clearTimeout(regreso)
function iniciar() {
  E.usarIA = cuenta.perfil.usarIA; E.iaElegida = true
  if (chat.mensajes.length) return
  E.chatListo = false
  const nombre = cuenta.perfil.nombre.trim().split(/\s+/)[0]
  bot(`¡Hola${nombre ? ', ' + nombre : ''}! Te ayudo a crear la marca de tu app, paso a paso.`)
  if (!E.usarIA) bot('Trabajo sin IA, con mis propias reglas. Lo cambias en tu perfil.')
  else if (!ia.disponible) bot('Ahora mismo la IA no está conectada, así que usaré mis reglas. Me acuerdo de tu elección por si se conecta.')
  bot('Cuéntame de qué va tu aplicación, en una o dos frases.')
}
onMounted(() => { iniciar(); nextTick(() => campo.value?.enfocar()) })
onBeforeUnmount(cancelarRegreso)
const SISTEMA = 'Eres el asistente de [Br]andisfera, que ayuda a crear la marca de una app. Responde siempre en español, breve (máximo 2 frases) y cercano, tuteando.'
async function pedirCambio(txt) {
  const sec = seccion.value, p = chat.origen; yo(txt); pensando.value = true
  try {
    if (p === 8) { E.logoIA = await generarLogos(peticionLogo(txt)); pensando.value = false; await bot('Listo: te enseño las tres versiones nuevas del logotipo.'); return }
    if (!ia.disponible) throw new Error('sin conexión')
    if (FORMATO_CAMBIOS[p]) {
      // La IA devuelve los cambios en JSON y la app los aplica, sin tocar lo bloqueado
      const r = leerJSON(await pedirTexto(`${SISTEMA} Devuelve SOLO un JSON con la forma {"respuesta": "texto para el usuario", "cambios": ${FORMATO_CAMBIOS[p]}}. No cambies nada marcado como bloqueado.`, contextoIA(txt), { json: true }))
      const n = aplicarCambios(p, r?.cambios)
      pensando.value = false
      await bot(r?.respuesta || (n ? `Hecho: he cambiado ${sec}.` : 'No he podido aplicar ese cambio. Prueba a decirlo de otra forma.'))
    } else { const t = await pedirTexto(SISTEMA, contextoIA(txt)); pensando.value = false; await bot(t) }
  } catch {
    pensando.value = false
    if (p === 8) await bot(`Ahora el generador de logotipos no está conectado, así que no puedo aplicar «${txt}». Te devuelvo a Logotipo.`)
    else await bot(`Ahora la IA no está conectada, así que no puedo aplicar «${txt}» en ${sec}. Te devuelvo a ${sec}: puedes cambiarlo a mano o pulsar el botón de nueva propuesta.`)
  } finally { pensando.value = false; programarRegreso(3000) }
}
// Con IA: la IA comenta la idea en una frase y después aparece «Crear mi marca»
async function responderIdea(txt) {
  pensando.value = true
  let t = ''
  try { t = await pedirTexto(SISTEMA, `Idea de la app: ${txt}\nResume en una frase qué entiendes que hace y para quién, y dile que pulse «Crear mi marca» para empezar.`) } catch {}
  pensando.value = false
  await bot(t || '¡Entendido! Pulsa «Crear mi marca» y te guío paso a paso.'); E.chatListo = true
}
function recibir(txt) {
  cancelarRegreso()
  if (chat.origen) return pedirCambio(txt)
  yo(txt)
  if (txt.split(/\s+/).length < 4) { bot('Necesito un poco más: al menos cuatro palabras sobre qué hace la app y para quién.'); return }
  E.idea = txt; errores.idea = false
  if (E.usarIA && ia.disponible) return responderIdea(txt)
  bot('¡Entendido! Pulsa «Crear mi marca» y te guío en 8 pasos hasta tenerla lista para programar. Si quieres cambiar la idea, escríbela otra vez.').then(() => { E.chatListo = true })
}
// Si vienes de una sección y no escribes nada, vuelves a ella.
function sinEscribir(vacio) { if (chat.origen && vacio) programarRegreso(1500) }
function archivos(lista) { E.refs = lista; refsInfo.value = lista.length ? `${lista.length} imagen(es) añadida(s). Sin IA no se analizan; con IA conectada se envían al modelo.` : '' }
// Con el campo fijo abajo, se baja hasta el final para que el último mensaje (y «Crear mi marca») quede visible encima del campo.
// Con el campo fijo abajo, el chat se mantiene pegado al final: el último mensaje y «Crear mi marca» quedan siempre encima del campo.
// Se vuelve a bajar cada vez que cambia el alto de la página (mensaje nuevo, botón, alto del campo), igual que en las apps de chat.
const suave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
const bajar = (behavior = suave()) => { const z = zonaScroll(); z?.scrollTo({ top: z.scrollHeight, behavior }) }
let observador = null
onMounted(() => { observador = new ResizeObserver(() => bajar()); observador.observe(document.querySelector('.v-main__scroller')); observador.observe(document.querySelector('.chat')) })
onBeforeUnmount(() => observador?.disconnect())
</script>
<template>
  <section class="paso-actual chat-pantalla">
    <h1 class="sr">1. Tu idea</h1>
    <div class="chat" role="log" aria-live="polite" aria-label="Conversación con [Br]andisfera">
      <BurbujaChat v-for="(m, i) in chat.mensajes" :key="i" :quien="m.quien" :texto="m.texto" />
      <BurbujaChat v-if="pensando || escribiendo" quien="bot" escribiendo />
    </div>
    <v-alert v-if="errores.idea" type="error" variant="tonal" density="compact" class="mb-3" role="alert">Contesta en el chat para poder seguir.</v-alert>
    <div v-if="chat.origen" class="d-flex justify-center mt-2 mb-4">
      <v-chip color="secondary" variant="tonal" prepend-icon="lucide:message-circle" class="mr-2">Hablando de {{ seccion }}</v-chip>
      <v-btn variant="text" color="secondary" prepend-icon="lucide:arrow-left" class="volver-seccion" @click="volverASeccion">Volver</v-btn>
    </div>
    <div v-else-if="E.chatListo" class="arrancar d-flex justify-center mt-2 mb-4">
      <v-btn variant="flat" color="primary" size="large" width="232" height="52" prepend-icon="lucide:sparkles" @click="validar() && ir(3)">Crear mi marca</v-btn>
    </div>
    <!-- Campo del chat fijo abajo (v-footer app): v-main reserva su alto, así los mensajes nunca quedan tapados -->
    <v-footer app color="background" class="pie-chat px-0 pt-2">
      <v-container class="contenedor py-0">
        <p v-if="refsInfo" class="refs" aria-live="polite">{{ refsInfo }}</p>
        <CampoChat ref="campo" :secundario="E.chatListo && !chat.origen" :placeholder="chat.origen ? 'Pide un cambio en ' + seccion + '…' : 'Cuéntame tu idea…'"
          @enviar="recibir" @archivos="archivos" @escribiendo="cancelarRegreso" @sin-escribir="sinEscribir" />
      </v-container>
    </v-footer>
  </section>
</template>
<style scoped>
/* Como un chat de IA: los mensajes se apilan desde abajo, pegados al campo, y la conversación crece hacia arriba */
.chat-pantalla { flex: 1 0 auto; display: flex; flex-direction: column; }
.chat { display: flex; flex-direction: column; gap: 10px; margin: auto 0 0; padding-top: 16px; }
.arrancar .v-btn { font-size: 18px; }
.pie-chat { padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px)) !important; }
.refs { margin: 0 0 8px 8px; font-size: 14px; line-height: 20px; color: rgb(var(--v-theme-on-surface-variant)); }
</style>
