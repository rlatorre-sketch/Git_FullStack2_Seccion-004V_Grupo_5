import { Outlet, Link, NavLink } from 'react-router-dom'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { useAuth } from '../hooks/useAuth'

const enlaces = [
  { to: '/', texto: 'Home' },
  { to: '/productos', texto: 'Productos' },
  { to: '/nosotros', texto: 'Nosotros' },
  { to: '/blog', texto: 'Blog' },
  { to: '/resenas', texto: 'Reseñas' },
  { to: '/contacto', texto: 'Contacto' },
]

function TiendaLayout() {
  const { sesion, cerrarSesion } = useAuth()

  return (
    <>
      <Navbar expand="lg" variant="dark" collapseOnSelect>
        <Container>
          <Navbar.Brand as={Link} to="/">
            HuertoHogar
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarMenu" />
          <Navbar.Collapse id="navbarMenu">
            <Nav className="me-auto">
              {enlaces.map((enlace) => (
                <Nav.Link key={enlace.to} as={NavLink} to={enlace.to} end={enlace.to === '/'} eventKey={enlace.to}>
                  {enlace.texto}
                </Nav.Link>
              ))}
            </Nav>
            <Nav>
              {sesion ? (
                <>
                  <span className="nav-link">Hola, {sesion.nombre}</span>
                  <Nav.Link as="button" type="button" onClick={cerrarSesion}>
                    Cerrar sesión
                  </Nav.Link>
                </>
              ) : (
                <>
                  <Nav.Link as={NavLink} to="/login" eventKey="/login">
                    Iniciar sesión
                  </Nav.Link>
                  <Nav.Link as={NavLink} to="/registro" eventKey="/registro">
                    Registrarse
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Outlet />

      <footer className="bg-dark text-white text-center py-3 mt-5">
        <Container>
          <p className="mb-1">&copy; 2026 HuertoHogar - Trabajo académico DSY1104</p>
          <Link to="/admin">Panel administrador</Link>
        </Container>
      </footer>
    </>
  )
}

export default TiendaLayout
