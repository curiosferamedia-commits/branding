# IA local para [Br]andisfera

La app usa dos IA del ordenador de Moli: un modelo de texto (Ollama) para el chat y ComfyUI para el logotipo.
El navegador nunca ve sus direcciones: habla con las funciones de Cloudflare Pages (`app/functions/api/ia` y `app/functions/api/logo.js`), que llaman al ordenador.

```
Navegador → /api/ia/*   → Cloudflare Pages → https://<tu-pc>.ts.net/v1   → Ollama  (127.0.0.1:11434)
Navegador → /api/logo   → Cloudflare Pages → https://<tu-pc>.ts.net:8443 → ComfyUI (127.0.0.1:8188)
```

## 1. Ollama (chat)
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama pull qwen2.5:7b        # buen español y rápido; vale cualquier otro
```

## 2. ComfyUI (logotipo)
Copia en `ComfyUI/models/checkpoints/` un checkpoint «todo en uno». Recomendado: `flux1-schnell-fp8.safetensors` (de Comfy-Org en Hugging Face, licencia Apache 2.0, 4 pasos). Arranca ComfyUI como siempre (puerto 8188).

## 3. Abrir los dos a internet con Tailscale Funnel (gratis, dirección fija)
```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up                                   # entra con tu cuenta
# En https://login.tailscale.com/admin/dns activa MagicDNS y HTTPS; Funnel se activa la primera vez que lo usas.
sudo tailscale funnel --bg 11434                    # Ollama  → https://<tu-pc>.<tailnet>.ts.net
sudo tailscale funnel --bg --https=8443 8188        # ComfyUI → https://<tu-pc>.<tailnet>.ts.net:8443
tailscale funnel status                             # muestra las dos direcciones
```

## 4. Variables en Cloudflare
Cloudflare → Workers & Pages → **brandisfera** → Configuración → **Variables y secretos**. Añádelas en **Vista previa** (desarrollo y staging) y, cuando toque, en **Producción**:

| Nombre | Valor |
|---|---|
| `IA_URL` | `https://<tu-pc>.<tailnet>.ts.net/v1` |
| `IA_MODELO` | `qwen2.5:7b` |
| `IMAGEN_URL` | `https://<tu-pc>.<tailnet>.ts.net:8443` |
| `IMAGEN_MODELO` | `flux1-schnell-fp8.safetensors` |
| `IMAGEN_PASOS` | `4` |

Después se vuelve a desplegar (cualquier cambio en `desarrollo`, o relanzar «Desplegar»).

## Pendiente para producción
Ollama y ComfyUI quedan abiertos a internet sin contraseña: antes de producción, poner delante autenticación (proxy con contraseña o Cloudflare Tunnel + Access) y usar `IA_CLAVE` / `IMAGEN_CLAVE`.
