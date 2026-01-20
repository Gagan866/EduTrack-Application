import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useLocation } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { registerTeacher } from '../../services/auth/auth.api'
import '../../styles/teacher/register-teacher.css'

function RegisterTeacher() {
  const navigate = useNavigate()
  const location = useLocation()
  const [apiError, setApiError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: location.state?.email || '',
      password: location.state?.password || '',
      fullName: '',
      gender: '',
      employeeId: '',
      qualification: '',
      phone: '',
      designation: '',
      department: '',
      dateOfJoining: '',
    },
    mode: 'onBlur',
  })

  // Redirect if no registration data is provided
  useEffect(() => {
    if (!location.state?.email || !location.state?.password) {
      navigate('/register', { replace: true })
    }
  }, [location.state, navigate])

  const onSubmit = handleSubmit(async (values) => {
    setApiError('')
    try {
      await registerTeacher(values)
      navigate('/login', { replace: true })
    } catch (err) {
      setApiError(err?.response?.data?.message || 'Unable to register teacher right now.')
    }
  })

  return (
    <section className="teacher-register-shell">
      <div>
        <p className="teacher-register-kicker">Faculty onboarding</p>
        <h2 className="teacher-register-title">Register Teacher</h2>
      </div>

      <form className="teacher-register-form" onSubmit={onSubmit}>
        <div className="teacher-register-grid">
          <Input label="Full Name" error={errors.fullName?.message} {...register('fullName', { required: 'Required' })} />
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
              Gender <span style={{ color: 'red' }}>*</span>
            </label>
            <select
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.375rem',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: 'white'
              }}
              {...register('gender', { required: 'Gender is required' })}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && (
              <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.gender.message}
              </span>
            )}
          </div>
          <Input 
            label="Employee ID" 
            error={errors.employeeId?.message} 
            {...register('employeeId', { 
              required: 'Required',
              pattern: { value: /^[0-9]{7}$/, message: 'Employee ID must be exactly 7 digits' }
            })} 
          />
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
              Qualification <span style={{ color: 'red' }}>*</span>
            </label>
            <select
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.375rem',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: 'white'
              }}
              {...register('qualification', { required: 'Qualification is required' })}
            >
              <option value="">Select Qualification</option>
              <option value="B.Tech">B.Tech</option>
              <option value="M.Tech">M.Tech</option>
              <option value="PhD">PhD</option>
              <option value="MCA">MCA</option>
              <option value="MBA">MBA</option>
              <option value="Other">Other</option>
            </select>
            {errors.qualification && (
              <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.qualification.message}
              </span>
            )}
          </div>
          <Input
            label="Phone"
            placeholder="9876543210"
            error={errors.phone?.message}
            {...register('phone', {
              required: 'Required',
              pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter a valid 10 digit mobile number starting with 6-9' },
            })}
          />
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
              Designation <span style={{ color: 'red' }}>*</span>
            </label>
            <select
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.375rem',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: 'white'
              }}
              {...register('designation', { required: 'Designation is required' })}
            >
              <option value="">Select Designation</option>
              <option value="Professor">Professor</option>
              <option value="Associate Professor">Associate Professor</option>
              <option value="Assistant Professor">Assistant Professor</option>
              <option value="Lecturer">Lecturer</option>
              <option value="Lab Instructor">Lab Instructor</option>
              <option value="Guest Faculty">Guest Faculty</option>
            </select>
            {errors.designation && (
              <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.designation.message}
              </span>
            )}
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
              Department <span style={{ color: 'red' }}>*</span>
            </label>
            <select
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.375rem',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: 'white'
              }}
              {...register('department', { required: 'Department is required' })}
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
              <option value="Electrical">Electrical</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
            </select>
            {errors.department && (
              <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.department.message}
              </span>
            )}
          </div>
          <Input
            label="Date of Joining"
            type="date"
            error={errors.dateOfJoining?.message}
            {...register('dateOfJoining', { required: 'Required' })}
          />
          
          {/* Hide email and password fields if coming from Register page */}
          {!location.state?.email && (
            <>
              <Input
                label="Email"
                type="email"
                error={errors.email?.message}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /[^@\s]+@[^@\s]+\.[^@\s]+/, message: 'Enter a valid email' },
                })}
              />
              <Input
                label="Password"
                type="password"
                error={errors.password?.message}
                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
              />
            </>
          )}
        </div>

        {apiError && <p className="teacher-register-error">{apiError}</p>}

        <div className="teacher-register-actions">
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Create Teacher Account'}
          </Button>
        </div>
      </form>
    </section>
  )
}

export default RegisterTeacher
