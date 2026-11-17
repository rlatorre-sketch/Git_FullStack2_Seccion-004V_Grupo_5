import { httpClient } from '../api/httpClient'

export const carritoService = {
  // Carrito abierto del usuario (el backend lo crea si no existe)
  async miCarrito() {
    const response = await httpClient.get('/carritos/mi-carrito')
    return response.data
  },

  async agregarItem(carritoId, productoId, cantidad) {
    const response = await httpClient.post(`/carritos/${carritoId}/items`, {
      productoId,
      cantidad
    })
    return response.data
  },

  async actualizarItem(carritoId, itemId, cantidad) {
    const response = await httpClient.put(
      `/carritos/${carritoId}/items/${itemId}`,
      { cantidad }
    )
    return response.data
  },

  async quitarItem(carritoId, itemId) {
    await httpClient.delete(`/carritos/${carritoId}/items/${itemId}`)
  }
}
