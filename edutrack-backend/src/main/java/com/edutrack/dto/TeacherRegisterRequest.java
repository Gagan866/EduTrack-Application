package com.edutrack.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class TeacherRegisterRequest {
    @NotBlank private String fullName;
    @NotBlank private String gender;
    
    @NotBlank
    @Pattern(regexp = "^[0-9]{7}$", message = "Employee ID must be exactly 7 digits")
    private String employeeId;
    
    @NotBlank private String qualification;
    
    @NotBlank
    @Pattern(regexp = "^[6-9][0-9]{9}$", message = "Phone must be a valid 10-digit mobile number starting with 6-9")
    private String phone;
    
    @NotBlank private String designation;
    @NotBlank private String department;
    @NotBlank private String dateOfJoining;
    @Email @NotBlank private String email;
    @NotBlank private String password;
}
