-- Remove email verification and password reset token tables
-- Run this in your PostgreSQL database (edutrack)

DROP TABLE IF EXISTS email_verification_tokens CASCADE;
DROP TABLE IF EXISTS password_reset_tokens CASCADE;

-- Verify tables are removed
\dt
