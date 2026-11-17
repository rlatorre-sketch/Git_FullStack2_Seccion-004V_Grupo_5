import { Route, Routes } from 'react-router-dom'

import NavbarTienda from './components/NavbarTienda'
import ProtectedRoute from './components/ProtectedRoute'
import TiendaView from './views/TiendaView'
import DetalleProductoView from './views/DetalleProductoView'
import LoginView from './views/LoginView'
import RegistroView from './views/RegistroView'
import CarritoView from './views/CarritoView'
import MisPedidosView from './views/MisPedidosView'

import AdminLayout from './views/admin/AdminLayout'
import AdminProductosView from './views/admin/AdminProductosView'
import AdminAgregarProductoView from './views/admin/AdminAgregarProductoView'
import AdminPedidosView from './views/admin/AdminPedidosView'

function App() {
  return (
    <>
      <NavbarTienda />

      <Routes>
        <Route path="/" element={<TiendaView />} />
        <Route path="/producto/:id" element={<DetalleProductoView />} />
        <Route path="/login" element={<LoginView />} />
        <Route path="/registro" element={<RegistroView />} />

        <Route
          path="/carrito"
          element={
            <ProtectedRoute>
              <CarritoView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pedidos"
          element={
            <ProtectedRoute>
              <MisPedidosView />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute soloAdmin>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="productos" element={<AdminProductosView />} />
          <Route
            path="productos/nuevo"
            element={<AdminAgregarProductoView />}
          />
          <Route path="pedidos" element={<AdminPedidosView />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
