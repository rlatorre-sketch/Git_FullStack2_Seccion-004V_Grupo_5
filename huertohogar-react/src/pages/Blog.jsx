import { Card, Col, Container, Row } from 'react-bootstrap'
import { blogPosts } from '../data/tienda'
import BotonLink from '../components/BotonLink'

function Blog() {
  return (
    <Container as="main" className="py-5">
      <h1 className="text-center mb-4">Blog HuertoHogar</h1>
      <p className="text-center text-muted mb-5">Noticias y consejos sobre alimentación saludable y sostenibilidad.</p>

      <Row className="g-3">
        {blogPosts.map((post) => (
          <Col key={post.id} xs={12} md={6} lg={4}>
            <Card className="h-100">
              <Card.Body className="d-flex flex-column">
                <Card.Title as="h5">{post.titulo}</Card.Title>
                <Card.Text className="text-muted small">{post.fecha}</Card.Text>
                <Card.Text>{post.resumen}</Card.Text>
                <BotonLink to={`/blog/${post.id}`} className="mt-auto">
                  Leer mas
                </BotonLink>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Blog
