import { useState } from 'react'
import { Card, Button } from 'react-bootstrap'
import ImagenPlaceholder from './ImagenPlaceholder'
import { formatearPrecio } from '../utils/formato'
import BotonLink from './BotonLink'

function ProductCard({ codigo, nombre, categoria, precio, unidad }) {
  const [cantidad, setCantidad] = useState(0)

  function agregar() {
    setCantidad(cantidad + 1)
  }

  return (
    <Card className="h-100">
      <ImagenPlaceholder texto={nombre} />
      <Card.Body className="d-flex flex-column">
        <Card.Title as="h5">{nombre}</Card.Title>
        <Card.Text className="text-muted small">{categoria}</Card.Text>
        <Card.Text>
          {formatearPrecio(precio)} por {unidad}
        </Card.Text>
        <Card.Text>Cantidad: {cantidad}</Card.Text>
        <div className="d-flex gap-2 mt-auto">
          <Button variant="outline-primary" onClick={agregar}>
            Agregar
          </Button>
          <BotonLink to={`/producto/${codigo}`}>
            Ver detalle
          </BotonLink>
        </div>
      </Card.Body>
    </Card>
  )
}

export default ProductCard
