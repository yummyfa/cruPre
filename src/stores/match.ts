import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Match } from '../types'
import * as matchApi from '../api/match'

export const useMatchStore = defineStore('match', () => {
  const matches = ref<Match[]>([])
  const loading = ref(false)

  const getMatchList = async (params?: {
    warName?: string
    startTime?: string
    endTime?: string
    keyword?: string
  }) => {
    loading.value = true
    try {
      matches.value = await matchApi.getMatchList(params)
    } finally {
      loading.value = false
    }
  }

  const getMatchById = async (id: number) => {
    return await matchApi.getMatchById(id)
  }

  const updateMatch = async (data: Match) => {
    return await matchApi.updateMatch(data)
  }

  const deleteMatch = async (id: number) => {
    await matchApi.deleteMatch(id)
    matches.value = matches.value.filter(m => m.matchId !== id)
  }

  const addMatch = async (data: Omit<Match, 'matchId'>) => {
    return await matchApi.addMatch(data)
  }

  return {
    matches,
    loading,
    getMatchList,
    getMatchById,
    updateMatch,
    deleteMatch,
    addMatch
  }
})
