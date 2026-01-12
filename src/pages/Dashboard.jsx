import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="dashboard-page">
      <h1>Panel de Administración</h1>
      <p>Bienvenido al Dashboard</p>
      <div className="dashboard-content">
        <h2>Gestión de Contenido</h2>
        <p>Aquí puedes administrar tu aplicación.</p>
      </div>
      <button onClick={handleGoHome}>Regresar al Inicio</button>
    </div>
  );
}

export default Dashboard;
