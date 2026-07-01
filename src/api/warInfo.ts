import request from '../utils/request'
import type { WarInfo } from '../types'

export const getWarInfoList = () => {
  return request.get<WarInfo[]>('/war/selectAll')
}

export const getWarInfoById = (id: number) => {
  return request.get<WarInfo>(`/war/${id}`)
}

export const addWarInfo = (data: Omit<WarInfo, 'warId'>) => {
  return request.post('/war/saveWar', data)
}

export const updateWarInfo = (data: WarInfo) => {
  return request.post('/war/updateWar', data)
}

export const deleteWarInfo = (id: number) => {
  return request.delete(`/war/${id}`)
}

export const getWarInfoByName = (name: string) => {
  return request.get<WarInfo>(`/war/getWarInfoByName`, { params: { warName: name } })
}
