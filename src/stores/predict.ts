import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Predict } from '../types'
import * as predictApi from '../api/predict'

export const usePredictStore = defineStore('predict', () => {
  const predicts = ref<Predict[]>([])
  const loading = ref(false)

  const getPredictList = async () => {
    loading.value = true
    try {
      predicts.value = await predictApi.getPredictList()
    } finally {
      loading.value = false
    }
  }

  const getPredictById = async (id: number) => {
    return await predictApi.getPredictById(id)
  }

  const addPredict = async (data: Omit<Predict, 'id'>) => {
    return await predictApi.addPredict(data)
  }

  const updatePredict = async (data: Predict) => {
    return await predictApi.updatePredict(data)
  }

  const deletePredict = async (id: number) => {
    await predictApi.deletePredict(id)
    predicts.value = predicts.value.filter(p => p.id !== id)
  }

  return {
    predicts,
    loading,
    getPredictList,
    getPredictById,
    addPredict,
    updatePredict,
    deletePredict
  }
})
