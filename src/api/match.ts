import request from '../utils/request'
import type { Match, MatchListParams } from '../types'

export const getMatchList = (params?: MatchListParams): Promise<Match[]> => {
  return request.get<Match[]>('/match/selectAll', { params }) as unknown as Promise<Match[]>
}

export const getMatchById = (id: number): Promise<Match> => {
  return request.get<Match>(`/match/${id}`) as unknown as Promise<Match>
}

export const updateMatch = (data: Match) => {
  return request.post('/match/updateMatch', data)
}

export const deleteMatch = (id: number) => {
  return request.delete(`/match/${id}`)
}

export const addMatch = (data: Omit<Match, 'matchId'>) => {
  return request.post('/match/saveMatch', data)
}

export const searchMatch = (params: {
  warName?: string
  nationOne?: string
  nationTwo?: string
  keyword?: string
  status?: number
}): Promise<Match[]> => {
  return request.get<Match[]>('/match/search', { params }) as unknown as Promise<Match[]>
}
