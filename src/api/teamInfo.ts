import request from '../utils/request'
import type { Match } from '../types'

export const captureTeamInfoByMatchId = (matchId: number) => {
  return request.get<Match>(`/teamInfo/capture/${matchId}`)
}

export const captureAllTeamInfo = () => {
  return request.post<string>('/teamInfo/capture/batch')
}

export const captureTeamInfoByTeams = (params: {
  bjTime: string
  nationOne: string
  nationTwo: string
}) => {
  return request.post<Match>('/teamInfo/capture/byTeams', null, { params })
}

export const getMatchesWithoutTeamInfo = () => {
  return request.get<Match[]>('/teamInfo/missing')
}
