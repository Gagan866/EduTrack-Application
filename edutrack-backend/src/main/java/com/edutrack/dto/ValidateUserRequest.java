package com.edutrack.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ValidateUserRequest {
    @NotBlank(message = "Identifier is required")
    private String identifier;

    @NotBlank(message = "Role is required")
    private String role;
}
