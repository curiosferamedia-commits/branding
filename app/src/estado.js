import { reactive, ref } from 'vue'
import { estadoInicial, usarEstado, generar, marcarElemento, contraste, variante, FONDO_CLARO } from './logica/marca'
import { iaDisponible } from './logica/ia'

// Estado único de la app. La lógica de la fase 3 trabaja sobre este mismo objeto reactivo.
export const E = reactive(estadoInicial())
usarEstado(E)

export const aviso = reactive({ visible: false, texto: '', deshacer: false })
export const ia = reactive({ disponible: false })
let copia = null

export function avisar(texto, conDeshacer = false) {
  Object.assign(aviso, { visible: true, texto, deshacer: conDeshacer })
}
export function deshacer() {
  if (copia) { Object.assign(E, JSON.parse(copia)); copia = null }
  aviso.visible = false
}
export function otraPropuesta() {
  if (E.locks[E.paso]) { avisar('Este paso está bloqueado. Desbloquéalo para cambiarlo.'); return }
  copia = JSON.stringify(E); generar([E.paso]); avisar('Nueva propuesta', true)
}

// Cabecera y pie quedan fijos porque solo se desplaza el contenido (v-main scrollable), también dentro de visores que no fijan elementos.
export const zonaScroll = () => document.querySelector('.v-main__scroller')

// Ajusta lo justo los colores sin candado que no llegan a 4,5:1 sobre fondo claro (el modo oscuro ya usa su variante).
export function corregirContraste() {
  const malos = Object.keys(E.colores).filter(k => !E.bloqColores[k] && contraste(E.colores[k], FONDO_CLARO) < 4.5)
  if (!malos.length) return
  copia = JSON.stringify(E); malos.forEach(k => { E.colores[k] = variante(E.colores[k], FONDO_CLARO) })
  avisar(malos.length === 1 ? 'Color corregido para que se lea bien' : malos.length + ' colores corregidos para que se lean bien', true)
}

// Chat compartido por todas las secciones. Con IA, desde cualquier sección se puede pedir un cambio:
// se abre el chat con el contexto de la sección y, al contestar (o si no escribes nada), vuelve a la sección.
export const SECCIONES = { 3: 'Nombre', 4: 'Valores', 5: 'Colores', 6: 'Tipografía', 7: 'Iconos', 8: 'Logotipo', 9: 'Componentes', 10: 'Exportar' }
export const chat = reactive({ mensajes: [], origen: null })
export function abrirChatDesde() { if (E.paso > 1) { chat.origen = E.paso; E.paso = 1 } }
export function volverASeccion() { const o = chat.origen; chat.origen = null; if (o) ir(o) }
/** Contexto que recibe la IA: en qué sección está el usuario, qué hay ahora y qué está bloqueado (no se toca). */
export function contextoIA(peticion) {
  const p = chat.origen, sec = SECCIONES[p]
  const estado = { 3: { nombre: E.nombre, propuestas: E.nombres.map(n => n.base) }, 4: { valores: E.valores.map(v => ({ nombre: v.nombre, satelites: v.satelites, bloqueado: v.bloq })) },
    5: { colores: E.colores, bloqueados: Object.keys(E.bloqColores).filter(k => E.bloqColores[k]), tonos: E.tonos }, 6: { tipografia: E.tipo === 'propio' ? E.tipoPropio : E.tipo },
    7: { familia: E.familia, modo: E.modo }, 8: { simbolo: E.simbolo, logoIA: !!E.logoIA }, 9: { iconosCampos: E.iconosCampos }, 10: {} }[p] || {}
  return `Idea de la app: ${E.idea}\nSección actual: ${sec} (paso ${p - 1} de 9)\nSección bloqueada entera: ${E.locks[p] ? 'sí' : 'no'}\nEstado de la sección: ${JSON.stringify(estado)}\nPetición del usuario: ${peticion}`
}

export const errores = reactive({ idea: false, nombre: false })
export const nombreMano = ref('')

export function validar() {
  if (E.paso === 1) { errores.idea = !E.chatListo; return E.chatListo }
  if (E.paso === 3) {
    const mano = nombreMano.value.trim(); if (mano) E.nombre = mano.replace(/[\[\]<>]/g, '')
    errores.nombre = !E.nombre
    if (E.nombre && E.elemento && !marcarElemento(E.nombre)) avisar('Tu nombre no contiene ningún elemento químico: se usará sin corchetes.')
    return !!E.nombre
  }
  return true
}
export function ir(paso) {
  if (paso === 2) paso = E.paso > 2 ? 1 : 3 // el paso 2 (marca madre) ya no existe: las marcas no heredan nada
  if (paso === 3 && !E.nombres.length) generar([3])
  if (paso === 4 && !E.valores.length) generar([4])
  if (paso === 5 && !E.colores.primario) generar([5])
  E.paso = paso
  zonaScroll()?.scrollTo(0, 0)
  requestAnimationFrame(() => { const h = document.querySelector('.paso-actual h1'); if (h) { h.tabIndex = -1; h.focus() } })
}
export function seguir() { if (validar()) ir(E.paso + 1) }
export function empezarDeNuevo() {
  if (!confirm('¿Empezar otra marca? Se pierde la actual (no se guarda nada).')) return
  Object.assign(E, estadoInicial()); nombreMano.value = ''; aviso.visible = false; chat.mensajes = []; chat.origen = null
}

export async function comprobarIA() { ia.disponible = await iaDisponible() }
