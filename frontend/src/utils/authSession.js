const STORAGE_KEY = 'huertohogar.auth'
export const AUTH_EVENT = 'huertohogar-auth-changed'

// Devuelve la sesión solo si tiene el formato esperado y el token no venció
export function getAuthSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(STORAGE_KEY))

    if (
      typeof session?.accessToken === 'string' &&
      Number.isFinite(session.expiresAt) &&
      session.expiresAt > Date.now()
    ) {
      return session
    }
  } catch {
    // Un dato mal formado se trata como una sesión cerrada
  }

  return null
}

// response es la respuesta de /auth/login o /auth/register
export function saveAuthSession(response) {
  const session = {
    accessToken: response.accessToken,
    expiresAt: Date.now() + response.expiresIn * 1000,
    usuario: response.usuario
  }

  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  window.dispatchEvent(new Event(AUTH_EVENT))
}

export function clearAuthSession() {
  sessionStorage.removeItem(STORAGE_KEY)
  window.dispatchEvent(new Event(AUTH_EVENT))
}
