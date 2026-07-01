import request from '../utils/request'
import type { Predict } from '../types'

export const getPredictList = (): Promise<Predict[]> => {
  return request.get<Predict[]>('/predict/all') as unknown as Promise<Predict[]>
}

export const getPredictById = (id: number): Promise<Predict> => {
  return request.get<Predict>(`/predict/${id}`) as unknown as Promise<Predict>
}

export const addPredict = (data: Omit<Predict, 'id'>) => {
  return request.post('/predict', data)
}

export const updatePredict = (data: Predict) => {
  return request.put('/predict', data)
}

export const deletePredict = (id: number) => {
  return request.delete(`/predict/${id}`)
}
