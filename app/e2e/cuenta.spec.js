import { test, expect } from '@playwright/test'
import { abrir, alta, CLAVE, sinFallosGraves } from './ayuda'

test('@smoke arranca en la pantalla de acceso sin errores', async ({ page }) => {
  const errores = []; page.on('pageerror', e => errores.push(e.message))
  await abrir(page)
  await expect(page.getByRole('heading', { name: 'Entra en tu cuenta' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Continuar con Google/ })).toBeVisible()
  await sinFallosGraves(page)
  expect(errores).toEqual([])
})

test('registro, cierre de sesión y nuevo inicio de sesión', async ({ page }) => {
  await abrir(page); const email = await alta(page)
  await page.getByRole('button', { name: 'Tu cuenta' }).click()
  await page.getByText('Cerrar sesión').click()
  await expect(page.getByRole('heading', { name: 'Entra en tu cuenta' })).toBeVisible()
  await page.getByLabel('Correo').fill(email); await page.getByLabel('Contraseña', { exact: true }).fill(CLAVE)
  await page.locator('.enviar-acceso').click()
  await expect(page.locator('#idea')).toBeVisible()
})

test('contraseña incorrecta y correo no válido muestran error', async ({ page }) => {
  await abrir(page); const email = await alta(page)
  await page.getByRole('button', { name: 'Tu cuenta' }).click(); await page.getByText('Cerrar sesión').click()
  await page.getByLabel('Correo').fill(email); await page.getByLabel('Contraseña', { exact: true }).fill('otra-clave-9')
  await page.locator('.enviar-acceso').click()
  await expect(page.getByRole('alert').first()).toBeVisible()
  await expect(page.locator('#idea')).toHaveCount(0)
  await page.getByLabel('Correo').fill('no-es-un-correo'); await page.locator('.enviar-acceso').click()
  await expect(page.locator('#idea')).toHaveCount(0)
})

test('perfil: se abre desde el menú de la cuenta', async ({ page }) => {
  await abrir(page); await alta(page, { ia: true })
  await page.getByRole('button', { name: 'Tu cuenta' }).click(); await page.getByText('Mi perfil').click()
  await expect(page.getByRole('heading', { name: 'Mi perfil' })).toBeVisible()
  await expect(page.getByRole('menu')).toHaveCount(0)
  await sinFallosGraves(page)
})
