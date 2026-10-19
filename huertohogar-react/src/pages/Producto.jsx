import { Link, useParams } from 'react-router-dom'
import { Col, Container, Row } from 'react-bootstrap'
import ImagenPlaceholder from '../components/ImagenPlaceholder'
import { productos } from '../data/tienda'
import { formatearPrecio } from '../utils/formato'
import BotonLink from '../components/BotonLink'

function Producto() {
  const { id } = useParams()
  const producto = productos.find((p) => p.codigo === id)

  if (!producto) {
    return (
      <Container as="main" className="py-5">
        <p className="text-center">
          Producto no encontrado. <Link to="/productos">Volver al catalogo</Link>
        </p>
      </Container>
    )
  }

  return (
    <Container as="main" className="py-5">
      <Row>
        <Col md={6}>
          <ImagenPlaceholder texto={producto.nombre} alto={280} />
        </Col>
        <Col md={6}>
          <h1>{producto.nombre}</h1>
          <p className="text-muted">
            Codigo: {producto.codigo} · {producto.categoria}
          </p>
          <h3>
            {formatearPrecio(producto.precio)} por {producto.unidad}
          </h3>
          <p>
            <strong>Stock disponible:</strong> {producto.stock} {producto.unidad.includes('kilo') ? 'kilos' : 'unidades'}
          </p>
          <p>
            <strong>Origen:</strong> {producto.origen}
          </p>
          <p>{producto.descripcion}</p>
          <p>
            <strong>Practica sostenible:</strong> {producto.sostenible}
          </p>
          <p>
            <strong>Receta sugerida:</strong> {producto.receta}
          </p>
          <BotonLink to="/productos">
            Volver al catalogo
          </BotonLink>
        </Col>
      </Row>
    </Container>
  )
}

export default Producto
