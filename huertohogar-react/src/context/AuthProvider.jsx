import { useState } from 'react'
import { AuthContext } from './auth'
import { borrarSesion, guardarSesion, obtenerSesion } from '../services/storage'

function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(obtenerSesion)

  function iniciarSesion(usuario) {
    guardarSesion(usuario)
    setSesion(obtenerSesion())
  }

  function cerrarSesion() {
    borrarSesion()
    setSesion(null)
  }

  return (
    <AuthContext.Provider value={{ sesion, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
