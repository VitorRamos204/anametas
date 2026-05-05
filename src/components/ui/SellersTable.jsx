import { cn } from '@/lib/utils'
import { getInitials, stringToColor, formatCurrency, calcProgress, getProgressColor, formatPercent } from '@/lib/utils'

/**
 * Tabela de vendedores com ranking e progresso de meta
 */
export default function SellersTable({ sellers, loading }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-brand-gray-1 rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/5">
            <th className="text-left pb-3 pr-4 text-[11px] font-semibold text-brand-gray-4 uppercase tracking-wider w-8">#</th>
            <th className="text-left pb-3 pr-4 text-[11px] font-semibold text-brand-gray-4 uppercase tracking-wider">Vendedor</th>
            <th className="text-right pb-3 pr-4 text-[11px] font-semibold text-brand-gray-4 uppercase tracking-wider hidden sm:table-cell">Realizado</th>
            <th className="text-right pb-3 pr-4 text-[11px] font-semibold text-brand-gray-4 uppercase tracking-wider hidden md:table-cell">Meta</th>
            <th className="text-left pb-3 text-[11px] font-semibold text-brand-gray-4 uppercase tracking-wider min-w-[120px]">Progresso</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {sellers.map((seller, index) => {
            const progress = calcProgress(seller.current, seller.target)
            const color = getProgressColor(progress)
            const avatarColor = stringToColor(seller.name)

            return (
              <tr key={seller.id} className="hover:bg-brand-gray-1/50 transition-colors group">
                <td className="py-3 pr-4 text-brand-gray-4 font-mono text-xs">
                  {index + 1 <= 3 ? (
                    <span className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold',
                      index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                      index === 1 ? 'bg-zinc-400/20 text-zinc-400' :
                      'bg-amber-700/20 text-amber-700'
                    )}>
                      {index + 1}
                    </span>
                  ) : (
                    <span className="pl-2">{index + 1}</span>
                  )}
                </td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                      style={{ backgroundColor: avatarColor }}
                    >
                      {getInitials(seller.name)}
                    </div>
                    <div>
                      <p className="font-medium text-brand-white">{seller.name}</p>
                      <p className="text-[11px] text-brand-gray-4">{seller.region || 'Sem região'}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4 text-right hidden sm:table-cell">
                  <p className="font-semibold text-brand-white">{formatCurrency(seller.current)}</p>
                </td>
                <td className="py-3 pr-4 text-right hidden md:table-cell">
                  <p className="text-brand-gray-4">{formatCurrency(seller.target)}</p>
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 progress-bar">
                      <div
                        className={cn('progress-fill', color)}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-brand-gray-4 shrink-0 w-10 text-right">
                      {formatPercent(progress, 0)}
                    </span>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
