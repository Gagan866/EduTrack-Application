-- Fix registration_number column to allow NULL values
-- Run this in your PostgreSQL database (edutrack)

ALTER TABLE student_profiles 
ALTER COLUMN registration_number DROP NOT NULL;

-- Verify the change
\d student_profiles
