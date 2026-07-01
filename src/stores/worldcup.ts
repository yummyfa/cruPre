import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Match, WarInfo } from '../types'
import * as worldcupApi from '../api/worldcup'

export const useWorldCupStore = defineStore('worldcup', () => {
  const matches = ref<Match[]>([])
  const warInfo = ref<WarInfo | null>(null)
  const loading = ref(false)

  const getWorldCupMatches = async () => {
    loading.value = true
    try {
      matches.value = await worldcupApi.getWorldCupMatches()
    } finally {
      loading.value = false
    }
  }

  const getMatchById = async (matchId: number) => {
    return await worldcupApi.getMatchById(matchId)
  }

  const captureWorldCupData = async () => {
    return await worldcupApi.captureWorldCupData()
  }

  const captureByMatchId = async (matchId: number) => {
    return await worldcupApi.captureByMatchId(matchId)
  }

  const captureWarMatches = async (warId: number) => {
    return await worldcupApi.captureWarMatches(warId)
  }

  const getWorldCupInfo = async () => {
    warInfo.value = await worldcupApi.getWorldCupInfo()
  }

  const saveWorldCupInfo = async (data: WarInfo) => {
    return await worldcupApi.saveWorldCupInfo(data)
  }

  return {
    matches,
    warInfo,
    loading,
    getWorldCupMatches,
    getMatchById,
    captureWorldCupData,
    captureByMatchId,
    captureWarMatches,
    getWorldCupInfo,
    saveWorldCupInfo
  }
})
