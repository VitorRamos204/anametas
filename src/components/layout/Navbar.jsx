import { useLocation } from 'react-router-dom'
import { useSidebar } from '@/contexts/SidebarContext'
import { useAuth } from '@/contexts/AuthContext'
import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  LogOut,
  Settings,
  User,
} from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { cn, getInitials, stringToColor } from '@/lib/utils'

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/metas': 'Metas',
  '/performance': 'Performance',
  '/tendencias': 'Tendências',
  '/vendedores': 'Vendedores',
  '/produtos': 'Produtos',
  '/configuracoes': 'Configurações',
}

export default function Navbar() {
  const { toggleMobile } = useSidebar()
  const { user, logout } = useAuth()
  const location = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const dropdownRef = useRef(null)

  const pageTitle = PAGE_TITLES[location.pathname] || 'Ana Maria Distribuidora'
  const initials = user?.displayName ? getInitials(user.displayName) : 'AM'
  const avatarColor = user?.displayName ? stringToColor(user.displayName) : '#E8001D'

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
        setNotifOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const MOCK_NOTIFS = [
    { id: 1, text: 'Meta de Faturamento atingiu 85%', time: '2min', dot: 'bg-blue-500' },
    { id: 2, text: 'Lucas Silva ultrapassou sua meta diária', time: '15min', dot: 'bg-green-500' },
    { id: 3, text: 'Relatório de maio disponível', time: '1h', dot: 'bg-brand-red' },
  ]

  return (
    <header className="h-14 bg-brand-black-2/80 backdrop-blur-md border-b border-white/5 flex items-center px-4 gap-4 sticky top-0 z-30 glass">
      {/* Mobile menu */}
      <button
        onClick={toggleMobile}
        className="lg:hidden p-2 rounded-lg text-brand-gray-4 hover:text-brand-white hover:bg-brand-gray-1 transition-all"
      >
        <Menu size={18} />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-semibold text-brand-white truncate">{pageTitle}</h1>
        <p className="text-[11px] text-brand-gray-4 hidden sm:block">
          Ana Maria Distribuidora &middot; {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
        </p>
      </div>

      {/* Search bar - hidden on mobile */}
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-brand-black-4 border border-white/8 rounded-lg w-52 text-sm text-brand-gray-4 cursor-pointer hover:border-white/15 transition-all group">
        <Search size={14} className="shrink-0" />
        <span className="text-xs flex-1">Buscar...</span>
        <kbd className="text-[9px] px-1.5 py-0.5 rounded bg-brand-gray-1 text-brand-gray-4 font-mono">⌘K</kbd>
      </div>

      {/* Notifications */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => { setNotifOpen(!notifOpen); setDropdownOpen(false) }}
          className="relative p-2 rounded-lg text-brand-gray-4 hover:text-brand-white hover:bg-brand-gray-1 transition-all"
        >
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-red" />
        </button>

        {notifOpen && (
          <div className="absolute right-0 mt-2 w-80 bg-brand-black-3 border border-white/8 rounded-xl shadow-xl overflow-hidden animate-fade-in z-50">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <p className="text-sm font-semibold text-brand-white">Notificações</p>
              <span className="badge bg-brand-red/15 text-brand-red">{MOCK_NOTIFS.length} novas</span>
            </div>
            <div className="divide-y divide-white/5">
              {MOCK_NOTIFS.map((n) => (
                <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-brand-gray-1 transition-colors cursor-pointer">
                  <span className={cn('mt-1.5 w-2 h-2 rounded-full shrink-0', n.dot)} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-brand-white leading-snug">{n.text}</p>
                    <p className="text-[11px] text-brand-gray-4 mt-0.5">{n.time} atrás</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-white/5">
              <button className="text-xs text-brand-gray-4 hover:text-brand-white transition-colors w-full text-center">
                Ver todas
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User dropdown */}
      <div className="relative">
        <button
          onClick={() => { setDropdownOpen(!dropdownOpen); setNotifOpen(false) }}
          className="flex items-center gap-2 p-1.5 pr-2 rounded-lg hover:bg-brand-gray-1 transition-all group"
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
            style={{ backgroundColor: avatarColor }}
          >
            {initials}
          </div>
          <span className="text-sm font-medium text-brand-white hidden sm:block">
            {user?.displayName?.split(' ')[0] || 'Usuário'}
          </span>
          <ChevronDown size={13} className={cn('text-brand-gray-4 transition-transform duration-200', dropdownOpen && 'rotate-180')} />
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-52 bg-brand-black-3 border border-white/8 rounded-xl shadow-xl overflow-hidden animate-fade-in z-50">
            <div className="px-4 py-3 border-b border-white/5">
              <p className="text-sm font-medium text-brand-white">{user?.displayName || 'Usuário'}</p>
              <p className="text-[11px] text-brand-gray-4 truncate">{user?.email}</p>
            </div>
            <div className="p-1.5">
              <button className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm text-brand-gray-5 hover:text-brand-white hover:bg-brand-gray-1 transition-all">
                <User size={14} /> Perfil
              </button>
              <button className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm text-brand-gray-5 hover:text-brand-white hover:bg-brand-gray-1 transition-all">
                <Settings size={14} /> Configurações
              </button>
            </div>
            <div className="p-1.5 border-t border-white/5">
              <button
                onClick={logout}
                className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
              >
                <LogOut size={14} /> Sair
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
