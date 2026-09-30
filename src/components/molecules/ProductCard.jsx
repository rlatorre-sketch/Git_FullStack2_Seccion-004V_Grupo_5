import React from 'react';
import { Card, Button } from 'react-bootstrap';

function ProductCard({ nombre, precio }) {
  return (
    <Card className="h-100 shadow-sm border-0 text-center">
      {/* Recuadro gris simulando la imagen de tu diseño original */}
      <div className="card-img-top d-flex align-items-center justify-content-center" style={{ height: '180px', backgroundColor: '#e9e9e9' }}>
        <span className="text-muted">{nombre}</span>
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title>{nombre}</Card.Title>
        <Card.Text className="fs-5">${precio}</Card.Text>
        <Button variant="primary" className="mt-auto">Ver producto</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;