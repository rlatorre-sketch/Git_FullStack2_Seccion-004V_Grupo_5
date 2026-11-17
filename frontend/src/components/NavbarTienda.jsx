import { Badge, Button, Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCarrito } from '../context/CarritoContext'

function NavbarTienda() {
  const { session, usuario, esAdmin, logout } = useAuth()
  const { cantidadTotal } = useCarrito()
  const navigate = useNavigate()

  function cerrarSesion() {
    logout()
    navigate('/')
  }

  return (
    <Navbar className="navbar-huerto" data-bs-theme="dark" expand="lg">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold">
          🌱 HuertoHogar
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="menu-principal" />

        <Navbar.Collapse id="menu-principal">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={NavLink} to="/">
              Tienda
            </Nav.Link>

            {!session && (
              <>
                <Nav.Link as={NavLink} to="/login">
                  Login
                </Nav.Link>

                <Nav.Link as={NavLink} to="/registro">
                  Registro
                </Nav.Link>
              </>
            )}

            {session && (
              <>
                <Nav.Link as={NavLink} to="/carrito">
                  Carrito{' '}
                  {cantidadTotal > 0 && (
                    <Badge bg="light" text="success">
                      {cantidadTotal}
                    </Badge>
                  )}
                </Nav.Link>

                <Nav.Link as={NavLink} to="/pedidos">
                  Mis pedidos
                </Nav.Link>

                {esAdmin && (
                  <Nav.Link as={NavLink} to="/admin/productos">
                    Administración
                  </Nav.Link>
                )}

                <span className="navbar-text mx-lg-2">
                  Hola, {usuario?.nombre}
                </span>

                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={cerrarSesion}
                >
                  Cerrar sesión
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavbarTienda
