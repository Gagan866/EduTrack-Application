package com.edutrack.dto;

import com.edutrack.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private Role role;
    private String email;
    private String facultyRole;      // For teachers
    private List<String> coordinatorRoles;  // For teachers (multiple)
}
