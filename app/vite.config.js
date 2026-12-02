import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// base relativa para GitHub Pages; el build se publica en prototipos/fase4
export default defineConfig({
  base: './',
  plugins: [vue(), vuetify({ autoImport: true, styles: { configFile: 'src/estilos/ajustes.scss' } })],
  build: { outDir: '../prototipos/fase4', emptyOutDir: true },
  test: { environment: 'node' },
})
