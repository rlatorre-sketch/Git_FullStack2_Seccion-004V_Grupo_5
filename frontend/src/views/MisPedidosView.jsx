import { useEffect, useState } from 'react'
import { Alert, Badge, Card, Container, Spinner, Table } from 'react-bootstrap'
import { pedidoService } from '../services/pedidoService'
import { getErrorMessage } from '../utils/getErrorMessage'

const COLORES_ESTADO = {
  PENDIENTE: 'warning',
  ENVIADO: 'info',
  ENTREGADO: 'success',
  CANCELADO: 'danger'
}

function MisPedidosView() {
  const [pedidos, setPedidos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargarPedidos() {
      try {
        setPedidos(await pedidoService.list())
      } catch (err) {
        setError(getErrorMessage(err))
      } finally {
        setCargando(false)
      }
    }

    cargarPedidos()
  }, [])

  return (
    <Container className="py-4">
      <h1 className="mb-4 fw-bold">Mis pedidos</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      {cargando ? (
        <Spinner animation="border" variant="success" />
      ) : pedidos.length === 0 && !error ? (
        <Alert variant="info">Todavía no tienes pedidos.</Alert>
      ) : (
        pedidos.map((pedido) => (
          <Card key={pedido.id} className="mb-3 shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <span>
                <strong>Pedido #{pedido.id}</strong> ·{' '}
                {new Date(pedido.fecha).toLocaleString('es-CL')}
              </span>
              <Badge bg={COLORES_ESTADO[pedido.estado] || 'secondary'}>
                {pedido.estado}
              </Badge>
            </Card.Header>

            <Card.Body>
              <Table size="sm" className="mb-2">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {pedido.detalles.map((detalle) => (
                    <tr key={detalle.productoId}>
                      <td>{detalle.nombreProducto}</td>
                      <td>
                        ${detalle.precioUnitario.toLocaleString('es-CL')}
                      </td>
                      <td>{detalle.cantidad}</td>
                      <td>${detalle.subtotal.toLocaleString('es-CL')}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div className="text-end fw-bold text-success">
                Total: ${pedido.total.toLocaleString('es-CL')}
              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </Container>
  )
}

export default MisPedidosView
