package com.edutrack.service;

import com.edutrack.dto.*;
import com.edutrack.entity.*;
import com.edutrack.repository.*;
import com.edutrack.security.JwtService;
import com.edutrack.util.EncryptionUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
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
    private final EmailVerificationTokenRepository emailVerificationTokenRepository;
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final EncryptionUtil encryptionUtil;

    public AuthService(UserRepository userRepository,
                       StudentProfileRepository studentProfileRepository,
                       TeacherProfileRepository teacherProfileRepository,
                       EmailVerificationTokenRepository emailVerificationTokenRepository,
                       PasswordResetTokenRepository passwordResetTokenRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtService jwtService,
                       EncryptionUtil encryptionUtil) {
        this.userRepository = userRepository;
        this.studentProfileRepository = studentProfileRepository;
        this.teacherProfileRepository = teacherProfileRepository;
        this.emailVerificationTokenRepository = emailVerificationTokenRepository;
        this.passwordResetTokenRepository = passwordResetTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.encryptionUtil = encryptionUtil;
    }

    public AuthResponse login(LoginRequest request) {
        User user = resolveUserByIdentifier(request.getIdentifier())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(user.getEmail(), request.getPassword()));
        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getRole(), user.getEmail());
    }

    public UserResponse registerStudent(StudentRegisterRequest request) {
        if (userRepository.existsByEmail(request.getPrimaryEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }
        if (studentProfileRepository.findByRegistrationNumber(request.getRegistrationNumber()).isPresent()) {
            throw new IllegalArgumentException("Registration number already exists");
        }

        User user = User.builder()
                .email(request.getPrimaryEmail())
                .password(passwordEncoder.encode(request.getAadhaarNumber()))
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
                .registrationNumber(request.getRegistrationNumber())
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
                .parentMobile(request.getParentMobile())
                .build();

        MultipartFile profileImage = request.getProfileImage();
        if (profileImage != null && !profileImage.isEmpty()) {
            profile.setProfileImagePath(storeProfileImage(profileImage));
        }

        user.setStudentProfile(profile);
        userRepository.save(user);

        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole())
                .name(profile.getFullName())
                .build();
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
                .role(user.getRole())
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
                .role(user.getRole())
                .name(name)
                .build();
    }

    public void verifyEmail(VerifyEmailRequest request) {
        EmailVerificationToken token = emailVerificationTokenRepository.findByToken(request.getToken())
                .orElseThrow(() -> new IllegalArgumentException("Invalid token"));
        if (token.isUsed() || token.getExpiresAt().isBefore(Instant.now())) {
            throw new IllegalArgumentException("Token expired or already used");
        }
        token.setUsed(true);
        token.getUser().setEnabled(true);
        emailVerificationTokenRepository.save(token);
    }

    public void resetPassword(ResetPasswordRequest request) {
        userRepository.findByEmail(request.getEmail()).ifPresent(user -> {
            PasswordResetToken token = PasswordResetToken.builder()
                    .token(UUID.randomUUID().toString())
                    .user(user)
                    .expiresAt(Instant.now().plusSeconds(3600))
                    .used(false)
                    .build();
            passwordResetTokenRepository.save(token);
            // Integrate email service to send token - omitted for brevity
        });
    }

    private Optional<User> resolveUserByIdentifier(String identifier) {
        if (identifier.contains("@")) {
            return userRepository.findByEmail(identifier);
        }
        return studentProfileRepository.findByRegistrationNumber(identifier).map(StudentProfile::getUser);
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
