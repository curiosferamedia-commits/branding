import { it, expect } from 'vitest'
// PR de prueba: este test falla a propósito para comprobar que la puerta bloquea la fusión. No se fusiona.
it('puerta de calidad', () => { expect(1).toBe(2) })
