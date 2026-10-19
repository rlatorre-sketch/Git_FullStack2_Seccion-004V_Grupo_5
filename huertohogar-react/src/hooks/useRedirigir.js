import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

// Devuelve una funcion que navega a otra ruta luego de unos milisegundos
// (para alcanzar a mostrar el mensaje de exito). Cancela el temporizador si el componente se desmonta.
export function useRedirigir() {
  const navigate = useNavigate()
  const temporizador = useRef(null)

  useEffect(() => () => clearTimeout(temporizador.current), [])

  return function redirigir(ruta, ms = 1000) {
    temporizador.current = setTimeout(() => navigate(ruta), ms)
  }
}
