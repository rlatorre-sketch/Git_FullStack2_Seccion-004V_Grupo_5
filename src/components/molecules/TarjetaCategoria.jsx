import React from 'react';
import { Card } from 'react-bootstrap';

const TarjetaCategoria = ({ titulo, descripcion }) => {
  return (
    <Card className="h-100 shadow-sm border-0 text-center">
      <Card.Body>
        <Card.Title>{titulo}</Card.Title>
        <Card.Text>{descripcion}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default TarjetaCategoria;