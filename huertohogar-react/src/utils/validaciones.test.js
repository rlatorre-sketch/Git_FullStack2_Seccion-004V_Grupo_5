import { describe, expect, test } from 'vitest'
import {
  correoTieneDominioValido,
  validarContacto,
  validarDescuento,
  validarLogin,
  validarProducto,
  validarRegistro,
  validarResena,
  validarUsuarioAdmin,
} from './validaciones'

const registroValido = {
  nombre: 'Juanito Pérez',
  correo: 'juan@duoc.cl',
  contrasena: 'abcd',
  confirmarContrasena: 'abcd',
  telefono: '',
  direccion: 'Calle 1',
}

describe('correoTieneDominioValido', () => {
  test('acepta los dominios permitidos y rechaza el resto', () => {
    expect(correoTieneDominioValido('a@duoc.cl')).toBe(true)
    expect(correoTieneDominioValido('a@profesor.duoc.cl')).toBe(true)
    expect(correoTieneDominioValido('a@gmail.com')).toBe(true)
    expect(correoTieneDominioValido('a@hotmail.com')).toBe(false)
  })
})

describe('validarRegistro', () => {
  test('datos correctos no producen error', () => {
    expect(validarRegistro(registroValido, [])).toBe('')
  })

  test('rechaza nombre vacío, correo de otro dominio y correo repetido', () => {
    expect(validarRegistro({ ...registroValido, nombre: '' }, [])).toMatch('nombre es obligatorio')
    expect(validarRegistro({ ...registroValido, correo: 'a@hotmail.com' }, [])).toMatch('Solo se admiten')
    expect(validarRegistro(registroValido, [{ correo: 'juan@duoc.cl' }])).toMatch('ya está registrado')
  })

  test('valida largo y coincidencia de contraseña, teléfono y dirección', () => {
    expect(validarRegistro({ ...registroValido, contrasena: 'abc', confirmarContrasena: 'abc' }, [])).toMatch('entre 4 y 10')
    expect(validarRegistro({ ...registroValido, confirmarContrasena: 'xxxx' }, [])).toMatch('no coinciden')
    expect(validarRegistro({ ...registroValido, telefono: '123' }, [])).toMatch('8 y 9 dígitos')
    expect(validarRegistro({ ...registroValido, telefono: '987654321' }, [])).toBe('')
    expect(validarRegistro({ ...registroValido, direccion: '' }, [])).toMatch('dirección es obligatoria')
  })
})

describe('validarLogin', () => {
  test('exige correo permitido y contraseña de 4 a 10 caracteres', () => {
    expect(validarLogin({ correo: '', contrasena: 'abcd' })).toMatch('correo es obligatorio')
    expect(validarLogin({ correo: 'a@hotmail.com', contrasena: 'abcd' })).toMatch('dominio')
    expect(validarLogin({ correo: 'a@gmail.com', contrasena: '' })).toMatch('contraseña es obligatoria')
    expect(validarLogin({ correo: 'a@gmail.com', contrasena: 'ab' })).toMatch('entre 4 y 10')
    expect(validarLogin({ correo: 'a@gmail.com', contrasena: 'abcd' })).toBe('')
  })
})

describe('validarContacto', () => {
  test('valida largo máximo del comentario', () => {
    const base = { nombre: 'Ana', correo: 'ana@gmail.com', comentario: 'Hola' }
    expect(validarContacto(base)).toBe('')
    expect(validarContacto({ ...base, comentario: 'x'.repeat(501) })).toMatch('500 caracteres')
    expect(validarContacto({ ...base, comentario: '' })).toMatch('comentario es obligatorio')
  })
})

describe('validarResena', () => {
  test('exige todos los campos y máximo 300 caracteres', () => {
    const base = { nombre: 'Ana', producto: 'Miel Organica', calificacion: '5', comentario: 'Rica' }
    expect(validarResena(base)).toBe('')
    expect(validarResena({ ...base, producto: '' })).toMatch('seleccionar un producto')
    expect(validarResena({ ...base, calificacion: '' })).toMatch('calificación')
    expect(validarResena({ ...base, comentario: 'x'.repeat(301) })).toMatch('300 caracteres')
  })
})

describe('validarProducto', () => {
  const base = { codigo: 'FR004', nombre: 'Peras', categoria: 'Frutas Frescas', precio: '1500', stock: '0', unidad: 'kilo' }

  test('acepta stock 0 pero no precio 0', () => {
    expect(validarProducto(base, [])).toBe('')
    expect(validarProducto({ ...base, precio: '0' }, [])).toMatch('precio')
  })

  test('el código no puede repetirse al crear, pero sí existir al editar', () => {
    const lista = [{ codigo: 'FR004' }]
    expect(validarProducto(base, lista)).toMatch('Ya existe')
    expect(validarProducto(base, lista, 'FR004')).toBe('')
  })
})

describe('validarUsuarioAdmin', () => {
  const base = { nombre: 'Ana', correo: 'ana@gmail.com', telefono: '', contrasena: 'abcd' }

  test('al crear exige contraseña y correo no repetido', () => {
    expect(validarUsuarioAdmin(base, [])).toBe('')
    expect(validarUsuarioAdmin({ ...base, contrasena: '' }, [])).toMatch('entre 4 y 10')
    expect(validarUsuarioAdmin(base, [{ correo: 'ana@gmail.com' }])).toMatch('Ya existe')
  })

  test('al editar, la contraseña en blanco conserva la anterior', () => {
    const lista = [{ correo: 'ana@gmail.com', contrasena: 'clave1' }]
    expect(validarUsuarioAdmin({ ...base, contrasena: '' }, lista, 'ana@gmail.com')).toBe('')
    expect(validarUsuarioAdmin({ ...base, contrasena: 'ab' }, lista, 'ana@gmail.com')).toMatch('entre 4 y 10')
  })
})

describe('validarDescuento', () => {
  const base = { codigo: 'OTONO20', porcentaje: '20', categoria: 'Frutas Frescas', fechaInicio: '2026-03-01', fechaFin: '2026-03-31' }

  test('acepta un descuento válido', () => {
    expect(validarDescuento(base, [])).toBe('')
  })

  test('rechaza código repetido, porcentaje fuera de rango y fechas invertidas', () => {
    expect(validarDescuento(base, [{ codigo: 'OTONO20' }])).toMatch('Ya existe')
    expect(validarDescuento({ ...base, porcentaje: '100' }, [])).toMatch('entre 1 y 99')
    expect(validarDescuento({ ...base, fechaFin: '2026-02-01' }, [])).toMatch('no puede ser antes')
    expect(validarDescuento({ ...base, fechaInicio: '' }, [])).toMatch('fecha de inicio')
  })
})
