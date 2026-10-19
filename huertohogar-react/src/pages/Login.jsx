import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import Mensaje from '../components/Mensaje'
import { useAuth } from '../hooks/useAuth'
import { useRedirigir } from '../hooks/useRedirigir'
import { obtenerUsuarios } from '../services/storage'
import { validarLogin } from '../utils/validaciones'

function Login() {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mensaje, setMensaje] = useState(null)
  const { iniciarSesion } = useAuth()
  const redirigir = useRedirigir()

  function enviarFormulario(event) {
    event.preventDefault()

    const datos = { correo: correo.trim(), contrasena }
    const error = validarLogin(datos)
    if (error) {
      setMensaje({ texto: error, tipo: 'error' })
      return
    }

    // Revisamos si el usuario existe (esto es solo una simulacion, no hay backend)
    const usuario = obtenerUsuarios().find((u) => u.correo === datos.correo && u.contrasena === datos.contrasena)
    if (!usuario) {
      setMensaje({ texto: 'Error: Correo o contraseña incorrectos.', tipo: 'error' })
      return
    }

    iniciarSesion(usuario)
    setMensaje({ texto: '¡Bienvenido/a de nuevo! Redirigiendo...', tipo: 'ok' })
    redirigir('/')
  }

  return (
    <Container as="main" className="py-5">
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card>
            <Card.Header className="text-center">
              <h1 className="h4 mb-0">Iniciar sesión</h1>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={enviarFormulario} noValidate>
                <Form.Group className="mb-3" controlId="correoLogin">
                  <Form.Label>Correo electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    value={correo}
                    onChange={(event) => setCorreo(event.target.value)}
                    placeholder="ejemplo@duoc.cl"
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="contrasenaLogin">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    value={contrasena}
                    onChange={(event) => setContrasena(event.target.value)}
                    placeholder="Entre 4 y 10 caracteres"
                  />
                </Form.Group>

                <Mensaje mensaje={mensaje} />

                <div className="d-grid">
                  <Button type="submit">Ingresar</Button>
                </div>
              </Form>

              <p className="text-center mt-3 mb-0">
                ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Login
