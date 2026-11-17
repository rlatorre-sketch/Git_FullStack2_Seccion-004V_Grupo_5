import { createContext, useContext, useEffect, useState } from 'react'
import { carritoService } from '../services/carritoService'
import { pedidoService } from '../services/pedidoService'
import { useAuth } from './AuthContext'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  const { session } = useAuth()
  const token = session?.accessToken
  const [carrito, setCarrito] = useState(null)

  // Al iniciar sesión se carga el carrito abierto del usuario
  useEffect(() => {
    if (!token) return

    let activo = true

    carritoService
      .miCarrito()
      .then((datos) => {
        if (activo) setCarrito(datos)
      })
      .catch(() => {
        // Si falla, la vista del carrito vuelve a intentarlo
      })

    return () => {
      activo = false
    }
  }, [token])

  // Sin sesión no hay carrito visible
  const carritoActual = token ? carrito : null
  const cantidadTotal = (carritoActual?.items ?? []).reduce(
    (suma, item) => suma + item.cantidad,
    0
  )

  async function recargar() {
    setCarrito(await carritoService.miCarrito())
  }

  async function obtenerCarritoId() {
    return carritoActual?.id ?? (await carritoService.miCarrito()).id
  }

  async function agregar(productoId, cantidad) {
    const carritoId = await obtenerCarritoId()
    await carritoService.agregarItem(carritoId, productoId, cantidad)
    await recargar()
  }

  async function cambiarCantidad(itemId, cantidad) {
    await carritoService.actualizarItem(carritoActual.id, itemId, cantidad)
    await recargar()
  }

  async function quitar(itemId) {
    await carritoService.quitarItem(carritoActual.id, itemId)
    await recargar()
  }

  // Convierte el carrito en pedido y deja un carrito nuevo vacío
  async function comprar() {
    const pedido = await pedidoService.checkout(carritoActual.id)
    await recargar()
    return pedido
  }

  return (
    <CarritoContext.Provider
      value={{
        carrito: carritoActual,
        cantidadTotal,
        recargar,
        agregar,
        cambiarCantidad,
        quitar,
        comprar
      }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCarrito() {
  return useContext(CarritoContext)
}
