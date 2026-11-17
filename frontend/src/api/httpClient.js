import axios from 'axios'
import { clearAuthSession, getAuthSession } from '../utils/authSession'

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000
})

// Agrega el token Bearer a las peticiones protegidas
httpClient.interceptors.request.use((config) => {
  const session = getAuthSession()
  const esPublica =
    config.url === '/auth/login' || config.url === '/auth/register'

  if (session && !esPublica) {
    config.headers.Authorization = 'Bearer ' + session.accessToken
    config.sessionToken = session.accessToken
  }

  return config
})

// Si el token activo es rechazado (401), se limpia la sesión
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const tokenEnviado = error.config?.sessionToken
    const tokenActual = getAuthSession()?.accessToken

    if (
      error.response?.status === 401 &&
      tokenEnviado &&
      tokenEnviado === tokenActual
    ) {
      clearAuthSession()
    }

    return Promise.reject(error)
  }
)
