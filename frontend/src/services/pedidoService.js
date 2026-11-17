import { httpClient } from '../api/httpClient'

export const pedidoService = {
  // Cliente: sus pedidos. Administrador: todos los pedidos
  async list() {
    const response = await httpClient.get('/pedidos')
    return response.data
  },

  async checkout(carritoId) {
    const response = await httpClient.post('/pedidos/checkout', { carritoId })
    return response.data
  },

  async actualizarEstado(id, estado) {
    const response = await httpClient.put(`/pedidos/${id}`, { estado })
    return response.data
  },

  async remove(id) {
    await httpClient.delete(`/pedidos/${id}`)
  }
}
