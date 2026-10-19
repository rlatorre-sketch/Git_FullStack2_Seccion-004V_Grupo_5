import { Link, useParams } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import { blogPosts } from '../data/tienda'
import BotonLink from '../components/BotonLink'

function BlogDetalle() {
  const { id } = useParams()
  const post = blogPosts.find((p) => p.id === id)

  if (!post) {
    return (
      <Container as="main" className="py-5" style={{ maxWidth: 800 }}>
        <p className="text-center">
          Articulo no encontrado. <Link to="/blog">Volver al blog</Link>
        </p>
      </Container>
    )
  }

  return (
    <Container as="main" className="py-5" style={{ maxWidth: 800 }}>
      <h1>{post.titulo}</h1>
      <p className="text-muted">{post.fecha}</p>
      <p>{post.contenido}</p>
      <BotonLink to="/blog">
        Volver al blog
      </BotonLink>
    </Container>
  )
}

export default BlogDetalle
