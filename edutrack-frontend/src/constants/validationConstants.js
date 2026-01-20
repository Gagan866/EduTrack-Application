// Validation patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/,
  PHONE: /^[6-9]\d{9}$/,
  AADHAAR: /^\d{12}$/,
  // Registration format: 183CS23010 (3-digit college code + 2-letter branch + 2-digit year + 3-digit unique number)
  REGISTRATION_NUMBER: /^\d{3}[A-Z]{2}\d{5}$/,
  EMPLOYEE_ID: /^[A-Z0-9]{1,20}$/,
}

// Password validation messages
export const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 'At least 8 characters',
  UPPERCASE: 'At least one uppercase letter',
  LOWERCASE: 'At least one lowercase letter',
  NUMBER: 'At least one number',
  SPECIAL_CHAR: 'At least one special character (@$!%*?&#)',
}

// Field constraints
export const CONSTRAINTS = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_NAME_LENGTH: 50,
  MAX_PHONE_LENGTH: 20,
  MAX_ADDRESS_LENGTH: 500,
}

// Form field types
export const FIELD_TYPES = {
  TEXT: 'text',
  EMAIL: 'email',
  PASSWORD: 'password',
  DATE: 'date',
  SELECT: 'select',
  TEXTAREA: 'textarea',
}

// Registration steps
export const REGISTRATION_STEPS = {
  BASIC_INFO: 'basicInfo',
  CONTACT_INFO: 'contactInfo',
  PROFILE_INFO: 'profileInfo',
  REVIEW: 'review',
}
