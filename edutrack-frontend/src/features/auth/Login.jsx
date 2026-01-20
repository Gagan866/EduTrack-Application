import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import LockOpenIcon from '@mui/icons-material/LockOpen'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import KeyIcon from '@mui/icons-material/Key'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { login, getMe } from '../../services/auth/auth.api'
import '../../styles/auth/login.css'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [apiError, setApiError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { identifier: '', password: '' },
  })

  const onSubmit = async (values) => {
    setApiError('')
    try {
      const { data } = await login(values)
      localStorage.setItem('edutrack_token', data.token)
      localStorage.setItem('edutrack_role', data.role)
      localStorage.setItem('edutrack_email', data.email)
      
      // Store faculty and coordinator roles if user is a teacher
      if (data.facultyRole) {
        localStorage.setItem('edutrack_faculty_role', data.facultyRole)
      }
      if (data.coordinatorRoles) {
        localStorage.setItem('edutrack_coordinator_roles', JSON.stringify(data.coordinatorRoles))
      }
      
      if (data.role === 'STUDENT') {
        navigate('/dashboard/student', { replace: true })
      } else if (data.role === 'ADMIN') {
        navigate('/role-management', { replace: true })
      } else if (data.role === 'TEACHER') {
        // PRINCIPAL and HOD go to role management, others to teacher dashboard
        if (data.facultyRole === 'PRINCIPAL' || data.facultyRole === 'HOD') {
          navigate('/role-management', { replace: true })
        } else {
          navigate('/dashboard/teacher', { replace: true })
        }
      } else {
        navigate(location.state?.from || '/', { replace: true })
      }
    } catch (err) {
      setApiError(err?.response?.data?.message || 'Unable to login. Please check your credentials.')
    }
  }

  return (
    <section className="auth-login-shell">
      <div className="auth-login-card">
        <div className="auth-login-header">
          <div className="auth-login-icon">
            <LockOpenIcon fontSize="medium" />
          </div>
          <div>
            <h2 className="auth-login-title">Login</h2>
          </div>
        </div>

        <form className="auth-login-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="auth-login-group">
            <Input
              label="Email or Registration Number"
              placeholder="you@example.com or REG123"
              autoComplete="username"
              lefticon={<MailOutlineIcon />}
              error={errors.identifier?.message}
              {...register('identifier', {
                required: 'Identifier is required',
                minLength: { value: 3, message: 'At least 3 characters' },
              })}
            />
          </div>

          <div className="auth-login-group">
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              lefticon={<KeyIcon />}
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum 6 characters' },
              })}
            />
          </div>

          {apiError && <p className="auth-login-error">{apiError}</p>}

          <Button type="submit" variant="primary" fullWidth disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Login'}
          </Button>
        </form>

        <div className="auth-login-footer">
          <span>New here?</span>
          <Link to="/register" className="auth-login-link">
            Register
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Login
