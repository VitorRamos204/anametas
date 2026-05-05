import { useAuth } from '@/contexts/AuthContext'
import { useState } from 'react'
import { User, Bell, Shield, Palette } from 'lucide-react'

export default function Configuracoes() {
  const { user } = useAuth()
  const [notifs, setNotifs] = useState({ email: true, metas: true, weekly: false })

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h2 className="text-xl font-bold text-brand-white">Configurações</h2>
        <p className="text-sm text-brand-gray-4">Gerencie sua conta e preferências</p>
      </div>

      {/* Profile */}
      <div className="card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <User size={15} className="text-brand-red" />
          <h3 className="text-sm font-semibold text-brand-white">Perfil</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Nome</label>
            <input className="input" defaultValue={user?.displayName || ''} placeholder="Seu nome" />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">E-mail</label>
            <input className="input" value={user?.email || ''} disabled className="input opacity-60 cursor-not-allowed" />
          </div>
        </div>
        <button className="btn-primary">Salvar alterações</button>
      </div>

      {/* Notifications */}
      <div className="card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Bell size={15} className="text-brand-red" />
          <h3 className="text-sm font-semibold text-brand-white">Notificações</h3>
        </div>
        {[
          { key: 'email', label: 'Notificações por e-mail', desc: 'Receba atualizações importantes no seu e-mail' },
          { key: 'metas', label: 'Alertas de metas', desc: 'Seja notificado quando uma meta atingir marcos importantes' },
          { key: 'weekly', label: 'Relatório semanal', desc: 'Resumo semanal de performance toda segunda-feira' },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-brand-white">{label}</p>
              <p className="text-xs text-brand-gray-4">{desc}</p>
            </div>
            <button
              onClick={() => setNotifs((prev) => ({ ...prev, [key]: !prev[key] }))}
              className={`relative w-10 h-5.5 rounded-full transition-all shrink-0 mt-0.5 ${notifs[key] ? 'bg-brand-red' : 'bg-brand-gray-2'}`}
              style={{ height: '22px', width: '40px' }}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${notifs[key] ? 'left-5' : 'left-0.5'}`}
              />
            </button>
          </div>
        ))}
      </div>

      {/* Security */}
      <div className="card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Shield size={15} className="text-brand-red" />
          <h3 className="text-sm font-semibold text-brand-white">Segurança</h3>
        </div>
        <div>
          <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Nova senha</label>
          <input type="password" className="input" placeholder="••••••••" />
        </div>
        <div>
          <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Confirmar nova senha</label>
          <input type="password" className="input" placeholder="••••••••" />
        </div>
        <button className="btn-secondary">Alterar senha</button>
      </div>
    </div>
  )
}
