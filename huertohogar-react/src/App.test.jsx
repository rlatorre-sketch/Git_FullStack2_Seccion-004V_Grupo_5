import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, test } from 'vitest'
import App from './App'
import AuthProvider from './context/AuthProvider'

function renderizarEn(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>
  )
}

beforeEach(() => {
  localStorage.clear()
})

describe('rutas', () => {
  test('/producto/:id muestra el producto seleccionado', () => {
    renderizarEn('/producto/PO001')
    expect(screen.getByRole('heading', { name: 'Miel Organica' })).toBeInTheDocument()
  })

  test('un producto inexistente avisa que no fue encontrado', () => {
    renderizarEn('/producto/XXXX')
    expect(screen.getByText(/Producto no encontrado/)).toBeInTheDocument()
  })

  test('una ruta desconocida muestra la página 404', () => {
    renderizarEn('/no-existe')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
  })

  test('el catálogo se filtra por categoría', async () => {
    const user = userEvent.setup()
    renderizarEn('/productos')

    expect(screen.getAllByRole('button', { name: 'Agregar' })).toHaveLength(9)
    await user.selectOptions(screen.getByLabelText('Filtrar por categoría'), 'Productos Lácteos')
    expect(screen.getAllByRole('button', { name: 'Agregar' })).toHaveLength(1)
  })
})

describe('registro, login y reseñas', () => {
  test('registra un usuario, inicia sesión y el navbar muestra su nombre', async () => {
    const user = userEvent.setup()
    renderizarEn('/registro')

    await user.type(screen.getByLabelText('Nombre completo'), 'Ana Soto')
    await user.type(screen.getByLabelText('Correo electrónico'), 'ana@gmail.com')
    await user.type(screen.getByLabelText('Contraseña'), 'clave1')
    await user.type(screen.getByLabelText('Confirmar contraseña'), 'clave1')
    await user.type(screen.getByLabelText('Dirección de entrega'), 'Calle 1')
    await user.click(screen.getByRole('button', { name: 'Registrarme' }))
    expect(await screen.findByText(/Registro exitoso/)).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Inicia sesión aquí' }))
    await user.type(screen.getByLabelText('Correo electrónico'), 'ana@gmail.com')
    await user.type(screen.getByLabelText('Contraseña'), 'clave1')
    await user.click(screen.getByRole('button', { name: 'Ingresar' }))

    expect(await screen.findByText('Hola, Ana Soto')).toBeInTheDocument()
  })

  test('el registro muestra el primer error de validación', async () => {
    const user = userEvent.setup()
    renderizarEn('/registro')

    await user.click(screen.getByRole('button', { name: 'Registrarme' }))
    expect(screen.getByRole('alert')).toHaveTextContent('El nombre es obligatorio')
  })

  test('una reseña nueva queda pendiente y no se publica todavía', async () => {
    const user = userEvent.setup()
    renderizarEn('/resenas')

    await user.type(screen.getByLabelText('Tu nombre'), 'Luis')
    await user.selectOptions(screen.getByLabelText('Producto'), 'Quinua Organica')
    await user.selectOptions(screen.getByLabelText('Calificación'), '5')
    await user.type(screen.getByLabelText('Comentario'), 'Muy buena')
    await user.click(screen.getByRole('button', { name: 'Publicar reseña' }))

    expect(await screen.findByText(/Gracias por tu reseña/)).toBeInTheDocument()
    expect(screen.queryByText('Muy buena')).not.toBeInTheDocument()
  })
})
