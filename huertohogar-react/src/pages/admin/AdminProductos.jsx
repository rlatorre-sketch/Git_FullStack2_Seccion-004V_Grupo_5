import { useState } from 'react'
import { Button, Container, Table } from 'react-bootstrap'
import { guardarProductosAdmin, obtenerProductosAdmin } from '../../services/storage'
import { formatearPrecio } from '../../utils/formato'
import BotonLink from '../../components/BotonLink'

function AdminProductos() {
  const [lista, setLista] = useState(obtenerProductosAdmin)

  function eliminar(codigo) {
    const nueva = lista.filter((p) => p.codigo !== codigo)
    guardarProductosAdmin(nueva)
    setLista(nueva)
  }

  return (
    <Container as="main" className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Productos</h1>
        <BotonLink to="/admin/productos/nuevo">
          Nuevo producto
        </BotonLink>
      </div>

      <Table responsive striped className="align-middle">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center">
                No hay productos cargados.
              </td>
            </tr>
          ) : (
            lista.map((p) => (
              <tr key={p.codigo}>
                <td>{p.codigo}</td>
                <td>{p.nombre}</td>
                <td>{p.categoria}</td>
                <td>{formatearPrecio(p.precio)}</td>
                <td>{p.stock}</td>
                <td>
                  <BotonLink to={`/admin/productos/${p.codigo}/editar`} size="sm" className="me-1">
                    Editar
                  </BotonLink>
                  <Button variant="outline-danger" size="sm" onClick={() => eliminar(p.codigo)}>
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Container>
  )
}

export default AdminProductos
