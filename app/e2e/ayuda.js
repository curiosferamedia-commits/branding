import { expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

export const correo = () => `prueba${Date.now()}${Math.floor(Math.random() * 1e4)}@ejemplo.com`
export const CLAVE = 'clave-segura-1'

/** Espera a que termine la pantalla de carga. */
export async function abrir(page) {
  await page.goto('/')
  await expect(page.locator('.carga')).toHaveCount(0, { timeout: 20000 })
}
/** Crea una cuenta con correo y completa la bienvenida (sin IA). */
export async function alta(page, { email = correo(), ia = false } = {}) {
  await page.getByRole('button', { name: /Crea una/ }).click()
  await page.getByLabel('Correo').fill(email)
  await page.getByLabel('Contraseña', { exact: true }).fill(CLAVE)
  await page.locator('.enviar-acceso').click()
  await page.getByLabel('Tu nombre').fill('Marta López'); await page.locator('.seguir').click()
  await page.locator('.seguir').click() // foto: saltar
  await page.locator('.opcion', { hasText: ia ? 'Sí, con IA' : 'No, sin IA' }).click(); await page.locator('.seguir').click()
  await page.locator('.seguir').click() // tema
  await expect(page.locator('#idea')).toBeVisible()
  return email
}
/** Fallos graves de accesibilidad (serious y critical) rompen el test. */
export async function sinFallosGraves(page) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  const graves = r.violations.filter(v => ['serious', 'critical'].includes(v.impact)).map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(' | ')}`)
  expect(graves).toEqual([])
}
/** Título de la sección visible (con la transición terminada). */
export const titulo = page => page.locator('.paso-actual h1').last()
