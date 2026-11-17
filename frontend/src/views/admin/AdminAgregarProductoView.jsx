import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { productoService } from '../../services/productoService'
import { getErrorMessage } from '../../utils/getErrorMessage'

function AdminAgregarProductoView() {
  const navigate = useNavigate()

  const [producto, setProducto] = useState({
    nombre: '',
    precio: '',
    stock: '',
    categoria: '',
    descripcion: '',
    imagen: ''
  })

  const [errores, setErrores] = useState({})
  const [mensaje, setMensaje] = useState('')
  const [errorApi, setErrorApi] = useState('')
  const [guardando, setGuardando] = useState(false)

  function manejarCambio(event) {
    const { name, value } = event.target

    setProducto({
      ...producto,
      [name]: value
    })
  }

  function esUrlValida(valor) {
    try {
      new URL(valor)
      return true
    } catch {
      return false
    }
  }

  function validar() {
    const nuevosErrores = {}

    if (producto.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'Nombre demasiado corto'
    }

    if (producto.precio === '' || Number(producto.precio) <= 0) {
      nuevosErrores.precio = 'Ingresa un precio mayor que cero'
    }

    if (producto.stock === '' || Number(producto.stock) < 0) {
      nuevosErrores.stock = 'El stock no puede ser negativo'
    }

    if (producto.categoria.trim() === '') {
      nuevosErrores.categoria = 'Ingresa una categoría'
    }

    if (producto.descripcion.trim().length < 10) {
      nuevosErrores.descripcion =
        'La descripción debe tener al menos 10 caracteres'
    }

    if (!esUrlValida(producto.imagen)) {
      nuevosErrores.imagen = 'Ingresa una URL válida'
    }

    return nuevosErrores
  }

  async function guardarProducto(event) {
    event.preventDefault()

    const nuevosErrores = validar()
    setErrores(nuevosErrores)
    setMensaje('')
    setErrorApi('')

    if (Object.keys(nuevosErrores).length > 0) {
      return
    }

    setGuardando(true)

    try {
      // El backend crea la categoría si el nombre todavía no existe
      await productoService.create({
        nombre: producto.nombre.trim(),
        precio: Number(producto.precio),
        stock: Number(producto.stock),
        categoria: producto.categoria.trim(),
        descripcion: producto.descripcion,
        imagen: producto.imagen
      })

      setMensaje('Producto guardado correctamente')

      setTimeout(() => {
        navigate('/admin/productos')
      }, 800)
    } catch (err) {
      setErrorApi(getErrorMessage(err))
      setGuardando(false)
    }
  }

  return (
    <>
      <h1>Agregar producto</h1>

      {mensaje && <Alert variant="success">{mensaje}</Alert>}
      {errorApi && <Alert variant="danger">{errorApi}</Alert>}

      <Form onSubmit={guardarProducto}>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            name="nombre"
            value={producto.nombre}
            onChange={manejarCambio}
            isInvalid={!!errores.nombre}
          />
          <Form.Control.Feedback type="invalid">
            {errores.nombre}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Precio</Form.Label>
          <Form.Control
            type="number"
            name="precio"
            value={producto.precio}
            onChange={manejarCambio}
            isInvalid={!!errores.precio}
          />
          <Form.Control.Feedback type="invalid">
            {errores.precio}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Stock</Form.Label>
          <Form.Control
            type="number"
            name="stock"
            value={producto.stock}
            onChange={manejarCambio}
            isInvalid={!!errores.stock}
          />
          <Form.Control.Feedback type="invalid">
            {errores.stock}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Categoría</Form.Label>
          <Form.Control
            name="categoria"
            value={producto.categoria}
            onChange={manejarCambio}
            isInvalid={!!errores.categoria}
          />
          <Form.Control.Feedback type="invalid">
            {errores.categoria}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="descripcion"
            value={producto.descripcion}
            onChange={manejarCambio}
            isInvalid={!!errores.descripcion}
          />
          <Form.Control.Feedback type="invalid">
            {errores.descripcion}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>URL de la imagen</Form.Label>
          <Form.Control
            name="imagen"
            value={producto.imagen}
            onChange={manejarCambio}
            placeholder="https://..."
            isInvalid={!!errores.imagen}
          />
          <Form.Control.Feedback type="invalid">
            {errores.imagen}
          </Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" variant="success" disabled={guardando}>
          {guardando ? 'Guardando…' : 'Guardar producto'}
        </Button>
      </Form>
    </>
  )
}

export default AdminAgregarProductoView