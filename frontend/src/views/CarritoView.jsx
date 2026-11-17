import { useState } from 'react'
import { Alert, Button, Container, Table } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { getErrorMessage } from '../utils/getErrorMessage'

function CarritoView() {
  const navigate = useNavigate()
  const { carrito, cambiarCantidad, quitar, comprar } = useCarrito()

  const [error, setError] = useState('')
  const [procesando, setProcesando] = useState(false)

  const items = carrito?.items ?? []

  async function ejecutar(accion) {
    setError('')
    setProcesando(true)

    try {
      await accion()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setProcesando(false)
    }
  }

  function finalizarCompra() {
    ejecutar(async () => {
      await comprar()
      navigate('/pedidos')
    })
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4 fw-bold">Mi carrito</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      {items.length === 0 ? (
        <Alert variant="info">
          Tu carrito está vacío.{' '}
          <Alert.Link as={Link} to="/">
            Ir a la tienda
          </Alert.Link>
        </Alert>
      ) : (
        <>
          <Table responsive bordered hover className="align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.nombreProducto}</td>
                  <td>${item.precioUnitario.toLocaleString('es-CL')}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <Button
                        variant="outline-success"
                        size="sm"
                        disabled={procesando || item.cantidad <= 1}
                        onClick={() =>
                          ejecutar(() =>
                            cambiarCantidad(item.id, item.cantidad - 1)
                          )
                        }
                      >
                        -
                      </Button>
                      <span className="fw-bold px-2">{item.cantidad}</span>
                      <Button
                        variant="outline-success"
                        size="sm"
                        disabled={procesando}
                        onClick={() =>
                          ejecutar(() =>
                            cambiarCantidad(item.id, item.cantidad + 1)
                          )
                        }
                      >
                        +
                      </Button>
                    </div>
                  </td>
                  <td>${item.subtotal.toLocaleString('es-CL')}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      disabled={procesando}
                      onClick={() => ejecutar(() => quitar(item.id))}
                    >
                      Quitar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex justify-content-between align-items-center">
            <span className="fs-4 fw-bold text-success">
              Total: ${carrito.total.toLocaleString('es-CL')}
            </span>

            <Button
              variant="success"
              size="lg"
              disabled={procesando}
              onClick={finalizarCompra}
            >
              {procesando ? 'Procesando…' : 'Finalizar compra'}
            </Button>
          </div>
        </>
      )}
    </Container>
  )
}

export default CarritoView
