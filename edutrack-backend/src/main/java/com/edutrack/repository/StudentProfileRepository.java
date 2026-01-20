package com.edutrack.repository;

import com.edutrack.entity.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByRegistrationNumber(String registrationNumber);
    StudentProfile findByUserId(Long userId);
}
