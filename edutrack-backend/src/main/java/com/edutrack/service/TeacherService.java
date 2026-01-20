package com.edutrack.service;

import com.edutrack.dto.TeacherRegisterRequest;
import com.edutrack.dto.UserResponse;
import com.edutrack.entity.TeacherProfile;
import com.edutrack.entity.User;
import com.edutrack.repository.TeacherProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class TeacherService {
    private final TeacherProfileRepository teacherProfileRepository;
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE;

    @Transactional
    public UserResponse registerTeacher(TeacherRegisterRequest request, User user) {
        TeacherProfile teacherProfile = TeacherProfile.builder()
                .user(user)
                .fullName(request.getFullName())
                .gender(request.getGender())
                .phone(request.getPhone())
                .employeeId(request.getEmployeeId())
                .qualification(request.getQualification())
                .designation(request.getDesignation())
                .department(request.getDepartment())
                .dateOfJoining(LocalDate.parse(request.getDateOfJoining(), DATE_FORMATTER))
                .email(request.getEmail())
                .build();

        teacherProfileRepository.save(teacherProfile);
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole().toString())
                .build();
    }

    @Transactional(readOnly = true)
    public TeacherProfile getTeacherByUserId(Long userId) {
        return teacherProfileRepository.findByUserId(userId);
    }

    @Transactional
    public void updateTeacherProfile(Long userId, TeacherRegisterRequest request) {
        TeacherProfile teacherProfile = teacherProfileRepository.findByUserId(userId);
        if (teacherProfile != null) {
            teacherProfile.setFullName(request.getFullName());
            teacherProfile.setGender(request.getGender());
            teacherProfile.setPhone(request.getPhone());
            teacherProfile.setQualification(request.getQualification());
            teacherProfile.setDesignation(request.getDesignation());
            teacherProfile.setDepartment(request.getDepartment());
            teacherProfileRepository.save(teacherProfile);
        }
    }
}
