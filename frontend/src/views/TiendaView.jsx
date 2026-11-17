import { useEffect, useState } from 'react'
import { Alert, Col, Container, Row, Spinner } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'
import { productoService } from '../services/productoService'
import { getErrorMessage } from '../utils/getErrorMessage'

function TiendaView() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargarProductos() {
      try {
        setProductos(await productoService.list())
      } catch (err) {
        setError(getErrorMessage(err))
      } finally {
        setCargando(false)
      }
    }

    cargarProductos()
  }, [])

  return (
    <Container className="py-4">
      <h1 className="mb-4 fw-bold">Catálogo HuertoHogar</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      {cargando ? (
        <Spinner animation="border" variant="success" />
      ) : productos.length === 0 && !error ? (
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
