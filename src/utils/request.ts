import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosResponse } from 'axios'

const service: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8068',
  timeout: 30000
})

service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    console.log('axios请求发送:', config.url, config.params)
    return config
  },
  (error) => {
    console.error('axios请求错误:', error)
    return Promise.reject(error)
  }
)

const trimStringValues = (obj: any): any => {
  if (typeof obj === 'string') {
    return obj.trim()
  } else if (typeof obj === 'object' && obj !== null) {
    if (Array.isArray(obj)) {
      return obj.map(item => trimStringValues(item))
    } else {
      const result: any = {}
      for (const key in obj) {
        result[key] = trimStringValues(obj[key])
      }
      return result
    }
  }
  return obj
}

service.interceptors.response.use(
  (response: AxiosResponse) => {
    const res = response.data
    if (res.success) {
      const data = res.data
      return trimStringValues(data)
    } else {
      return Promise.reject(new Error(res.message || '请求失败'))
    }
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default service
