import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap'
import Mensaje from '../../components/Mensaje'
import { categorias } from '../../data/tienda'
import { useRedirigir } from '../../hooks/useRedirigir'
import { guardarProductosAdmin, obtenerProductosAdmin } from '../../services/storage'
import { validarProducto } from '../../utils/validaciones'
import BotonLink from '../../components/BotonLink'

const VACIO = {
  codigo: '',
  nombre: '',
  categoria: '',
  precio: '',
  stock: '',
  unidad: '',
  origen: '',
  descripcion: '',
}

function ProductoForm() {
  // si la ruta trae un codigo es edicion: se precargan los datos del producto
  const { codigo: codigoEdicion } = useParams()
  const existente = codigoEdicion ? obtenerProductosAdmin().find((p) => p.codigo === codigoEdicion) : null

  const [datos, setDatos] = useState(() => (existente ? { ...VACIO, ...existente } : VACIO))
  const [mensaje, setMensaje] = useState(null)
  const redirigir = useRedirigir()

  if (codigoEdicion && !existente) {
    return (
      <Container as="main" className="py-5">
        <Alert variant="warning">
          No existe un producto con el código {codigoEdicion}. <Link to="/admin/productos">Volver a productos</Link>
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
      codigo: String(datos.codigo).trim().toUpperCase(),
      nombre: datos.nombre.trim(),
      categoria: datos.categoria,
      precio: String(datos.precio),
      stock: String(datos.stock),
      unidad: datos.unidad.trim(),
      origen: datos.origen.trim(),
      descripcion: datos.descripcion.trim(),
    }

    const lista = obtenerProductosAdmin()
    const error = validarProducto(limpios, lista, codigoEdicion)
    if (error) {
      setMensaje({ texto: error, tipo: 'error' })
      return
    }

    const { codigo, precio, stock, ...resto } = limpios
    const producto = { codigo, ...resto, precio: Number(precio), stock: Number(stock) }

    if (codigoEdicion) {
      guardarProductosAdmin(lista.map((p) => (p.codigo === codigoEdicion ? { ...p, ...producto, codigo: p.codigo } : p)))
    } else {
      guardarProductosAdmin([...lista, { ...producto, sostenible: '', receta: '' }])
    }

    setMensaje({ texto: '¡Producto guardado con éxito! Redirigiendo...', tipo: 'ok' })
    redirigir('/admin/productos')
  }

  return (
    <Container as="main" className="py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <h1 className="h4 mb-4">{codigoEdicion ? 'Editar producto' : 'Nuevo producto'}</h1>

          <Form onSubmit={enviarFormulario} noValidate className="card p-4">
            <Form.Group className="mb-3" controlId="codigoProducto">
              <Form.Label>Código</Form.Label>
              <Form.Control
                type="text"
                name="codigo"
                value={datos.codigo}
                onChange={cambiar}
                disabled={Boolean(codigoEdicion)}
                placeholder="Ej: FR004"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="nombreProducto">
              <Form.Label>Nombre</Form.Label>
              <Form.Control type="text" name="nombre" value={datos.nombre} onChange={cambiar} placeholder="Ej: Peras" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="categoriaProducto">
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
                <Form.Group className="mb-3" controlId="precioProducto">
                  <Form.Label>Precio (CLP)</Form.Label>
                  <Form.Control
                    type="number"
                    name="precio"
                    value={datos.precio}
                    onChange={cambiar}
                    placeholder="Ej: 1200"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="stockProducto">
                  <Form.Label>Stock</Form.Label>
                  <Form.Control
                    type="number"
                    name="stock"
                    value={datos.stock}
                    onChange={cambiar}
                    placeholder="Ej: 100"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3" controlId="unidadProducto">
              <Form.Label>Unidad de venta</Form.Label>
              <Form.Control
                type="text"
                name="unidad"
                value={datos.unidad}
                onChange={cambiar}
                placeholder="Ej: kilo, bolsa de 500g, litro"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="origenProducto">
              <Form.Label>Origen</Form.Label>
              <Form.Control
                type="text"
                name="origen"
                value={datos.origen}
                onChange={cambiar}
                placeholder="Ej: Valle del Maule"
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="descripcionProducto">
              <Form.Label>Descripción</Form.Label>
              <Form.Control as="textarea" rows={3} name="descripcion" value={datos.descripcion} onChange={cambiar} />
            </Form.Group>

            <Mensaje mensaje={mensaje} className="" />

            <div className="d-grid gap-2">
              <Button type="submit">Guardar producto</Button>
              <BotonLink to="/admin/productos" variant="outline-secondary">
                Cancelar
              </BotonLink>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  )
}

export default ProductoForm
