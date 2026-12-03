import { reactive, watch } from 'vue'
// Cuentas SIMULADAS para el prototipo: viven solo en este navegador (localStorage), con la contraseña cifrada (SHA-256).
// En producción esto lo hace Supabase Auth (correo + Google), según la skill desarrollo-autenticacion.
const CLAVE = 'brandisfera.cuentas', SESION = 'brandisfera.sesion'
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }
const perfilVacio = () => ({ nombre: '', foto: '', usarIA: true, tema: 'sistema', completo: false })

export const cuenta = reactive({ email: leer(SESION, null), perfil: perfilVacio(), vista: 'acceso' })
const cuentas = leer(CLAVE, {})
if (cuenta.email && cuentas[cuenta.email]) cuenta.perfil = { ...perfilVacio(), ...cuentas[cuenta.email].perfil }
else cuenta.email = null
watch(() => cuenta.perfil, p => { if (cuenta.email) { cuentas[cuenta.email].perfil = { ...p }; guardar(CLAVE, cuentas) } }, { deep: true })

async function cifrar(texto) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('brandisfera:' + texto))
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
}
function abrir(email) { cuenta.email = email; guardar(SESION, email); cuenta.perfil = { ...perfilVacio(), ...cuentas[email].perfil }; cuenta.vista = 'app' }

export const correoValido = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
export async function entrar(email, clave) {
  email = email.trim().toLowerCase(); const c = cuentas[email]
  if (!c || c.clave !== await cifrar(clave)) return 'El correo o la contraseña no coinciden.'
  abrir(email); return ''
}
export async function crearCuenta(email, clave) {
  email = email.trim().toLowerCase()
  if (cuentas[email]) return 'Ya hay una cuenta con ese correo. Entra con él.'
  cuentas[email] = { clave: await cifrar(clave), perfil: perfilVacio() }; guardar(CLAVE, cuentas); abrir(email); return ''
}
// Simulación de «Continuar con Google»: en producción abre la ventana de Google y vuelve con el correo y el nombre.
export function entrarConGoogle() {
  const email = 'cuenta.google@ejemplo.com'
  if (!cuentas[email]) { cuentas[email] = { clave: null, google: true, perfil: { ...perfilVacio(), nombre: '' } }; guardar(CLAVE, cuentas) }
  abrir(email)
}
export function salir() { cuenta.email = null; guardar(SESION, null); cuenta.perfil = perfilVacio(); cuenta.vista = 'acceso' }
