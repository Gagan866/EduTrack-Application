package com.edutrack.controller;

import com.edutrack.entity.StudentProfile;
import com.edutrack.repository.StudentProfileRepository;
import com.edutrack.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/student")
@PreAuthorize("hasRole('STUDENT')")
public class StudentController {

    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;

    public StudentController(StudentProfileRepository studentProfileRepository, UserRepository userRepository) {
        this.studentProfileRepository = studentProfileRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/profile")
    public ResponseEntity<StudentProfile> profile(@AuthenticationPrincipal UserDetails principal) {
        return userRepository.findByEmail(principal.getUsername())
                .map(user -> user.getStudentProfile() == null ? null : studentProfileRepository.findById(user.getStudentProfile().getId()))
                .filter(java.util.Objects::nonNull)
                .flatMap(profileOpt -> profileOpt)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
