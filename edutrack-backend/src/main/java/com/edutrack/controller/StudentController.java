package com.edutrack.controller;
import com.edutrack.dto.ValidateAadhaarRequest;
import com.edutrack.dto.ValidateUserResponse;

import com.edutrack.entity.StudentProfile;
import com.edutrack.repository.StudentProfileRepository;
import com.edutrack.repository.UserRepository;
import com.edutrack.util.EncryptionUtil;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/student")
public class StudentController {

    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;
    private final EncryptionUtil encryptionUtil;

    public StudentController(StudentProfileRepository studentProfileRepository, UserRepository userRepository, EncryptionUtil encryptionUtil) {
        this.studentProfileRepository = studentProfileRepository;
        this.userRepository = userRepository;
        this.encryptionUtil = encryptionUtil;
    }
    @PostMapping("/validate-aadhaar")
    public ResponseEntity<ValidateUserResponse> validateAadhaar(@Valid @RequestBody ValidateAadhaarRequest request) {
        String aadhaarNumber = request.getAadhaarNumber();
        List<StudentProfile> allProfiles = studentProfileRepository.findAll();
        boolean exists = allProfiles.stream()
                .anyMatch(profile -> {
                    try {
                        String decrypted = encryptionUtil.decrypt(profile.getAadhaarEncrypted());
                        return decrypted.equals(aadhaarNumber);
                    } catch (Exception e) {
                        return false;
                    }
                });
        String message = exists ? "Aadhaar number already registered" : "Aadhaar number is available";
        return ResponseEntity.ok(new ValidateUserResponse(exists, message));
    }


    @GetMapping("/profile")
        @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<StudentProfile> profile(@AuthenticationPrincipal UserDetails principal) {
        return userRepository.findByEmail(principal.getUsername())
                .map(user -> user.getStudentProfile() == null ? null : studentProfileRepository.findById(user.getStudentProfile().getId()))
                .filter(java.util.Objects::nonNull)
                .flatMap(profileOpt -> profileOpt)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
