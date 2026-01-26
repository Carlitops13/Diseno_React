import { useEffect, useState } from 'react'
import { auth } from '../../firebase/firebase'
import { onAuthStateChanged } from 'firebase/auth'

export default function Profile() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  if (!user) {
    return <div>Cargando...</div>
  }

  return (
    <div className="services-container">
      <div className="form-container">
        <h1>Mi Perfil</h1>
        <div className="form-group">
          <label>Email:</label>
          <p>{user.email}</p>
        </div>
        <div className="form-group">
          <label>UID:</label>
          <p>{user.uid}</p>
        </div>
      </div>
    </div>
  )
}
