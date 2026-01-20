# EduTrack Application - Project Structure Guide

## Overview
This is a full-stack educational tracking application with a React frontend and Spring Boot backend, connected to PostgreSQL.

---

## **BACKEND - Spring Boot**

### Directory Structure
```
edutrack-backend/
├── src/main/java/com/edutrack/
│   ├── config/              # Configuration classes (Security, Web)
│   ├── controller/          # REST API Controllers
│   │   ├── AuthController.java
│   │   ├── StudentController.java
│   │   ├── TeacherController.java
│   │   └── UserController.java
│   ├── dto/                 # Data Transfer Objects
│   │   ├── AuthResponse.java
│   │   ├── LoginRequest.java
│   │   ├── StudentRegisterRequest.java
│   │   ├── TeacherRegisterRequest.java
│   │   └── ... (other DTOs)
│   ├── entity/              # JPA Entity Classes
│   │   ├── User.java
│   │   ├── StudentProfile.java
│   │   ├── TeacherProfile.java
│   │   ├── Role.java (Enum)
│   │   ├── EmailVerificationToken.java
│   │   └── PasswordResetToken.java
│   ├── exception/           # Exception Handling
│   │   ├── GlobalExceptionHandler.java   # Global exception handler
│   │   ├── ResourceNotFoundException.java
│   │   ├── InvalidCredentialsException.java
│   │   ├── UserAlreadyExistsException.java
│   │   ├── TokenExpiredException.java
│   │   └── ErrorResponse.java
│   ├── repository/          # JPA Repositories
│   │   ├── UserRepository.java
│   │   ├── StudentProfileRepository.java
│   │   ├── TeacherProfileRepository.java
│   │   ├── EmailVerificationTokenRepository.java
│   │   └── PasswordResetTokenRepository.java
│   ├── security/            # Security Components
│   │   ├── JwtAuthenticationFilter.java
│   │   ├── JwtService.java
│   │   ├── UserDetailsServiceImpl.java
│   │   └── SecurityConfig.java
│   ├── service/             # Business Logic
│   │   ├── AuthService.java          # Authentication logic
│   │   ├── StudentService.java       # Student-specific operations
│   │   ├── TeacherService.java       # Teacher-specific operations
│   │   └── UserService.java          # User utility operations
│   ├── util/                # Utility Classes
│   └── EdutrackBackendApplication.java  # Main application class
├── src/main/resources/
│   └── application.properties       # Configuration (DB, JWT, Mail, etc.)
└── pom.xml                          # Maven dependencies
```

### Key Backend Features
- JWT-based authentication
- Role-based access control (STUDENT, TEACHER, ADMIN)
- Student and Teacher profiles
- Email verification tokens
- Password reset functionality
- Global exception handling

### Running the Backend
```bash
cd edutrack-backend
.\mvnw.cmd spring-boot:run
# Runs on http://localhost:8081
```

---

## **FRONTEND - React + Vite**

### Directory Structure
```
edutrack-frontend/
├── src/
│   ├── assets/              # Static assets
│   │   ├── icons/
│   │   └── images/
│   ├── components/          # Reusable components
│   │   ├── common/          # Shared components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Stepper.jsx
│   │   └── ui/              # UI components
│   │       ├── Button.jsx
│   │       └── Input.jsx
│   ├── constants/           # Application constants
│   │   ├── apiConstants.js      # API endpoints
│   │   ├── validationConstants.js # Validation rules
│   │   └── index.js             # Barrel export
│   ├── context/             # React Context (for state management)
│   ├── features/            # Feature modules
│   │   ├── auth/            # Authentication feature
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── student/         # Student feature
│   │   │   ├── RegisterStudent.jsx
│   │   │   └── StudentDashboard.jsx
│   │   └── teacher/         # Teacher feature
│   │       ├── RegisterTeacher.jsx
│   │       └── TeacherDashboard.jsx
│   ├── hooks/               # Custom React Hooks
│   │   ├── useAuth.js           # Authentication hook
│   │   ├── useApi.js            # API call hook
│   │   └── index.js             # Barrel export
│   ├── pages/               # Page components
│   │   └── Landing.jsx      # Landing page
│   ├── services/            # API service layer
│   │   ├── apiClient.js     # Axios configuration
│   │   ├── auth/            # Auth API
│   │   │   └── auth.api.js
│   │   ├── student/         # Student API
│   │   │   └── student.api.js
│   │   └── teacher/         # Teacher API
│   │       └── teacher.api.js
│   ├── styles/              # CSS styles
│   │   ├── global.css       # Global styles
│   │   ├── variables.css    # CSS variables
│   │   ├── app.css          # App component styles
│   │   ├── landing.css
│   │   ├── auth/
│   │   │   ├── login.css
│   │   │   └── register.css
│   │   ├── components/      # Component-specific styles
│   │   └── student/
│   │   └── teacher/
│   ├── utils/               # Utility functions
│   │   └── authUtils.js     # Authentication utilities
│   ├── App.jsx              # Root app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Index styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
└── eslint.config.js         # ESLint configuration
```

