package com.edutrack.service;

import com.edutrack.dto.*;
import com.edutrack.entity.*;
import com.edutrack.repository.*;
import com.edutrack.security.JwtService;
import com.edutrack.util.EncryptionUtil;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final TeacherProfileRepository teacherProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final EncryptionUtil encryptionUtil;

    public AuthService(UserRepository userRepository,
                       StudentProfileRepository studentProfileRepository,
                       TeacherProfileRepository teacherProfileRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtService jwtService,
                       EncryptionUtil encryptionUtil) {
        this.userRepository = userRepository;
        this.studentProfileRepository = studentProfileRepository;
        this.teacherProfileRepository = teacherProfileRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.encryptionUtil = encryptionUtil;
    }

    public AuthResponse login(LoginRequest request) {
        User user = resolveUserByIdentifier(request.getIdentifier())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(user.getEmail(), request.getPassword()));
        } catch (BadCredentialsException ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }
        String token = jwtService.generateToken(user);
        
        String facultyRole = null;
        java.util.List<String> coordinatorRoles = java.util.List.of();
        if (user.getRole() == Role.TEACHER && user.getTeacherProfile() != null) {
            facultyRole = user.getTeacherProfile().getFacultyRole() != null ? 
                user.getTeacherProfile().getFacultyRole().name() : null;
            if (user.getTeacherProfile().getCoordinatorRoles() != null) {
                coordinatorRoles = user.getTeacherProfile().getCoordinatorRoles()
                        .stream()
                        .map(Enum::name)
                        .toList();
            }
        }
        
        return AuthResponse.builder()
                .token(token)
                .role(user.getRole())
                .email(user.getEmail())
                .facultyRole(facultyRole)
                .coordinatorRoles(coordinatorRoles)
                .build();
    }

    public ValidateUserResponse validateUser(ValidateUserRequest request) {
        String identifier = request.getIdentifier();
        String role = request.getRole();

        boolean exists = false;
        String message = "";

        if ("STUDENT".equalsIgnoreCase(role)) {
            // Check if identifier is email or registration number
            boolean isEmail = identifier.contains("@");
            if (isEmail) {
                // Check if email exists
                Optional<User> user = userRepository.findByEmail(identifier);
                exists = user.isPresent();
                message = exists ? "Email already exists" : "Email is available";
            } else {
                // Check if registration number exists
                Optional<StudentProfile> studentProfile = studentProfileRepository.findByRegistrationNumber(identifier);
                exists = studentProfile.isPresent();
                message = exists ? "Registration number already exists" : "Registration number is available";
            }
        } else if ("TEACHER".equalsIgnoreCase(role)) {
            // Check if email exists
            Optional<User> user = userRepository.findByEmail(identifier);
            exists = user.isPresent();
            message = exists ? "Email already exists" : "Email is available";
        } else {
            throw new IllegalArgumentException("Invalid role specified");
        }

        return new ValidateUserResponse(exists, message);
    }

    public UserResponse registerStudent(StudentRegisterRequest request) {
        if (userRepository.existsByEmail(request.getPrimaryEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }
        String registrationNumber = normalizeRegistrationNumber(request.getRegistrationNumber());
        if (registrationNumber != null &&
            studentProfileRepository.findByRegistrationNumber(registrationNumber).isPresent()) {
            throw new IllegalArgumentException("Registration number already exists");
        }
        
        // Validate parent email format if provided
        if (request.getParentEmail() != null && !request.getParentEmail().isBlank()) {
            if (!request.getParentEmail().matches("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$")) {
                throw new IllegalArgumentException("Invalid parent email format");
            }
        }

        User user = User.builder()
                .email(request.getPrimaryEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.STUDENT)
                .enabled(true)
                .build();

        StudentProfile profile = StudentProfile.builder()
                .user(user)
                .fullName(request.getFullName())
                .dateOfBirth(LocalDate.parse(request.getDateOfBirth()))
                .gender(request.getGender())
                .phone(request.getPhone())
                .primaryEmail(request.getPrimaryEmail())
                .secondaryEmail(request.getSecondaryEmail())
                .aadhaarEncrypted(encryptionUtil.encrypt(request.getAadhaarNumber()))
                .addressLine(request.getAddressLine())
                .pincode(request.getPincode())
                .city(request.getCity())
                .district(request.getDistrict())
                .state(request.getState())
                .department(request.getDepartment())
                .year(request.getYear())
                .semester(request.getSemester())
                .registrationNumber(registrationNumber)
                .admissionYear(request.getAdmissionYear())
                .admissionType(request.getAdmissionType())
                .educationBoard(request.getEducationBoard())
                .sslcMarks(request.getSslcMarks())
                .religion(request.getReligion())
                .category(request.getCategory())
                .caste(request.getCaste())
                .sspId(request.getSspId())
                .nspId(request.getNspId())
                .apaarId(request.getApaarId())
                .fatherName(request.getFatherName())
                .motherName(request.getMotherName())
                .parentEmail(request.getParentEmail())
                .parentMobile(request.getParentMobile())
                .build();

        user.setStudentProfile(profile);
        userRepository.save(user);

        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole().toString())
                .name(profile.getFullName())
                .build();
    }

    public void uploadStudentProfileImage(Long studentId, MultipartFile file) {
        User user = userRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        if (user.getStudentProfile() == null) {
            throw new IllegalArgumentException("Student profile not found");
        }
        String imagePath = storeProfileImage(file);
        user.getStudentProfile().setProfileImagePath(imagePath);
        userRepository.save(user);
    }

    public UserResponse registerTeacher(TeacherRegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.TEACHER)
                .enabled(true)
                .build();

        TeacherProfile profile = TeacherProfile.builder()
                .user(user)
                .fullName(request.getFullName())
                .gender(request.getGender())
                .employeeId(request.getEmployeeId())
                .qualification(request.getQualification())
                .phone(request.getPhone())
                .designation(request.getDesignation())
                .department(request.getDepartment())
                .dateOfJoining(LocalDate.parse(request.getDateOfJoining()))
                .email(request.getEmail())
                .build();

        user.setTeacherProfile(profile);
        userRepository.save(user);

        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole().toString())
                .name(profile.getFullName())
                .build();
    }

    public UserResponse getCurrentUser(User user) {
        String name = null;
        if (user.getRole() == Role.STUDENT && user.getStudentProfile() != null) {
            name = user.getStudentProfile().getFullName();
        } else if (user.getRole() == Role.TEACHER && user.getTeacherProfile() != null) {
            name = user.getTeacherProfile().getFullName();
        }
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole().toString())
                .name(name)
                .build();
    }



    private Optional<User> resolveUserByIdentifier(String identifier) {
        if (identifier.contains("@")) {
            return userRepository.findByEmail(identifier);
        }
        return studentProfileRepository.findByRegistrationNumber(identifier).map(StudentProfile::getUser);
    }

    private String normalizeRegistrationNumber(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private String storeProfileImage(MultipartFile file) {
        try {
            String extension = Optional.ofNullable(file.getOriginalFilename())
                    .filter(name -> name.contains("."))
                    .map(name -> name.substring(name.lastIndexOf('.')))
                    .orElse("");
            String filename = UUID.randomUUID() + extension;
            Path uploadDir = Paths.get("uploads/profile-images").toAbsolutePath();
            Files.createDirectories(uploadDir);
            Path target = uploadDir.resolve(filename);
            Files.copy(file.getInputStream(), target);
            return "/uploads/profile-images/" + filename;
        } catch (IOException e) {
            throw new IllegalStateException("Unable to store profile image", e);
        }
    }
}
