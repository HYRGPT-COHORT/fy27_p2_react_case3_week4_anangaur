import axios from 'axios'

let accessToken = null
export const setAccessToken = (token) => { accessToken = token }

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
  headers: { Accept: 'application/json' },
})

client.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

const readableDetail = (value) => {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(readableDetail).join('; ')
  if (value && typeof value === 'object') return Object.values(value).map(readableDetail).join('; ')
  return 'The server returned an unexpected error.'
}

export const getErrorMessage = (error) => {
  if (!axios.isAxiosError(error)) return error instanceof Error ? error.message : 'An unexpected error occurred.'
  const data = error.response?.data
  if (typeof data === 'string') return data
  if (data && typeof data === 'object' && 'detail' in data) return readableDetail(data.detail)
  if (data && typeof data === 'object' && 'error' in data) return readableDetail(data.error)
  return error.message || 'Unable to reach the server.'
}

export default client
