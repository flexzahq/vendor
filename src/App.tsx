import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { VendorProfileProvider } from '@/contexts/VendorProfileContext'
import { BusinessProfileProvider } from '@/contexts/BusinessProfileContext'
import { VendorLayout } from '@/components/layout/VendorLayout'
import Login from '@/pages/auth/Login'
import Register from '@/pages/auth/Register'
import Verification from '@/pages/auth/Verification'
import Clinic from '@/pages/Clinic'
import Token from '@/pages/Token'
import Notifications from '@/pages/Notifications'
import Patients from '@/pages/Patients'
import PatientDetail from '@/pages/PatientDetail'
import BusinessProfile from '@/pages/BusinessProfile'
import Help from '@/pages/Help'
import EditProfile from '@/pages/EditProfile'
import NotFound from '@/pages/NotFound'

function App() {
  return (
    <VendorProfileProvider>
    <BusinessProfileProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verification" element={<Verification />} />

        <Route element={<VendorLayout />}>
          <Route path="/clinic" element={<Clinic />} />
          <Route path="/token" element={<Token />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/patients" element={<Patients />} />
        </Route>

        <Route path="/patients/:id" element={<PatientDetail />} />
        <Route path="/business-profile" element={<BusinessProfile />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/help" element={<Help />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
    </BusinessProfileProvider>
    </VendorProfileProvider>
  )
}

export default App
