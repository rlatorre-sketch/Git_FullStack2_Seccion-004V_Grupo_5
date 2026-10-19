import { useState } from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import Mensaje from '../components/Mensaje'
import { validarContacto } from '../utils/validaciones'

const VACIO = { nombre: '', correo: '', comentario: '' }

function Contacto() {
  const [datos, setDatos] = useState(VACIO)
  const [mensaje, setMensaje] = useState(null)

  function cambiar(event) {
    setDatos({ ...datos, [event.target.name]: event.target.value })
  }

  function enviarFormulario(event) {
    event.preventDefault()

    const limpios = {
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim(),
      comentario: datos.comentario.trim(),
    }

    const error = validarContacto(limpios)
    if (error) {
      setMensaje({ texto: error, tipo: 'error' })
      return
    }

    setMensaje({ texto: '¡Mensaje enviado con éxito! Te contactaremos pronto.', tipo: 'ok' })
    setDatos(VACIO)
  }

  return (
    <Container as="main" className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <h1 className="text-center">Contacto HuertoHogar</h1>
          <p className="text-center text-muted">
            ¿Tienes alguna duda o sugerencia? Escríbenos y te responderemos a la brevedad.
          </p>

          <Form onSubmit={enviarFormulario} noValidate className="card p-4">
            <Form.Group className="mb-3" controlId="nombreContacto">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={datos.nombre}
                onChange={cambiar}
                placeholder="Tu nombre"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="correoContacto">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                name="correo"
                value={datos.correo}
                onChange={cambiar}
                placeholder="ejemplo@duoc.cl"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="comentarioContacto">
              <Form.Label>Comentario</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                name="comentario"
                value={datos.comentario}
                onChange={cambiar}
                placeholder="Escribe tu mensaje aquí..."
              />
            </Form.Group>

            <Mensaje mensaje={mensaje} className="" />

            <div className="d-grid">
              <Button type="submit">Enviar mensaje</Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  )
}

export default Contacto
