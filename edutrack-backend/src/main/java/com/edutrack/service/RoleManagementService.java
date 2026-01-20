package com.edutrack.service;

import com.edutrack.dto.AssignRoleRequest;
import com.edutrack.dto.TeacherRoleResponse;
import com.edutrack.entity.*;
import com.edutrack.repository.TeacherProfileRepository;
import com.edutrack.repository.UserRepository;
import com.edutrack.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RoleManagementService {
    
    private final TeacherProfileRepository teacherProfileRepository;
    private final UserRepository userRepository;
    private final JwtService jwtService;
    
    public List<TeacherRoleResponse> getAllTeachers() {
        return teacherProfileRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public TeacherRoleResponse assignRole(AssignRoleRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        
        TeacherProfile teacher = teacherProfileRepository.findById(request.getTeacherId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Teacher not found"));
        
        User currentUser = getCurrentUser(email);
        
        // Validate role assignment permissions
        validateRoleAssignment(currentUser, teacher, request);
        
        // Assign roles (empty string clears)
        if (request.getFacultyRole() == null || request.getFacultyRole().isEmpty()) {
            teacher.setFacultyRole(null);
        } else {
            teacher.setFacultyRole(FacultyRole.valueOf(request.getFacultyRole()));
        }

        if (request.getCoordinatorRoles() == null || request.getCoordinatorRoles().isEmpty()) {
            teacher.setCoordinatorRoles(null);
        } else {
            teacher.setCoordinatorRoles(request.getCoordinatorRoles().stream()
                    .filter(r -> r != null && !r.isBlank())
                    .map(String::trim)
                    .map(String::toUpperCase)
                    .map(CoordinatorRole::valueOf)
                    .collect(java.util.stream.Collectors.toSet()));
        }
        
        teacherProfileRepository.save(teacher);
        return mapToResponse(teacher);
    }
    
    private void validateRoleAssignment(User currentUser, TeacherProfile targetTeacher, AssignRoleRequest request) {
        // ADMIN can only assign PRINCIPAL
        if (currentUser.getRole() == Role.ADMIN) {
            if (request.getFacultyRole() != null && !request.getFacultyRole().equals("PRINCIPAL")) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Admin can only assign PRINCIPAL role");
            }
            
            // Check if PRINCIPAL already exists
            if (request.getFacultyRole() != null && request.getFacultyRole().equals("PRINCIPAL")) {
                if (checkPrincipalExists() && (targetTeacher.getFacultyRole() != FacultyRole.PRINCIPAL)) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "PRINCIPAL role already assigned to another teacher");
                }
            }
        }
        
        // PRINCIPAL can assign HOD and coordinators
        if (currentUser.getRole() == Role.TEACHER) {
            TeacherProfile currentTeacher = currentUser.getTeacherProfile();
            
            if (currentTeacher.getFacultyRole() == FacultyRole.PRINCIPAL) {
                if (request.getFacultyRole() != null && 
                    !request.getFacultyRole().equals("HOD") && 
                    !request.getFacultyRole().isEmpty()) {
                    throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Principal can only assign HOD role");
                }
            }
            
            // HOD can assign other faculty roles (not PRINCIPAL or HOD)
            else if (currentTeacher.getFacultyRole() == FacultyRole.HOD) {
                if (request.getFacultyRole() != null && 
                    (request.getFacultyRole().equals("PRINCIPAL") || request.getFacultyRole().equals("HOD"))) {
                    throw new ResponseStatusException(HttpStatus.FORBIDDEN, "HOD cannot assign PRINCIPAL or HOD roles");
                }
            }
            
            else {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You don't have permission to assign roles");
            }
        }
    }
    
    private User getCurrentUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }
    
    public List<String> getAvailableFacultyRoles() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = getCurrentUser(email);
        
        if (currentUser.getRole() == Role.ADMIN) {
            return List.of("PRINCIPAL");
        }
        
        if (currentUser.getRole() == Role.TEACHER) {
            TeacherProfile teacher = currentUser.getTeacherProfile();
            
            if (teacher != null) {
                if (teacher.getFacultyRole() == FacultyRole.PRINCIPAL) {
                    return List.of("HOD");
                }
                
                if (teacher.getFacultyRole() == FacultyRole.HOD) {
                    return Arrays.stream(FacultyRole.values())
                            .filter(role -> role != FacultyRole.PRINCIPAL && role != FacultyRole.HOD)
                            .map(Enum::name)
                            .collect(Collectors.toList());
                }
            }
        }
        
        return List.of();
    }
    
    public List<String> getAvailableCoordinatorRoles() {
        return Arrays.stream(CoordinatorRole.values())
                .map(Enum::name)
                .collect(Collectors.toList());
    }
    
    public boolean checkPrincipalExists() {
        return teacherProfileRepository.existsByFacultyRole(FacultyRole.PRINCIPAL);
    }
    
    private TeacherRoleResponse mapToResponse(TeacherProfile teacher) {
        return TeacherRoleResponse.builder()
                .id(teacher.getId())
                .fullName(teacher.getFullName())
                .email(teacher.getEmail())
                .employeeId(teacher.getEmployeeId())
                .department(teacher.getDepartment())
                .designation(teacher.getDesignation())
                .facultyRole(teacher.getFacultyRole() != null ? teacher.getFacultyRole().name() : null)
                .coordinatorRoles(teacher.getCoordinatorRoles() != null ?
                    teacher.getCoordinatorRoles().stream()
                        .map(Enum::name)
                        .collect(Collectors.toList()) : java.util.Collections.emptyList())
                .build();
    }
}
