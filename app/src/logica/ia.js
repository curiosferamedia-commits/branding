// Capa de IA desacoplada: un proveedor compatible con la API de OpenAI (Ollama, LM Studio, llama.cpp, vLLM…).
// Se configura al compilar con VITE_IA_URL (p. ej. http://mi-ordenador:11434/v1) y VITE_IA_MODELO.
// Sin URL, la app funciona con sus reglas propias. Las imágenes (logotipo) podrán ir por otro endpoint del mismo proveedor.
export const IA = {
  url: (import.meta.env.VITE_IA_URL || '').replace(/\/$/, ''),
  modelo: import.meta.env.VITE_IA_MODELO || '',
}
/** ¿Hay un proveedor que responde? (GET /models) */
export async function iaDisponible() {
  if (!IA.url) return false
  try { const r = await fetch(IA.url + '/models', { cache: 'no-store', signal: AbortSignal.timeout(3000) }); return r.ok } catch { return false }
}
/** Pide texto al modelo (POST /chat/completions). Devuelve el texto o lanza un error. */
export async function pedirTexto(sistema, usuario, { json = false } = {}) {
  const cuerpo = { messages: [{ role: 'system', content: sistema }, { role: 'user', content: usuario }], temperature: 0.8 }
  if (IA.modelo) cuerpo.model = IA.modelo
  if (json) cuerpo.response_format = { type: 'json_object' }
  const r = await fetch(IA.url + '/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), signal: AbortSignal.timeout(90000),
  })
  if (!r.ok) throw new Error('La IA no respondió (' + r.status + ')')
  return (await r.json()).choices?.[0]?.message?.content ?? ''
}

// Logotipo con IA generativa de imágenes en el ordenador de Moli. Ninguna dirección ni clave va en el navegador:
// VITE_LOGO_URL apunta a la función /api/logo de Cloudflare Pages, que llama al generador (Forge / Automatic1111)
// y devuelve { horizontal, vertical, icono } como imágenes (data URL).
export const LOGO_IA = { url: (import.meta.env.VITE_LOGO_URL || '').replace(/\/$/, '') }
/** Pide las tres versiones del logotipo. Lanza un error si no hay servicio o no responde. */
export async function generarLogos(peticion) {
  if (!LOGO_IA.url) throw new Error('sin servicio de logotipos')
  const r = await fetch(LOGO_IA.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(peticion), signal: AbortSignal.timeout(400000) })
  if (!r.ok) throw new Error('El servicio de logotipos no respondió (' + r.status + ')')
  const d = await r.json()
  if (!d.horizontal || !d.vertical || !d.icono) throw new Error('Respuesta incompleta')
  return { horizontal: d.horizontal, vertical: d.vertical, icono: d.icono }
}

/** Saca el primer objeto JSON de una respuesta (los modelos locales a veces lo rodean de texto). */
export function leerJSON(texto) {
  try { return JSON.parse(texto) } catch {}
  const m = /\{[\s\S]*\}/.exec(texto || ''); if (!m) return null
  try { return JSON.parse(m[0]) } catch { return null }
}
