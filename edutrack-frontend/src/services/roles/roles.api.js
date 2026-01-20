import apiClient from '../apiClient'

export const getAllTeachers = async () => {
  const response = await apiClient.get('/api/roles/teachers')
  return response.data
}

export const assignRole = async (roleData) => {
  const response = await apiClient.post('/api/roles/assign', roleData)
  return response.data
}

export const getAvailableFacultyRoles = async () => {
  const response = await apiClient.get('/api/roles/available-faculty-roles')
  return response.data
}

export const getAvailableCoordinatorRoles = async () => {
  const response = await apiClient.get('/api/roles/available-coordinator-roles')
  return response.data
}

export const checkPrincipalExists = async () => {
  const response = await apiClient.get('/api/roles/check-principal-exists')
  return response.data
}
