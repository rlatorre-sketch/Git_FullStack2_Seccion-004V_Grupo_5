// 1. Función para aumentar la cantidad de productos (Integrante 1)
export function incrementarCantidad(cantidadActual, stockDisponible = 99) {
  if (cantidadActual < stockDisponible) {
    return cantidadActual + 1
  }
  return cantidadActual
}

// 2. Función para descontar la cantidad de productos sin bajar de 1 (Integrante 2)
export function descontarCantidad(cantidadActual) {
  if (cantidadActual > 1) {
    return cantidadActual - 1
  }
  return 1
}

// 3. Función para obligar a usar correo @duocuc.cl (Integrante 3)
export function esCorreoDuocValido(email) {
  if (!email || typeof email !== 'string') {
    return false
  }
  const correoLimpio = email.trim().toLowerCase()
  return (
    correoLimpio.endsWith('@duocuc.cl') &&
    correoLimpio.length > '@duocuc.cl'.length
  )
}