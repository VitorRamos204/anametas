import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn, formatCurrency, formatCompact, formatPercent } from '@/lib/utils'

/**
 * Card de métrica/KPI para o dashboard
 *
 * Props:
 * - title: string
 * - value: number | string
 * - format: 'currency' | 'compact' | 'percent' | 'raw'
 * - trend: number (percentual de variação)
 * - trendLabel: string (ex: "vs mês anterior")
 * - icon: LucideIcon component
 * - iconColor: string (Tailwind bg color class)
 * - loading: boolean
 */
export default function MetricCard({
  title,
  value,
  format = 'raw',
  trend,
  trendLabel = 'vs período anterior',
  icon: Icon,
  iconColor = 'bg-brand-red/15',
  iconTextColor = 'text-brand-red',
  loading = false,
  className,
}) {
  const formatted =
    format === 'currency'
      ? formatCurrency(value)
      : format === 'compact'
      ? formatCompact(value)
      : format === 'percent'
      ? formatPercent(value)
      : String(value)

  const isPositive = trend > 0
  const isNeutral = trend === 0 || trend == null

  return (
    <div className={cn('card p-5 flex flex-col gap-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-brand-gray-4 uppercase tracking-wider truncate">
            {title}
          </p>
          {loading ? (
            <div className="mt-2 h-7 w-28 bg-brand-gray-1 rounded animate-pulse" />
          ) : (
            <p className="mt-1.5 text-2xl font-bold text-brand-white tracking-tight">
              {formatted}
            </p>
          )}
        </div>
        {Icon && (
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', iconColor)}>
            <Icon size={18} className={iconTextColor} />
          </div>
        )}
      </div>

      {trend != null && (
        <div className="flex items-center gap-1.5">
          {isNeutral ? (
            <span className="stat-trend-neutral">
              <Minus size={11} /> {formatPercent(Math.abs(trend))}
            </span>
          ) : isPositive ? (
            <span className="stat-trend-up">
              <TrendingUp size={11} /> +{formatPercent(trend)}
            </span>
          ) : (
            <span className="stat-trend-down">
              <TrendingDown size={11} /> {formatPercent(trend)}
            </span>
          )}
          <span className="text-[11px] text-brand-gray-4">{trendLabel}</span>
        </div>
      )}
    </div>
  )
}
