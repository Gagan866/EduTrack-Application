# Role-Based Access Control (RBAC) System

## Overview
This system implements a hierarchical role management structure for EduTrack with three main user types: Admin, Teachers, and Students.

## Role Hierarchy

### 1. ADMIN
- **Access**: Full system access
- **Permissions**: 
  - Can assign PRINCIPAL role to one teacher only
  - Cannot assign other roles
- **Login**: Email: `admin@edutrack.com`, Password: `admin123`
- **Creation**: Via SQL script (no registration form)

### 2. TEACHER Roles

#### Faculty Roles (Hierarchical)
1. **PRINCIPAL** (Top Level)
   - Assigned by: ADMIN only
   - Can assign: HOD roles
   - Limit: Only ONE principal at a time
   
2. **HOD (Head of Department)**
   - Assigned by: PRINCIPAL
   - Can assign: CLASS_TEACHER, GUEST_LECTURER, LAB_INSTRUCTOR, ASSISTANT_FACULTY
   
3. **Lower Faculty Roles**
   - CLASS_TEACHER
   - GUEST_LECTURER
   - LAB_INSTRUCTOR
   - ASSISTANT_FACULTY
   - Assigned by: HOD

#### Coordinator Roles (Non-hierarchical)
Can be assigned by PRINCIPAL or HOD to any teacher:
- EXAM_COORDINATOR
- PLACEMENT_COORDINATOR
- EVENT_COORDINATOR
- ACADEMIC_COORDINATOR
- SPORTS_COORDINATOR
- LIBRARY_COORDINATOR

## Setup Instructions

### 1. Database Setup

#### Step 1: Add role columns to teacher_profiles
```sql
-- Run this SQL script first
-- File: src/main/resources/add-teacher-roles.sql
ALTER TABLE teacher_profiles
ADD COLUMN IF NOT EXISTS faculty_role VARCHAR(50),
ADD COLUMN IF NOT EXISTS coordinator_role VARCHAR(50);
```

#### Step 2: Create admin user
```sql
-- Run this SQL script to create admin account
-- File: src/main/resources/create-admin.sql
INSERT INTO users (email, password, role, enabled, created_at, updated_at)
VALUES ('admin@edutrack.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Rogg.8K4uW.OK7W8nW4xQECe', 'ADMIN', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT (email) DO NOTHING;
```

**Admin Credentials:**
- Email: `admin@edutrack.com`
- Password: `admin123`

### 2. Backend Setup

The backend is already configured with:
- Role enums: `UserRole`, `FacultyRole`, `CoordinatorRole`
- Entity updates: `User`, `TeacherProfile`
- DTOs: `AssignRoleRequest`, `TeacherRoleResponse`, `AuthResponse`
- Controller: `RoleManagementController` at `/api/roles`
- Service: `RoleManagementService` with role validation logic
- Security: Updated `SecurityConfig` with role-based access control

### 3. Frontend Setup

The frontend includes:
- RoleManagement component at `/role-management`
- Updated Navbar with conditional "Manage Roles" link
- Updated Login to store faculty and coordinator roles
- Protected route for role management page

## Usage Flow

### As Admin:
1. Login with admin credentials
2. Navigate to "Manage Roles" in navbar
3. Select a teacher from the dropdown
4. Assign PRINCIPAL faculty role
5. Click "Assign Role"

### As Principal:
1. Login as a teacher with PRINCIPAL role
2. Navigate to "Manage Roles"
3. Select a teacher
4. Assign HOD faculty role and/or coordinator roles
5. Click "Assign Role"

### As HOD:
1. Login as a teacher with HOD role
2. Navigate to "Manage Roles"
3. Select a teacher
4. Assign lower faculty roles (CLASS_TEACHER, etc.) and/or coordinator roles
5. Click "Assign Role"

## API Endpoints

### GET `/api/roles/teachers`
- **Access**: ADMIN, TEACHER (with PRINCIPAL or HOD role)
- **Returns**: List of all teachers with their roles

### POST `/api/roles/assign`
- **Access**: ADMIN, TEACHER (with PRINCIPAL or HOD role)
- **Body**: 
  ```json
  {
    "teacherId": 1,
    "facultyRole": "HOD",
    "coordinatorRole": "EXAM_COORDINATOR"
  }
  ```

### GET `/api/roles/available-faculty-roles`
- **Access**: ADMIN, TEACHER
- **Returns**: List of roles current user can assign

### GET `/api/roles/available-coordinator-roles`
- **Access**: ADMIN, TEACHER
- **Returns**: List of all coordinator roles

### GET `/api/roles/check-principal-exists`
- **Access**: ADMIN
- **Returns**: Boolean indicating if PRINCIPAL already exists

## Role Validation Rules

1. ADMIN can only assign PRINCIPAL role
2. Only ONE teacher can be PRINCIPAL at a time
3. PRINCIPAL can assign HOD and coordinator roles
4. HOD can assign lower faculty roles and coordinator roles
5. Teachers without PRINCIPAL or HOD roles cannot assign any roles
6. Coordinator roles can be assigned alongside faculty roles

## Frontend Storage

After login, the following data is stored in localStorage:
- `edutrack_token`: JWT token
- `edutrack_role`: User role (ADMIN, TEACHER, STUDENT)
- `edutrack_email`: User email
- `edutrack_faculty_role`: Teacher's faculty role (if applicable)
- `edutrack_coordinator_role`: Teacher's coordinator role (if applicable)

## UI Features

### Navbar
- "Manage Roles" link visible only for:
  - ADMIN users
  - Teachers with PRINCIPAL faculty role
  - Teachers with HOD faculty role

### Role Management Page
- Displays current user's role (Admin/Principal/HOD)
- Dropdown to select teacher
- Conditional dropdowns based on permissions:
  - ADMIN: Only PRINCIPAL option
  - PRINCIPAL: Only HOD option
  - HOD: CLASS_TEACHER, GUEST_LECTURER, LAB_INSTRUCTOR, ASSISTANT_FACULTY
- Coordinator roles always available
- Table showing all teachers with their assigned roles

## Testing Checklist

- [ ] Create admin user via SQL
- [ ] Login as admin
- [ ] Verify "Manage Roles" link appears in navbar
- [ ] Assign PRINCIPAL role to a teacher
- [ ] Try assigning PRINCIPAL to another teacher (should fail)
- [ ] Logout and login as PRINCIPAL teacher
- [ ] Assign HOD role to another teacher
- [ ] Assign coordinator roles
- [ ] Logout and login as HOD teacher
- [ ] Assign lower faculty roles
- [ ] Verify roles display correctly in teachers table
- [ ] Test that regular teachers cannot access role management

## Security Notes

1. All role management endpoints require authentication
2. Role assignment validation happens on backend
3. Frontend UI adapts based on user's permissions
4. JWT tokens include user role information
5. Protected routes check user roles before rendering

## Future Enhancements

Consider adding:
- Role removal functionality
- Role change history/audit log
- Email notifications when roles are assigned
- Bulk role assignment
- Role expiration dates
- Department-specific role constraints
