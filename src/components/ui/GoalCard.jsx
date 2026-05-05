import { cn, calcProgress, getProgressColor, getProgressStatus, formatCurrency, formatPercent } from '@/lib/utils'
import { MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { useState } from 'react'

/**
 * Card de meta com barra de progresso
 *
 * Props:
 * - goal: { id, title, description, target, current, category, deadline }
 * - onEdit: (goal) => void
 * - onDelete: (id) => void
 */
export default function GoalCard({ goal, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const progress = calcProgress(goal.current, goal.target)
  const colorClass = getProgressColor(progress)
  const status = getProgressStatus(progress)

  const CATEGORY_COLORS = {
    faturamento: 'bg-blue-500/10 text-blue-400',
    volume: 'bg-purple-500/10 text-purple-400',
    clientes: 'bg-green-500/10 text-green-400',
    margem: 'bg-yellow-500/10 text-yellow-400',
    outros: 'bg-zinc-500/10 text-zinc-400',
  }

  const categoryColor = CATEGORY_COLORS[goal.category] || CATEGORY_COLORS.outros

  return (
    <div className="card p-5 flex flex-col gap-4 hover:-translate-y-0.5 transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={cn('badge capitalize', categoryColor)}>
              {goal.category || 'outros'}
            </span>
            <span className={cn('text-xs font-medium', status.color)}>
              {status.label}
            </span>
          </div>
          <h3 className="text-sm font-semibold text-brand-white leading-snug">{goal.title}</h3>
          {goal.description && (
            <p className="text-xs text-brand-gray-4 mt-0.5 truncate">{goal.description}</p>
          )}
        </div>

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 rounded-lg text-brand-gray-4 hover:text-brand-white hover:bg-brand-gray-1 transition-all"
          >
            <MoreHorizontal size={15} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-1 w-36 bg-brand-black-3 border border-white/8 rounded-lg shadow-xl overflow-hidden z-10 animate-fade-in">
              <button
                onClick={() => { onEdit?.(goal); setMenuOpen(false) }}
                className="flex items-center gap-2 w-full px-3 py-2 text-xs text-brand-gray-5 hover:text-brand-white hover:bg-brand-gray-1 transition-all"
              >
                <Edit size={12} /> Editar
              </button>
              <button
                onClick={() => { onDelete?.(goal.id); setMenuOpen(false) }}
                className="flex items-center gap-2 w-full px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
              >
                <Trash2 size={12} /> Excluir
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Values */}
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-[11px] text-brand-gray-4 mb-0.5">Realizado</p>
          <p className="text-lg font-bold text-brand-white">
            {formatCurrency(goal.current || 0)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-brand-gray-4 mb-0.5">Meta</p>
          <p className="text-sm font-medium text-brand-gray-5">
            {formatCurrency(goal.target)}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] text-brand-gray-4">Progresso</span>
          <span className="text-[11px] font-semibold text-brand-white font-mono">
            {formatPercent(progress)}
          </span>
        </div>
        <div className="progress-bar">
          <div
            className={cn('progress-fill', colorClass)}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Deadline */}
      {goal.deadline && (
        <p className="text-[11px] text-brand-gray-4">
          Prazo: {new Date(goal.deadline).toLocaleDateString('pt-BR')}
        </p>
      )}
    </div>
  )
}
