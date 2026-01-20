package com.edutrack.controller;

import com.edutrack.dto.*;
import com.edutrack.service.AuthService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/validate-user")
    public ResponseEntity<ValidateUserResponse> validateUser(@Valid @RequestBody ValidateUserRequest request) {
        return ResponseEntity.ok(authService.validateUser(request));
    }

    @PostMapping("/register/student")
    public ResponseEntity<UserResponse> registerStudent(@Valid @RequestBody StudentRegisterRequest request) {
        log.info("Received student registration request for email: {}", request.getPrimaryEmail());
        return ResponseEntity.ok(authService.registerStudent(request));
    }

    @PostMapping("/upload-profile-image")
    public ResponseEntity<Void> uploadProfileImage(@RequestParam("file") MultipartFile file,
                                                     @RequestParam("studentId") Long studentId) {
        log.info("Uploading profile image for student ID: {}", studentId);
        authService.uploadStudentProfileImage(studentId, file);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/register/teacher")
    public ResponseEntity<UserResponse> registerTeacher(@Valid @RequestBody TeacherRegisterRequest request) {
        return ResponseEntity.ok(authService.registerTeacher(request));
    }
}
