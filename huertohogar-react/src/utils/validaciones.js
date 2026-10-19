// Validaciones de todos los formularios del sitio.
// Cada funcion devuelve el primer mensaje de error que encuentra, o '' si todo esta bien.

export const DOMINIOS_PERMITIDOS = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com']

const MENSAJE_DOMINIOS = 'Error: Solo se admiten correos @duoc.cl, @profesor.duoc.cl y @gmail.com.'

export function correoTieneDominioValido(correo) {
  return DOMINIOS_PERMITIDOS.some((dominio) => correo.endsWith(dominio))
}

function contrasenaTieneLargoValido(contrasena) {
  return contrasena.length >= 4 && contrasena.length <= 10
}

function telefonoEsValido(telefono) {
  return /^[0-9]{8,9}$/.test(telefono)
}

// -------- Registro de usuario --------

export function validarRegistro(datos, usuarios) {
  const { nombre, correo, contrasena, confirmarContrasena, telefono, direccion } = datos

  if (nombre === '') return 'Error: El nombre es obligatorio.'
  if (nombre.length > 100) return 'Error: El nombre no puede superar los 100 caracteres.'

  if (correo === '') return 'Error: El correo es obligatorio.'
  if (correo.length > 100) return 'Error: El correo no puede superar los 100 caracteres.'
  if (!correoTieneDominioValido(correo)) return MENSAJE_DOMINIOS
  if (usuarios.some((u) => u.correo === correo)) return 'Error: Ese correo ya está registrado.'

  if (contrasena === '') return 'Error: La contraseña es obligatoria.'
  if (!contrasenaTieneLargoValido(contrasena)) return 'Error: La contraseña debe tener entre 4 y 10 caracteres.'
  if (contrasena !== confirmarContrasena) return 'Error: Las contraseñas no coinciden.'

  // el telefono es opcional, pero si lo escriben debe ser valido
  if (telefono !== '' && !telefonoEsValido(telefono)) return 'Error: El teléfono debe tener entre 8 y 9 dígitos.'

  // la direccion es obligatoria para el envio de pedidos
  if (direccion === '') return 'Error: La dirección es obligatoria.'

  return ''
}

// -------- Login --------

export function validarLogin({ correo, contrasena }) {
  if (correo === '') return 'Error: El correo es obligatorio.'
  if (!correoTieneDominioValido(correo)) {
    return 'Error: Ingrese un dominio de correo permitido (@duoc.cl, @profesor.duoc.cl, @gmail.com).'
  }
  if (contrasena === '') return 'Error: La contraseña es obligatoria.'
  if (!contrasenaTieneLargoValido(contrasena)) return 'Error: La contraseña debe tener entre 4 y 10 caracteres.'

  return ''
}

// -------- Contacto --------

export function validarContacto({ nombre, correo, comentario }) {
  if (nombre === '') return 'Error: El nombre es obligatorio.'
  if (nombre.length > 100) return 'Error: El nombre no puede superar los 100 caracteres.'

  if (correo === '') return 'Error: El correo es obligatorio.'
  if (correo.length > 100) return 'Error: El correo no puede superar los 100 caracteres.'
  if (!correoTieneDominioValido(correo)) return MENSAJE_DOMINIOS

  if (comentario === '') return 'Error: El comentario es obligatorio.'
  if (comentario.length > 500) return 'Error: El comentario no puede superar los 500 caracteres.'

  return ''
}

// -------- Reseñas --------

export function validarResena({ nombre, producto, calificacion, comentario }) {
  if (nombre === '') return 'Error: Debes ingresar tu nombre.'
  if (producto === '') return 'Error: Debes seleccionar un producto.'
  if (calificacion === '') return 'Error: Debes seleccionar una calificación.'
  if (comentario === '') return 'Error: El comentario es obligatorio.'
  if (comentario.length > 300) return 'Error: El comentario no puede superar los 300 caracteres.'

  return ''
}

// -------- Admin: producto --------
// `codigoEdicion` viene solo cuando se esta editando un producto existente.

export function validarProducto(datos, productos, codigoEdicion) {
  const { codigo, nombre, categoria, precio, stock, unidad } = datos

  if (codigo === '') return 'Error: El código es obligatorio.'
  if (nombre === '') return 'Error: El nombre es obligatorio.'
  if (categoria === '') return 'Error: Debes seleccionar una categoría.'
  if (precio === '' || isNaN(precio) || Number(precio) <= 0) return 'Error: El precio debe ser un número mayor a 0.'
  if (stock === '' || isNaN(stock) || Number(stock) < 0) return 'Error: El stock debe ser un número igual o mayor a 0.'
  if (unidad === '') return 'Error: Debes indicar la unidad de venta.'

  // producto nuevo: el codigo no puede repetirse
  if (!codigoEdicion && productos.some((p) => p.codigo === codigo)) {
    return 'Error: Ya existe un producto con ese código.'
  }

  return ''
}

// -------- Admin: usuario --------
// `correoEdicion` viene solo al editar; ahi la contraseña en blanco significa "conservar la anterior".

export function validarUsuarioAdmin(datos, usuarios, correoEdicion) {
  const { nombre, correo, telefono, contrasena } = datos

  if (nombre === '') return 'Error: El nombre es obligatorio.'
  if (correo === '') return 'Error: El correo es obligatorio.'
  if (!correoTieneDominioValido(correo)) return MENSAJE_DOMINIOS
  if (telefono !== '' && !telefonoEsValido(telefono)) return 'Error: El teléfono debe tener entre 8 y 9 dígitos.'

  if (correoEdicion) {
    const existente = usuarios.find((u) => u.correo === correoEdicion)
    const contrasenaFinal = contrasena !== '' ? contrasena : existente.contrasena
    if (!contrasenaTieneLargoValido(contrasenaFinal)) return 'Error: La contraseña debe tener entre 4 y 10 caracteres.'
    return ''
  }

  if (!contrasenaTieneLargoValido(contrasena)) return 'Error: La contraseña debe tener entre 4 y 10 caracteres.'
  if (usuarios.some((u) => u.correo === correo)) return 'Error: Ya existe un usuario con ese correo.'

  return ''
}

// -------- Admin: descuento --------

export function validarDescuento(datos, descuentos) {
  const { codigo, porcentaje, categoria, fechaInicio, fechaFin } = datos

  if (codigo === '') return 'Error: El código del descuento es obligatorio.'
  if (descuentos.some((d) => d.codigo === codigo)) return 'Error: Ya existe un descuento con ese código.'
  if (porcentaje === '' || isNaN(porcentaje) || Number(porcentaje) < 1 || Number(porcentaje) > 99) {
    return 'Error: El porcentaje debe ser un número entre 1 y 99.'
  }
  if (categoria === '') return 'Error: Debes seleccionar una categoría.'
  if (fechaInicio === '' || fechaFin === '') return 'Error: Debes indicar la fecha de inicio y de término.'
  if (fechaFin < fechaInicio) return 'Error: La fecha de término no puede ser antes que la de inicio.'

  return ''
}
