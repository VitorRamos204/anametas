import MetricCard from '@/components/ui/MetricCard'
import GoalCard from '@/components/ui/GoalCard'
import SellersTable from '@/components/ui/SellersTable'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  Target,
  Plus,
  ArrowRight,
  Zap,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '@/lib/utils'
import { useFuncionarios } from '@/hooks/useFuncionarios'

// ─── Mock Data ──────────────────────────────────────────────────────────────
const MOCK_REVENUE_DATA = [
  { mes: 'Jan', realizado: 48000, meta: 55000 },
  { mes: 'Fev', realizado: 52000, meta: 55000 },
  { mes: 'Mar', realizado: 61000, meta: 60000 },
  { mes: 'Abr', realizado: 58000, meta: 65000 },
  { mes: 'Mai', realizado: 72000, meta: 70000 },
  { mes: 'Jun', realizado: 68000, meta: 70000 },
  { mes: 'Jul', realizado: 0, meta: 75000 },
]

const MOCK_VOLUME_DATA = [
  { dia: 'Seg', pedidos: 24 },
  { dia: 'Ter', pedidos: 31 },
  { dia: 'Qua', pedidos: 28 },
  { dia: 'Qui', pedidos: 38 },
  { dia: 'Sex', pedidos: 42 },
  { dia: 'Sab', pedidos: 35 },
  { dia: 'Dom', pedidos: 18 },
]

const MOCK_GOALS = [
  {
    id: '1',
    title: 'Faturamento Mensal - Junho',
    description: 'Meta global de faturamento para o mês',
    category: 'faturamento',
    target: 70000,
    current: 68000,
    deadline: '2025-06-30',
  },
  {
    id: '2',
    title: 'Volume de Pedidos',
    description: '150 pedidos no mês de junho',
    category: 'volume',
    target: 150,
    current: 112,
    deadline: '2025-06-30',
  },
  {
    id: '3',
    title: 'Novos Clientes',
    description: 'Captação de 20 novos clientes ativos',
    category: 'clientes',
    target: 20,
    current: 8,
    deadline: '2025-06-30',
  },
  {
    id: '4',
    title: 'Margem de Lucro',
    description: 'Manter margem acima de 18%',
    category: 'margem',
    target: 18,
    current: 19.2,
    deadline: '2025-06-30',
  },
]

const MOCK_SELLERS = [
  { id: '1', name: 'Lucas Silva',  region: 'Zona Norte', current: 28400, target: 30000 },
  { id: '2', name: 'Ana Beatriz', region: 'Centro',     current: 24100, target: 28000 },
  { id: '3', name: 'Rodrigo Lima', region: 'Zona Sul',  current: 21500, target: 25000 },
  { id: '4', name: 'Carla Mendes', region: 'Zona Leste', current: 18900, target: 22000 },
  { id: '5', name: 'Pedro Costa', region: 'Zona Oeste', current: 14200, target: 20000 },
]

const MOCK_ACTIVITIES = [
  { id: 1, type: 'success', text: 'Lucas Silva atingiu a meta semanal', time: '5min' },
  { id: 2, type: 'warning', text: 'Pedido #1042 aguarda confirmação', time: '22min' },
  { id: 3, type: 'info', text: 'Relatório de maio exportado', time: '1h' },
  { id: 4, type: 'success', text: 'Nova cliente Farmácia São João cadastrada', time: '2h' },
  { id: 5, type: 'error', text: 'Entrega #989 com divergência de estoque', time: '3h' },
]

const ACTIVITY_ICON = {
  success: { Icon: CheckCircle2, color: 'text-green-400' },
  warning: { Icon: Clock, color: 'text-yellow-400' },
  error: { Icon: AlertCircle, color: 'text-red-400' },
  info: { Icon: Zap, color: 'text-blue-400' },
}

