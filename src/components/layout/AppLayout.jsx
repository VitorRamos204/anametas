import Sidebar from './Sidebar'
import Navbar from './Navbar'
import { useSidebar } from '@/contexts/SidebarContext'
import { cn } from '@/lib/utils'

export default function AppLayout({ children }) {
  const { collapsed } = useSidebar()

  return (
    <div className="min-h-screen bg-brand-black">
      <Sidebar />
      <div
        className={cn(
          'transition-all duration-300 ease-in-out flex flex-col min-h-screen',
          collapsed ? 'lg:pl-16' : 'lg:pl-60'
        )}
      >
        <Navbar />
        <main className="flex-1 p-4 md:p-6 animate-fade-in">
          {children}
        </main>
        <footer className="px-6 py-3 border-t border-white/5 text-[11px] text-brand-gray-3 flex items-center justify-between">
          <span>© 2025 Ana Maria Distribuidora · Todos os direitos reservados</span>
          <span className="font-mono">v1.0.0</span>
        </footer>
      </div>
    </div>
  )
}
