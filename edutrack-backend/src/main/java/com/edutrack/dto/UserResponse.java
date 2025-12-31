package com.edutrack.dto;

import com.edutrack.entity.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String email;
    private Role role;
    private String name;
}
