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
export async function pedirTexto(sistema, usuario) {
  const r = await fetch(IA.url + '/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: IA.modelo, messages: [{ role: 'system', content: sistema }, { role: 'user', content: usuario }], temperature: 0.8 }),
  })
  if (!r.ok) throw new Error('La IA no respondió (' + r.status + ')')
  return (await r.json()).choices?.[0]?.message?.content ?? ''
}

// Logotipo con IA generativa de imágenes (Gemini). La clave NUNCA va en el navegador:
// VITE_LOGO_URL apunta a un servicio propio (p. ej. una función de Supabase) que llama a Gemini
// y devuelve { horizontal, vertical, icono } como imágenes (data URL o URL https).
export const LOGO_IA = { url: (import.meta.env.VITE_LOGO_URL || '').replace(/\/$/, '') }
/** Pide las tres versiones del logotipo. Lanza un error si no hay servicio o no responde. */
export async function generarLogos(peticion) {
  if (!LOGO_IA.url) throw new Error('sin servicio de logotipos')
  const r = await fetch(LOGO_IA.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(peticion), signal: AbortSignal.timeout(60000) })
  if (!r.ok) throw new Error('El servicio de logotipos no respondió (' + r.status + ')')
  const d = await r.json()
  if (!d.horizontal || !d.vertical || !d.icono) throw new Error('Respuesta incompleta')
  return { horizontal: d.horizontal, vertical: d.vertical, icono: d.icono }
}
