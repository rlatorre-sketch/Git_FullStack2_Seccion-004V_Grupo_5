import { Container } from 'react-bootstrap'
import BotonLink from '../components/BotonLink'

function NotFound() {
  return (
    <Container as="main" className="py-5 text-center">
      <h1>Página no encontrada</h1>
      <p>Lo sentimos, la página que intentas ver no existe.</p>
      <BotonLink to="/">
        Volver al inicio
      </BotonLink>
    </Container>
  )
}

export default NotFound
