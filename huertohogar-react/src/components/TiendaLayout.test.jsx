import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import TiendaLayout from './TiendaLayout'
import { useAuth } from '../hooks/useAuth'

// Mock del hook de autenticación
vi.mock('../hooks/useAuth', () => ({
  useAuth: vi.fn()
}))

function renderizarComponente() {
  return render(
    <MemoryRouter>
      <TiendaLayout />
    </MemoryRouter>
  )
}

describe('Pruebas unitarias - Componente TiendaLayout', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('renderiza la marca y los enlaces principales de navegación', () => {
    useAuth.mockReturnValue({ sesion: null, cerrarSesion: vi.fn() })

    renderizarComponente()

    expect(screen.getByRole('link', { name: 'HuertoHogar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Productos' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contacto' })).toBeInTheDocument()
  })

  test('muestra enlaces de login y registro cuando NO hay sesión activa', () => {
    useAuth.mockReturnValue({ sesion: null, cerrarSesion: vi.fn() })

    renderizarComponente()

    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Registrarse' })).toBeInTheDocument()
    expect(screen.queryByText(/Hola,/i)).not.toBeInTheDocument()
  })

  test('muestra el nombre del usuario y el botón de cerrar sesión cuando SÍ hay sesión', () => {
    useAuth.mockReturnValue({
      sesion: { nombre: 'Ana Soto' },
      cerrarSesion: vi.fn()
    })

    renderizarComponente()

    expect(screen.getByText('Hola, Ana Soto')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Iniciar sesión' })).not.toBeInTheDocument()
  })

  test('llama a la función cerrarSesion al hacer clic en el botón correspondiente', async () => {
    const user = userEvent.setup()
    const mockCerrarSesion = vi.fn()

    useAuth.mockReturnValue({
      sesion: { nombre: 'Ana Soto' },
      cerrarSesion: mockCerrarSesion
    })

    renderizarComponente()

    await user.click(screen.getByRole('button', { name: 'Cerrar sesión' }))

    expect(mockCerrarSesion).toHaveBeenCalledTimes(1)
  })
})