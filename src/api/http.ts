import axios from 'axios'

const fallbackApiBaseUrl = 'http://localhost:3000/api'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? fallbackApiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gastos.auth-token')
  const apiKey = import.meta.env.VITE_API_KEY

  if (token) config.headers.Authorization = `Bearer ${token}`
  if (apiKey) config.headers['x-api-key'] = apiKey

  return config
})

export const apiBaseUrl = api.defaults.baseURL ?? fallbackApiBaseUrl
