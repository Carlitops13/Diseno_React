import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

// Importar páginas
import Landing from './pages/Landing'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

// Importar rutas privadas
import PrivateRoute from './router/PrivateRoute'
import AppRouter from './router/AppRouter'

// Importar AOS
import AOS from 'aos'
import 'aos/dist/aos.css'

// Importar servicio de inicialización
import { initializeServicesCollection } from './services/FirestoreService'

function App() {
  // Inicializar AOS y Firestore
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false
    })
    
    // Inicializar colección de servicios
    initializeServicesCollection()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard/*"
          element={
            <PrivateRoute>
              <AppRouter />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  )
}

export default App
