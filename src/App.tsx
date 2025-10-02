import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { NextUIProvider } from '@nextui-org/react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import { ToastProvider, Toaster } from './components/ui/toast'
import LazyLoad from './components/ui/LazyLoad'
import './i18n'

// Pages
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import OrganizerDashboard from './pages/OrganizerDashboard'
import AttendeeDashboard from './pages/AttendeeDashboard'
import VendorDashboard from './pages/VendorDashboard'
import SponsorDashboard from './pages/SponsorDashboard'
import AdminPanel from './pages/AdminPanel'

// Components
import LoadingSpinner from './components/ui/LoadingSpinner'
import NextUINavbar from './components/layout/NextUINavbar'

const ProtectedRoute: React.FC<{ 
  children: React.ReactNode
  allowedRoles?: string[]
}> = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth()

  if (loading) return <LoadingSpinner />

  if (!user) return <Navigate to="/auth" replace />

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }

  return <>{children}</>
}

const AppContent: React.FC = () => {
  const { theme } = useTheme()
  
  return (
    <NextUIProvider>
      <div className={`min-h-screen w-full ${theme === 'dark' ? 'dark text-white' : 'bg-white text-gray-900'} transition-all duration-300`} style={{backgroundColor: theme === 'dark' ? '#0B0F14' : '#ffffff'}}>
        <AppRoutes />
      </div>
    </NextUIProvider>
  )
}

const AppRoutes: React.FC = () => {
  const { user, loading } = useAuth()

  if (loading) return <LoadingSpinner />

  return (
    <>
      <NextUINavbar />
      <Routes>
        <Route path="/" element={
          <LazyLoad animationType="fadeIn">
            <LandingPage />
          </LazyLoad>
        } />
        <Route path="/auth" element={
          <LazyLoad animationType="slideUp">
            <AuthPage />
          </LazyLoad>
        } />
        
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <LazyLoad animationType="fadeIn">
                {user?.role === 'organizer' && <OrganizerDashboard />}
                {user?.role === 'attendee' && <AttendeeDashboard />}
                {user?.role === 'vendor' && <VendorDashboard />}
                {user?.role === 'sponsor' && <SponsorDashboard />}
              </LazyLoad>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <LazyLoad animationType="slideLeft">
                <AdminPanel />
              </LazyLoad>
            </ProtectedRoute>
          } 
        />
        
        <Route path="/unauthorized" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Unauthorized Access</h1>
              <p className="opacity-70">You don't have permission to access this page.</p>
            </div>
          </div>
        } />
        
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Page Not Found</h1>
              <p className="opacity-70">The page you're looking for doesn't exist.</p>
            </div>
          </div>
        } />
      </Routes>
      <Toaster />
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <Router>
            <AppContent />
          </Router>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default App