// ─── Custom Tooltip ──────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-brand-black-4 border border-white/10 rounded-lg px-3 py-2.5 shadow-xl text-sm">
      <p className="text-brand-gray-4 text-xs mb-1.5">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="font-semibold" style={{ color: p.color }}>
          {p.name}: {typeof p.value === 'number' && p.value > 1000
            ? formatCurrency(p.value)
            : p.value}
        </p>
      ))}
    </div>
  )
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { ranking, loading } = useFuncionarios()

  // Format the real ranking data to match SellersTable expectations
  const realSellers = ranking.slice(0, 5).map(f => ({
    id: f.id,
    name: f.nome,
    region: f.cargo,
    current: f.progresso || 0,
    target: f.metas && f.metas.length > 0 ? f.metas[0] : 100
  }))
  
  const displaySellers = realSellers.length > 0 ? realSellers : MOCK_SELLERS

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-red to-red-700 p-6">
        <div className="absolute inset-0 grid-dots opacity-20" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-red-200 text-sm font-medium mb-1">Bem-vindo de volta 👋</p>
            <h2 className="text-2xl font-bold text-white">Ana Maria Distribuidora</h2>
            <p className="text-red-200 text-sm mt-1">
              Junho 2025 · <span className="font-semibold text-white">97% da meta mensal atingida</span>
            </p>
          </div>
          <Link to="/metas" className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/20 hover:bg-white/30 rounded-xl text-white text-sm font-semibold backdrop-blur-sm transition-all shrink-0">
            Ver Metas <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Faturamento Mês"
          value={68000}
          format="currency"
          trend={8.2}
          icon={DollarSign}
          iconColor="bg-green-500/10"
          iconTextColor="text-green-400"
        />
        <MetricCard
          title="Pedidos Ativos"
          value={112}
          format="compact"
          trend={14.5}
          icon={ShoppingCart}
          iconColor="bg-blue-500/10"
          iconTextColor="text-blue-400"
        />
        <MetricCard
          title="Clientes Ativos"
          value={348}
          format="compact"
          trend={3.1}
          icon={Users}
          iconColor="bg-purple-500/10"
          iconTextColor="text-purple-400"
        />
        <MetricCard
          title="Crescimento"
          value={8.2}
          format="percent"
          trend={2.4}
          icon={TrendingUp}
          iconColor="bg-brand-red/10"
          iconTextColor="text-brand-red"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue chart - 2 cols */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-brand-white">Faturamento vs Meta</h3>
              <p className="text-xs text-brand-gray-4">Janeiro – Julho 2025</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-brand-gray-4">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-brand-red inline-block" /> Realizado
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-1 rounded-full bg-brand-gray-2 inline-block" /> Meta
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MOCK_REVENUE_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E8001D" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#E8001D" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradGray" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#52525B" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#52525B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v/1000}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="realizado" name="Realizado" stroke="#E8001D" strokeWidth={2} fill="url(#gradRed)" dot={false} />
              <Area type="monotone" dataKey="meta" name="Meta" stroke="#52525B" strokeWidth={1.5} strokeDasharray="4 4" fill="url(#gradGray)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Volume chart - 1 col */}
        <div className="card p-5">
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-brand-white">Pedidos por Dia</h3>
            <p className="text-xs text-brand-gray-4">Semana atual</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MOCK_VOLUME_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="dia" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="pedidos" name="Pedidos" fill="#E8001D" radius={[4, 4, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Goals + Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Goals - 2 cols */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-brand-white">Metas do Mês</h3>
              <p className="text-xs text-brand-gray-4">Junho 2025</p>
            </div>
            <Link to="/metas" className="btn-ghost text-xs">
              <Plus size={14} /> Nova Meta
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOCK_GOALS.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        </div>

        {/* Activity feed - 1 col */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-white">Atividade Recente</h3>
            <span className="badge bg-brand-red/10 text-brand-red">{MOCK_ACTIVITIES.length}</span>
          </div>
          <div className="space-y-3">
            {MOCK_ACTIVITIES.map((activity) => {
              const { Icon, color } = ACTIVITY_ICON[activity.type] || ACTIVITY_ICON.info
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0">
                    <Icon size={14} className={color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-brand-white leading-snug">{activity.text}</p>
                    <p className="text-[11px] text-brand-gray-4 mt-0.5">{activity.time} atrás</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Sellers ranking */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-sm font-semibold text-brand-white">Ranking de Vendedores</h3>
            <p className="text-xs text-brand-gray-4">Performance de junho · Top 5</p>
          </div>
          <Link to="/vendedores" className="btn-ghost text-xs">
            Ver todos <ArrowRight size={13} />
          </Link>
        </div>
        <SellersTable sellers={displaySellers} loading={loading} />
      </div>

    </div>
  )
}
