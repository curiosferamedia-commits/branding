// Logotipo con IA generativa de imágenes en el ordenador de Moli: ComfyUI (API /prompt + /history + /view).
// Variables del proyecto de Cloudflare Pages:
//   IMAGEN_URL     p. ej. https://mi-pc.tailnet.ts.net:8443        (obligatoria)
//   IMAGEN_MODELO  checkpoint cargable, p. ej. flux1-dev-fp8.safetensors o sd_xl_base_1.0.safetensors (obligatoria)
//   IMAGEN_PASOS   opcional (por defecto 25)
//   IMAGEN_CFG     opcional (por defecto 1 si el modelo es Flux, 6 si no)
//   IMAGEN_CLAVE   opcional, «usuario:contraseña» si hay un proxy con autenticación básica delante
const TAMANOS = { horizontal: [1024, 512], vertical: [768, 1024], icono: [1024, 1024] }
const QUE = {
  horizontal: 'horizontal logo lockup: symbol on the left and the brand name written on the right',
  vertical: 'vertical logo lockup: symbol on top and the brand name written centered below',
  icono: 'app icon: only the symbol, no text, centered, simple and recognizable at small size',
}

export function prompt(p, v) {
  const colores = Object.entries(p.colores || {}).slice(0, 3).map(([, c]) => c).join(', ')
  return [`Flat vector logo, ${QUE[v]}.`, v === 'icono' ? '' : `Brand name: "${p.nombre}", exact spelling, clean ${p.tipografia || 'sans-serif'} style lettering.`,
    `The app: ${p.idea}.`, p.valores?.length ? `Brand values: ${p.valores.join(', ')}.` : '', colores ? `Color palette: ${colores}.` : '',
    p.cambio ? `Requested change: ${p.cambio}.` : '', 'Plain white background, centered, generous margin, no mockup, no shadows, no gradients, high contrast.'].filter(Boolean).join(' ')
}

/** Flujo mínimo de ComfyUI en formato API: checkpoint → texto → latente → KSampler → imagen. */
export function flujo(env, positivo, [width, height]) {
  const flux = /flux/i.test(env.IMAGEN_MODELO)
  return {
    1: { class_type: 'CheckpointLoaderSimple', inputs: { ckpt_name: env.IMAGEN_MODELO } },
    2: { class_type: 'CLIPTextEncode', inputs: { clip: ['1', 1], text: positivo } },
    3: { class_type: 'CLIPTextEncode', inputs: { clip: ['1', 1], text: 'photo, 3d, mockup, watermark, blurry, misspelled text, extra letters' } },
    4: { class_type: 'EmptyLatentImage', inputs: { width, height, batch_size: 1 } },
    5: { class_type: 'KSampler', inputs: { model: ['1', 0], positive: ['2', 0], negative: ['3', 0], latent_image: ['4', 0],
      seed: Math.floor(Math.random() * 2 ** 32), steps: Number(env.IMAGEN_PASOS) || (flux ? 20 : 25), cfg: Number(env.IMAGEN_CFG) || (flux ? 1 : 6),
      sampler_name: 'euler', scheduler: flux ? 'simple' : 'normal', denoise: 1 } },
    6: { class_type: 'VAEDecode', inputs: { samples: ['5', 0], vae: ['1', 2] } },
    7: { class_type: 'SaveImage', inputs: { images: ['6', 0], filename_prefix: 'brandisfera' } },
  }
}
const espera = ms => new Promise(r => setTimeout(r, ms))
const aBase64 = buf => { let s = ''; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s) }

export async function onRequestPost({ request, env }) {
  if (!env.IMAGEN_URL || !env.IMAGEN_MODELO) return Response.json({ error: 'Generador de imágenes no configurado' }, { status: 503 })
  const p = await request.json().catch(() => null)
  if (!p?.nombre) return Response.json({ error: 'Falta el nombre de la marca' }, { status: 400 })
  const base = env.IMAGEN_URL.replace(/\/$/, '')
  const cab = { 'Content-Type': 'application/json' }
  if (env.IMAGEN_CLAVE) cab.Authorization = 'Basic ' + btoa(env.IMAGEN_CLAVE)
  try {
    // Se encolan las tres y se espera a que ComfyUI las termine (una GPU las hace en serie)
    const ids = {}
    for (const v of ['horizontal', 'vertical', 'icono']) {
      const r = await fetch(base + '/prompt', { method: 'POST', headers: cab, body: JSON.stringify({ prompt: flujo(env, prompt(p, v), TAMANOS[v]) }) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok || !d.prompt_id) return Response.json({ error: `ComfyUI rechazó el flujo (${r.status})`, detalle: d.error || d.node_errors }, { status: 502 })
      ids[v] = d.prompt_id
    }
    const salida = {}, limite = Date.now() + 300000
    while (Object.keys(salida).length < 3 && Date.now() < limite) {
      await espera(2000)
      for (const [v, id] of Object.entries(ids)) {
        if (salida[v]) continue
        const h = await (await fetch(`${base}/history/${id}`, { headers: cab })).json().catch(() => ({}))
        const img = Object.values(h[id]?.outputs || {}).flatMap(o => o.images || [])[0]
        if (!img) continue
        const q = new URLSearchParams({ filename: img.filename, subfolder: img.subfolder || '', type: img.type || 'output' })
        const f = await fetch(`${base}/view?${q}`, { headers: cab })
        salida[v] = 'data:image/png;base64,' + aBase64(await f.arrayBuffer())
      }
    }
    if (Object.keys(salida).length < 3) return Response.json({ error: 'ComfyUI tardó demasiado' }, { status: 504 })
    return Response.json(salida)
  } catch {
    return Response.json({ error: 'El ordenador con ComfyUI no responde' }, { status: 502 })
  }
}
