package com.edutrack.repository;

import com.edutrack.entity.FacultyRole;
import com.edutrack.entity.TeacherProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TeacherProfileRepository extends JpaRepository<TeacherProfile, Long> {
    Optional<TeacherProfile> findByEmployeeId(String employeeId);
    TeacherProfile findByUserId(Long userId);
    Optional<TeacherProfile> findByEmail(String email);
    boolean existsByFacultyRole(FacultyRole facultyRole);
}
