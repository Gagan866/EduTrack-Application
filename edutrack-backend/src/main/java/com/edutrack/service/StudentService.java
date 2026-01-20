package com.edutrack.service;

import com.edutrack.dto.StudentRegisterRequest;
import com.edutrack.dto.UserResponse;
import com.edutrack.entity.StudentProfile;
import com.edutrack.entity.User;
import com.edutrack.repository.StudentProfileRepository;
import com.edutrack.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class StudentService {
    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE;

    @Transactional
    public UserResponse registerStudent(StudentRegisterRequest request, User user) {
        StudentProfile studentProfile = StudentProfile.builder()
                .user(user)
                .fullName(request.getFullName())
                .dateOfBirth(LocalDate.parse(request.getDateOfBirth(), DATE_FORMATTER))
                .gender(request.getGender())
                .phone(request.getPhone())
                .primaryEmail(request.getPrimaryEmail())
                .secondaryEmail(request.getSecondaryEmail())
                .registrationNumber(request.getRegistrationNumber())
                .department(request.getDepartment())
                .year(request.getYear())
                .semester(request.getSemester())
                .admissionYear(request.getAdmissionYear())
                .admissionType(request.getAdmissionType())
                .educationBoard(request.getEducationBoard())
                .religion(request.getReligion())
                .category(request.getCategory())
                .caste(request.getCaste())
                .fatherName(request.getFatherName())
                .motherName(request.getMotherName())
                .parentEmail(request.getParentEmail())
                .parentMobile(request.getParentMobile())
                .build();

        studentProfileRepository.save(studentProfile);
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole().toString())
                .build();
    }

    @Transactional(readOnly = true)
    public StudentProfile getStudentByUserId(Long userId) {
        return studentProfileRepository.findByUserId(userId);
    }

    @Transactional
    public void updateStudentProfile(Long userId, StudentRegisterRequest request) {
        StudentProfile studentProfile = studentProfileRepository.findByUserId(userId);
        if (studentProfile != null) {
            studentProfile.setFullName(request.getFullName());
            studentProfile.setDateOfBirth(LocalDate.parse(request.getDateOfBirth(), DATE_FORMATTER));
            studentProfile.setGender(request.getGender());
            studentProfile.setPhone(request.getPhone());
            studentProfile.setPrimaryEmail(request.getPrimaryEmail());
            studentProfile.setSecondaryEmail(request.getSecondaryEmail());
            studentProfileRepository.save(studentProfile);
        }
    }
}
