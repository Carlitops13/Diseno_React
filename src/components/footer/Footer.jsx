import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" data-aos="fade-up">
      <div className="container">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-aso">ASO</span>
            <span className="logo-esfot">ESFOT</span>
          </div>
          <p className="footer-description">
            Asociación de estudiantes comprometidos con la excelencia académica y el desarrollo profesional.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Enlaces Rápidos</h3>
          <div className="footer-links">
            <Link to="/">Inicio</Link>
            <Link to="/about">Nosotros</Link>
            <Link to="/service">Servicios</Link>
            <Link to="/contact">Contacto</Link>
          </div>
        </div>

        <div className="footer-section">
          <h3>Carreras</h3>
          <div className="footer-links">
            <a href="#careers">Desarrollo de Software</a>
            <a href="#careers">Redes y Telecomunicaciones</a>
            <a href="#careers">Electromecánica</a>
            <a href="#careers">Ver todas</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Contacto</h3>
          <div className="footer-contact">
            <p>Quito, Ecuador</p>
            <p>info@asoesfot.edu.ec</p>
            <p>+593 2 123 4567</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2026 ASOESFOT. Todos los derechos reservados. | <a href="#">Política de Privacidad</a> | <a href="#">Términos de Uso</a></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
