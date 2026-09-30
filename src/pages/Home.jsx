import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import TarjetaCategoria from '../components/molecules/TarjetaCategoria';
import ProductCard from '../components/molecules/ProductCard'; // Importamos la tarjeta del profe

const Home = () => {
  // Simulamos los 3 productos destacados de tu antiguo data.js
  const productosDestacados = [
    { id: 'FR001', nombre: 'Manzanas Fuji', precio: 1200 },
    { id: 'FR002', nombre: 'Naranjas Valencia', precio: 1000 },
    { id: 'VR001', nombre: 'Zanahorias Orgánicas', precio: 900 }
  ];

  return (
    <main className="py-5">
      {/* Sección Hero */}
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h1>Bienvenido a HuertoHogar</h1>
            <p className="lead">
              Llevamos la frescura y calidad de los productos del campo directamente a la puerta de tu casa. Con más de 6 años de experiencia y presencia en 9 ciudades de Chile.
            </p>
            <Button variant="primary" href="/productos" className="mt-2">Ver productos</Button>
          </Col>
          <Col md={6} className="mt-4 mt-md-0">
            <div className="card-img-top d-flex align-items-center justify-content-center rounded" style={{ height: '280px', backgroundColor: '#e9e9e9' }}>
              <span className="text-muted">Imagen de la tienda</span>
            </div>
          </Col>
        </Row>
      </Container>

      <hr className="my-5 container" />

      {/* Sección Categorías */}
      <Container>
        <h2 className="text-center mb-4">Nuestras categorías</h2>
        <Row>
          <Col md={3} className="mb-3">
            <TarjetaCategoria titulo="Frutas Frescas" descripcion="Directo del campo a tu hogar." />
          </Col>
          <Col md={3} className="mb-3">
            <TarjetaCategoria titulo="Verduras Orgánicas" descripcion="Sin pesticidas ni químicos." />
          </Col>
          <Col md={3} className="mb-3">
            <TarjetaCategoria titulo="Productos Orgánicos" descripcion="Elaborados de forma responsable." />
          </Col>
          <Col md={3} className="mb-3">
            <TarjetaCategoria titulo="Productos Lácteos" descripcion="De granjas locales de calidad." />
          </Col>
        </Row>
      </Container>

      <hr className="my-5 container" />

      {/* NUEVA: Sección Productos Destacados usando la tarjeta del profe */}
      <Container className="pb-5">
        <h2 className="text-center mb-4">Productos destacados</h2>
        <Row id="listaProductosDestacados">
          {/* Aquí le decimos a React que recorra la lista y cree una tarjeta por producto */}
          {productosDestacados.map((producto) => (
            <Col md={4} className="mb-4" key={producto.id}>
              <ProductCard nombre={producto.nombre} precio={producto.precio} />
            </Col>
          ))}
        </Row>
        <div className="text-center mt-3">
          <Button variant="primary" href="/productos">Ver todo el catálogo</Button>
        </div>
      </Container>
    </main>
  );
};

export default Home;