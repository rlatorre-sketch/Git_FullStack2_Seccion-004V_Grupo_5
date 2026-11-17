import { useEffect, useState } from 'react'
import { Alert, Badge, Button, Card, Container, Spinner } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCarrito } from '../context/CarritoContext'
import { productoService } from '../services/productoService'
import { getErrorMessage } from '../utils/getErrorMessage'
import { descontarCantidad, incrementarCantidad } from '../utils/validaciones'

function DetalleProductoView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { session } = useAuth()
  const { agregar } = useCarrito()

  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [cantidad, setCantidad] = useState(1)
  const [agregando, setAgregando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargarProducto() {
      try {
        setProducto(await productoService.find(id))
      } catch {
        setProducto(null)
      } finally {
        setCargando(false)
      }
    }

    cargarProducto()
  }, [id])

  async function agregarAlCarrito() {
    if (!session) {
      navigate('/login', { state: { from: `/producto/${id}` } })
      return
    }

    setError('')
    setMensaje('')
    setAgregando(true)

    try {
      await agregar(producto.id, cantidad)
      setMensaje('Producto agregado al carrito')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setAgregando(false)
    }
  }

  if (cargando) {
    return (
      <Container className="py-4">
        <Spinner animation="border" variant="success" />
      </Container>
    )
  }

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

          {mensaje && (
            <Alert variant="success">
              {mensaje}.{' '}
              <Alert.Link as={Link} to="/carrito">
                Ver carrito
              </Alert.Link>
            </Alert>
          )}
          {error && <Alert variant="danger">{error}</Alert>}

          <div className="d-flex gap-2">
            <Button
              variant="success"
              onClick={agregarAlCarrito}
              disabled={agregando || stockDisponible === 0}
            >
              {stockDisponible === 0
                ? 'Sin stock'
                : agregando
                  ? 'Agregando…'
                  : 'Agregar al carrito'}
            </Button>

            <Button as={Link} to="/" variant="secondary">
              Volver a la tienda
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default DetalleProductoView
