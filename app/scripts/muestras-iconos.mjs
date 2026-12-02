// Genera src/logica/muestras-iconos.json: 12 iconos de muestra por familia y modo, sacados de los paquetes de Iconify.
// Uso: node scripts/muestras-iconos.mjs (solo hace falta al cambiar familias o iconos).
import { readFileSync, writeFileSync } from 'node:fs'
import { getIconData, iconToSVG } from '@iconify/utils'
const set = p => JSON.parse(readFileSync(new URL(`../node_modules/@iconify-json/${p}/icons.json`, import.meta.url)))
const CONCEPTOS = ['inicio', 'buscar', 'usuario', 'ajustes', 'favorito', 'estrella', 'avisos', 'calendario', 'correo', 'camara', 'borrar', 'carrito']
// Nombres candidatos por familia (se usa el primero que exista). {s} = sufijo del modo.
const N = {
  material: ['home', 'search', 'person', 'settings', 'favorite', 'star', 'notifications', 'calendar-month', 'mail', 'photo-camera', 'delete', 'shopping-cart'],
  ic: ['home', 'search', 'person', 'settings', 'favorite', 'star', 'notifications', 'calendar-month', 'mail', 'photo-camera', 'delete', 'shopping-cart'],
  fa: ['house', 'magnifying-glass', 'user', 'gear', 'heart', 'star', 'bell', 'calendar', 'envelope', 'camera', 'trash-can', 'cart-shopping'],
  faReg: ['user', 'heart', 'star', 'bell', 'calendar', 'envelope', 'trash-can', 'comment', 'bookmark', 'clock', 'image', 'folder'],
  lucide: ['house', 'search', 'user', 'settings', 'heart', 'star', 'bell', 'calendar', 'mail', 'camera', 'trash-2', 'shopping-cart'],
  ph: ['house', 'magnifying-glass', 'user', 'gear', 'heart', 'star', 'bell', 'calendar', 'envelope', 'camera', 'trash', 'shopping-cart'],
  tabler: ['home', 'search', 'user', 'settings', 'heart', 'star', 'bell', 'calendar', 'mail', 'camera', 'trash', 'shopping-cart'],
  ri: ['home-5', 'search', 'user', 'settings-3', 'heart', 'star', 'notification-3', 'calendar', 'mail', 'camera', 'delete-bin', 'shopping-cart'],
  heroicons: ['home', 'magnifying-glass', 'user', 'cog-6-tooth', 'heart', 'star', 'bell', 'calendar', 'envelope', 'camera', 'trash', 'shopping-cart'],
  bi: ['house', 'search', 'person', 'gear', 'heart', 'star', 'bell', 'calendar', 'envelope', 'camera', 'trash', 'cart'],
}
// familia -> modo -> [prefijo del paquete, clave de nombres, función nombre]
const F = {
  material: { lineal: ['material-symbols', 'material', n => n + '-outline'], relleno: ['material-symbols', 'material', n => n], 'dos colores': ['ic', 'ic', n => 'twotone-' + n] },
  // Font Awesome gratis no trae casa, lupa, engranaje, cámara ni carrito en lineal: se enseñan otros 12 suyos.
  fontawesome: { lineal: ['fa6-regular', 'faReg', n => n], relleno: ['fa6-solid', 'fa', n => n] },
  lucide: { lineal: ['lucide', 'lucide', n => n] },
  phosphor: { lineal: ['ph', 'ph', n => n], relleno: ['ph', 'ph', n => n + '-fill'], 'dos colores': ['ph', 'ph', n => n + '-duotone'] },
  tabler: { lineal: ['tabler', 'tabler', n => n], relleno: ['tabler', 'tabler', n => n + '-filled'] },
  remix: { lineal: ['ri', 'ri', n => n + '-line'], relleno: ['ri', 'ri', n => n + '-fill'] },
  heroicons: { lineal: ['heroicons', 'heroicons', n => n], relleno: ['heroicons', 'heroicons', n => n + '-solid'] },
  bootstrap: { lineal: ['bi', 'bi', n => n], relleno: ['bi', 'bi', n => n + '-fill'] },
}
const cache = {}, out = {}, faltan = []
for (const [fam, modos] of Object.entries(F)) {
  out[fam] = {}
  for (const [modo, [pref, clave, fn]] of Object.entries(modos)) {
    const s = cache[pref] ??= set(pref)
    out[fam][modo] = N[clave].map((base, i) => {
      // Algunas familias no tienen todos los iconos en relleno: se cae al lineal de la misma familia.
      const nombre = [fn(base), base].find(n => getIconData(s, n))
      if (!nombre) { faltan.push(`${pref}:${fn(base)}`); return null }
      const r = iconToSVG(getIconData(s, nombre), { height: 24 })
      return { c: clave === 'faReg' ? base : CONCEPTOS[i], vb: r.attributes.viewBox, b: r.body }
    }).filter(Boolean)
  }
}
writeFileSync(new URL('../src/logica/muestras-iconos.json', import.meta.url), JSON.stringify(out))
console.log('faltan:', faltan.join(', ') || 'ninguno')
