import { createContext, useContext, useEffect, useState } from 'react'
import {
  AUTH_EVENT,
  clearAuthSession,
  getAuthSession
} from '../utils/authSession'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getAuthSession)

  // Se entera de los cambios de sesión (login, logout, token rechazado)
  useEffect(() => {
    const actualizar = () => setSession(getAuthSession())

    window.addEventListener(AUTH_EVENT, actualizar)
    return () => window.removeEventListener(AUTH_EVENT, actualizar)
  }, [])

  // Cierra la sesión cuando el token vence
  useEffect(() => {
    if (!session) return

    const temporizador = window.setTimeout(
      clearAuthSession,
      Math.max(0, session.expiresAt - Date.now())
    )

    return () => window.clearTimeout(temporizador)
  }, [session])

  const usuario = session?.usuario ?? null
  const esAdmin = usuario?.rolNombre === 'ADMIN'

  return (
    <AuthContext.Provider
      value={{ session, usuario, esAdmin, logout: clearAuthSession }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
