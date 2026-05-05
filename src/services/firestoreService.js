import { db } from '@/lib/firebase'
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  writeBatch
} from 'firebase/firestore'

const COLLECTION = 'funcionarios'
const HISTORICO_COLLECTION = 'historico'

/**
 * Calcula o nível atual baseado no progresso e nas metas
 * @param {number} progresso 
 * @param {number[]} metas 
 * @returns {string}
 */
export const calcularNivel = (progresso, metas) => {
  let nivel = 0
  for (let i = 0; i < metas.length; i++) {
    if (progresso >= metas[i]) {
      nivel = i + 1
    }
  }
  return `Nível ${nivel}`
}

/**
 * Registra histórico de alterações
 */
const registrarHistorico = async (funcionarioId, nome, acao, detalhes) => {
  try {
    await addDoc(collection(db, HISTORICO_COLLECTION), {
      funcionarioId,
      nome,
      acao,
      detalhes,
      data: serverTimestamp()
    })
  } catch (error) {
    console.error('Erro ao registrar histórico:', error)
  }
}

/**
 * Adiciona um novo funcionário
 */
export const addFuncionario = async (funcionario) => {
  const nivelAtual = calcularNivel(funcionario.progresso || 0, funcionario.metas)
  
  const docRef = await addDoc(collection(db, COLLECTION), {
    ...funcionario,
    progresso: funcionario.progresso || 0,
    nivelAtual,
    atualizadoEm: serverTimestamp()
  })

  await registrarHistorico(docRef.id, funcionario.nome, 'CRIACAO', 'Funcionário adicionado no sistema.')
  return docRef.id
}

/**
 * Atualiza o progresso do funcionário (adicionar/remover)
 */
export const updateProgresso = async (id, nome, metas, progressoAtual, variacao) => {
  const novoProgresso = Math.max(0, progressoAtual + variacao)
  const novoNivel = calcularNivel(novoProgresso, metas)
  
  const ref = doc(db, COLLECTION, id)
  await updateDoc(ref, {
    progresso: novoProgresso,
    nivelAtual: novoNivel,
    atualizadoEm: serverTimestamp()
  })

  const acao = variacao > 0 ? 'ADICAO_PROGRESSO' : 'REMOCAO_PROGRESSO'
  await registrarHistorico(id, nome, acao, `Progresso alterado de ${progressoAtual} para ${novoProgresso}`)
}

/**
 * Atualiza as metas do funcionário
 */
export const updateMetas = async (id, nome, progressoAtual, novasMetas) => {
  const novoNivel = calcularNivel(progressoAtual, novasMetas)
  
  const ref = doc(db, COLLECTION, id)
  await updateDoc(ref, {
    metas: novasMetas,
    nivelAtual: novoNivel,
    atualizadoEm: serverTimestamp()
  })

  await registrarHistorico(id, nome, 'ATUALIZACAO_METAS', `Metas alteradas para [${novasMetas.join(', ')}]`)
}

/**
 * Deleta funcionário
 */
export const deleteFuncionario = async (id, nome) => {
  const ref = doc(db, COLLECTION, id)
  await deleteDoc(ref)
  await registrarHistorico(id, nome, 'DELECAO', 'Funcionário removido do sistema.')
}

/**
 * Inicializa dados Iniciais caso a coleção esteja vazia (Seed)
 */
export const seedFuncionariosIniciais = async () => {
  const funcionariosIniciais = [
    { nome: 'Paloma', cargo: 'Vendedora Online', progresso: 0, metas: [30, 50, 70] },
    { nome: 'Grazila', cargo: 'Vendedora Online', progresso: 0, metas: [30, 50, 70] },
    { nome: 'Edinho', cargo: 'Estoquista', progresso: 0, metas: [10, 20, 30] },
    { nome: 'Levi', cargo: 'Estoquista', progresso: 0, metas: [10, 20, 30] },
    { nome: 'Girlane', cargo: 'Social Seller', progresso: 0, metas: [120, 150, 200] },
  ]

  const batch = writeBatch(db)
  
  funcionariosIniciais.forEach((f) => {
    const docRef = doc(collection(db, COLLECTION))
    const nivelAtual = calcularNivel(f.progresso, f.metas)
    batch.set(docRef, {
      ...f,
      nivelAtual,
      atualizadoEm: serverTimestamp()
    })
  })

  await batch.commit()
}
