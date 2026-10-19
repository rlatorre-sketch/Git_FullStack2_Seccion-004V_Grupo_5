import { Card, Col, Container, Row } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'
import ImagenPlaceholder from '../components/ImagenPlaceholder'
import { productos } from '../data/tienda'
import BotonLink from '../components/BotonLink'

const categoriasHome = [
  { titulo: 'Frutas Frescas', texto: 'Directo del campo a tu hogar.' },
  { titulo: 'Verduras Orgánicas', texto: 'Sin pesticidas ni químicos.' },
  { titulo: 'Productos Orgánicos', texto: 'Elaborados de forma responsable.' },
  { titulo: 'Productos Lácteos', texto: 'De granjas locales de calidad.' },
]

function Inicio() {
  // solo mostramos los primeros 3 productos como "destacados"
  const destacados = productos.slice(0, 3)

  return (
    <Container as="main" className="py-5">
      <Row className="align-items-center">
        <Col md={6}>
          <h1>Bienvenido a HuertoHogar</h1>
          <p className="lead">
            Llevamos la frescura y calidad de los productos del campo directamente a la puerta de tu casa. Con mas de 6
            años de experiencia y presencia en 9 ciudades de Chile.
          </p>
          <BotonLink to="/productos">
            Ver productos
          </BotonLink>
        </Col>
        <Col md={6}>
          <ImagenPlaceholder texto="Imagen de la tienda" alto={280} />
        </Col>
      </Row>

      <hr className="my-5" />

      <h2 className="text-center mb-4">Nuestras categorías</h2>
      <Row className="text-center">
        {categoriasHome.map((categoria) => (
          <Col key={categoria.titulo} md={3} className="mb-3">
            <Card className="h-100">
              <Card.Body>
                <Card.Title as="h5">{categoria.titulo}</Card.Title>
                <Card.Text>{categoria.texto}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <hr className="my-5" />

      <h2 className="text-center mb-4">Productos destacados</h2>
      <Row className="g-3 mb-4">
        {destacados.map((producto) => (
          <Col key={producto.codigo} xs={12} md={6} lg={4}>
            <ProductCard {...producto} />
          </Col>
        ))}
      </Row>
      <div className="text-center">
        <BotonLink to="/productos">
          Ver todo el catálogo
        </BotonLink>
      </div>
    </Container>
  )
}

export default Inicio
