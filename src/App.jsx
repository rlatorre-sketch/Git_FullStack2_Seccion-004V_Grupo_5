import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavbarTienda from './components/molecules/NavBarTienda.jsx';
import Home from './pages/Home';
import Productos from './pages/Productos'; // Importamos la nueva página
import Footer from './components/molecules/Footer';

function App() {
  return (
    <div className="d-flex flex-column" style={{ backgroundColor: '#F7F7F7', minHeight: '100vh' }}>
      <NavbarTienda />
      
      {/* Esta etiqueta hace que el contenido central empuje al footer hacia abajo */}
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;