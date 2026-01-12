import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import './Services.css';

function Services() {
  const navigate = useNavigate();

  const services = [
    {
      icon: '💻',
      title: 'Desarrollo de Software',
      description: 'Formación integral en programación y desarrollo de aplicaciones modernas.',
      features: ['Programación Web', 'Apps Móviles', 'Base de Datos', 'DevOps']
    },
    {
      icon: '🌐',
      title: 'Redes y Telecomunicaciones',
      description: 'Especialización en diseño, implementación y gestión de redes.',
      features: ['Infraestructura de Red', 'Seguridad', 'Cloud Computing', 'IoT']
    },
    {
      icon: '⚙️',
      title: 'Electromecánica',
      description: 'Formación en sistemas electromecánicos y automatización industrial.',
      features: ['Automatización', 'Robótica', 'Mantenimiento', 'Control']
    },
    {
      icon: '💧',
      title: 'Agua y Saneamiento',
      description: 'Especialización en sistemas de agua potable y tratamiento.',
      features: ['Potabilización', 'Tratamiento', 'Gestión', 'Sostenibilidad']
    },
    {
      icon: '🪑',
      title: 'Tecnología de la Madera',
      description: 'Formación en procesamiento y transformación de la madera.',
      features: ['Carpintería', 'Diseño', 'Producción', 'Acabados']
    },
    {
      icon: '🧪',
      title: 'Tecnología de Alimentos',
      description: 'Especialización en procesamiento y control de calidad alimentaria.',
      features: ['Procesamiento', 'Control de Calidad', 'Nutrición', 'Inocuidad']
    }
  ];

  return (
    <div className="services-page">
      <Header />
      <section className="services-hero" data-aos="fade-down">
        <h1>Nuestros Servicios</h1>
        <p>Descubre las carreras y programas que ofrecemos</p>
      </section>

      <div className="services-content">
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className="service-button" onClick={() => navigate('/contact')}>
                Más Información
              </button>
            </div>
          ))}
        </div>

        <div className="services-cta" data-aos="zoom-in">
          <h2>¿Listo para comenzar?</h2>
          <p>Contáctanos para más información sobre nuestras carreras y programas</p>
          <button className="cta-button" onClick={() => navigate('/contact')}>
            Contactar Ahora
          </button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default Services;
