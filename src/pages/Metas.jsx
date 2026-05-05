import { useState } from 'react'
import GoalCard from '@/components/ui/GoalCard'
import Modal from '@/components/ui/Modal'
import { Plus, Search, SlidersHorizontal } from 'lucide-react'

const MOCK_GOALS = [
  { id: '1', title: 'Faturamento Mensal - Junho', description: 'Meta global de faturamento', category: 'faturamento', target: 70000, current: 68000, deadline: '2025-06-30' },
  { id: '2', title: 'Volume de Pedidos', description: '150 pedidos no mês', category: 'volume', target: 150, current: 112, deadline: '2025-06-30' },
  { id: '3', title: 'Novos Clientes', description: 'Captação de 20 novos clientes', category: 'clientes', target: 20, current: 8, deadline: '2025-06-30' },
  { id: '4', title: 'Margem de Lucro', description: 'Manter margem acima de 18%', category: 'margem', target: 18, current: 19.2, deadline: '2025-06-30' },
  { id: '5', title: 'Faturamento Q3', description: 'Meta trimestral', category: 'faturamento', target: 210000, current: 68000, deadline: '2025-09-30' },
  { id: '6', title: 'Ticket Médio', description: 'Aumentar ticket médio para R$ 850', category: 'margem', target: 850, current: 720, deadline: '2025-06-30' },
]

const CATEGORIES = ['todos', 'faturamento', 'volume', 'clientes', 'margem', 'outros']

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'faturamento',
  target: '',
  current: '',
  deadline: '',
}

export default function Metas() {
  const [goals, setGoals] = useState(MOCK_GOALS)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('todos')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)

  const filtered = goals.filter((g) => {
    const matchSearch =
      !search || g.title.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'todos' || g.category === activeCategory
    return matchSearch && matchCat
  })

  const openCreate = () => {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setModalOpen(true)
  }

  const openEdit = (goal) => {
    setForm({
      title: goal.title,
      description: goal.description || '',
      category: goal.category,
      target: goal.target,
      current: goal.current,
      deadline: goal.deadline || '',
    })
    setEditingId(goal.id)
    setModalOpen(true)
  }

  const handleDelete = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === editingId
            ? { ...g, ...form, target: Number(form.target), current: Number(form.current) }
            : g
        )
      )
    } else {
      setGoals((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          ...form,
          target: Number(form.target),
          current: Number(form.current),
        },
      ])
    }
    setModalOpen(false)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-brand-white">Metas</h2>
          <p className="text-sm text-brand-gray-4">{filtered.length} meta{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus size={15} /> Nova Meta
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray-4" />
          <input
            className="input pl-9"
            placeholder="Buscar metas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                activeCategory === cat
                  ? 'bg-brand-red text-white'
                  : 'bg-brand-gray-1 text-brand-gray-4 hover:text-brand-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-brand-gray-4 text-sm">Nenhuma meta encontrada.</p>
          <button onClick={openCreate} className="btn-primary mt-4 mx-auto">
            <Plus size={15} /> Criar primeira meta
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((goal) => (
            <GoalCard key={goal.id} goal={goal} onEdit={openEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Editar Meta' : 'Nova Meta'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Título *</label>
            <input
              className="input"
              placeholder="Ex: Faturamento de Junho"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Descrição</label>
            <input
              className="input"
              placeholder="Descrição opcional"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Categoria</label>
              <select
                className="input"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.filter((c) => c !== 'todos').map((c) => (
                  <option key={c} value={c} className="bg-brand-black-4 capitalize">
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Prazo</label>
              <input
                type="date"
                className="input"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Meta (valor) *</label>
              <input
                type="number"
                className="input"
                placeholder="0"
                value={form.target}
                onChange={(e) => setForm({ ...form, target: e.target.value })}
                required
                min="0"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-brand-gray-4 mb-1.5">Realizado</label>
              <input
                type="number"
                className="input"
                placeholder="0"
                value={form.current}
                onChange={(e) => setForm({ ...form, current: e.target.value })}
                min="0"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1">
              Cancelar
            </button>
            <button type="submit" className="btn-primary flex-1 justify-center">
              {editingId ? 'Salvar' : 'Criar Meta'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
