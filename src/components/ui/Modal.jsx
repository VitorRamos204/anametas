import { cn } from '@/lib/utils'
import { X } from 'lucide-react'
import { useEffect } from 'react'

/**
 * Modal genérico acessível
 */
export default function Modal({ open, onClose, title, children, size = 'md' }) {
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose?.()
    if (open) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className={cn(
        'relative w-full bg-brand-black-3 border border-white/8 rounded-2xl shadow-2xl animate-fade-in',
        sizes[size]
      )}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h2 className="text-base font-semibold text-brand-white">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-brand-gray-4 hover:text-brand-white hover:bg-brand-gray-1 transition-all"
          >
            <X size={16} />
          </button>
        </div>
        {/* Content */}
        <div className="px-6 py-5">
          {children}
        </div>
      </div>
    </div>
  )
}
