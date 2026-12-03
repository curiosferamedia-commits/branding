// Puente al modelo de texto del ordenador de Moli (Ollama u otro compatible con la API de OpenAI).
// La dirección real nunca llega al navegador: vive en las variables del proyecto de Cloudflare Pages.
//   IA_URL     p. ej. https://mi-pc.tailnet.ts.net/v1   (obligatoria)
//   IA_MODELO  p. ej. llama3.1:8b                       (si la petición no trae modelo)
//   IA_CLAVE   opcional, se envía como «Authorization: Bearer»
const PERMITIDAS = { 'GET models': true, 'POST chat/completions': true }

export async function onRequest({ request, env, params }) {
  const ruta = [].concat(params.ruta || []).join('/')
  if (!PERMITIDAS[`${request.method} ${ruta}`]) return Response.json({ error: 'Ruta no permitida' }, { status: 404 })
  if (!env.IA_URL) return Response.json({ error: 'IA no configurada' }, { status: 503 })
  const cabeceras = { 'Content-Type': 'application/json' }
  if (env.IA_CLAVE) cabeceras.Authorization = `Bearer ${env.IA_CLAVE}`
  let cuerpo
  if (request.method === 'POST') {
    const datos = await request.json().catch(() => ({}))
    if (!datos.model && env.IA_MODELO) datos.model = env.IA_MODELO
    cuerpo = JSON.stringify(datos)
  }
  try {
    const r = await fetch(`${env.IA_URL.replace(/\/$/, '')}/${ruta}`, { method: request.method, headers: cabeceras, body: cuerpo, signal: AbortSignal.timeout(90000) })
    return new Response(r.body, { status: r.status, headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/json' } })
  } catch {
    return Response.json({ error: 'El ordenador con la IA no responde' }, { status: 502 })
  }
}
