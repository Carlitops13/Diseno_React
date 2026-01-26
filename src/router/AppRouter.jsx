import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from '../pages/app/DashboardLayout'
import Profile from '../pages/app/Profile'
import ServicesConsult from '../pages/app/services/ServicesConsult'
import ServicesCreate from '../pages/app/services/ServicesCreate'
import ServicesEdit from '../pages/app/services/ServicesEdit'

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="profile" element={<Profile />} />
        <Route path="services" element={<ServicesConsult />} />
        <Route path="services/create" element={<ServicesCreate />} />
        <Route path="services/edit/:id" element={<ServicesEdit />} />
        <Route path="*" element={<Navigate to="services" replace />} />
      </Route>
    </Routes>
  )
}
