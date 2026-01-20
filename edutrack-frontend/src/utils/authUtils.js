// Token utilities
export const setToken = (token) => {
  localStorage.setItem('edutrack_token', token)
}

export const getToken = () => {
  return localStorage.getItem('edutrack_token')
}

export const removeToken = () => {
  localStorage.removeItem('edutrack_token')
}

// User utilities
export const setUser = (user) => {
  localStorage.setItem('edutrack_user', JSON.stringify(user))
}

export const getUser = () => {
  const user = localStorage.getItem('edutrack_user')
  return user ? JSON.parse(user) : null
}

export const removeUser = () => {
  localStorage.removeItem('edutrack_user')
}

// Auth utilities
export const isAuthenticated = () => {
  return !!getToken()
}

export const getUserRole = () => {
  const user = getUser()
  return user?.role || null
}

export const clearAuthData = () => {
  removeToken()
  removeUser()
}

// Validation utilities
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  return password && password.length >= 8
}

export const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN')
}

export const getErrorMessage = (error) => {
  return error?.response?.data?.message || error?.message || 'An error occurred'
}
