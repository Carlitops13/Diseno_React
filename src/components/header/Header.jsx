import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header" data-aos="fade-down">
      <div className="container">
        <div className="logo">
          <span className="logo-aso">ASOESFOT</span>
          <span className="logo-esfot"> CARLOS PUENTE</span>
        </div>
        <nav className="nav">
          <Link to="/">Inicio</Link>
          <Link to="/about">Nosotros</Link>
          <Link to="/service">Servicios</Link>
          <Link to="/contact">Contacto</Link>
          <Link to="/login" className="btn-login">Login</Link>
          <Link to="/register" className="btn-register">Registro</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