### Key Frontend Features
- React Router for navigation
- Protected routes for authentication
- Multi-step registration (Stepper component)
- Role-based dashboard views
- API integration with JWT authentication
- Input validation and error handling

### Running the Frontend
```bash
cd edutrack-frontend
npm install
npm run dev
# Runs on http://localhost:5174
```

---

## **DATABASE - PostgreSQL**

### Tables
- `users` - User accounts with role and status
- `student_profiles` - Student-specific information
- `teacher_profiles` - Teacher-specific information
- `email_verification_tokens` - Email verification
- `password_reset_tokens` - Password reset functionality

### Connection
- **Host:** localhost
- **Port:** 5432
- **Database:** edutrack
- **Username:** postgres
- **Password:** 8660 (configured in application.properties)

---

## **API Endpoints**

### Authentication (`/api/auth`)
- `POST /register` - User registration
- `POST /login` - User login
- `POST /verify-email` - Email verification
- `POST /reset-password` - Password reset
- `POST /validate-user` - User validation

### Students (`/api/students`)
- `POST /register` - Register student profile
- `GET /profile` - Get student profile
- `PUT /update-profile` - Update student profile

### Teachers (`/api/teachers`)
- `POST /register` - Register teacher profile
- `GET /profile` - Get teacher profile
- `PUT /update-profile` - Update teacher profile

### Users (`/api/users`)
- `GET /` - Get user info
- `PUT /update` - Update user info

---

## **Folder Organization Best Practices**

### Why This Structure?
1. **By Feature** (Frontend) - Easier to locate all files related to a feature
2. **By Layer** (Backend) - Clear separation of concerns (controller, service, repository)
3. **Scalability** - Easy to add new features or modules
4. **Maintainability** - Clear naming and organization
5. **Reusability** - Common components and utilities in dedicated folders

### Import Path Examples

**Frontend (Components):**
```javascript
// ✅ Good - Clear relative paths with organized structure
import { useAuth } from '../../../hooks'
import { AUTH_ENDPOINTS } from '../../../constants'
import { Button, Input } from '../../../components/ui'

// ❌ Avoid - Deep relative paths
import Hook from '../../../customHooks/auth/useAuth'
```

**Backend (Services):**
```java
// ✅ Good - Clear package structure
import com.edutrack.service.StudentService;
import com.edutrack.exception.ResourceNotFoundException;

// ❌ Avoid - Mixed organization
import com.edutrack.StudentService;
```

---

## **Project Status**

### ✅ Completed
- Database setup (PostgreSQL)
- Backend Spring Boot application with JWT authentication
- Frontend React application with routing
- Exception handling layer
- Service layer for business logic
- API integration
- Custom React hooks
- Constants and utilities

### 🚀 Next Steps
1. Implement email verification
2. Add password reset functionality
3. Create student/teacher dashboards
4. Implement profile management
5. Add file upload for documents
6. Testing (Unit and Integration)
7. Deployment (Docker, CI/CD)

---

## **Quick Start**

1. **Start Database:**
   - Ensure PostgreSQL is running
   - Database `edutrack` exists

2. **Start Backend:**
   ```bash
   cd edutrack-backend
   .\mvnw.cmd spring-boot:run
   ```

3. **Start Frontend:**
   ```bash
   cd edutrack-frontend
   npm run dev
   ```

4. **Access Application:**
   - Frontend: http://localhost:5174
   - Backend API: http://localhost:8081/api

---

## **Technology Stack**

### Frontend
- React 18+
- Vite
- React Router
- Axios
- CSS3

### Backend
- Spring Boot 4.0.1
- Spring Security
- Spring Data JPA
- JWT (JJWT)
- PostgreSQL
- Lombok
- Hibernate

### Database
- PostgreSQL 18.1
- HikariCP (Connection pooling)

---

## **Notes**
- All CSS files are organized in the `styles/` directory
- All custom hooks are in the `hooks/` directory
- All constants are in the `constants/` directory
- Exception handling is centralized in the backend
- Services contain business logic, controllers handle requests
- DTOs are used for request/response data transfer
