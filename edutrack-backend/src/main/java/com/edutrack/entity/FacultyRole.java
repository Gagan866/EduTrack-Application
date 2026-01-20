package com.edutrack.entity;

public enum FacultyRole {
    PRINCIPAL,          // Only one, assigned by ADMIN
    HOD,                // Head of Department, assigned by PRINCIPAL
    CLASS_TEACHER,      // Assigned by HOD
    GUEST_LECTURER,     // Assigned by HOD
    LAB_INSTRUCTOR,     // Assigned by HOD
    ASSISTANT_FACULTY   // Assigned by HOD
}
