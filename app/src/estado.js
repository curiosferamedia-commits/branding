import { reactive, ref } from 'vue'
import { estadoInicial, usarEstado, generar, marcarElemento } from './logica/marca'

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
export function cambiarMadre(m) {
  E.madre = m
  if (E.nombres.length) { copia = null; generar([3, 4, 5]); avisar('Cambian las reglas: nombres, valores y colores sin bloquear se han renovado.') }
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
  if (paso === 3 && !E.nombres.length) generar([3])
  if (paso === 4 && !E.valores.length) generar([4])
  if (paso === 5 && !E.colores.primario) generar([5])
  E.paso = paso
  window.scrollTo(0, 0)
  requestAnimationFrame(() => { const h = document.querySelector('.paso-actual h1'); if (h) { h.tabIndex = -1; h.focus() } })
}
export function seguir() { if (validar()) ir(E.paso + 1) }
export function empezarDeNuevo() {
  if (!confirm('¿Empezar otra marca? Se pierde la actual (no se guarda nada).')) return
  Object.assign(E, estadoInicial()); nombreMano.value = ''; aviso.visible = false
}

export async function comprobarIA() {
  try { const r = await fetch('api/ia/estado', { cache: 'no-store' }); if (r.ok) { const j = await r.json(); ia.disponible = !!j.conectada } } catch { ia.disponible = false }
}
