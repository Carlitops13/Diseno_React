import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { db } from '../../../firebase/firebase'
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore'
import { toast } from 'react-toastify'
import './Services.css'

export default function ServicesConsult() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadServices()
  }, [])

  const loadServices = async () => {
    try {
      setLoading(true)
      const servicesCol = collection(db, 'services')
      const serviceSnapshot = await getDocs(servicesCol)
      const servicesList = serviceSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setServices(servicesList)
    } catch (error) {
      console.error('Error cargando servicios:', error)
      console.error('Código de error:', error.code)
      console.error('Mensaje:', error.message)
      
      if (error.code === 'permission-denied') {
        toast.error('Error de permisos: No tienes acceso a los servicios. Verifica las reglas de Firestore.')
      } else if (error.code === 'failed-precondition') {
        toast.error('Firestore no está habilitado o la colección no existe.')
      } else {
        toast.error('Error al cargar los servicios: ' + error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  const deleteService = async (id) => {
    if (confirm('¿Está seguro de que desea eliminar este servicio?')) {
      try {
        await deleteDoc(doc(db, 'services', id))
        toast.success('Servicio eliminado correctamente')
        loadServices()
      } catch (error) {
        console.error('Error eliminando servicio:', error)
        toast.error('Error al eliminar el servicio')
      }
    }
  }

  if (loading) {
    return <div className="services-container">Cargando servicios...</div>
  }

  return (
    <div className="services-container">
      <div className="services-header">
        <h1>Servicios</h1>
        <Link to="create" className="btn-create">
          + Crear Servicio
        </Link>
      </div>

      {services.length === 0 ? (
        <div className="empty-message">
          <p>No hay servicios registrados. ¡Crea uno nuevo!</p>
        </div>
      ) : (
        <table className="services-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {services.map(service => (
              <tr key={service.id}>
                <td>{service.name}</td>
                <td>{service.description}</td>
                <td>${parseFloat(service.price).toFixed(2)}</td>
                <td>
                  <div className="actions">
                    <Link to={`edit/${service.id}`} className="btn-edit">
                      Editar
                    </Link>
                    <button
                      onClick={() => deleteService(service.id)}
                      className="btn-delete"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
