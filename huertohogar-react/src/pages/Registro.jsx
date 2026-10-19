import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import Mensaje from '../components/Mensaje'
import { guardarUsuarios, obtenerUsuarios } from '../services/storage'
import { validarRegistro } from '../utils/validaciones'

const VACIO = {
  nombre: '',
  correo: '',
  contrasena: '',
  confirmarContrasena: '',
  telefono: '',
  direccion: '',
}

function Registro() {
  const [datos, setDatos] = useState(VACIO)
  const [mensaje, setMensaje] = useState(null)

  function cambiar(event) {
    setDatos({ ...datos, [event.target.name]: event.target.value })
  }

  function enviarFormulario(event) {
    event.preventDefault()

    const limpios = {
      ...datos,
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim(),
      telefono: datos.telefono.trim(),
      direccion: datos.direccion.trim(),
    }

    const usuarios = obtenerUsuarios()
    const error = validarRegistro(limpios, usuarios)
    if (error) {
      setMensaje({ texto: error, tipo: 'error' })
      return
    }

    const { nombre, correo, contrasena, telefono, direccion } = limpios
    guardarUsuarios([...usuarios, { nombre, correo, contrasena, telefono, direccion, rol: 'Cliente' }])

    setMensaje({ texto: '¡Registro exitoso! Ya puedes iniciar sesión.', tipo: 'ok' })
    setDatos(VACIO)
  }

  return (
    <Container as="main" className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card>
            <Card.Header className="text-center">
              <h1 className="h4 mb-0">Crear cuenta</h1>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">
                Únete a nuestra tienda virtual y visita tu huerto desde la comodidad de tu casa.
              </p>

              <Form onSubmit={enviarFormulario} noValidate>
                <Form.Group className="mb-3" controlId="nombreCompleto">
                  <Form.Label>Nombre completo</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombre"
                    value={datos.nombre}
                    onChange={cambiar}
                    placeholder="Ej: Juanito Pérez"
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="correo">
                  <Form.Label>Correo electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    name="correo"
                    value={datos.correo}
                    onChange={cambiar}
                    placeholder="ejemplo@duoc.cl"
                  />
                  <Form.Text>Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com.</Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="contrasena">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="contrasena"
                    value={datos.contrasena}
                    onChange={cambiar}
                    placeholder="Entre 4 y 10 caracteres"
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="confirmarContrasena">
                  <Form.Label>Confirmar contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmarContrasena"
                    value={datos.confirmarContrasena}
                    onChange={cambiar}
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="telefono">
                  <Form.Label>Teléfono (opcional)</Form.Label>
                  <Form.Control
                    type="tel"
                    name="telefono"
                    value={datos.telefono}
                    onChange={cambiar}
                    placeholder="Ej: 987654321"
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="direccion">
                  <Form.Label>Dirección de entrega</Form.Label>
                  <Form.Control
                    type="text"
                    name="direccion"
                    value={datos.direccion}
                    onChange={cambiar}
                    placeholder="Calle, número, comuna"
                  />
                </Form.Group>

                <Mensaje mensaje={mensaje} />

                <div className="d-grid">
                  <Button type="submit">Registrarme</Button>
                </div>
              </Form>

              <p className="text-center mt-3 mb-0">
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Registro
