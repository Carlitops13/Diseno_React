import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate('/login');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert('¡Sesión cerrada exitosamente!');
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      alert('Error al cerrar sesión');
    }
  };

  const handleGoHome = () => {
    navigate('/');
  };

  if (!user) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <nav className="dashboard-navbar">
        <div className="navbar-content">
          <h1 className="navbar-logo">ASOESFOT</h1>
          <div className="navbar-user">
            <span className="user-email">{user.email}</span>
            <button onClick={handleLogout} className="btn-logout">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>¡Bienvenido al Dashboard!</h2>
          <p className="welcome-text">Panel de administración de ASOESFOT</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">📈</div>
            <h3>Estadísticas</h3>
            <p>Visualiza métricas y reportes</p>
            <button className="card-button">Ver Más</button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📝</div>
            <h3>Contenido</h3>
            <p>Administra publicaciones y eventos</p>
            <button className="card-button">Gestionar</button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">👥</div>
            <h3>Usuarios</h3>
            <p>Gestiona miembros y permisos</p>
            <button className="card-button">Ver Usuarios</button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">⚙️</div>
            <h3>Configuración</h3>
            <p>Ajustes de la aplicación</p>
            <button className="card-button">Configurar</button>
          </div>
        </div>

        <div className="dashboard-actions">
          <button onClick={handleGoHome} className="btn-home">
            ← Regresar al Inicio
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
