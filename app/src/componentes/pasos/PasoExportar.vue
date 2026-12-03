<script setup>
import { computed } from 'vue'
import { zipSync, strToU8 } from 'fflate'
import { NOMBRES_COLOR, tipoActual, FAMILIAS, nombreFinal, variante, FONDO_CLARO, FONDO_OSCURO, logoSVG, tokens, css, vuetify, slug } from '../../logica/marca'
import { E, avisar, empezarDeNuevo } from '../../estado'
import MuestraColor from '../atomos/MuestraColor.vue'
const n = computed(() => nombreFinal())
const fam = computed(() => FAMILIAS.find(f => f.id === E.familia))
function descargar(nombre, contenido, tipo) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([contenido], { type: tipo })); a.download = nombre
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 500)
}
// Todo en un .zip: tokens, CSS, tema de Vuetify, los 6 logotipos SVG y un LEEME con el resumen de la marca.
function zipTodo() {
  const s = slug(), t = tokens()
  const leeme = [`${n.value.plano} · marca generada con [Br]andisfera`, '', `Idea: ${E.idea}`, '',
    'Colores:', ...Object.keys(NOMBRES_COLOR).map(k => `  ${NOMBRES_COLOR[k]}: ${E.colores[k]} (texto en claro ${variante(E.colores[k], FONDO_CLARO)}, en oscuro ${variante(E.colores[k], FONDO_OSCURO)})`), '',
    `Tipografía: ${tipoActual().t} (títulos) y ${tipoActual().x} (texto), de Google Fonts.`, `Iconos: ${fam.value.n}, ${E.modo}.`, '',
    'Valores:', ...E.valores.map(v => `  ${v.nombre}: ${v.satelites.join(', ')}`), '',
    'Archivos:', `  ${s}.tokens.json  tokens de diseño (formato W3C)`, `  ${s}.css  variables CSS (claro y oscuro)`, `  ${s}.vuetify.js  tema de Vuetify 3`, '  logotipos/  horizontal, vertical e icono, en claro y oscuro (SVG)', ''].join('\n')
  const archivos = { 'LEEME.txt': strToU8(leeme), [`${s}.tokens.json`]: strToU8(JSON.stringify(t, null, 2)), [`${s}.css`]: strToU8(css()), [`${s}.vuetify.js`]: strToU8(vuetify()) }
  for (const v of ['horizontal', 'vertical', 'icono']) for (const m of ['claro', 'oscuro']) archivos[`logotipos/${s}-${v}-${m}.svg`] = strToU8(logoSVG(v, m))
  // Logotipos generados con IA (Gemini): se añaden tal cual llegaron, si vienen como data URL
  if (E.logoIA) for (const v of ['horizontal', 'vertical', 'icono']) { const m = /^data:image\/(\w+);base64,(.+)$/.exec(E.logoIA[v] || ''); if (m) archivos[`logotipos/${s}-${v}-ia.${m[1]}`] = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0)) }
  descargar(`${s}-marca.zip`, zipSync({ [s]: archivos }), 'application/zip')
  avisar('Descargando tu marca en un .zip')
}
function exportar(que) {
  const s = slug()
  if (que === 'tokens') descargar(s + '.tokens.json', JSON.stringify(tokens(), null, 2), 'application/json')
  if (que === 'css') descargar(s + '.css', css(), 'text/css')
  if (que === 'vuetify') descargar(s + '.vuetify.js', vuetify(), 'text/javascript')
  if (que === 'svg') ['horizontal', 'vertical', 'icono'].forEach((v, i) => ['claro', 'oscuro'].forEach((m, j) => setTimeout(() => descargar(`${s}-${v}-${m}.svg`, logoSVG(v, m), 'image/svg+xml'), (i * 2 + j) * 250)))
  if (que === 'pdf') window.print()
  avisar('Descarga preparada: ' + que)
}
const botones = [['tokens', 'Tokens (JSON)', 'lucide:braces'], ['css', 'Variables CSS', 'lucide:code'], ['vuetify', 'Tema de Vuetify', 'lucide:layers'], ['svg', 'Logotipos SVG', 'lucide:shapes'], ['pdf', 'PDF del manual', 'lucide:file-text']]
</script>
<template>
  <section class="paso-actual">
    <h1>9. Exportar</h1>
    <v-card class="pa-4 resumen">
      <h2 class="mt-0" v-html="n.html" />
      <p>{{ E.idea }}</p>
      <h3>Valores</h3>
      <v-list density="compact" class="pa-0 lista-texto" bg-color="transparent" role="list" tabindex="-1">
        <v-list-item v-for="v in E.valores" :key="v.nombre" role="listitem" class="px-0" :title="v.nombre" :subtitle="v.satelites.join(', ')" />
      </v-list>
      <h3>Colores</h3>
      <v-list density="compact" class="pa-0 lista-texto" bg-color="transparent" role="list" tabindex="-1">
        <v-list-item v-for="(nom, k) in NOMBRES_COLOR" :key="k" role="listitem" class="px-0" :title="nom + ': ' + E.colores[k]"
          :subtitle="'Claro ' + variante(E.colores[k], FONDO_CLARO) + ', oscuro ' + variante(E.colores[k], FONDO_OSCURO)">
          <template #prepend><MuestraColor :color="E.colores[k]" :tamano="24" /></template>
        </v-list-item>
      </v-list>
      <h3>Tipografía</h3><p>{{ tipoActual().t }} para títulos y {{ tipoActual().x }} para texto.</p>
      <h3>Iconos</h3><p>{{ fam.n }}, {{ E.modo }}.</p>
      <h3>Logotipo</h3>
      <v-row dense align="center" class="logos">
        <v-col><div v-html="logoSVG('horizontal', 'claro')" /></v-col>
        <v-col cols="auto"><div class="icono" v-html="logoSVG('icono', 'claro')" /></v-col>
      </v-row>
    </v-card>
    <h2>Descargas</h2>
    <v-btn variant="flat" color="primary" size="large" height="52" prepend-icon="lucide:download" class="zip no-print mb-2" :block="$vuetify.display.xs" :width="$vuetify.display.xs ? undefined : 280" @click="zipTodo">Descargar todo (.zip)</v-btn>
    <p class="text-body-2 text-medium-emphasis no-print mb-4">Tokens, CSS, tema de Vuetify, logotipos SVG y un resumen. O descarga solo lo que necesites:</p>
    <v-row dense class="rejilla no-print">
      <v-col v-for="[k, txt, ic] in botones" :key="k" cols="12" sm="auto">
        <v-btn :prepend-icon="ic" class="justify-start" :block="$vuetify.display.xs" :width="$vuetify.display.xs ? undefined : 232" @click="exportar(k)">{{ txt }}</v-btn>
      </v-col>
    </v-row>
    <div class="mt-6 no-print"><v-btn variant="text" color="secondary" prepend-icon="lucide:rotate-ccw" @click="empezarDeNuevo">Empezar otra marca</v-btn></div>
  </section>
</template>
<style scoped>
.logos :deep(svg) { width: 100%; height: 80px; display: block; }
.logos .icono { width: 96px; }
.resumen .v-list-item :deep(.v-list-item-title) { font-weight: 700; }
</style>
