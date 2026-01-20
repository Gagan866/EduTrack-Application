-- Add faculty_role and coordinator_role columns to teacher_profiles table
ALTER TABLE teacher_profiles
ADD COLUMN IF NOT EXISTS faculty_role VARCHAR(50),
ADD COLUMN IF NOT EXISTS coordinator_role VARCHAR(50);

-- Add comments to clarify the column purposes
COMMENT ON COLUMN teacher_profiles.faculty_role IS 'Faculty role: PRINCIPAL, HOD, CLASS_TEACHER, GUEST_LECTURER, LAB_INSTRUCTOR, ASSISTANT_FACULTY';
COMMENT ON COLUMN teacher_profiles.coordinator_role IS 'Coordinator role: EXAM_COORDINATOR, PLACEMENT_COORDINATOR, EVENT_COORDINATOR, ACADEMIC_COORDINATOR, SPORTS_COORDINATOR, LIBRARY_COORDINATOR';
