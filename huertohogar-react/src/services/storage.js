// Simulacion de "base de datos" usando localStorage (todavia no hay backend)
import { productos } from '../data/tienda'

const CLAVE_USUARIOS = 'huertohogar_usuarios'
const CLAVE_SESION = 'huertohogar_sesion'
const CLAVE_RESENAS = 'huertohogar_resenas'
const CLAVE_DESCUENTOS = 'huertohogar_descuentos'
const CLAVE_PRODUCTOS_ADMIN = 'huertohogar_productos_admin'

function leer(clave) {
  try {
    return JSON.parse(localStorage.getItem(clave))
  } catch {
    return null
  }
}

function guardar(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor))
}

// -------- Usuarios y sesion --------

export function obtenerUsuarios() {
  return leer(CLAVE_USUARIOS) || []
}

export function guardarUsuarios(lista) {
  guardar(CLAVE_USUARIOS, lista)
}

export function obtenerSesion() {
  return leer(CLAVE_SESION)
}

export function guardarSesion(usuario) {
  guardar(CLAVE_SESION, {
    nombre: usuario.nombre,
    correo: usuario.correo,
    rol: usuario.rol || 'Cliente',
  })
}

export function borrarSesion() {
  localStorage.removeItem(CLAVE_SESION)
}

// -------- Reseñas --------

export function obtenerResenas() {
  const guardadas = leer(CLAVE_RESENAS)
  if (guardadas) return guardadas

  // reseñas de ejemplo la primera vez que se abre la vista
  const iniciales = [
    { id: 'r1', producto: 'Manzanas Fuji', nombre: 'Camila R.', calificacion: 5, comentario: 'Muy frescas y dulces, llegaron rapido.', estado: 'aprobada' },
    { id: 'r2', producto: 'Miel Organica', nombre: 'Pedro S.', calificacion: 4, comentario: 'Excelente sabor, un poco cara pero vale la pena.', estado: 'aprobada' },
  ]
  guardar(CLAVE_RESENAS, iniciales)
  return iniciales
}

export function guardarResenas(lista) {
  guardar(CLAVE_RESENAS, lista)
}

// las reseñas nuevas quedan "pendiente" hasta que un administrador las apruebe
export function agregarResena(resena) {
  const lista = obtenerResenas()
  lista.push({ ...resena, id: 'r' + Date.now(), estado: 'pendiente' })
  guardarResenas(lista)
}

// -------- Descuentos --------

export function obtenerDescuentos() {
  const guardados = leer(CLAVE_DESCUENTOS)
  if (guardados) return guardados

  const iniciales = [
    { codigo: 'VERANO10', porcentaje: 10, categoria: 'Frutas Frescas', fechaInicio: '2026-01-01', fechaFin: '2026-03-31' },
    { codigo: 'ORGANICO15', porcentaje: 15, categoria: 'Productos Organicos', fechaInicio: '2026-02-01', fechaFin: '2026-04-30' },
  ]
  guardar(CLAVE_DESCUENTOS, iniciales)
  return iniciales
}

export function guardarDescuentos(lista) {
  guardar(CLAVE_DESCUENTOS, lista)
}

// -------- Productos (version editable para el panel admin) --------
// Se parte con el mismo listado de data/tienda.js y desde ahi el admin puede editarlo.

export function obtenerProductosAdmin() {
  const guardados = leer(CLAVE_PRODUCTOS_ADMIN)
  if (guardados) return guardados

  guardar(CLAVE_PRODUCTOS_ADMIN, productos)
  return productos
}

export function guardarProductosAdmin(lista) {
  guardar(CLAVE_PRODUCTOS_ADMIN, lista)
}
