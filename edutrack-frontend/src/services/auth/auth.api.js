import apiClient from '../apiClient'

export const login = (payload) => apiClient.post('/auth/login', payload)

export const registerStudent = async (payload) => {
  // Separate file from data
  const { profileImage, ...studentData } = payload
  
  // Send student data as JSON
  const response = await apiClient.post('/auth/register/student', studentData)
  
  // If there's a file and registration succeeded, upload it
  if (profileImage && profileImage instanceof File && response.data?.id) {
    const formData = new FormData()
    formData.append('file', profileImage)
    formData.append('studentId', response.data.id)
    await apiClient.post('/auth/upload-profile-image', formData)
  }
  
  return response
}

export const registerTeacher = (payload) => apiClient.post('/auth/register/teacher', payload)

export const validateUser = (payload) => apiClient.post('/auth/validate-user', payload)

export const getMe = () => apiClient.get('/me')
