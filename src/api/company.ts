import request from '../utils/request'
import type { Company } from '../types'

export const getCompanyList = () => {
  return request.get<Company[]>('/company/all')
}

export const getCompanyById = (id: number) => {
  return request.get<Company>(`/company/${id}`)
}

export const addCompany = (data: Omit<Company, 'companyId'>) => {
  return request.post('/company', data)
}

export const updateCompany = (data: Company) => {
  return request.put('/company', data)
}

export const deleteCompany = (id: number) => {
  return request.delete(`/company/${id}`)
}
