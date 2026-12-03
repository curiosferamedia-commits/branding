<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import LogoMarca from './atomos/LogoMarca.vue'
// Pantalla de carga común de Quantiverso, versión app: partículas en el aire atraídas por el logotipo, sin pegarse.
// Se cierra cuando la app está lista de verdad (fuentes + comprobación de la IA) y ha pasado un mínimo para leerse.
const props = defineProps({ listo: Boolean })
const emit = defineEmits(['fin'])
const visible = ref(true), saliendo = ref(false)
const lienzo = ref(null), raiz = ref(null)
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
const MINIMO = quieto ? 400 : 3600 // Moli: que la animación se vea entera aunque ya haya cargado todo
const t0 = performance.now()
let vivo = !quieto, raf = 0, medir = null
onBeforeUnmount(() => { vivo = false; cancelAnimationFrame(raf); if (medir) removeEventListener('resize', medir) })

function cerrar() {
  const resto = Math.max(0, MINIMO - (performance.now() - t0))
  setTimeout(() => { saliendo.value = true; setTimeout(() => { vivo = false; visible.value = false; emit('fin') }, quieto ? 0 : 350) }, resto)
}
watch(() => props.listo, v => v && cerrar(), { immediate: true })

onMounted(() => {
  if (!vivo) return
  const cv = lienzo.value, cx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2)
  const css = getComputedStyle(raiz.value)
  const cols = ['primary', 'secondary', 'tertiary'].map(k => `rgb(${css.getPropertyValue('--v-theme-' + k).trim()})`)
  let W, H, ox, oy; const P = []
  medir = () => {
    if (!raiz.value) return
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const r = raiz.value.querySelector('svg').getBoundingClientRect(); ox = r.left + r.width / 2; oy = r.top + r.height / 2
  }
  medir(); addEventListener('resize', medir)
  const n = Math.round(Math.min(70, W * H / 9000))
  for (let i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6, r: 1.5 + Math.random() * 2.5, c: cols[i % 3], a: .35 + Math.random() * .5 })
  const paso = () => {
    if (!vivo) return
    cx.clearRect(0, 0, W, H)
    for (const p of P) {
      const dx = ox - p.x, dy = oy - p.y, d = Math.hypot(dx, dy) || 1
      const f = d > 90 ? .035 : -.06 // atracción lejos, rechazo suave cerca: no se pegan
      p.vx += dx / d * f + (Math.random() - .5) * .05 - dy / d * .012
      p.vy += dy / d * f + (Math.random() - .5) * .05 + dx / d * .012
      p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy
      cx.globalAlpha = p.a; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill()
    }
    raf = requestAnimationFrame(paso)
  }
  raf = requestAnimationFrame(paso)
})
</script>
<template>
  <div v-if="visible" ref="raiz" class="carga" :class="{ saliendo, quieto }" role="status" aria-label="Cargando [Br]andisfera">
    <canvas ref="lienzo" aria-hidden="true" />
    <div class="caja">
      <LogoMarca variante="simbolo" :tamano="96" />
      <p class="nombre"><b>[Br]</b>andisfera</p>
      <small>Tu marca lista para programar</small>
    </div>
  </div>
</template>
<style scoped>
.carga { position: fixed; inset: 0; z-index: 3000; background: rgb(var(--v-theme-background)); display: grid; place-items: center; transition: opacity .35s; }
.carga.saliendo { opacity: 0; pointer-events: none; }
canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.caja { position: relative; display: grid; justify-items: center; gap: 12px; }
.nombre { margin: 0; font: 900 24px/1 'Nunito', ui-rounded, sans-serif; letter-spacing: -.02em; }
.nombre b { color: rgb(var(--v-theme-secondary)); }
small { color: rgb(var(--v-theme-on-surface-variant)); font-size: 14px; line-height: 20px; }
.caja :deep(.aguja) { animation: busca 1.1s cubic-bezier(.3, 1.4, .5, 1) both; }
@keyframes busca { 0% { transform: rotate(-200deg); } 60% { transform: rotate(25deg); } 80% { transform: rotate(-8deg); } 100% { transform: rotate(0); } }
.quieto, .quieto .caja :deep(.aguja) { animation: none; transition: none; }
</style>
