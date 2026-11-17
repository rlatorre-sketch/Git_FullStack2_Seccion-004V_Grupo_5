import { Alert, Container } from 'react-bootstrap'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Exige sesión iniciada; con soloAdmin exige además el rol ADMIN
function ProtectedRoute({ children, soloAdmin = false }) {
  const { session, esAdmin } = useAuth()
  const location = useLocation()

  if (!session) {
    return (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    )
  }

  if (soloAdmin && !esAdmin) {
    return (
      <Container className="py-4">
        <Alert variant="warning">
          Esta sección es solo para administradores.{' '}
          <Alert.Link as={Link} to="/">
            Volver a la tienda
          </Alert.Link>
        </Alert>
      </Container>
    )
  }

  return children
}

export default ProtectedRoute
