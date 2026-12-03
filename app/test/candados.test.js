import { describe, it, expect } from 'vitest'
import { estadoInicial, usarEstado, generar, mezcla, tonosDe, peticionLogo, css, vuetify, slug, texto } from '../src/logica/marca'

const nuevo = () => { const E = estadoInicial(); usarEstado(E); E.idea = 'una app para que los fisioterapeutas preparen planes de ejercicios'; return E }

describe('candados', () => {
  it('un valor bloqueado se queda al pedir otra propuesta', () => {
    const E = nuevo(); generar([4]); E.valores[1].bloq.nombre = true; const fijo = E.valores[1].nombre
    for (let i = 0; i < 10; i++) { generar([4]); expect(E.valores[1].nombre).toBe(fijo) }
    expect(new Set(E.valores.map(v => v.nombre)).size).toBe(5)
  })
  it('un satélite bloqueado se queda', () => {
    const E = nuevo(); generar([4]); E.valores[0].bloq.sat[2] = true; const s = E.valores[0].satelites[2]
    generar([4]); expect(E.valores[0].satelites[2]).toBe(s)
  })
  it('un color bloqueado se queda y el resto cambia', () => {
    const E = nuevo(); generar([5]); E.bloqColores.primario = true; const p = E.colores.primario, s = E.colores.secundario
    let cambio = false; for (let i = 0; i < 5; i++) { generar([5]); expect(E.colores.primario).toBe(p); if (E.colores.secundario !== s) cambio = true }
    expect(cambio).toBe(true)
  })
  it('un paso bloqueado no se regenera', () => {
    const E = nuevo(); generar([6]); E.locks[6] = true; const t = E.tipo
    for (let i = 0; i < 10; i++) { generar([6]); expect(E.tipo).toBe(t) }
  })
})

describe('tonos y exportación', () => {
  it('mezcla en los extremos', () => {
    expect(mezcla('#336699', '#FFFFFF', 0)).toBe('#336699'); expect(mezcla('#336699', '#FFFFFF', 100)).toBe('#FFFFFF'); expect(mezcla('#336699', '#000000', 100)).toBe('#000000')
  })
  it('tonos con el porcentaje elegido', () => {
    const E = nuevo(); generar([5]); E.tonos.primario = { claro: 50, oscuro: 10 }
    const t = tonosDe('primario'); expect(t.pctClaro).toBe(50); expect(t.claro).toBe(mezcla(E.colores.primario, '#FFFFFF', 50)); expect(t.oscuro).toBe(mezcla(E.colores.primario, '#000000', 10))
  })
  it('CSS y tema de Vuetify incluyen los tonos', () => {
    const E = nuevo(); generar([5, 6, 7]); E.nombre = 'Ejercea'
    expect(css()).toContain('--color-primario-tono-claro'); expect(vuetify()).toContain("'primary-lighten-1'"); expect(slug()).toBe('ejercea')
  })
  it('texto sobre fondo elige el de más contraste', () => { expect(texto('#000000')).toBe('#FFFFFF'); expect(texto('#FFFFFF')).toBe('#111111') })
})

describe('logotipo con IA', () => {
  it('la petición lleva solo la marca del usuario y las tres versiones', () => {
    const E = nuevo(); generar([4, 5]); E.nombre = 'Ejercea'
    const p = peticionLogo('más redondo'); expect(p.variantes).toEqual(['horizontal', 'vertical', 'icono']); expect(p.cambio).toBe('más redondo')
    expect(JSON.stringify(p)).not.toMatch(/Curiosfera|Quantiverso|gato/i)
  })
  it('otra propuesta descarta el logotipo de IA', () => {
    const E = nuevo(); E.logoIA = { horizontal: 'a', vertical: 'b', icono: 'c' }; generar([8]); expect(E.logoIA).toBeNull()
  })
})
