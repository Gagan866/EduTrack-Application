package com.edutrack.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TeacherRoleResponse {
    private Long id;
    private String fullName;
    private String email;
    private String employeeId;
    private String department;
    private String designation;
    private String facultyRole;
    private List<String> coordinatorRoles;
}
