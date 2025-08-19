import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Menu from './componentes/Menu.jsx';//la carpeta se llama componetes, no componentes
import Home from './componentes/Home.jsx';//la carpeta se llama componetes, no componentes
import Acerca from './componentes/Acerca.jsx';//la carpeta se llama componetes, no componentes
import Contacto from './componentes/Contacto.jsx';//la carpeta se llama componetes, no componentes/El componente Contacto.jsx es un archivo vacio, completar 
import PiePagina from './componentes/PiePagina.jsx';//la carpeta se llama componetes, no componentes


function App() {
  return (
    <div>
      <Menu />
      <div style={{ minHeight: '400px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Acerca" element={<Acerca />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </div>
      <PiePagina />
    </div>
  );
}

export default App;