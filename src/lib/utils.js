// Utilitários de formatação e helpers gerais

/**
 * Formata valor como moeda BRL
 */
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

/**
 * Formata número compacto (ex: 1.2k, 1.5M)
 */
export const formatCompact = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

/**
 * Formata percentual
 */
export const formatPercent = (value, decimals = 1) => {
  return `${value.toFixed(decimals)}%`
}

/**
 * Calcula percentual de progresso
 */
export const calcProgress = (current, target) => {
  if (!target || target === 0) return 0
  return Math.min((current / target) * 100, 100)
}

/**
 * Retorna classe CSS de cor baseada no progresso
 */
export const getProgressColor = (percent) => {
  if (percent >= 100) return 'bg-green-500'
  if (percent >= 75) return 'bg-blue-500'
  if (percent >= 50) return 'bg-yellow-500'
  if (percent >= 25) return 'bg-orange-500'
  return 'bg-brand-red'
}

/**
 * Retorna label de status baseado no progresso
 */
export const getProgressStatus = (percent) => {
  if (percent >= 100) return { label: 'Atingido', color: 'text-green-400' }
  if (percent >= 75) return { label: 'Quase lá', color: 'text-blue-400' }
  if (percent >= 50) return { label: 'No caminho', color: 'text-yellow-400' }
  return { label: 'Em andamento', color: 'text-brand-gray-4' }
}

/**
 * Formata data pt-BR
 */
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date))
}

/**
 * Formata data relativa
 */
export const formatRelativeDate = (date) => {
  const now = new Date()
  const d = new Date(date)
  const diff = Math.floor((now - d) / 1000)

  if (diff < 60) return 'agora mesmo'
  if (diff < 3600) return `há ${Math.floor(diff / 60)}m`
  if (diff < 86400) return `há ${Math.floor(diff / 3600)}h`
  return `há ${Math.floor(diff / 86400)}d`
}

/**
 * Gera cor baseada em string (para avatares)
 */
export const stringToColor = (str) => {
  const colors = [
    '#E8001D', '#3B82F6', '#8B5CF6', '#10B981',
    '#F59E0B', '#EC4899', '#06B6D4', '#84CC16',
  ]
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

/**
 * Iniciais do nome
 */
export const getInitials = (name) => {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

/**
 * Classnames helper
 */
export const cn = (...classes) => classes.filter(Boolean).join(' ')
