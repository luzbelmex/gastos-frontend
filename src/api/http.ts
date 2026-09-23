import axios from 'axios'

const fallbackApiBaseUrl = 'http://localhost:3000/api'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? fallbackApiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

export const apiBaseUrl = api.defaults.baseURL ?? fallbackApiBaseUrl
