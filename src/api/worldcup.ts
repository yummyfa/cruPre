import request from '../utils/request'
import type { Match, WarInfo } from '../types'

export const getWorldCupMatches = (): Promise<Match[]> => {
  return request.get<Match[]>('/worldCup/matches') as unknown as Promise<Match[]>
}

export const getMatchById = (matchId: number): Promise<Match> => {
  return request.get<Match>(`/worldCup/match/${matchId}`) as unknown as Promise<Match>
}

export const captureWorldCupData = () => {
  return request.post('/worldCup/capture')
}

export const captureByMatchId = (matchId: number) => {
  return request.post(`/worldCup/capture/${matchId}`)
}

export const captureWarMatches = (warId: number) => {
  return request.post(`/worldCup/captureWar/${warId}`)
}

export const getWorldCupInfo = (): Promise<WarInfo> => {
  return request.get<WarInfo>('/worldCup/info') as unknown as Promise<WarInfo>
}

export const saveWorldCupInfo = (data: WarInfo) => {
  return request.post('/worldCup/info', data)
}
