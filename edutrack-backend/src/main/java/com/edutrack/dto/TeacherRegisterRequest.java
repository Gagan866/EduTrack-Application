package com.edutrack.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TeacherRegisterRequest {
    @NotBlank private String fullName;
    @NotBlank private String gender;
    @NotBlank private String employeeId;
    @NotBlank private String qualification;
    @NotBlank private String phone;
    @NotBlank private String designation;
    @NotBlank private String department;
    @NotBlank private String dateOfJoining;
    @Email @NotBlank private String email;
    @NotBlank private String password;
}
