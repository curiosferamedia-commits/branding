import { describe, it, expect } from 'vitest'
import { estadoInicial, usarEstado, generar, nombreFinal, contraste, variante, FONDO_CLARO, FONDO_OSCURO, marcarElemento, tokens, logoSVG } from '../src/logica/marca'

describe('lógica de marca', () => {
  it('genera 5 nombres con elemento químico cuando se pide', () => {
    const E = estadoInicial(); usarEstado(E); E.idea = 'una app para que los fisioterapeutas preparen planes de ejercicios'; E.elemento = true
    generar([3]); expect(E.nombres.length).toBe(5); E.nombres.forEach(n => expect(marcarElemento(n.base)).not.toBeNull())
    E.nombre = E.nombres[0].base; expect(nombreFinal().plano).toMatch(/\[[A-Z][a-z]?\]/)
  })
  it('las variantes de color llegan a 4,5:1 en claro y oscuro', () => {
    const E = estadoInicial(); usarEstado(E); generar([5])
    for (const c of Object.values(E.colores)) { expect(contraste(variante(c, FONDO_CLARO), FONDO_CLARO)).toBeGreaterThanOrEqual(4.5); expect(contraste(variante(c, FONDO_OSCURO), FONDO_OSCURO)).toBeGreaterThanOrEqual(4.5) }
  })
  it('escapa el nombre en el SVG', () => {
    const E = estadoInicial(); usarEstado(E); generar([5]); E.nombre = 'a<script>'; expect(logoSVG('horizontal', 'claro')).not.toContain('<script>')
    expect(Object.keys(tokens())).toEqual(['marca', 'color', 'fuente', 'iconos', 'valores', 'formularios'])
  })
})
