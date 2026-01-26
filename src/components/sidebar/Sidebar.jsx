import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../../firebase/firebase'
import { signOut } from 'firebase/auth'
import './Sidebar.css'

export default function Sidebar() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut(auth)
      navigate('/login')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Dashboard</h2>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li>
            <Link to="profile">Perfil</Link>
          </li>
          <li>
            <Link to="services">Servicios</Link>
          </li>
        </ul>
      </nav>
      <button onClick={handleLogout} className="logout-btn">
        Cerrar Sesión
      </button>
    </aside>
  )
}
