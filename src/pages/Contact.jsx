import React, { useState } from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Mensaje enviado! Nos pondremos en contacto contigo pronto.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <Header />
      <section className="contact-hero" data-aos="fade-down">
        <h1>Contáctanos</h1>
        <p>Estamos aquí para ayudarte. Envíanos un mensaje</p>
      </section>

      <div className="contact-content">
        <div className="contact-form-section" data-aos="fade-right">
          <h2>Envíanos un Mensaje</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre Completo</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Asunto</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="¿En qué podemos ayudarte?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                placeholder="Escribe tu mensaje aquí..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-button">
              Enviar Mensaje
            </button>
          </form>
        </div>

        <div className="contact-info" data-aos="fade-left">
          <h2>Información de Contacto</h2>
          <p>
            Estamos disponibles para atender tus consultas. No dudes en contactarnos 
            a través de cualquiera de nuestros canales.
          </p>
          
          <div className="info-cards">
            <div className="info-card">
              <div className="info-card-header">
                <span className="info-icon">📍</span>
                <h3>Dirección</h3>
              </div>
              <p>Av. Principal 123, Quito, Ecuador</p>
            </div>
            
            <div className="info-card">
              <div className="info-card-header">
                <span className="info-icon">📧</span>
                <h3>Email</h3>
              </div>
              <p>
                <a href="mailto:info@asoesfot.edu.ec">info@asoesfot.edu.ec</a>
              </p>
            </div>
            
            <div className="info-card">
              <div className="info-card-header">
                <span className="info-icon">📞</span>
                <h3>Teléfono</h3>
              </div>
              <p>
                <a href="tel:+59321234567">+593 2 123 4567</a>
              </p>
            </div>
            
            <div className="info-card">
              <div className="info-card-header">
                <span className="info-icon">⏰</span>
                <h3>Horario</h3>
              </div>
              <p>Lunes a Viernes: 8:00 - 17:00</p>
            </div>
          </div>

          <div className="social-section">
            <h3>Síguenos</h3>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">👍</a>
              <a href="#" className="social-link" aria-label="Twitter">🐦</a>
              <a href="#" className="social-link" aria-label="Instagram">📷</a>
              <a href="#" className="social-link" aria-label="LinkedIn">💼</a>
            </div>
          </div>
        </div>
      </div>

      <div className="map-section" data-aos="fade-up">
        <div className="contact-content">
          <h3>Nuestra Ubicación</h3>
          <div className="map-placeholder">
            🗺️ Mapa (Integración con Google Maps)
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Contact;
