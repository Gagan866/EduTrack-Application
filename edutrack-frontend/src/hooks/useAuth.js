// Custom hook for authentication
import { useState, useCallback } from 'react'
import { getToken, setToken, removeToken, setUser, removeUser, getUser } from '../utils/authUtils'

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!getToken())
  const [user, setUserState] = useState(getUser())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = useCallback((token, userData) => {
    setToken(token)
    setUser(userData)
    setUserState(userData)
    setIsAuthenticated(true)
    setError(null)
  }, [])

  const logout = useCallback(() => {
    removeToken()
    removeUser()
    setUserState(null)
    setIsAuthenticated(false)
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    logout,
    setLoading,
    setError,
    clearError,
  }
}
