import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// base relativa. Por defecto el build va a prototipos/fase4 (GitHub Pages);
// el CI usa SALIDA=dist para desplegar en Cloudflare Pages.
export default defineConfig({
  base: './',
  plugins: [vue(), vuetify({ autoImport: true, styles: { configFile: 'src/estilos/ajustes.scss' } })],
  build: { outDir: process.env.SALIDA || '../prototipos/fase4', emptyOutDir: true },
  test: { environment: 'node', include: ['test/**/*.test.js'],
    coverage: { provider: 'v8', include: ['src/logica/marca.js'], thresholds: { lines: 70, functions: 70, branches: 70, statements: 70 } } },
})
