import React from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import './About.css';

function About() {
  const team = [
    { name: 'Juan Pérez', role: 'Presidente', icon: '👨‍💼', description: 'Líder estudiantil comprometido con el desarrollo académico.' },
    { name: 'María González', role: 'Vicepresidenta', icon: '👩‍💼', description: 'Coordinadora de eventos y actividades estudiantiles.' },
    { name: 'Carlos Rodríguez', role: 'Secretario', icon: '📝', description: 'Encargado de la documentación y comunicación oficial.' },
    { name: 'Ana Martínez', role: 'Tesorera', icon: '💰', description: 'Administradora de recursos y presupuestos.' }
  ];

  const values = [
    { icon: '🎯', title: 'Excelencia', description: 'Buscamos la calidad en todo lo que hacemos, promoviendo el desarrollo académico y profesional.' },
    { icon: '🤝', title: 'Solidaridad', description: 'Apoyamos a nuestros compañeros en su crecimiento personal y académico.' },
    { icon: '💡', title: 'Innovación', description: 'Fomentamos la creatividad y la búsqueda de soluciones tecnológicas.' },
    { icon: '🌐', title: 'Responsabilidad', description: 'Comprometidos con la sociedad y el medio ambiente.' }
  ];

  return (
    <div className="about-page">
      <Header />
      <section className="about-hero" data-aos="fade-down">
        <h1>Nosotros</h1>
        <p>Conoce más sobre ASOESFOT y nuestra misión</p>
      </section>

      <div className="about-content">
        <section className="about-section" data-aos="fade-up">
          <h2>Nuestra Historia</h2>
          <p>
            ASOESFOT es la Asociación de Estudiantes de la Escuela de Formación de Tecnólogos, 
            una organización comprometida con el desarrollo académico, profesional y personal 
            de nuestros estudiantes.
          </p>
          <p>
            Desde nuestra fundación, hemos trabajado para crear un ambiente de colaboración, 
            aprendizaje y crecimiento que beneficie a toda nuestra comunidad estudiantil.
          </p>
        </section>

        <section className="about-section" data-aos="fade-up">
          <h2>Misión y Visión</h2>
          <p>
            <strong>Misión:</strong> Representar y servir a la comunidad estudiantil, promoviendo 
            la excelencia académica, el desarrollo de habilidades profesionales y el bienestar 
            integral de nuestros miembros.
          </p>
          <p>
            <strong>Visión:</strong> Ser reconocidos como una asociación líder en formación 
            tecnológica, que impulsa la innovación y prepara profesionales comprometidos con 
            el desarrollo del país.
          </p>
        </section>

        <section className="about-section" data-aos="fade-up">
          <h2>Nuestros Valores</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card" data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section" data-aos="fade-up">
          <h2>Nuestra Directiva</h2>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card" data-aos="flip-left" data-aos-delay={index * 100}>
                <div className="team-avatar">{member.icon}</div>
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p>{member.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="stats-section" data-aos="fade-up">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Estudiantes Activos</p>
          </div>
          <div className="stat-item">
            <h3>6</h3>
            <p>Carreras</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Eventos Anuales</p>
          </div>
          <div className="stat-item">
            <h3>10+</h3>
            <p>Años de Historia</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
