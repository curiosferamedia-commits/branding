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
