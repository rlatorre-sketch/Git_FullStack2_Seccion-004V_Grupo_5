export function formatearPrecio(numero) {
  return '$' + numero.toLocaleString('es-CL')
}

export function pintarEstrellas(calificacion) {
  return '★'.repeat(calificacion) + '☆'.repeat(5 - calificacion)
}
