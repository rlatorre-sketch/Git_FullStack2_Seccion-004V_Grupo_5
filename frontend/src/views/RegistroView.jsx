import { useState } from 'react'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/authService'
import { saveAuthSession } from '../utils/authSession'
import { getErrorMessage } from '../utils/getErrorMessage'
import { esCorreoDuocValido } from '../utils/validaciones'

function RegistroView() {
  const navigate = useNavigate()

  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmar: ''
  })

  const [errores, setErrores] = useState({})
  const [errorApi, setErrorApi] = useState('')
  const [enviando, setEnviando] = useState(false)

  function manejarCambio(event) {
    const { name, value } = event.target

    setFormulario({
      ...formulario,
      [name]: value
    })
  }

  function validar() {
    const nuevosErrores = {}

    if (formulario.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'Ingresa al menos 3 caracteres'
    }

    if (!esCorreoDuocValido(formulario.email)) {
      nuevosErrores.email = 'El correo debe ser institucional (@duocuc.cl)'
    }

    if (formulario.password.length < 6) {
      nuevosErrores.password = 'La contraseña debe tener 6 caracteres'
    }

    if (formulario.password !== formulario.confirmar) {
      nuevosErrores.confirmar = 'Las contraseñas no coinciden'
    }

    return nuevosErrores
  }

  async function registrar(event) {
    event.preventDefault()

    const nuevosErrores = validar()
    setErrores(nuevosErrores)
    setErrorApi('')

    if (Object.keys(nuevosErrores).length > 0) {
      return
    }

    setEnviando(true)

    try {
      const respuesta = await authService.registro({
        nombre: formulario.nombre.trim(),
        email: formulario.email.trim(),
        password: formulario.password
      })

      // El backend devuelve el token: el usuario queda con sesión iniciada
      saveAuthSession(respuesta)
      navigate('/', { replace: true })
    } catch (error) {
      if (error.response?.status === 409) {
        setErrores({ email: getErrorMessage(error) })
      } else {
        setErrorApi(getErrorMessage(error))
      }
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Container className="py-4 form-container">
      <h1>Registro</h1>

      {errorApi && <Alert variant="danger">{errorApi}</Alert>}

      <Form onSubmit={registrar}>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            name="nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            isInvalid={!!errores.nombre}
          />
          <Form.Control.Feedback type="invalid">
            {errores.nombre}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Correo (@duocuc.cl)</Form.Label>
          <Form.Control
            type="email"
            name="email"
            placeholder="usuario@duocuc.cl"
            value={formulario.email}
            onChange={manejarCambio}
            isInvalid={!!errores.email}
          />
          <Form.Control.Feedback type="invalid">
            {errores.email}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            name="password"
            value={formulario.password}
            onChange={manejarCambio}
            isInvalid={!!errores.password}
          />
          <Form.Control.Feedback type="invalid">
            {errores.password}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Confirmar contraseña</Form.Label>
          <Form.Control
            type="password"
            name="confirmar"
            value={formulario.confirmar}
            onChange={manejarCambio}
            isInvalid={!!errores.confirmar}
          />
          <Form.Control.Feedback type="invalid">
            {errores.confirmar}
          </Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" variant="success" disabled={enviando}>
          {enviando ? 'Registrando…' : 'Registrarme'}
        </Button>
      </Form>
    </Container>
  )
}

export default RegistroView
