import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { db } from '../../../firebase/firebase'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { toast } from 'react-toastify'
import './Services.css'

export default function ServicesEdit() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadService()
  }, [id])

  const loadService = async () => {
    try {
      setLoading(true)
      const serviceDoc = await getDoc(doc(db, 'services', id))
      if (serviceDoc.exists()) {
        const data = serviceDoc.data()
        setFormData({
          name: data.name || '',
          description: data.description || '',
          price: data.price || ''
        })
      } else {
        toast.error('Servicio no encontrado')
        navigate('..')
      }
    } catch (error) {
      console.error('Error cargando servicio:', error)
      toast.error('Error al cargar el servicio')
      navigate('..')
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es requerida'
    }

    if (!formData.price) {
      newErrors.price = 'El precio es requerido'
    } else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'El precio debe ser un número mayor que 0'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Por favor, corrija los errores del formulario')
      return
    }

    try {
      await updateDoc(doc(db, 'services', id), {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price)
      })
      toast.success('Servicio editado correctamente')
      navigate('..')
    } catch (error) {
      console.error('Error actualizando servicio:', error)
      console.error('Código de error:', error.code)
      console.error('Mensaje:', error.message)
      
      if (error.code === 'permission-denied') {
        toast.error('Error de permisos: No tienes acceso para editar servicios.')
      } else if (error.code === 'failed-precondition') {
        toast.error('Firestore no está habilitado.')
      } else {
        toast.error('Error al actualizar el servicio: ' + error.message)
      }
    }
  }

  if (loading) {
    return <div className="services-container">Cargando servicio...</div>
  }

  return (
    <div className="services-container">
      <div className="form-container">
        <h1>Editar Servicio</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nombre del Servicio</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ingrese el nombre del servicio"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Descripción</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Ingrese la descripción del servicio"
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="price">Precio</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Ingrese el precio"
              step="0.01"
              min="0"
            />
            {errors.price && <span className="error-message">{errors.price}</span>}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit">
              Guardar Cambios
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate('..')}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
