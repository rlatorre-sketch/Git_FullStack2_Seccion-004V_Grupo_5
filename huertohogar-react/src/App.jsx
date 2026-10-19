import { Routes, Route } from 'react-router-dom'
import TiendaLayout from './components/TiendaLayout'
import AdminLayout from './components/AdminLayout'
import Inicio from './pages/Inicio'
import Productos from './pages/Productos'
import Producto from './pages/Producto'
import Nosotros from './pages/Nosotros'
import Blog from './pages/Blog'
import BlogDetalle from './pages/BlogDetalle'
import Resenas from './pages/Resenas'
import Contacto from './pages/Contacto'
import Login from './pages/Login'
import Registro from './pages/Registro'
import NotFound from './pages/NotFound'
import AdminInicio from './pages/admin/AdminInicio'
import AdminProductos from './pages/admin/AdminProductos'
import ProductoForm from './pages/admin/ProductoForm'
import AdminUsuarios from './pages/admin/AdminUsuarios'
import UsuarioForm from './pages/admin/UsuarioForm'
import AdminVentas from './pages/admin/AdminVentas'
import AdminDescuentos from './pages/admin/AdminDescuentos'
import AdminResenas from './pages/admin/AdminResenas'

function App() {
  return (
    <Routes>
      <Route element={<TiendaLayout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<Producto />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetalle />} />
        <Route path="/resenas" element={<Resenas />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminInicio />} />
        <Route path="productos" element={<AdminProductos />} />
        <Route path="productos/nuevo" element={<ProductoForm />} />
        <Route path="productos/:codigo/editar" element={<ProductoForm />} />
        <Route path="usuarios" element={<AdminUsuarios />} />
        <Route path="usuarios/nuevo" element={<UsuarioForm />} />
        <Route path="usuarios/:correo/editar" element={<UsuarioForm />} />
        <Route path="ventas" element={<AdminVentas />} />
        <Route path="descuentos" element={<AdminDescuentos />} />
        <Route path="resenas" element={<AdminResenas />} />
      </Route>
    </Routes>
  )
}

export default App
