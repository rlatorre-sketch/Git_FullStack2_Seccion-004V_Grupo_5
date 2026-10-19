import { useState } from 'react'
import { Button, Container, Table } from 'react-bootstrap'
import { guardarUsuarios, obtenerUsuarios } from '../../services/storage'
import BotonLink from '../../components/BotonLink'

function AdminUsuarios() {
  const [lista, setLista] = useState(obtenerUsuarios)

  function eliminar(correo) {
    const nueva = lista.filter((u) => u.correo !== correo)
    guardarUsuarios(nueva)
    setLista(nueva)
  }

  return (
    <Container as="main" className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Usuarios</h1>
        <BotonLink to="/admin/usuarios/nuevo">
          Nuevo usuario
        </BotonLink>
      </div>

      <p className="text-muted">
        Esta lista muestra los usuarios que se han registrado desde el formulario público de la tienda.
      </p>

      <Table responsive striped className="align-middle">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center">
                Aún no hay usuarios registrados desde el formulario público.
              </td>
            </tr>
          ) : (
            lista.map((u) => (
              <tr key={u.correo}>
                <td>{u.nombre}</td>
                <td>{u.correo}</td>
                <td>{u.telefono || '-'}</td>
                <td>{u.rol || 'Cliente'}</td>
                <td>
                  <BotonLink
                    to={`/admin/usuarios/${encodeURIComponent(u.correo)}/editar`}
                    size="sm"
                    className="me-1"
                  >
                    Editar
                  </BotonLink>
                  <Button variant="outline-danger" size="sm" onClick={() => eliminar(u.correo)}>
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

export default AdminUsuarios
