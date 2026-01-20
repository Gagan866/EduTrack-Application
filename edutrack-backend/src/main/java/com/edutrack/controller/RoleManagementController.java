package com.edutrack.controller;

import com.edutrack.dto.AssignRoleRequest;
import com.edutrack.dto.TeacherRoleResponse;
import com.edutrack.entity.FacultyRole;
import com.edutrack.service.RoleManagementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
@RequiredArgsConstructor
public class RoleManagementController {
    
    private final RoleManagementService roleManagementService;
    
    @GetMapping("/teachers")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<List<TeacherRoleResponse>> getAllTeachers() {
        return ResponseEntity.ok(roleManagementService.getAllTeachers());
    }
    
    @PostMapping("/assign")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<TeacherRoleResponse> assignRole(@RequestBody AssignRoleRequest request) {
        return ResponseEntity.ok(roleManagementService.assignRole(request));
    }
    
    @GetMapping("/available-faculty-roles")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<List<String>> getAvailableFacultyRoles() {
        return ResponseEntity.ok(roleManagementService.getAvailableFacultyRoles());
    }
    
    @GetMapping("/available-coordinator-roles")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<List<String>> getAvailableCoordinatorRoles() {
        return ResponseEntity.ok(roleManagementService.getAvailableCoordinatorRoles());
    }
    
    @GetMapping("/check-principal-exists")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Boolean> checkPrincipalExists() {
        return ResponseEntity.ok(roleManagementService.checkPrincipalExists());
    }
}
