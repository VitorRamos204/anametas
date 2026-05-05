import MetricCard from '@/components/ui/MetricCard'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'
import { BarChart3, TrendingUp, Percent, DollarSign } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const MONTHLY_DATA = [
  { mes: 'Jan', fat: 48000, pedidos: 89, ticket: 539 },
  { mes: 'Fev', fat: 52000, pedidos: 95, ticket: 547 },
  { mes: 'Mar', fat: 61000, pedidos: 108, ticket: 565 },
  { mes: 'Abr', fat: 58000, pedidos: 102, ticket: 569 },
  { mes: 'Mai', fat: 72000, pedidos: 131, ticket: 550 },
  { mes: 'Jun', fat: 68000, pedidos: 112, ticket: 607 },
]

const RADAR_DATA = [
  { subject: 'Faturamento', A: 97 },
  { subject: 'Volume', A: 75 },
  { subject: 'Clientes', A: 40 },
  { subject: 'Margem', A: 107 },
  { subject: 'Retenção', A: 88 },
  { subject: 'NPS', A: 92 },
]

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-brand-black-4 border border-white/10 rounded-lg px-3 py-2 shadow-xl text-sm">
      <p className="text-brand-gray-4 text-xs mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="font-semibold" style={{ color: p.color }}>
          {p.name}: {p.dataKey === 'fat' || p.dataKey === 'ticket' ? formatCurrency(p.value) : p.value}
        </p>
      ))}
    </div>
  )
}

export default function Performance() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-brand-white">Performance</h2>
        <p className="text-sm text-brand-gray-4">Histórico e análise detalhada · 2025</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Faturamento Acum." value={359000} format="currency" trend={12.4} icon={DollarSign} iconColor="bg-green-500/10" iconTextColor="text-green-400" />
        <MetricCard title="Pedidos Acum." value={637} format="compact" trend={9.1} icon={BarChart3} iconColor="bg-blue-500/10" iconTextColor="text-blue-400" />
        <MetricCard title="Ticket Médio" value={564} format="currency" trend={5.3} icon={TrendingUp} iconColor="bg-purple-500/10" iconTextColor="text-purple-400" />
        <MetricCard title="Margem Média" value={18.4} format="percent" trend={1.2} icon={Percent} iconColor="bg-brand-red/10" iconTextColor="text-brand-red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-brand-white mb-1">Evolução do Faturamento</h3>
          <p className="text-xs text-brand-gray-4 mb-5">Mensal 2025</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={MONTHLY_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="fat" name="Faturamento" stroke="#E8001D" strokeWidth={2.5} dot={{ r: 4, fill: '#E8001D' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-brand-white mb-1">Radar de Performance</h3>
          <p className="text-xs text-brand-gray-4 mb-5">Score vs Meta (%) · Junho 2025</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={RADAR_DATA} margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#71717A' }} />
              <Radar name="Score" dataKey="A" stroke="#E8001D" fill="#E8001D" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly table */}
      <div className="card p-5">
        <h3 className="text-sm font-semibold text-brand-white mb-4">Histórico Mensal</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                {['Mês', 'Faturamento', 'Pedidos', 'Ticket Médio'].map((h) => (
                  <th key={h} className="text-left pb-3 pr-6 text-[11px] font-semibold text-brand-gray-4 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MONTHLY_DATA.map((row) => (
                <tr key={row.mes} className="hover:bg-brand-gray-1/50 transition-colors">
                  <td className="py-3 pr-6 font-medium text-brand-white">{row.mes}</td>
                  <td className="py-3 pr-6 text-brand-white">{formatCurrency(row.fat)}</td>
                  <td className="py-3 pr-6 text-brand-white">{row.pedidos}</td>
                  <td className="py-3 text-brand-white">{formatCurrency(row.ticket)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
