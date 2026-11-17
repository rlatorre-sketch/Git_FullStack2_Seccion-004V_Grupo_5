import { useState } from 'react'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { authService } from '../services/authService'
import { saveAuthSession } from '../utils/authSession'
import { getErrorMessage } from '../utils/getErrorMessage'
import { esCorreoDuocValido } from '../utils/validaciones'

function LoginView() {
  const location = useLocation()
  const { session, esAdmin } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function iniciarSesion(event) {
    event.preventDefault()
    setError('')

    if (!esCorreoDuocValido(email)) {
      setError('Debes iniciar sesión con un correo institucional @duocuc.cl')
      return
    }

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }

    setEnviando(true)

    try {
      const respuesta = await authService.login(email.trim(), password)

      // Al guardar la sesión, el <Navigate> de abajo redirige según el rol
      saveAuthSession(respuesta)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setEnviando(false)
    }
  }

  if (session) {
    const destino = esAdmin ? '/admin/productos' : location.state?.from || '/'
    return <Navigate to={destino} replace />
  }

  return (
    <Container className="py-4 form-container">
      <h1>Login</h1>

      <Alert variant="secondary">
        Usuario administrador de prueba (dominio Duoc):
        <br />
        <strong>admin@duocuc.cl</strong> / <strong>123456</strong>
      </Alert>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={iniciarSesion}>
        <Form.Group className="mb-3">
          <Form.Label>Correo institucional</Form.Label>
          <Form.Control
            type="email"
            placeholder="ejemplo@duocuc.cl"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Form.Group>

        <Button type="submit" variant="success" disabled={enviando}>
          {enviando ? 'Ingresando…' : 'Iniciar sesión'}
        </Button>
      </Form>
    </Container>
  )
}

export default LoginView
