# Quick Setup - SQL Commands

## Run these commands in your PostgreSQL database in this order:

### 1. Add role columns to teacher_profiles table
```sql
ALTER TABLE teacher_profiles
ADD COLUMN IF NOT EXISTS faculty_role VARCHAR(50),
ADD COLUMN IF NOT EXISTS coordinator_role VARCHAR(50);
```

### 2. Create admin user (if not exists)
```sql
INSERT INTO users (email, password, role, enabled, created_at, updated_at)
VALUES (
    'admin@edutrack.com', 
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Rogg.8K4uW.OK7W8nW4xQECe', 
    'ADMIN', 
    true, 
    CURRENT_TIMESTAMP, 
    CURRENT_TIMESTAMP
)
ON CONFLICT (email) DO NOTHING;
```

### Admin Login Credentials:
- **Email**: `admin@edutrack.com`
- **Password**: `admin123`

---

## Alternative: Run SQL files directly

If you prefer, you can run the SQL files from the resources folder:

```bash
# In your PostgreSQL terminal:
\i edutrack-backend/src/main/resources/add-teacher-roles.sql
\i edutrack-backend/src/main/resources/create-admin.sql
```

---

## Verify Setup

Check if admin user was created:
```sql
SELECT id, email, role, enabled FROM users WHERE role = 'ADMIN';
```

Check if role columns were added:
```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'teacher_profiles' 
AND column_name IN ('faculty_role', 'coordinator_role');
```

---

## After Setup:

1. Start the backend server
2. Start the frontend server
3. Login with admin credentials
4. Navigate to "Manage Roles"
5. Assign PRINCIPAL role to a teacher
