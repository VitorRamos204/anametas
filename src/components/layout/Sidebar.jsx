import { NavLink, useLocation } from 'react-router-dom'
import { useSidebar } from '@/contexts/SidebarContext'
import { useAuth } from '@/contexts/AuthContext'
import {
  LayoutDashboard,
  Target,
  BarChart3,
  Users,
  Package,
  TrendingUp,
  Settings,
  LogOut,
  ChevronLeft,
  Zap,
} from 'lucide-react'
import { cn, getInitials, stringToColor } from '@/lib/utils'

const NAV_ITEMS = [
  {
    group: 'Principal',
    items: [
      { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/metas', icon: Target, label: 'Metas' },
      { to: '/performance', icon: BarChart3, label: 'Performance' },
      { to: '/tendencias', icon: TrendingUp, label: 'Tendências' },
    ],
  },
  {
    group: 'Gestão',
    items: [
      { to: '/vendedores', icon: Users, label: 'Vendedores' },
      { to: '/produtos', icon: Package, label: 'Produtos' },
    ],
  },
  {
    group: 'Sistema',
    items: [
      { to: '/configuracoes', icon: Settings, label: 'Configurações' },
    ],
  },
]

export default function Sidebar() {
  const { collapsed, mobileOpen, toggle, closeMobile } = useSidebar()
  const { user, logout } = useAuth()
  const location = useLocation()

  const initials = user?.displayName ? getInitials(user.displayName) : 'AM'
  const avatarColor = user?.displayName ? stringToColor(user.displayName) : '#E8001D'

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-screen bg-brand-black-2 border-r border-white/5 flex flex-col transition-all duration-300 ease-in-out',
          collapsed ? 'w-16' : 'w-60',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className={cn(
          'flex items-center h-14 border-b border-white/5 shrink-0',
          collapsed ? 'justify-center px-0' : 'px-4 gap-3'
        )}>
          <div className="w-8 h-8 rounded-lg bg-brand-red flex items-center justify-center shrink-0 shadow-glow-red">
            <Zap size={16} className="text-white fill-white" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-bold text-brand-white truncate leading-none">Ana Maria</p>
              <p className="text-[10px] text-brand-gray-4 font-medium tracking-wider uppercase truncate">Distribuidora</p>
            </div>
          )}
          <button
            onClick={toggle}
            className="hidden lg:flex ml-auto items-center justify-center w-6 h-6 rounded-md hover:bg-brand-gray-1 text-brand-gray-4 hover:text-brand-white transition-all duration-150"
            title={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
          >
            <ChevronLeft
              size={14}
              className={cn('transition-transform duration-300', collapsed && 'rotate-180')}
            />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
          {NAV_ITEMS.map((group) => (
            <div key={group.group}>
              {!collapsed && (
                <p className="px-3 mb-1.5 text-[10px] font-semibold text-brand-gray-3 uppercase tracking-widest">
                  {group.group}
                </p>
              )}
              <ul className="space-y-0.5">
                {group.items.map(({ to, icon: Icon, label }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={to === '/'}
                      onClick={closeMobile}
                      className={({ isActive }) =>
                        cn(
                          'sidebar-link',
                          isActive && 'active',
                          collapsed && 'justify-center px-0 py-2.5'
                        )
                      }
                      title={collapsed ? label : undefined}
                    >
                      <Icon size={17} className="shrink-0" />
                      {!collapsed && <span className="truncate">{label}</span>}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* User + Logout */}
        <div className={cn(
          'border-t border-white/5 p-3 shrink-0',
        )}>
          <div className={cn(
            'flex items-center gap-2.5 p-2 rounded-lg hover:bg-brand-gray-1 transition-all cursor-pointer group',
            collapsed && 'justify-center'
          )}>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
              style={{ backgroundColor: avatarColor }}
            >
              {initials}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-brand-white truncate leading-none">
                  {user?.displayName || 'Usuário'}
                </p>
                <p className="text-[11px] text-brand-gray-4 truncate">{user?.email || ''}</p>
              </div>
            )}
            {!collapsed && (
              <button
                onClick={logout}
                className="opacity-0 group-hover:opacity-100 p-1 rounded text-brand-gray-4 hover:text-red-400 transition-all"
                title="Sair"
              >
                <LogOut size={14} />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}
