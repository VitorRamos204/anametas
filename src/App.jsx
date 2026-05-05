import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { SidebarProvider } from '@/contexts/SidebarContext'
import AppLayout from '@/components/layout/AppLayout'
import Dashboard from '@/pages/Dashboard'
import Metas from '@/pages/Metas'
import Performance from '@/pages/Performance'
import Vendedores from '@/pages/Vendedores'
import Configuracoes from '@/pages/Configuracoes'
import Login from '@/pages/Login'

// ─── Protected Route ─────────────────────────────────────────────────────────
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // DEV MODE: Se não tiver Firebase configurado, acesso direto ao app
  // Remove este bloco quando Firebase estiver configurado:
  // if (!user) return <Navigate to="/login" replace />

  return <>{children}</>
}

// ─── App Routes ───────────────────────────────────────────────────────────────
function AppRoutes() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // DEV MODE: remover condição de login até Firebase estar configurado
  // if (!user) return <Routes><Route path="*" element={<Login />} /></Routes>

  return (
    <SidebarProvider>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/metas" element={<Metas />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/tendencias" element={<Navigate to="/performance" replace />} />
          <Route path="/vendedores" element={<Vendedores />} />
          <Route path="/produtos" element={<div className="card p-8 text-center text-brand-gray-4 text-sm">Módulo de Produtos em breve.</div>} />
          <Route path="/configuracoes" element={<Configuracoes />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </SidebarProvider>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
