import { Card, Col, Container, Row } from 'react-bootstrap'
import { ventasEjemplo } from '../../data/tienda'
import { obtenerProductosAdmin, obtenerResenas, obtenerUsuarios } from '../../services/storage'

function AdminInicio() {
  const indicadores = [
    { valor: obtenerProductosAdmin().length, texto: 'Productos' },
    { valor: obtenerUsuarios().length, texto: 'Usuarios registrados' },
    { valor: ventasEjemplo.length, texto: 'Ventas registradas' },
    { valor: obtenerResenas().filter((r) => r.estado === 'pendiente').length, texto: 'Reseñas por aprobar' },
  ]

  return (
    <Container as="main" className="py-5">
      <h1 className="mb-4">Panel de administración</h1>
      <p className="text-muted">Resumen general de HuertoHogar (datos simulados para esta entrega).</p>

      <Row>
        {indicadores.map((indicador) => (
          <Col key={indicador.texto} md={3} className="mb-3">
            <Card className="text-center h-100">
              <Card.Body>
                <h2 className="mb-0">{indicador.valor}</h2>
                <p className="text-muted mb-0">{indicador.texto}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default AdminInicio
