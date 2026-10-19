import { useEffect, useState } from 'react'
import { Alert, Col, Container, Row } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'

function TiendaView() {
  const [productos, setProductos] = useState([])

  useEffect(() => {
    const datos = JSON.parse(
      localStorage.getItem('productos') || '[]'
    )

    setProductos(datos)
  }, [])

  return (
    <Container className="py-4">
      <h1 className="mb-4 fw-bold">Catálogo HuertoHogar</h1>

      {productos.length === 0 ? (
        <Alert variant="info">
          No hay productos disponibles en este momento.
        </Alert>
      ) : (
        <Row className="g-4">
          {productos.map((producto) => (
            <Col md={6} lg={4} key={producto.id}>
              <ProductCard producto={producto} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default TiendaView