import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap'
import Mensaje from '../../components/Mensaje'
import { useRedirigir } from '../../hooks/useRedirigir'
import { guardarUsuarios, obtenerUsuarios } from '../../services/storage'
import { validarUsuarioAdmin } from '../../utils/validaciones'
import BotonLink from '../../components/BotonLink'

const VACIO = { nombre: '', correo: '', telefono: '', contrasena: '', rol: 'Cliente' }

function UsuarioForm() {
  // useParams ya entrega el correo decodificado
  const { correo: correoEdicion } = useParams()
  const existente = correoEdicion ? obtenerUsuarios().find((u) => u.correo === correoEdicion) : null

  const [datos, setDatos] = useState(() =>
    existente
      ? { nombre: existente.nombre, correo: existente.correo, telefono: existente.telefono || '', contrasena: '', rol: existente.rol || 'Cliente' }
      : VACIO,
  )
  const [mensaje, setMensaje] = useState(null)
  const redirigir = useRedirigir()

  if (correoEdicion && !existente) {
    return (
      <Container as="main" className="py-5">
        <Alert variant="warning">
          No existe un usuario con el correo {correoEdicion}. <Link to="/admin/usuarios">Volver a usuarios</Link>
        </Alert>
      </Container>
    )
  }

  function cambiar(event) {
    setDatos({ ...datos, [event.target.name]: event.target.value })
  }

  function enviarFormulario(event) {
    event.preventDefault()

    const limpios = {
      ...datos,
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim(),
      telefono: datos.telefono.trim(),
    }

    const lista = obtenerUsuarios()
    const error = validarUsuarioAdmin(limpios, lista, correoEdicion)
    if (error) {
      setMensaje({ texto: error, tipo: 'error' })
      return
    }

    const { nombre, correo, telefono, contrasena, rol } = limpios

    if (correoEdicion) {
      // si dejan la contraseña en blanco al editar, se conserva la anterior
      guardarUsuarios(
        lista.map((u) =>
          u.correo === correoEdicion
            ? { ...u, nombre, telefono, rol, contrasena: contrasena !== '' ? contrasena : u.contrasena }
            : u,
        ),
      )
    } else {
      guardarUsuarios([...lista, { nombre, correo, telefono, contrasena, direccion: '', rol }])
    }

    setMensaje({ texto: '¡Usuario guardado con éxito! Redirigiendo...', tipo: 'ok' })
    redirigir('/admin/usuarios')
  }

  return (
    <Container as="main" className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <h1 className="h4 mb-4">{correoEdicion ? 'Editar usuario' : 'Nuevo usuario'}</h1>

          <Form onSubmit={enviarFormulario} noValidate className="card p-4">
            <Form.Group className="mb-3" controlId="nombreUsuarioAdmin">
              <Form.Label>Nombre completo</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={datos.nombre}
                onChange={cambiar}
                placeholder="Ej: Juanito Pérez"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="correoUsuarioAdmin">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                name="correo"
                value={datos.correo}
                onChange={cambiar}
                disabled={Boolean(correoEdicion)}
                placeholder="ejemplo@duoc.cl"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="telefonoUsuarioAdmin">
              <Form.Label>Teléfono</Form.Label>
              <Form.Control
                type="tel"
                name="telefono"
                value={datos.telefono}
                onChange={cambiar}
                placeholder="Ej: 987654321"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="contrasenaUsuarioAdmin">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                name="contrasena"
                value={datos.contrasena}
                onChange={cambiar}
                placeholder="Entre 4 y 10 caracteres"
              />
              {correoEdicion && <Form.Text>Déjala en blanco para conservar la contraseña actual.</Form.Text>}
            </Form.Group>

            <Form.Group className="mb-3" controlId="rolUsuarioAdmin">
              <Form.Label>Rol</Form.Label>
              <Form.Select name="rol" value={datos.rol} onChange={cambiar}>
                <option value="Cliente">Cliente</option>
                <option value="Administrador">Administrador</option>
              </Form.Select>
            </Form.Group>

            <Mensaje mensaje={mensaje} className="" />

            <div className="d-grid gap-2">
              <Button type="submit">Guardar usuario</Button>
              <BotonLink to="/admin/usuarios" variant="outline-secondary">
                Cancelar
              </BotonLink>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  )
}

export default UsuarioForm
