import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import Stepper from '../../components/common/Stepper'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { registerStudent } from '../../services/auth/auth.api'
import '../../styles/student/register-student.css'

const steps = ['Personal', 'Address', 'Academic', 'Parent', 'Upload']

const stepFields = [
  ['fullName', 'dateOfBirth', 'gender', 'phone', 'primaryEmail', 'secondaryEmail', 'aadhaarNumber'],
  ['addressLine', 'pincode', 'city', 'district', 'state'],
  [
    'department',
    'year',
    'semester',
    'registrationNumber',
    'admissionYear',
    'admissionType',
    'educationBoard',
    'sslcMarks',
    'religion',
    'category',
    'caste',
    'sspId',
    'nspId',
    'apaarId',
  ],
  ['fatherName', 'motherName', 'parentMobile'],
  ['profileImage'],
]

function RegisterStudent() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [submitError, setSubmitError] = useState('')
  const [uploadError, setUploadError] = useState('')

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      dateOfBirth: '',
      gender: '',
      phone: '',
      primaryEmail: '',
      secondaryEmail: '',
      aadhaarNumber: '',
      addressLine: '',
      pincode: '',
      city: '',
      district: '',
      state: '',
      department: '',
      year: '',
      semester: '',
      registrationNumber: '',
      admissionYear: '',
      admissionType: '',
      educationBoard: '',
      sslcMarks: '',
      religion: '',
      category: '',
      caste: '',
      sspId: '',
      nspId: '',
      apaarId: '',
      fatherName: '',
      motherName: '',
      parentMobile: '',
      profileImage: null,
    },
    mode: 'onBlur',
  })

  const profileImage = watch('profileImage')

  const nextStep = async () => {
    const valid = await trigger(stepFields[currentStep])
    if (valid) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
    }
  }

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0))

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError('')
    const valid = await trigger(stepFields[currentStep])
    if (!valid) return
    try {
      await registerStudent(values)
      navigate('/login', { replace: true })
    } catch (err) {
      setSubmitError(err?.response?.data?.message || 'Unable to submit registration right now.')
    }
  })

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']
    if (!allowedTypes.includes(file.type)) {
      setUploadError('Only jpg, jpeg, or png allowed')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('File must be under 2MB')
      return
    }
    setUploadError('')
    setValue('profileImage', file)
  }

  const personalFields = (
    <div className="student-register-grid">
      <Input
        label="Full Name"
        placeholder="Jane Doe"
        error={errors.fullName?.message}
        {...register('fullName', { required: 'Full name is required' })}
      />
      <Input
        label="Date of Birth"
        type="date"
        error={errors.dateOfBirth?.message}
        {...register('dateOfBirth', { required: 'Date of birth is required' })}
      />
      <Input
        label="Gender"
        placeholder="Female / Male / Other"
        error={errors.gender?.message}
        {...register('gender', { required: 'Gender is required' })}
      />
      <Input
        label="Phone"
        placeholder="9876543210"
        error={errors.phone?.message}
        {...register('phone', {
          required: 'Phone is required',
          pattern: { value: /^[0-9]{10}$/i, message: 'Enter a valid 10 digit number' },
        })}
      />
      <Input
        label="Primary Email"
        type="email"
        placeholder="you@example.com"
        error={errors.primaryEmail?.message}
        {...register('primaryEmail', {
          required: 'Primary email is required',
          pattern: { value: /[^@\s]+@[^@\s]+\.[^@\s]+/, message: 'Enter a valid email' },
        })}
      />
      <Input
        label="Secondary Email (optional)"
        type="email"
        placeholder="backup@example.com"
        error={errors.secondaryEmail?.message}
        {...register('secondaryEmail')}
      />
      <Input
        label="Aadhaar Number"
        type="password"
        placeholder="XXXX-XXXX-XXXX"
        error={errors.aadhaarNumber?.message}
        {...register('aadhaarNumber', {
          required: 'Aadhaar is required',
          pattern: { value: /^[0-9]{12}$/i, message: 'Enter 12 digits' },
        })}
      />
    </div>
  )

  const addressFields = (
    <div className="student-register-grid">
      <Input
        label="Address Line"
        placeholder="123, Residency Road"
        error={errors.addressLine?.message}
        {...register('addressLine', { required: 'Address is required' })}
      />
      <Input
        label="Pincode"
        placeholder="560001"
        error={errors.pincode?.message}
        {...register('pincode', {
          required: 'Pincode is required',
          pattern: { value: /^[0-9]{6}$/i, message: 'Enter 6 digits' },
        })}
      />
      <Input label="City" placeholder="Bengaluru" error={errors.city?.message} {...register('city', { required: 'City is required' })} />
      <Input
        label="District"
        placeholder="Bengaluru Urban"
        error={errors.district?.message}
        {...register('district', { required: 'District is required' })}
      />
      <Input label="State" placeholder="Karnataka" error={errors.state?.message} {...register('state', { required: 'State is required' })} />
    </div>
  )

  const academicFields = (
    <div className="student-register-grid">
      <Input label="Department" placeholder="CSE" error={errors.department?.message} {...register('department', { required: 'Required' })} />
      <Input label="Year" placeholder="3" error={errors.year?.message} {...register('year', { required: 'Required' })} />
      <Input label="Semester" placeholder="5" error={errors.semester?.message} {...register('semester', { required: 'Required' })} />
      <Input
        label="Registration Number"
        placeholder="REG2024CSE001"
        error={errors.registrationNumber?.message}
        {...register('registrationNumber', { required: 'Registration number is required' })}
      />
      <Input label="Admission Year" placeholder="2024" error={errors.admissionYear?.message} {...register('admissionYear', { required: 'Required' })} />
      <Input label="Admission Type" placeholder="Regular / Lateral" error={errors.admissionType?.message} {...register('admissionType', { required: 'Required' })} />
      <Input label="Education Board" placeholder="State / CBSE" error={errors.educationBoard?.message} {...register('educationBoard', { required: 'Required' })} />
      <Input
        label="SSLC Marks (%)"
        placeholder="92"
        error={errors.sslcMarks?.message}
        {...register('sslcMarks', { required: 'Required' })}
      />
      <Input label="Religion" placeholder="Religion" error={errors.religion?.message} {...register('religion', { required: 'Required' })} />
      <Input label="Category" placeholder="Category" error={errors.category?.message} {...register('category', { required: 'Required' })} />
      <Input label="Caste" placeholder="Caste" error={errors.caste?.message} {...register('caste', { required: 'Required' })} />
      <Input label="SSP ID (optional)" placeholder="SSP123" error={errors.sspId?.message} {...register('sspId')} />
      <Input label="NSP ID (optional)" placeholder="NSP123" error={errors.nspId?.message} {...register('nspId')} />
      <Input label="APAAR ID (optional)" placeholder="APAAR123" error={errors.apaarId?.message} {...register('apaarId')} />
    </div>
  )

  const parentFields = (
    <div className="student-register-grid">
      <Input label="Father's Name" placeholder="Mr. Doe" error={errors.fatherName?.message} {...register('fatherName', { required: 'Required' })} />
      <Input label="Mother's Name" placeholder="Mrs. Doe" error={errors.motherName?.message} {...register('motherName', { required: 'Required' })} />
      <Input
        label="Parent Mobile"
        placeholder="9876543210"
        error={errors.parentMobile?.message}
        {...register('parentMobile', {
          required: 'Parent mobile is required',
          pattern: { value: /^[0-9]{10}$/i, message: 'Enter a valid 10 digit number' },
        })}
      />
    </div>
  )

  const uploadFields = (
    <div className="student-register-upload">
      <label className="student-register-upload-drop" htmlFor="profileImage">
        <CloudUploadIcon fontSize="large" />
        <p>Upload profile image (jpg, jpeg, png, max 2MB)</p>
        <span className="student-register-upload-hint">Click to select</span>
        <input
          id="profileImage"
          type="file"
          accept="image/png, image/jpeg"
          className="student-register-upload-input"
          {...register('profileImage', { required: 'Profile image is required' })}
          onChange={handleFileChange}
        />
      </label>
      {profileImage && <p className="student-register-upload-name">Selected: {profileImage.name}</p>}
      {(uploadError || errors.profileImage) && (
        <p className="student-register-upload-error">{uploadError || errors.profileImage?.message}</p>
      )}
    </div>
  )

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return personalFields
      case 1:
        return addressFields
      case 2:
        return academicFields
      case 3:
        return parentFields
      case 4:
        return uploadFields
      default:
        return null
    }
  }

  return (
    <section className="student-register-shell">
      <div className="student-register-header">
        <div>
          <p className="student-register-kicker">Student enrollment</p>
          <h2 className="student-register-title">Register Student</h2>
          <p className="student-register-subtitle">Step-by-step form with validation per section.</p>
        </div>
      </div>

      <Stepper steps={steps} currentStep={currentStep} />

      <form className="student-register-form" onSubmit={onSubmit}>
        {renderStep()}

        {submitError && <p className="student-register-error">{submitError}</p>}

        <div className="student-register-actions">
          <Button type="button" variant="ghost" onClick={prevStep} disabled={currentStep === 0 || isSubmitting}>
            Previous
          </Button>
          {currentStep < steps.length - 1 ? (
            <Button type="button" variant="primary" onClick={nextStep} disabled={isSubmitting}>
              Next
            </Button>
          ) : (
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Registration'}
            </Button>
          )}
        </div>
      </form>
    </section>
  )
}

export default RegisterStudent
