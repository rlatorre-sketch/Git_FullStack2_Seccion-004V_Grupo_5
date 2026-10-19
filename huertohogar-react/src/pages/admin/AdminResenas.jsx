import { useState } from 'react'
import { Badge, Button, Container, Table } from 'react-bootstrap'
import { guardarResenas, obtenerResenas } from '../../services/storage'
import { pintarEstrellas } from '../../utils/formato'

function AdminResenas() {
  const [lista, setLista] = useState(obtenerResenas)

  function actualizar(nueva) {
    guardarResenas(nueva)
    setLista(nueva)
  }

  function aprobar(id) {
    actualizar(lista.map((r) => (r.id === id ? { ...r, estado: 'aprobada' } : r)))
  }

  function eliminar(id) {
    actualizar(lista.filter((r) => r.id !== id))
  }

  return (
    <Container as="main" className="py-5">
      <h1 className="mb-4">Moderación de reseñas</h1>
      <p className="text-muted">Aprueba las reseñas nuevas para que se muestren en la vista pública de Reseñas.</p>

      <Table responsive striped className="align-middle">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cliente</th>
            <th>Calificación</th>
            <th>Comentario</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center">
                No hay reseñas.
              </td>
            </tr>
          ) : (
            lista.map((r) => (
              <tr key={r.id}>
                <td>{r.producto}</td>
                <td>{r.nombre}</td>
                <td>{pintarEstrellas(r.calificacion)}</td>
                <td>{r.comentario}</td>
                <td>
                  <Badge bg={r.estado === 'aprobada' ? 'success' : 'warning'} text={r.estado === 'aprobada' ? undefined : 'dark'}>
                    {r.estado}
                  </Badge>
                </td>
                <td>
                  {r.estado === 'pendiente' && (
                    <Button variant="success" size="sm" className="me-1" onClick={() => aprobar(r.id)}>
                      Aprobar
                    </Button>
                  )}
                  <Button variant="outline-danger" size="sm" onClick={() => eliminar(r.id)}>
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

export default AdminResenas
