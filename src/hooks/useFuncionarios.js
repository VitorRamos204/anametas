import { useState, useEffect } from 'react'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'

/**
 * Hook personalizado para acessar funcionários e o ranking em tempo real
 */
export function useFuncionarios() {
  const [funcionarios, setFuncionarios] = useState([])
  const [ranking, setRanking] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Escutando a coleção em tempo real, ordenada por nome
    const q = query(collection(db, 'funcionarios'), orderBy('nome', 'asc'))
    
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const dados = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
        
        setFuncionarios(dados)
        
        // Gerar o ranking automaticamente
        // Usamos o percentual do progresso em relação à primeira meta
        // para ser justo entre os diferentes cargos (10 metas vs 120 metas).
        const rankeados = [...dados].sort((a, b) => {
          const metaA = a.metas && a.metas.length > 0 ? a.metas[0] : 1
          const metaB = b.metas && b.metas.length > 0 ? b.metas[0] : 1
          
          const percentualA = (a.progresso / metaA) * 100
          const percentualB = (b.progresso / metaB) * 100
          
          // Ordem decrescente
          return percentualB - percentualA
        })
        
        setRanking(rankeados)
        setLoading(false)
      },
      (err) => {
        console.error('Erro ao buscar dados dos funcionários:', err)
        setError(err.message)
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [])

  return { funcionarios, ranking, loading, error }
}
