import { useEffect, useState } from 'react'
import { Badge, Button, Card, Container } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { descontarCantidad, incrementarCantidad } from '../utils/validaciones'

function DetalleProductoView() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cantidad, setCantidad] = useState(1)

  useEffect(() => {
    const productos = JSON.parse(
      localStorage.getItem('productos') || '[]'
    )

    const encontrado = productos.find(
      (item) => item.id === Number(id)
    )

    setProducto(encontrado)
  }, [id])

  if (!producto) {
    return (
      <Container className="py-4">
        <h2>Producto no encontrado</h2>
        <Button as={Link} to="/" variant="success">
          Volver a la tienda
        </Button>
      </Container>
    )
  }

  const stockDisponible = producto.stock ?? 10

  return (
    <Container className="py-4">
      <Card className="product-detail shadow-sm">
        <Card.Img
          src={producto.imagen}
          alt={producto.nombre}
          className="detail-image"
        />

        <Card.Body>
          <Badge bg="success" className="mb-2">
            {producto.categoria}
          </Badge>

          <Card.Title as="h1">{producto.nombre}</Card.Title>

          <Card.Text>{producto.descripcion}</Card.Text>

          <Card.Text className="text-muted">
            <strong>Stock disponible:</strong> {stockDisponible} unidades
          </Card.Text>

          <Card.Text className="fs-3 fw-bold text-success">
            ${producto.precio.toLocaleString('es-CL')}
          </Card.Text>

          <div className="d-flex align-items-center gap-3 my-3 p-3 bg-light rounded">
            <span className="fw-semibold">Seleccionar cantidad:</span>
            <Button
              variant="outline-success"
              onClick={() => setCantidad(descontarCantidad(cantidad))}
            >
              -
            </Button>
            <span className="fs-5 fw-bold px-2">{cantidad}</span>
            <Button
              variant="outline-success"
              onClick={() =>
                setCantidad(incrementarCantidad(cantidad, stockDisponible))
              }
            >
              +
            </Button>
          </div>

          <Button as={Link} to="/" variant="secondary">
            Volver a la tienda
          </Button>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default DetalleProductoView