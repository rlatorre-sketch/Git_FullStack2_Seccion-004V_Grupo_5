import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, test } from 'vitest'
import ProductCard from './ProductCard'

function renderizar(producto) {
  return render(
    <MemoryRouter>
      <ProductCard {...producto} />
    </MemoryRouter>
  )
}

const manzanas = { codigo: 'FR001', nombre: 'Manzanas Fuji', categoria: 'Frutas Frescas', precio: 1200, unidad: 'kilo' }

describe('ProductCard', () => {
  test('muestra nombre, precio y enlaza al detalle', () => {
    renderizar(manzanas)

    expect(screen.getByText('Manzanas Fuji', { selector: 'h5' })).toBeInTheDocument()
    expect(screen.getByText(/\$1\.200 por kilo/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver detalle' })).toHaveAttribute('href', '/producto/FR001')
  })

  // Prueba unitaria hecha por joaquin abarca
  test('cada tarjeta tiene su propio contador', async () => {
    const user = userEvent.setup()
    renderizar(manzanas)
    renderizar({ ...manzanas, codigo: 'FR002', nombre: 'Naranjas Valencia' })

    const botones = screen.getAllByRole('button', { name: 'Agregar' })
    await user.click(botones[0])
    await user.click(botones[0])

    expect(screen.getAllByText('Cantidad: 2')).toHaveLength(1)
    expect(screen.getAllByText('Cantidad: 0')).toHaveLength(1)
  })
})
