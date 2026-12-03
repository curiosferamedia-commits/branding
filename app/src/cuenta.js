import { reactive, watch } from 'vue'
// Cuentas SIMULADAS mientras no está la base de datos: viven solo en memoria (se pierden al recargar).
// Norma de Moli: nada en localStorage; cuentas, perfiles y marcas irán a la base de datos (Supabase Auth + Postgres).
const perfilVacio = () => ({ nombre: '', foto: '', usarIA: true, tema: 'sistema', completo: false })

export const cuenta = reactive({ email: null, perfil: perfilVacio(), vista: 'acceso' })
const cuentas = {}
watch(() => cuenta.perfil, p => { if (cuenta.email) cuentas[cuenta.email].perfil = { ...p } }, { deep: true })

async function cifrar(texto) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('brandisfera:' + texto))
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
}
function abrir(email) { cuenta.email = email; cuenta.perfil = { ...perfilVacio(), ...cuentas[email].perfil }; cuenta.vista = 'app' }

export const correoValido = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
export async function entrar(email, clave) {
  email = email.trim().toLowerCase(); const c = cuentas[email]
  if (!c || c.clave !== await cifrar(clave)) return 'El correo o la contraseña no coinciden.'
  abrir(email); return ''
}
export async function crearCuenta(email, clave) {
  email = email.trim().toLowerCase()
  if (cuentas[email]) return 'Ya hay una cuenta con ese correo. Entra con él.'
  cuentas[email] = { clave: await cifrar(clave), perfil: perfilVacio() }; abrir(email); return ''
}
// Simulación de «Continuar con Google»: en producción abre la ventana de Google y vuelve con el correo y el nombre.
export function entrarConGoogle() {
  const email = 'cuenta.google@ejemplo.com'
  if (!cuentas[email]) { cuentas[email] = { clave: null, google: true, perfil: { ...perfilVacio(), nombre: '' } } }
  abrir(email)
}
export function salir() { cuenta.email = null; cuenta.perfil = perfilVacio(); cuenta.vista = 'acceso' }
