import { db } from '../firebase/firebase'
import { collection, getDocs, setDoc, doc } from 'firebase/firestore'

// Función para inicializar la colección de servicios con datos de prueba
export const initializeServicesCollection = async () => {
  try {
    const servicesCol = collection(db, 'services')
    const snapshot = await getDocs(servicesCol)
    
    // Si la colección está vacía, agregar servicios de prueba
    if (snapshot.empty) {
      const sampleServices = [
        {
          name: 'Diseño Web',
          description: 'Diseño moderno y responsivo para tu sitio web',
          price: 500
        },
        {
          name: 'Desarrollo Frontend',
          description: 'Desarrollo frontend con React, Vue o Angular',
          price: 800
        },
        {
          name: 'Consultoría',
          description: 'Consultoría tecnológica personalizada',
          price: 200
        }
      ]

      for (let i = 0; i < sampleServices.length; i++) {
        await setDoc(doc(servicesCol), sampleServices[i])
      }

      console.log('Servicios de prueba inicializados correctamente')
      return true
    }

    return false
  } catch (error) {
    console.error('Error inicializando servicios:', error)
    return false
  }
}
