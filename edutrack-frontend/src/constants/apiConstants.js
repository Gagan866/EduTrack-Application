// API Endpoints
export const API_BASE_URL = 'http://localhost:8081/api'

// Authentication Endpoints
export const AUTH_ENDPOINTS = {
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  VERIFY_EMAIL: '/auth/verify-email',
  RESET_PASSWORD: '/auth/reset-password',
  VALIDATE_USER: '/auth/validate-user',
}

// Student Endpoints
export const STUDENT_ENDPOINTS = {
  REGISTER: '/students/register',
  GET_PROFILE: '/students/profile',
  UPDATE_PROFILE: '/students/update-profile',
}

// Teacher Endpoints
export const TEACHER_ENDPOINTS = {
  REGISTER: '/teachers/register',
  GET_PROFILE: '/teachers/profile',
  UPDATE_PROFILE: '/teachers/update-profile',
}

// User Endpoints
export const USER_ENDPOINTS = {
  GET_USER: '/users',
  UPDATE_USER: '/users/update',
}

// Token keys
export const TOKEN_KEY = 'edutrack_token'
export const USER_KEY = 'edutrack_user'

// Role constants
export const ROLES = {
  STUDENT: 'STUDENT',
  TEACHER: 'TEACHER',
  ADMIN: 'ADMIN',
}

// Toast messages
export const MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGIN_ERROR: 'Invalid email or password',
  REGISTER_SUCCESS: 'Registration successful! Please verify your email.',
  REGISTER_ERROR: 'Registration failed. Please try again.',
  EMAIL_VERIFIED: 'Email verified successfully!',
  PASSWORD_RESET_SUCCESS: 'Password reset successfully!',
  PASSWORD_RESET_ERROR: 'Failed to reset password',
  LOGOUT_SUCCESS: 'Logged out successfully',
}
