import { useEffect, useState } from 'react'
import { Alert, Button, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { productoService } from '../../services/productoService'
import { getErrorMessage } from '../../utils/getErrorMessage'

function AdminProductosView() {
  const [productos, setProductos] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function cargarProductos() {
      try {
        setProductos(await productoService.list())
      } catch (err) {
        setError(getErrorMessage(err))
      }
    }

    cargarProductos()
  }, [])

  async function eliminarProducto(id) {
    const confirmar = window.confirm(
      '¿Deseas eliminar este producto?'
    )

    if (!confirmar) {
      return
    }

    setError('')

    try {
      await productoService.remove(id)
      setProductos(productos.filter((producto) => producto.id !== id))
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <>
      <div className="d-flex justify-content-between mb-3">
        <h1>Productos</h1>

        <Button
          as={Link}
          to="/admin/productos/nuevo"
          variant="success"
        >
          Agregar producto
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Table responsive bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.id}</td>

              <td>
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  className="admin-thumb"
                />
              </td>

              <td>{producto.nombre}</td>

              <td>{producto.categoria}</td>

              <td>${producto.precio.toLocaleString('es-CL')}</td>

              <td>{producto.stock}</td>

              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => eliminarProducto(producto.id)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  )
}

export default AdminProductosView
