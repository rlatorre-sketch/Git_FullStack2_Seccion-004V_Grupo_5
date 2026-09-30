import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      <Container>
        <p className="mb-1">&copy; 2026 HuertoHogar - Trabajo académico DSY1104</p>
        <a href="/admin" style={{ color: '#ffffff', textDecoration: 'none' }}>Panel administrador</a>
      </Container>
    </footer>
  );
};

export default Footer;