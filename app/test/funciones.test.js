import { describe, it, expect, vi, afterEach } from 'vitest'
import { onRequestPost as logo } from '../functions/api/logo.js'
import { onRequest as ia } from '../functions/api/ia/[[ruta]].js'

afterEach(() => vi.unstubAllGlobals())
const pedir = (cuerpo, metodo = 'POST') => new Request('https://x/api', { method: metodo, body: metodo === 'POST' ? JSON.stringify(cuerpo) : undefined })

describe('función /api/logo (ComfyUI)', () => {
  it('sin configurar responde 503', async () => { expect((await logo({ request: pedir({ nombre: 'A' }), env: {} })).status).toBe(503) })
  it('encola tres flujos y devuelve las tres imágenes', async () => {
    vi.useFakeTimers(); let n = 0
    vi.stubGlobal('fetch', vi.fn(async (url, op) => {
      if (url.endsWith('/prompt')) { const f = JSON.parse(op.body).prompt; expect(f[1].inputs.ckpt_name).toBe('flux.safetensors'); return Response.json({ prompt_id: 'id' + n++ }) }
      if (url.includes('/history/')) { const id = url.split('/').pop(); return Response.json({ [id]: { outputs: { 7: { images: [{ filename: id + '.png' }] } } } }) }
      return new Response(new Uint8Array([1, 2, 3]))
    }))
    const p = logo({ request: pedir({ nombre: 'Ejercea', idea: 'x', valores: [], colores: {} }), env: { IMAGEN_URL: 'http://pc', IMAGEN_MODELO: 'flux.safetensors' } })
    await vi.advanceTimersByTimeAsync(2500); const r = await p; vi.useRealTimers()
    const d = await r.json(); expect(Object.keys(d)).toEqual(['horizontal', 'vertical', 'icono']); expect(d.icono).toBe('data:image/png;base64,AQID')
  })
})
describe('función /api/ia', () => {
  it('solo deja pasar models y chat/completions', async () => {
    expect((await ia({ request: pedir({}, 'GET'), env: { IA_URL: 'http://pc/v1' }, params: { ruta: ['api', 'pull'] } })).status).toBe(404)
  })
  it('añade el modelo por defecto y reenvía al ordenador', async () => {
    const f = vi.fn(async () => Response.json({ choices: [{ message: { content: 'hola' } }] })); vi.stubGlobal('fetch', f)
    const r = await ia({ request: pedir({ messages: [] }), env: { IA_URL: 'http://pc/v1/', IA_MODELO: 'llama3.1' }, params: { ruta: ['chat', 'completions'] } })
    expect(r.status).toBe(200); expect(f.mock.calls[0][0]).toBe('http://pc/v1/chat/completions'); expect(JSON.parse(f.mock.calls[0][1].body).model).toBe('llama3.1')
  })
})
