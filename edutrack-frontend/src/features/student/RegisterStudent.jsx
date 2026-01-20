import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useLocation } from 'react-router-dom'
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
  [], // Upload step has no required validation
]

function RegisterStudent() {
  const navigate = useNavigate()
  const location = useLocation()
  const [currentStep, setCurrentStep] = useState(0)
  const [submitError, setSubmitError] = useState('')
  const [submitSuccess, setSubmitSuccess] = useState('')
  const [uploadError, setUploadError] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      password: location.state?.password || '',
      registrationNumber: location.state?.registrationNumber || '',
      primaryEmail: location.state?.email || '',
      fullName: '',
      dateOfBirth: '',
      gender: '',
      phone: '',
      secondaryEmail: '',
      aadhaarNumber: '',
      addressLine: '',
      pincode: '',
      city: '',
      district: '',
      state: 'Karnataka',
      department: 'CSE',
      year: '',
      semester: '',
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
      parentEmail: '',
      parentMobile: '',
      profileImage: null,
    },
    mode: 'onTouched',
    shouldUnregister: false,
    reValidateMode: 'onChange',
  })

  // Redirect if no registration data is provided
  useEffect(() => {
    if ((!location.state?.registrationNumber && !location.state?.email) || !location.state?.password) {
      navigate('/register', { replace: true })
    }
  }, [location.state, navigate])

  // After successful registration, redirect to login after a short delay
  useEffect(() => {
    if (!submitSuccess) return
    const timer = setTimeout(() => {
      navigate('/login', { replace: true })
    }, 1200)
    return () => clearTimeout(timer)
  }, [submitSuccess, navigate])

  const nextStep = async () => {
    const valid = await trigger(stepFields[currentStep])
    if (valid) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
    }
  }

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0))

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError('')
    setSubmitSuccess('')

    // If not on final step, just advance instead of submitting
    if (currentStep < steps.length - 1) {
      const validCurrent = await trigger(stepFields[currentStep])
      if (validCurrent) {
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
      }
      return
    }

    // Final submit: validate all and register
    const allFields = stepFields.flat()
    const valid = await trigger(allFields)
    if (!valid) {
      setSubmitError('Please fill all required fields correctly')
      return
    }

    // Require profile image before submitting
    if (!selectedFile && !values.profileImage) {
      setUploadError('Profile image is required (jpg/png, max 200KB)')
      setSubmitError('Please upload a profile image before submitting')
      return
    }

    try {
      const payload = { ...values, profileImage: selectedFile || values.profileImage, password: location.state?.password }
      await registerStudent(payload)
      setSubmitSuccess('Registration successful. You can now log in.')
    } catch (err) {
      setSubmitError(err?.response?.data?.message || err?.message || 'Unable to submit registration right now.')
    }
  })

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      setSelectedFile(null)
      setValue('profileImage', null)
      return
    }
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']
    if (!allowedTypes.includes(file.type)) {
      setUploadError('Only jpg, jpeg, or png allowed')
      setSelectedFile(null)
      setValue('profileImage', null)
      return
    }
    if (file.size > 200 * 1024) {
      setUploadError('File must be under 200KB')
      setSelectedFile(null)
      setValue('profileImage', null)
      return
    }
    setUploadError('')
    setSelectedFile(file)
    setValue('profileImage', file)
  }

  const handlePhoneChange = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 10)
    setValue('phone', digits, { shouldValidate: true })
  }

  const personalFields = (
    <div className="student-register-grid">
      <Input
        label="Full Name"
        placeholder="Jane Doe"
        error={errors.fullName?.message}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        {...register('fullName', { required: 'Full name is required' })}
      />
      <Input
        label="Date of Birth"
        type="date"
        error={errors.dateOfBirth?.message}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        {...register('dateOfBirth', { 
          required: 'Date of birth is required',
          validate: (value) => {
            const today = new Date()
            const birthDate = new Date(value)
            const age = today.getFullYear() - birthDate.getFullYear()
            const monthDiff = today.getMonth() - birthDate.getMonth()
            const dayDiff = today.getDate() - birthDate.getDate()
            const actualAge = monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age
            return actualAge >= 14 || 'Student must be at least 14 years old'
          }
        })}
      />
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
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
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
        label="Phone"
        placeholder="9876543210"
        error={errors.phone?.message}
        type="tel"
        inputMode="numeric"
        maxLength={10}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        onChange={handlePhoneChange}
        {...register('phone', {
          required: 'Phone number is required',
          pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter a valid 10 digit mobile number starting with 6-9' },
        })}
      />
      <Input
        label="Primary Email"
        type="email"
        placeholder="you@example.com"
        error={errors.primaryEmail?.message}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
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
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        {...register('secondaryEmail')}
      />
      <Input
        label="Aadhaar Number"
        type="text"
        placeholder="123456789012"
        maxLength="12"
        error={errors.aadhaarNumber?.message}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        {...register('aadhaarNumber', {
          required: 'Aadhaar number is required',
          pattern: { value: /^[0-9]{12}$/, message: 'Enter exactly 12 digits' },
          validate: async (value) => {
            if (value.length !== 12) return true
            try {
              const response = await fetch('http://localhost:8081/student/validate-aadhaar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ aadhaarNumber: value })
              })
              const data = await response.json()
              return !data.exists || 'This Aadhaar number is already registered'
            } catch {
              return 'Unable to validate Aadhaar number'
            }
          }
        })}
      />
    </div>
  )

  const karnatakaDistricts = [
    'Bengaluru Urban',
    'Bengaluru Rural',
    'Ramanagara',
    'Kolar',
    'Chikballapur',
    'Tumkur',
    'Chikmagalur',
    'Hassan',
    'Davangere',
    'Shivamogga',
    'Uttara Kannada',
    'Udupi',
    'Dakshina Kannada',
    'Kodagu',
    'Mysuru',
    'Chamarajanagara',
    'Mandya',
    'Vikarabad',
    'Belagavi',
    'Bagalkot',
    'Vijayapura',
    'Gadag',
    'Koppal',
    'Raichur',
    'Ballari',
    'Kalaburagi',
    'Bidar',
    'Yadgir',
  ]

  const addressFields = (
    <div className="student-register-grid">
      <Input
        label="Address Line"
        placeholder="123, Residency Road"
        error={errors.addressLine?.message}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        {...register('addressLine', { required: 'Address is required' })}
      />
      <Input
        label="Pincode"
        placeholder="560001"
        error={errors.pincode?.message}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        {...register('pincode', {
          required: 'Pincode is required',
          pattern: { value: /^[0-9]{6}$/i, message: 'Enter 6 digits' },
        })}
      />
      <Input 
        label="City or Village" 
        placeholder="Bengaluru" 
        error={errors.city?.message} 
        autoComplete="off" 
        data-lpignore="true"
        data-1p-ignore="true"
        {...register('city', { required: 'City or village is required' })} 
      />
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          District <span style={{ color: 'red' }}>*</span>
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
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
          {...register('district', { required: 'District is required' })}
        >
          <option value="">Select District</option>
          {karnatakaDistricts.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>
        {errors.district && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.district.message}
          </span>
        )}
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          State <span style={{ color: 'red' }}>*</span>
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
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
          {...register('state', { required: 'State is required' })}
        >
          <option value="Karnataka">Karnataka</option>
        </select>
        {errors.state && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.state.message}
          </span>
        )}
      </div>
    </div>
  )

  const departments = ['CSE', 'ECE', 'EEE', 'ME', 'CE', 'Chemical', 'BioMedical', 'Aerospace']
  const years = ['1', '2', '3']
  const semesters = {
    '1': ['1', '2'],
    '2': ['3', '4'],
    '3': ['5', '6'],
  }
  const admissionYears = ['2025', '2024', '2023', '2022', '2021', '2020']
  const admissionTypes = ['Regular', 'Lateral']
  const educationBoards = ['State Board', 'CBSE', 'ICSE', 'IB', 'Other']
  const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other', 'Prefer not to say']
  const categories = ['General', 'OBC', 'SC', 'ST']

  const selectedYear = watch('year')

  const academicFields = (
    <div className="student-register-grid">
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
          <option value="CSE">CSE</option>
          {departments.slice(1).map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        {errors.department && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.department.message}
          </span>
        )}
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          Year <span style={{ color: 'red' }}>*</span>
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
          {...register('year', { required: 'Year is required' })}
        >
          <option value="">Select Year</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        {errors.year && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.year.message}
          </span>
        )}
      </div>

      {selectedYear && (
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
            Semester <span style={{ color: 'red' }}>*</span>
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
            {...register('semester', { required: 'Semester is required' })}
          >
            <option value="">Select Semester</option>
            {semesters[selectedYear]?.map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>
          {errors.semester && (
            <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
              {errors.semester.message}
            </span>
          )}
        </div>
      )}

      <Input
        label="Registration Number (optional)"
        placeholder="REG2024CSE001"
        error={errors.registrationNumber?.message}
        {...register('registrationNumber')}
      />

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          Admission Year <span style={{ color: 'red' }}>*</span>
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
          {...register('admissionYear', { required: 'Admission year is required' })}
        >
          <option value="">Select Year</option>
          {admissionYears.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        {errors.admissionYear && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.admissionYear.message}
          </span>
        )}
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          Admission Type <span style={{ color: 'red' }}>*</span>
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
          {...register('admissionType', { required: 'Admission type is required' })}
        >
          <option value="">Select Type</option>
          {admissionTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.admissionType && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.admissionType.message}
          </span>
        )}
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          Education Board <span style={{ color: 'red' }}>*</span>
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
          {...register('educationBoard', { required: 'Education board is required' })}
        >
          <option value="">Select Board</option>
          {educationBoards.map((board) => (
            <option key={board} value={board}>
              {board}
            </option>
          ))}
        </select>
        {errors.educationBoard && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.educationBoard.message}
          </span>
        )}
      </div>

      <Input
        label="SSLC Marks"
        placeholder="92"
        error={errors.sslcMarks?.message}
        {...register('sslcMarks', { required: 'SSLC marks are required' })}
      />

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          Religion <span style={{ color: 'red' }}>*</span>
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
          {...register('religion', { required: 'Religion is required' })}
        >
          <option value="">Select Religion</option>
          {religions.map((religion) => (
            <option key={religion} value={religion}>
              {religion}
            </option>
          ))}
        </select>
        {errors.religion && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.religion.message}
          </span>
        )}
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
          Category <span style={{ color: 'red' }}>*</span>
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
          {...register('category', { required: 'Category is required' })}
        >
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.category && (
          <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem', display: 'block' }}>
            {errors.category.message}
          </span>
        )}
      </div>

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
        label="Parent Email (optional)"
        type="email"
        placeholder="parent@example.com"
        error={errors.parentEmail?.message}
        autoComplete="email"
        {...register('parentEmail', {
          pattern: { value: /[^@\s]+@[^@\s]+\.[^@\s]+/, message: 'Enter a valid email' },
        })}
      />
      <Input
        label="Parent Mobile"
        placeholder="9876543210"
        error={errors.parentMobile?.message}
        type="tel"
        autoComplete="tel"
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
        <p>Upload profile image (required, jpg/jpeg/png, max 200KB)</p>
        <span className="student-register-upload-hint">Click to select</span>
        <input
          id="profileImage"
          type="file"
          accept="image/png, image/jpeg"
          className="student-register-upload-input"
          onChange={handleFileChange}
        />
      </label>
      {selectedFile && <p className="student-register-upload-name">Selected: {selectedFile.name}</p>}
      {uploadError && <p className="student-register-upload-error">{uploadError}</p>}
    </div>
  )

  const renderStep = () => {
    const allValues = getValues()
    switch (currentStep) {
      case 0:
        return <div key={`step-0-${allValues.fullName}`}>{personalFields}</div>
      case 1:
        return <div key={`step-1-${allValues.addressLine}`}>{addressFields}</div>
      case 2:
        return <div key={`step-2-${allValues.department}`}>{academicFields}</div>
      case 3:
        return <div key={`step-3-${allValues.fatherName}`}>{parentFields}</div>
      case 4:
        return <div key={`step-4`}>{uploadFields}</div>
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

      <form className="student-register-form" onSubmit={onSubmit} autoComplete="new-password" data-lpignore="true" data-1p-ignore="true">
        {renderStep()}

        {submitError && <p className="student-register-error">{submitError}</p>}
        {submitSuccess && (
          <div
            className="student-register-success"
            style={{
              background: '#e8f7ef',
              color: '#0f5132',
              border: '1px solid #badbcc',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              marginTop: '0.5rem'
            }}
          >
            {submitSuccess}
          </div>
        )}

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
