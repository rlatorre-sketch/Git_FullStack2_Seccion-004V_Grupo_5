import { Outlet, Link, NavLink } from 'react-router-dom'
import { Container, Nav, Navbar } from 'react-bootstrap'
import BotonLink from './BotonLink'

const enlaces = [
  { to: '/admin', texto: 'Inicio' },
  { to: '/admin/productos', texto: 'Productos' },
  { to: '/admin/usuarios', texto: 'Usuarios' },
  { to: '/admin/ventas', texto: 'Ventas' },
  { to: '/admin/descuentos', texto: 'Descuentos' },
  { to: '/admin/resenas', texto: 'Reseñas' },
]

function AdminLayout() {
  return (
    <>
      <Navbar expand="lg" variant="dark" bg="dark" collapseOnSelect>
        <Container>
          <Navbar.Brand as={Link} to="/admin">
            HuertoHogar Admin
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarMenuAdmin" />
          <Navbar.Collapse id="navbarMenuAdmin">
            <Nav className="me-auto">
              {enlaces.map((enlace) => (
                <Nav.Link key={enlace.to} as={NavLink} to={enlace.to} end={enlace.to === '/admin'} eventKey={enlace.to}>
                  {enlace.texto}
                </Nav.Link>
              ))}
            </Nav>
            <BotonLink to="/" variant="outline-light">
              Volver a la tienda
            </BotonLink>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Outlet />

      <footer className="bg-dark text-white text-center py-3 mt-5">
        <Container>
          <p className="mb-0">&copy; 2026 HuertoHogar - Panel administrador</p>
        </Container>
      </footer>
    </>
  )
}

export default AdminLayout
