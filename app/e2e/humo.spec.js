// Prueba de humo: la app arranca y muestra la pantalla de acceso. Los flujos completos llegan en la fase 3 de Desarrollo.
import { test, expect } from '@playwright/test'
test('arranca y muestra el acceso', async ({ page }) => {
  const errores = []; page.on('pageerror', e => errores.push(e.message))
  await page.goto('/')
  await expect(page.getByRole('button', { name: /Google/ })).toBeVisible({ timeout: 15000 })
  expect(errores).toEqual([])
})
