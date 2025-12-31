import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { registerTeacher } from '../../services/auth/auth.api'
import '../../styles/teacher/register-teacher.css'

function RegisterTeacher() {
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      gender: '',
      employeeId: '',
      qualification: '',
      phone: '',
      designation: '',
      department: '',
      dateOfJoining: '',
      email: '',
      password: '',
    },
    mode: 'onBlur',
  })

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
          <Input label="Gender" error={errors.gender?.message} {...register('gender', { required: 'Required' })} />
          <Input label="Employee ID" error={errors.employeeId?.message} {...register('employeeId', { required: 'Required' })} />
          <Input label="Qualification" error={errors.qualification?.message} {...register('qualification', { required: 'Required' })} />
          <Input
            label="Phone"
            placeholder="9876543210"
            error={errors.phone?.message}
            {...register('phone', {
              required: 'Required',
              pattern: { value: /^[0-9]{10}$/i, message: 'Enter a valid 10 digit number' },
            })}
          />
          <Input label="Designation" error={errors.designation?.message} {...register('designation', { required: 'Required' })} />
          <Input label="Department" error={errors.department?.message} {...register('department', { required: 'Required' })} />
          <Input
            label="Date of Joining"
            type="date"
            error={errors.dateOfJoining?.message}
            {...register('dateOfJoining', { required: 'Required' })}
          />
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
