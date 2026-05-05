import SellersTable from '@/components/ui/SellersTable'
import MetricCard from '@/components/ui/MetricCard'
import { Users, TrendingUp, Award, Target } from 'lucide-react'

const MOCK_SELLERS = [
  { id: '1', name: 'Lucas Silva',   region: 'Zona Norte',  current: 28400, target: 30000 },
  { id: '2', name: 'Ana Beatriz',   region: 'Centro',      current: 24100, target: 28000 },
  { id: '3', name: 'Rodrigo Lima',  region: 'Zona Sul',    current: 21500, target: 25000 },
  { id: '4', name: 'Carla Mendes',  region: 'Zona Leste',  current: 18900, target: 22000 },
  { id: '5', name: 'Pedro Costa',   region: 'Zona Oeste',  current: 14200, target: 20000 },
  { id: '6', name: 'Juliana Ramos', region: 'Zona Norte',  current: 19800, target: 24000 },
  { id: '7', name: 'Fernando Dias', region: 'Centro',      current: 22300, target: 26000 },
  { id: '8', name: 'Mariana Souza', region: 'Zona Sul',    current: 16700, target: 18000 },
]

export default function Vendedores() {
  const totalCurrent = MOCK_SELLERS.reduce((s, v) => s + v.current, 0)
  const totalTarget = MOCK_SELLERS.reduce((s, v) => s + v.target, 0)
  const onTarget = MOCK_SELLERS.filter((v) => v.current / v.target >= 0.85).length

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-brand-white">Vendedores</h2>
        <p className="text-sm text-brand-gray-4">{MOCK_SELLERS.length} vendedores ativos</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Vendedores" value={MOCK_SELLERS.length} format="raw" icon={Users} iconColor="bg-blue-500/10" iconTextColor="text-blue-400" />
        <MetricCard title="Realizado Total" value={totalCurrent} format="currency" icon={TrendingUp} iconColor="bg-green-500/10" iconTextColor="text-green-400" />
        <MetricCard title="Meta Total" value={totalTarget} format="currency" icon={Target} iconColor="bg-brand-red/10" iconTextColor="text-brand-red" />
        <MetricCard title="Acima de 85%" value={onTarget} format="raw" icon={Award} iconColor="bg-yellow-500/10" iconTextColor="text-yellow-400" />
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold text-brand-white mb-5">Ranking Completo</h3>
        <SellersTable sellers={MOCK_SELLERS} />
      </div>
    </div>
  )
}
