import { useState } from 'react'
import { Button, Card, Col, Container, Form, Row, Table } from 'react-bootstrap'
import Mensaje from '../../components/Mensaje'
import { categorias } from '../../data/tienda'
import { guardarDescuentos, obtenerDescuentos } from '../../services/storage'
import { validarDescuento } from '../../utils/validaciones'

const VACIO = { codigo: '', porcentaje: '', categoria: '', fechaInicio: '', fechaFin: '' }

function AdminDescuentos() {
  const [lista, setLista] = useState(obtenerDescuentos)
  const [datos, setDatos] = useState(VACIO)
  const [mensaje, setMensaje] = useState(null)

  function cambiar(event) {
    setDatos({ ...datos, [event.target.name]: event.target.value })
  }

  function eliminar(codigo) {
    const nueva = lista.filter((d) => d.codigo !== codigo)
    guardarDescuentos(nueva)
    setLista(nueva)
  }

  function enviarFormulario(event) {
    event.preventDefault()

    const limpios = { ...datos, codigo: datos.codigo.trim().toUpperCase() }
    const error = validarDescuento(limpios, lista)
    if (error) {
      setMensaje({ texto: error, tipo: 'error' })
      return
    }

    const nueva = [...lista, { ...limpios, porcentaje: Number(limpios.porcentaje) }]
    guardarDescuentos(nueva)
    setLista(nueva)

    setMensaje({ texto: '¡Descuento agregado con éxito!', tipo: 'ok' })
    setDatos(VACIO)
  }

  return (
    <Container as="main" className="py-5">
      <h1 className="mb-4">Descuentos</h1>

      <Table responsive striped className="align-middle mb-5">
        <thead>
          <tr>
            <th>Código</th>
            <th>Porcentaje</th>
            <th>Categoría</th>
            <th>Vigencia</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center">
                No hay descuentos cargados.
              </td>
            </tr>
          ) : (
            lista.map((d) => (
              <tr key={d.codigo}>
                <td>{d.codigo}</td>
                <td>{d.porcentaje}%</td>
                <td>{d.categoria}</td>
                <td>
                  {d.fechaInicio} a {d.fechaFin}
                </td>
                <td>
                  <Button variant="outline-danger" size="sm" onClick={() => eliminar(d.codigo)}>
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="p-4">
            <h2 className="h5">Nuevo descuento</h2>
            <Form onSubmit={enviarFormulario} noValidate>
              <Form.Group className="mb-3" controlId="codigoDescuento">
                <Form.Label>Código</Form.Label>
                <Form.Control
                  type="text"
                  name="codigo"
                  value={datos.codigo}
                  onChange={cambiar}
                  placeholder="Ej: OTOÑO20"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="porcentajeDescuento">
                <Form.Label>Porcentaje de descuento</Form.Label>
                <Form.Control
                  type="number"
                  name="porcentaje"
                  value={datos.porcentaje}
                  onChange={cambiar}
                  placeholder="Entre 1 y 99"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="categoriaDescuento">
                <Form.Label>Categoría</Form.Label>
                <Form.Select name="categoria" value={datos.categoria} onChange={cambiar}>
                  <option value="">-- Selecciona --</option>
                  {categorias
                    .filter((c) => c !== 'Todas')
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </Form.Select>
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="fechaInicioDescuento">
                    <Form.Label>Fecha inicio</Form.Label>
                    <Form.Control type="date" name="fechaInicio" value={datos.fechaInicio} onChange={cambiar} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="fechaFinDescuento">
                    <Form.Label>Fecha término</Form.Label>
                    <Form.Control type="date" name="fechaFin" value={datos.fechaFin} onChange={cambiar} />
                  </Form.Group>
                </Col>
              </Row>

              <Mensaje mensaje={mensaje} className="" />

              <div className="d-grid">
                <Button type="submit">Agregar descuento</Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default AdminDescuentos
