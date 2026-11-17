import { useState } from 'react'
import { Alert, Badge, Button, Card } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCarrito } from '../context/CarritoContext'
import { getErrorMessage } from '../utils/getErrorMessage'
import { descontarCantidad, incrementarCantidad } from '../utils/validaciones'

function ProductCard({ producto }) {
  const navigate = useNavigate()
  const { session } = useAuth()
  const { agregar } = useCarrito()

  const [cantidad, setCantidad] = useState(1)
  const [agregando, setAgregando] = useState(false)
  const [agregado, setAgregado] = useState(false)
  const [error, setError] = useState('')
  const stockDisponible = producto.stock ?? 10

  function manejarSuma() {
    setCantidad(incrementarCantidad(cantidad, stockDisponible))
  }

  function manejarResta() {
    setCantidad(descontarCantidad(cantidad))
  }

  async function agregarAlCarrito() {
    if (!session) {
      navigate('/login', { state: { from: '/' } })
      return
    }

    setError('')
    setAgregando(true)

    try {
      await agregar(producto.id, cantidad)
      setAgregado(true)
      setTimeout(() => setAgregado(false), 1500)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setAgregando(false)
    }
  }

  return (
    <Card className="h-100 shadow-sm border-0">
      <Card.Img
        variant="top"
        src={producto.imagen}
        alt={producto.nombre}
        className="product-image"
      />

      <Card.Body className="d-flex flex-column">
        <div className="mb-2">
          <Badge bg="success">{producto.categoria}</Badge>
        </div>

        <Card.Title>{producto.nombre}</Card.Title>

        <Card.Text className="text-muted small mb-1">
          Stock disponible: {stockDisponible} unidades
        </Card.Text>

        <Card.Text className="fw-bold fs-5 text-success">
          ${producto.precio.toLocaleString('es-CL')}
        </Card.Text>

        <div className="d-flex align-items-center justify-content-between bg-light p-2 rounded mb-3 mt-auto">
          <span className="small fw-semibold">Cantidad:</span>
          <div className="d-flex align-items-center gap-2">
            <Button
              variant="outline-success"
              size="sm"
              onClick={manejarResta}
            >
              -
            </Button>
            <span className="fw-bold px-2">{cantidad}</span>
            <Button
              variant="outline-success"
              size="sm"
              onClick={manejarSuma}
            >
              +
            </Button>
          </div>
        </div>

        {error && (
          <Alert variant="danger" className="py-2 small">
            {error}
          </Alert>
        )}

        <Button
          variant="success"
          className="w-100 mb-2"
          onClick={agregarAlCarrito}
          disabled={agregando || stockDisponible === 0}
        >
          {stockDisponible === 0
            ? 'Sin stock'
            : agregado
              ? 'Agregado ✓'
              : agregando
                ? 'Agregando…'
                : 'Agregar al carrito'}
        </Button>

        <Button
          as={Link}
          to={`/producto/${producto.id}`}
          variant="outline-success"
          className="w-100"
        >
          Ver detalle
        </Button>
      </Card.Body>
    </Card>
  )
}

export default ProductCard
