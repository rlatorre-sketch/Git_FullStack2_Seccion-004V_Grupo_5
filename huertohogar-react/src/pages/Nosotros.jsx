import { Button, Col, Container, ListGroup, Row } from 'react-bootstrap'
import { tiendas } from '../data/tienda'

function Nosotros() {
  return (
    <Container as="main" className="py-5">
      <h1 className="text-center">Sobre HuertoHogar</h1>
      <p className="text-center text-muted">Conectando el campo chileno con tu hogar desde hace más de 6 años.</p>

      <Row className="my-4">
        <Col md={6}>
          <h3>Misión</h3>
          <p>
            Proporcionar productos frescos y de calidad directamente desde el campo hasta la puerta de nuestros clientes,
            garantizando la frescura y el sabor en cada entrega, y apoyando prácticas agrícolas sostenibles.
          </p>
        </Col>
        <Col md={6}>
          <h3>Visión</h3>
          <p>
            Ser la tienda online líder en la distribución de productos frescos y naturales en Chile, reconocida por
            nuestra calidad, servicio al cliente y compromiso con la sostenibilidad.
          </p>
        </Col>
      </Row>

      <hr className="my-5" />

      <h2 className="text-center mb-4">Nuestras tiendas</h2>
      <p className="text-center text-muted">Estamos presentes en 7 ciudades a lo largo de Chile.</p>

      <Row>
        <Col md={6} className="mb-4">
          <div className="ratio ratio-4x3">
            <iframe
              src="https://www.google.com/maps?q=Chile&output=embed"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de Chile con tiendas HuertoHogar"
            />
          </div>
        </Col>
        <Col md={6} className="mb-4">
          <ListGroup>
            {tiendas.map((tienda) => (
              <ListGroup.Item key={tienda.ciudad} className="d-flex justify-content-between align-items-center">
                <span>
                  <strong>{tienda.ciudad}</strong> - {tienda.direccion}
                </span>
                <Button
                  size="sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tienda.direccion)}`}
                >
                  Ver en el mapa
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  )
}

export default Nosotros
