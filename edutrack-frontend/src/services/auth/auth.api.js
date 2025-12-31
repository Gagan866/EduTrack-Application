import apiClient from '../apiClient'

export const login = (payload) => apiClient.post('/auth/login', payload)

export const registerStudent = (payload) => {
  const formData = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      formData.append(key, value)
    }
  })
  return apiClient.post('/auth/register/student', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export const registerTeacher = (payload) => apiClient.post('/auth/register/teacher', payload)

export const getMe = () => apiClient.get('/me')
