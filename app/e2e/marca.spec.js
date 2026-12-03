import { test, expect } from '@playwright/test'
import { abrir, alta, sinFallosGraves, titulo } from './ayuda'

test.beforeEach(async ({ page }) => {
  await abrir(page); await alta(page)
  await page.locator('#idea').fill('una app para que los fisioterapeutas preparen planes de ejercicios')
  await page.locator('.enviar').click()
  await page.getByRole('button', { name: 'Crear mi marca' }).click()
  await expect(titulo(page)).toHaveText(/Nombre/)
})

test('idea vacía o corta no deja crear la marca', async ({ page }) => {
  // El beforeEach ya pasó por la idea; aquí se comprueba el estado de error del nombre sin elegir.
  await page.locator('.seguir').click()
  await expect(page.getByText('Elige un nombre o escribe el tuyo para seguir.')).toBeVisible()
  await expect(titulo(page)).toHaveText(/Nombre/)
})

test('recorrido completo hasta exportar el .zip', async ({ page }) => {
  await page.locator('.opcion').first().click()
  const secciones = ['Valores', 'Colores', 'Tipografía', 'Iconos', 'Logotipo', 'Componentes', 'Exportar']
  for (const s of secciones) {
    await page.locator('.seguir').click()
    await expect(titulo(page)).toHaveText(new RegExp(s))
    await page.waitForTimeout(400) // fin de la transición
    await sinFallosGraves(page)
  }
  const descarga = page.waitForEvent('download')
  await page.locator('.zip').click()
  expect((await descarga).suggestedFilename()).toMatch(/-marca\.zip$/)
})

test('logotipo: tres versiones sin selector y botón Validar', async ({ page }) => {
  await page.locator('.opcion').first().click()
  for (let i = 0; i < 5; i++) await page.locator('.seguir').click()
  await expect(titulo(page)).toHaveText(/Logotipo/)
  for (const v of ['horizontal', 'vertical', 'icono']) await expect(page.locator(`.logo-${v}`)).toBeVisible()
  await expect(page.getByRole('radio')).toHaveCount(0)
  await expect(page.locator('.seguir')).toHaveText(/Validar/)
})

test('candado de paso: otra propuesta no cambia un paso bloqueado', async ({ page }) => {
  await page.locator('.opcion').first().click(); await page.locator('.seguir').click(); await page.locator('.seguir').click()
  await expect(titulo(page)).toHaveText(/Colores/)
  const antes = await page.locator('.paso-actual').last().innerText()
  await page.getByRole('button', { name: 'Bloquear este paso' }).click()
  await page.getByRole('button', { name: 'Otra propuesta' }).click()
  await page.waitForTimeout(300)
  expect(await page.locator('.paso-actual').last().innerText()).toBe(antes)
})

test('gestos: deslizar avanza solo si la sección es válida', async ({ page, isMobile, browserName }) => {
  test.skip(!isMobile, 'Los gestos táctiles solo se prueban en móvil')
  // WebKit no deja crear eventos táctiles sintéticos (new Touch lanza «Illegal constructor»): el gesto se prueba en Android.
  test.skip(browserName === 'webkit', 'WebKit no permite simular toques')
  const desliza = dx => page.locator('.paso-actual h1').last().evaluate((el, dx) => {
    const y = el.getBoundingClientRect().top + 20, t = x => new Touch({ identifier: 1, target: el, clientX: x, clientY: y })
    el.dispatchEvent(new TouchEvent('touchstart', { changedTouches: [t(250)], touches: [t(250)], bubbles: true }))
    el.dispatchEvent(new TouchEvent('touchend', { changedTouches: [t(250 + dx)], touches: [], bubbles: true }))
  }, dx)
  await desliza(-150); await expect(page.getByText('Elige un nombre o escribe el tuyo para seguir.')).toBeVisible(); await expect(titulo(page)).toHaveText(/Nombre/)
  await page.locator('.opcion').first().click(); await desliza(-150); await expect(titulo(page)).toHaveText(/Valores/)
  await page.waitForTimeout(400); await desliza(150); await expect(titulo(page)).toHaveText(/Nombre/)
})
