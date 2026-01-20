package com.edutrack.dto;

import lombok.Data;

import java.util.List;

@Data
public class AssignRoleRequest {
    private Long teacherId;
    private String facultyRole;        // PRINCIPAL, HOD, CLASS_TEACHER, etc. (single)
    private List<String> coordinatorRoles; // Multiple coordinator roles
}
