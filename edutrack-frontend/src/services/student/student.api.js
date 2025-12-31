import apiClient from '../apiClient'

export const fetchStudentProfile = () => apiClient.get('/student/profile')
export const updateStudentProfile = (payload) => apiClient.put('/student/profile', payload)
