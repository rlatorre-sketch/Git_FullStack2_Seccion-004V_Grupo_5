// Mensaje de error / exito bajo un formulario. `mensaje` es null o { texto, tipo: 'error' | 'ok' }.
function Mensaje({ mensaje, className = 'mb-3' }) {
  if (!mensaje) return null

  const color = mensaje.tipo === 'ok' ? 'text-success' : 'text-danger'
  return (
    <p className={`fw-bold text-center ${className} ${color}`} role={mensaje.tipo === 'ok' ? 'status' : 'alert'}>
      {mensaje.texto}
    </p>
  )
}

export default Mensaje
