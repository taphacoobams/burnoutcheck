import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

export async function predictBurnout(formData) {
  const { data } = await api.post('/predict', formData)
  return data
}

export async function checkHealth() {
  const { data } = await api.get('/health')
  return data
}

export async function fetchDashboardStats() {
  const { data } = await api.get('/stats')
  return data
}

export default api
