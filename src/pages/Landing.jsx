import React from 'react';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import './Landing.css';

function Landing() {
  const careers = [
    { icon: '💧', title: 'Agua y Saneamiento Ambiental', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime tempore voluptatem quos laborum, sequuntur neque optio facilis vitae laudantium.' },
    { icon: '💻', title: 'Desarrollo de Software', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime tempore voluptatem quos laborum sequuntur neque optio.' },
    { icon: '🌐', title: 'Redes y Telecomunicaciones', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime tempore voluptatem quos laborum sequuntur neque optio.' },
    { icon: '⚙️', title: 'Electromecánica', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. In quisque ullamcorper optio placeat turpis nisi quas ipsa.' },
    { icon: '🪑', title: 'Madera', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. In quisque ullamcorper optio placeat turpis nisi quas ipsa.' },
    { icon: '🧪', title: 'Alimentos', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime tempore voluptatem quos laborum sequuntur neque optio.' }
  ];

  const events = [
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=800&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&h=600&fit=crop&q=80',
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&h=600&fit=crop&q=80'
  ];

  return (
    <div className="landing">
      <Header />

      {/* Hero Section */}
      <section className="hero" data-aos="zoom-in">
        <div className="hero-overlay"></div>
      </section>

      {/* Carreras Section */}
      <section className="careers" data-aos="fade-up">
        <div className="container">
          <h2 className="section-title">Carreras</h2>
          <div className="careers-grid">
            {careers.map((career, index) => (
              <div key={index} className="career-card" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="career-icon">{career.icon}</div>
                <h3>{career.title}</h3>
                <p>{career.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eventos Section */}
      <section className="events" data-aos="fade-up">
        <div className="container">
          <h2 className="section-title">Eventos</h2>
          <div className="events-grid">
            {events.map((image, index) => (
              <div key={index} className="event-card" data-aos="zoom-in" data-aos-delay={index * 100}>
                <img src={image} alt={`Evento ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Landing;
