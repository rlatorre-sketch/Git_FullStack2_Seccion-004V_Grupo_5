import { describe, expect, test } from 'vitest'
import {
  descontarCantidad,
  esCorreoDuocValido,
  incrementarCantidad
} from './validaciones'

describe('Pruebas Unitarias HuertoHogar', () => {
  // PRUEBA 1 (Integrante 1): Agregar cantidad de productos
  test('1. Debe incrementar la cantidad de productos en 1 sin superar el stock', () => {
    const resultado = incrementarCantidad(1, 10)
    expect(resultado).toBe(2)

    // Si ya alcanzó el stock máximo (10), no debe pasar a 11
    const enLimite = incrementarCantidad(10, 10)
    expect(enLimite).toBe(10)
  })

  // PRUEBA 2 (Integrante 2): Descontar cantidad de productos
  test('2. Debe descontar la cantidad de productos en 1 sin bajar de 1', () => {
    const resultado = descontarCantidad(3)
    expect(resultado).toBe(2)

    // Si está en 1, no debe permitir bajar a 0 ni números negativos
    const enMinimo = descontarCantidad(1)
    expect(enMinimo).toBe(1)
  })

  // PRUEBA 3 (Integrante 3): Validar correo @duocuc.cl
  test('3. Debe aceptar correos @duocuc.cl y rechazar gmail o hotmail', () => {
    expect(esCorreoDuocValido('alumno@duocuc.cl')).toBe(true)
    expect(esCorreoDuocValido('usuario@gmail.com')).toBe(false)
    expect(esCorreoDuocValido('usuario@hotmail.com')).toBe(false)
  })
})