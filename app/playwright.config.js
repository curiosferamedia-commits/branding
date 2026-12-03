import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
  testDir: 'e2e', reporter: 'list', use: { baseURL: 'http://127.0.0.1:4173' },
  projects: [{ name: 'movil', use: { ...devices['Pixel 7'] } }],
  webServer: { command: 'npx vite preview --outDir dist --host 127.0.0.1 --port 4173 --strictPort', url: 'http://127.0.0.1:4173', reuseExistingServer: true },
})
