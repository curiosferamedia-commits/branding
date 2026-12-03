import { defineConfig, devices } from '@playwright/test'
// E2E_URL apunta a un entorno desplegado (ejecución programada); sin ella, se prueba el build local.
const remoto = process.env.E2E_URL
export default defineConfig({
  testDir: 'e2e', reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  retries: process.env.CI ? 1 : 0, timeout: 60000,
  use: { baseURL: remoto || 'http://127.0.0.1:4173', trace: 'retain-on-failure' },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    { name: 'movil', use: { ...devices['Pixel 7'] } },
    { name: 'iphone', use: { ...devices['iPhone 14'] } },
  ],
  webServer: remoto ? undefined : { command: 'npx vite preview --outDir dist --host 127.0.0.1 --port 4173 --strictPort', url: 'http://127.0.0.1:4173', reuseExistingServer: true },
})
