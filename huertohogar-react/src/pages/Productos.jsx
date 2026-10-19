import { useState } from 'react'
import { Col, Container, Form, Row } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'
import { categorias, productos } from '../data/tienda'

function Productos() {
  const [categoria, setCategoria] = useState('Todas')

  const filtrados = categoria === 'Todas' ? productos : productos.filter((p) => p.categoria === categoria)

  return (
    <Container as="main" className="py-5">
      <h1 className="text-center mb-4">Catálogo de productos</h1>

      <Row className="justify-content-center mb-4">
        <Col md={4}>
          <Form.Group controlId="filtroCategoria">
            <Form.Label>Filtrar por categoría</Form.Label>
            <Form.Select value={categoria} onChange={(event) => setCategoria(event.target.value)}>
              {categorias.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {filtrados.length === 0 ? (
        <p className="text-center">No hay productos en esta categoria.</p>
      ) : (
        <Row className="g-3">
          {filtrados.map((producto) => (
            <Col key={producto.codigo} xs={12} md={6} lg={4}>
              <ProductCard {...producto} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default Productos
