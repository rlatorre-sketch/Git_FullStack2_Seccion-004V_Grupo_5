import { useState } from 'react'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { esCorreoDuocValido } from '../utils/validaciones'

function LoginView() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function iniciarSesion(event) {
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

    const usuarios = JSON.parse(
      localStorage.getItem('usuarios') || '[]'
    )

    const usuarioRegistrado = usuarios.find(
      (usuario) =>
        usuario.email === email && usuario.password === password
    )

    const esAdmin =
      email === 'admin@duocuc.cl' && password === '123456'

    if (!usuarioRegistrado && !esAdmin) {
      setError('Correo o contraseña incorrectos')
      return
    }

    const usuarioSesion = esAdmin
      ? {
          nombre: 'Administrador',
          email: 'admin@duocuc.cl',
          rol: 'admin'
        }
      : usuarioRegistrado

    sessionStorage.setItem(
      'usuarioSesion',
      JSON.stringify(usuarioSesion)
    )

    if (usuarioSesion.rol === 'admin') {
      navigate('/admin/productos')
    } else {
      navigate('/')
    }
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

        <Button type="submit" variant="success">
          Iniciar sesión
        </Button>
      </Form>
    </Container>
  )
}

export default LoginView