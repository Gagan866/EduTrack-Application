-- Create Admin User
-- Password: admin123 (BCrypt hashed with rounds=10)
-- Email: admin@edutrack.com

-- First delete if exists (optional)
DELETE FROM users WHERE email = 'admin@edutrack.com';

-- Insert admin user with valid BCrypt hash
INSERT INTO users (email, password, role, enabled, created_at, updated_at)
VALUES ('admin@edutrack.com', '$2a$10$slYQmyNdGzin7olVN3p5Be7DlH.PKZbv5H8KnzzVgXXbVxzy990qm', 'ADMIN', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Note: The password is hashed using BCrypt with rounds=10
-- Plain text password is: admin123
-- Hash was generated using Spring's BCryptPasswordEncoder
