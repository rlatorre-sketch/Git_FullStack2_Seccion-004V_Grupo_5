import { useState } from 'react'
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import Mensaje from '../components/Mensaje'
import { productos } from '../data/tienda'
import { agregarResena, obtenerResenas } from '../services/storage'
import { pintarEstrellas } from '../utils/formato'
import { validarResena } from '../utils/validaciones'

const VACIO = { nombre: '', producto: '', calificacion: '', comentario: '' }

function Resenas() {
  const [resenas, setResenas] = useState(obtenerResenas)
  const [datos, setDatos] = useState(VACIO)
  const [mensaje, setMensaje] = useState(null)

  const aprobadas = resenas.filter((r) => r.estado === 'aprobada')

  function cambiar(event) {
    setDatos({ ...datos, [event.target.name]: event.target.value })
  }

  function enviarFormulario(event) {
    event.preventDefault()

    const limpios = { ...datos, nombre: datos.nombre.trim(), comentario: datos.comentario.trim() }
    const error = validarResena(limpios)
    if (error) {
      setMensaje({ texto: error, tipo: 'error' })
      return
    }

    agregarResena({ ...limpios, calificacion: Number(limpios.calificacion) })
    setResenas(obtenerResenas())

    setMensaje({
      texto: '¡Gracias por tu reseña! Sera publicada luego de ser revisada por un administrador.',
      tipo: 'ok',
    })
    setDatos(VACIO)
  }

  return (
    <Container as="main" className="py-5">
      <h1 className="text-center mb-4">Reseñas de nuestros clientes</h1>

      <Row>
        <Col md={7}>
          <h3>Lo que dicen nuestros clientes</h3>
          {aprobadas.length === 0 ? (
            <p className="text-muted">Todavía no hay reseñas aprobadas.</p>
          ) : (
            aprobadas.map((r) => (
              <Card key={r.id} className="mb-3">
                <Card.Body>
                  <Card.Title as="h5" className="mb-1">
                    {r.producto}
                  </Card.Title>
                  <p className="estrellas mb-1">{pintarEstrellas(r.calificacion)}</p>
                  <Card.Text>{r.comentario}</Card.Text>
                  <Card.Text className="text-muted small mb-0">- {r.nombre}</Card.Text>
                </Card.Body>
              </Card>
            ))
          )}
        </Col>

        <Col md={5}>
          <Card>
            <Card.Header>
              <h3 className="h5 mb-0">Deja tu reseña</h3>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={enviarFormulario} noValidate>
                <Form.Group className="mb-3" controlId="nombreResena">
                  <Form.Label>Tu nombre</Form.Label>
                  <Form.Control
                    type="text"
                    name="nombre"
                    value={datos.nombre}
                    onChange={cambiar}
                    placeholder="Ej: María P."
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="productoResena">
                  <Form.Label>Producto</Form.Label>
                  <Form.Select name="producto" value={datos.producto} onChange={cambiar}>
                    <option value="">-- Selecciona un producto --</option>
                    {productos.map((p) => (
                      <option key={p.codigo} value={p.nombre}>
                        {p.nombre}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3" controlId="calificacionResena">
                  <Form.Label>Calificación</Form.Label>
                  <Form.Select name="calificacion" value={datos.calificacion} onChange={cambiar}>
                    <option value="">-- Selecciona --</option>
                    <option value="5">5 - Excelente</option>
                    <option value="4">4 - Muy bueno</option>
                    <option value="3">3 - Bueno</option>
                    <option value="2">2 - Regular</option>
                    <option value="1">1 - Malo</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3" controlId="comentarioResena">
                  <Form.Label>Comentario</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="comentario"
                    value={datos.comentario}
                    onChange={cambiar}
                    placeholder="Cuéntanos tu experiencia"
                  />
                </Form.Group>

                <Mensaje mensaje={mensaje} className="" />

                <div className="d-grid">
                  <Button type="submit">Publicar reseña</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Resenas
