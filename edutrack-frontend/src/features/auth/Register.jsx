import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PersonIcon from '@mui/icons-material/Person'
import SchoolIcon from '@mui/icons-material/School'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { validateUser } from '../../services/auth/auth.api'
import { VALIDATION_PATTERNS, PASSWORD_REQUIREMENTS } from '../../constants/validationConstants'
import '../../styles/auth/register.css'

function Register() {
  const navigate = useNavigate()
  const [role, setRole] = useState('')
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole)
    setErrors({})
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!role) {
      newErrors.role = 'Please select a role'
    }

    // Validate identifier (email or registration number for students)
    if (!formData.identifier.trim()) {
      newErrors.identifier = role === 'STUDENT' 
        ? 'Email or Registration number is required' 
        : 'Email is required'
    } else if (role === 'STUDENT') {
      // For students, check if it's email or registration number
      const isEmail = formData.identifier.includes('@')
      const isValidEmail = VALIDATION_PATTERNS.EMAIL.test(formData.identifier)
      const isValidRegNumber = VALIDATION_PATTERNS.REGISTRATION_NUMBER.test(formData.identifier)
      
      if (isEmail) {
        // User is trying to enter email
        if (!isValidEmail) {
          newErrors.identifier = 'Please enter a valid email address OR a valid registration number format (e.g., 183CS23010)'
        }
      } else {
        // User is trying to enter registration number
        if (!isValidRegNumber) {
          newErrors.identifier = 'Invalid registration number format. Expected: 183CS23010 (3-digit college code + 2-letter branch + 2-digit year + 3-digit unique number) OR enter a valid email address'
        }
      }
    } else if (role === 'TEACHER') {
      if (!VALIDATION_PATTERNS.EMAIL.test(formData.identifier)) {
        newErrors.identifier = 'Please enter a valid email address'
      }
    }

    // Strong password validation
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else {
      const passwordErrors = []
      if (formData.password.length < 8) {
        passwordErrors.push(PASSWORD_REQUIREMENTS.MIN_LENGTH)
      }
      if (!/[A-Z]/.test(formData.password)) {
        passwordErrors.push(PASSWORD_REQUIREMENTS.UPPERCASE)
      }
      if (!/[a-z]/.test(formData.password)) {
        passwordErrors.push(PASSWORD_REQUIREMENTS.LOWERCASE)
      }
      if (!/\d/.test(formData.password)) {
        passwordErrors.push(PASSWORD_REQUIREMENTS.NUMBER)
      }
      if (!/[@$!%*?&#]/.test(formData.password)) {
        passwordErrors.push(PASSWORD_REQUIREMENTS.SPECIAL_CHAR)
      }
      if (passwordErrors.length > 0) {
        newErrors.password = 'Password must contain: ' + passwordErrors.join(', ')
      }
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setErrors({})

    try {
      // Validate if user already exists
      const { data } = await validateUser({
        identifier: formData.identifier,
        role: role,
      })

      if (data.exists) {
        const isEmail = formData.identifier.includes('@')
        setErrors({
          identifier: role === 'STUDENT' 
            ? (isEmail ? 'This email is already registered' : 'This registration number is already registered')
            : 'This email is already registered',
        })
        setLoading(false)
        return
      }

      // User doesn't exist, proceed to registration
      if (role === 'STUDENT') {
        const isEmail = formData.identifier.includes('@')
        navigate('/register/student', { 
          state: { 
            registrationNumber: isEmail ? '' : formData.identifier,
            email: isEmail ? formData.identifier : '',
            password: formData.password 
          } 
        })
      } else {
        navigate('/register/teacher', { 
          state: { 
            email: formData.identifier, 
            password: formData.password 
          } 
        })
      }
    } catch (error) {
      console.error('Validation error:', error)
      setErrors({
        submit: error.response?.data?.message || 'Failed to validate. Please try again.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="register-shell">
      <div className="register-card">
        <h1 className="register-title">Create Account</h1>
        <p className="register-subtitle">Choose your role and fill in your details</p>

        {/* Role Selection */}
        {!role && (
          <>
            <div className="role-selection">
              <button
                type="button"
                className="role-card"
                onClick={() => handleRoleSelect('STUDENT')}
              >
                <SchoolIcon fontSize="large" />
                <h3>Student</h3>
                <p>Register as a student</p>
              </button>
              <button
                type="button"
                className="role-card"
                onClick={() => handleRoleSelect('TEACHER')}
              >
                <PersonIcon fontSize="large" />
                <h3>Teacher</h3>
                <p>Register as a teacher</p>
              </button>
            </div>
            <p className="register-login-link">
              Already have an account?{' '}
              <a href="/login" className="link">
                Login here
              </a>
            </p>
          </>
        )}

        {/* Registration Form */}
        {role && (
          <form onSubmit={handleSubmit} className="register-form">
            <div className="role-badge">
              {role === 'STUDENT' ? <SchoolIcon /> : <PersonIcon />}
              <span>{role === 'STUDENT' ? 'Student' : 'Teacher'} Registration</span>
              <button
                type="button"
                className="change-role-btn"
                onClick={() => {
                  setRole('')
                  setFormData({ identifier: '', password: '', confirmPassword: '' })
                  setErrors({})
                }}
              >
                Change
              </button>
            </div>

            <Input
              label={role === 'STUDENT' ? 'Email or Registration Number' : 'Email'}
              name="identifier"
              type="text"
              value={formData.identifier}
              onChange={handleChange}
              error={errors.identifier}
              placeholder={role === 'STUDENT' ? 'Enter your email or registration number (e.g., 183CS23010)' : 'Enter your email'}
              required
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Enter your password"
              required
            />

            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              placeholder="Confirm your password"
              required
            />

            {errors.submit && <div className="error-message">{errors.submit}</div>}

            <Button type="submit" variant="primary" fullWidth disabled={loading}>
              {loading ? 'Validating...' : 'Next'}
            </Button>

            <p className="register-login-link">
              Already have an account?{' '}
              <a href="/login" className="link">
                Login here
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

export default Register
