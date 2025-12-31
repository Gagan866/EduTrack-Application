import apiClient from '../apiClient'

export const fetchTeacherProfile = () => apiClient.get('/teacher/profile')
export const updateTeacherProfile = (payload) => apiClient.put('/teacher/profile', payload)
