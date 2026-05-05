import { useCollection } from '@/hooks/useFirestore'
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'

/**
 * Hook para gerenciar metas
 * Coleção: goals/{goalId}
 */
export function useGoals(userId) {
  const q = userId
    ? query(
        collection(db, 'users', userId, 'goals'),
        orderBy('createdAt', 'desc')
      )
    : null

  const { data: goals, loading, error } = useCollection(q)

  const addGoal = async (goalData) => {
    if (!userId) throw new Error('Usuário não autenticado')
    return addDoc(collection(db, 'users', userId, 'goals'), {
      ...goalData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }

  const updateGoal = async (goalId, updates) => {
    if (!userId) throw new Error('Usuário não autenticado')
    const ref = doc(db, 'users', userId, 'goals', goalId)
    return updateDoc(ref, { ...updates, updatedAt: serverTimestamp() })
  }

  const deleteGoal = async (goalId) => {
    if (!userId) throw new Error('Usuário não autenticado')
    const ref = doc(db, 'users', userId, 'goals', goalId)
    return deleteDoc(ref)
  }

  const updateProgress = async (goalId, current) => {
    return updateGoal(goalId, { current })
  }

  return { goals: goals || [], loading, error, addGoal, updateGoal, deleteGoal, updateProgress }
}
