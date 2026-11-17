import { useEffect, useState } from 'react'
import { Alert, Button, Form, Table } from 'react-bootstrap'
import { pedidoService } from '../../services/pedidoService'
import { getErrorMessage } from '../../utils/getErrorMessage'

const ESTADOS = ['PENDIENTE', 'ENVIADO', 'ENTREGADO', 'CANCELADO']

function AdminPedidosView() {
  const [pedidos, setPedidos] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargarPedidos() {
      try {
        setPedidos(await pedidoService.list())
      } catch (err) {
        setError(getErrorMessage(err))
      }
    }

    cargarPedidos()
  }, [])

  async function cambiarEstado(id, estado) {
    setError('')

    try {
      const actualizado = await pedidoService.actualizarEstado(id, estado)
      setPedidos(
        pedidos.map((pedido) => (pedido.id === id ? actualizado : pedido))
      )
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  async function eliminarPedido(id) {
    if (!window.confirm('¿Deseas eliminar este pedido?')) {
      return
    }

    setError('')

    try {
      await pedidoService.remove(id)
      setPedidos(pedidos.filter((pedido) => pedido.id !== id))
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <>
      <h1 className="mb-3">Pedidos</h1>

      {error && <Alert variant="danger">{error}</Alert>}

      {pedidos.length === 0 && !error ? (
        <Alert variant="info">No hay pedidos todavía.</Alert>
      ) : (
        <Table responsive bordered hover className="align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Productos</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {pedidos.map((pedido) => (
              <tr key={pedido.id}>
                <td>{pedido.id}</td>
                <td>{pedido.usuarioEmail}</td>
                <td>{new Date(pedido.fecha).toLocaleString('es-CL')}</td>
                <td>
                  {pedido.detalles
                    .map((d) => `${d.cantidad} × ${d.nombreProducto}`)
                    .join(', ')}
                </td>
                <td>${pedido.total.toLocaleString('es-CL')}</td>
                <td>
                  <Form.Select
                    size="sm"
                    value={pedido.estado}
                    onChange={(event) =>
                      cambiarEstado(pedido.id, event.target.value)
                    }
                  >
                    {ESTADOS.map((estado) => (
                      <option key={estado} value={estado}>
                        {estado}
                      </option>
                    ))}
                  </Form.Select>
                </td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => eliminarPedido(pedido.id)}
                  >
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  )
}

export default AdminPedidosView
