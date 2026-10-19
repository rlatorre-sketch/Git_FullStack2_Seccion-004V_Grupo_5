import { Container, Table } from 'react-bootstrap'
import { ventasEjemplo } from '../../data/tienda'
import { formatearPrecio } from '../../utils/formato'

function AdminVentas() {
  return (
    <Container as="main" className="py-5">
      <h1 className="mb-4">Ventas</h1>
      <p className="text-muted">Listado de ejemplo. En esta entrega no hay carrito de compras ni pagos reales.</p>

      <Table responsive striped className="align-middle">
        <thead>
          <tr>
            <th>N° Venta</th>
            <th>Cliente</th>
            <th>Fecha</th>
            <th>Total</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {ventasEjemplo.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.cliente}</td>
              <td>{v.fecha}</td>
              <td>{formatearPrecio(v.total)}</td>
              <td>{v.estado}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  )
}

export default AdminVentas
