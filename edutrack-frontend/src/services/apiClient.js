import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081',
  withCredentials: false,
})

apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('edutrack_token') : null
  const url = config.url || ''
  const isPublicAuth = url.startsWith('/auth/login') || url.startsWith('/auth/register') || url.startsWith('/auth/validate-user') || url.startsWith('/auth/upload-profile-image')
  if (token && !isPublicAuth) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default apiClient
