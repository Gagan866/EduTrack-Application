package com.edutrack.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class StudentRegisterRequest {
    // Personal
    @NotBlank private String fullName;
    @NotBlank private String dateOfBirth;
    @NotBlank private String gender;
    @NotBlank private String phone;
    @Email @NotBlank private String primaryEmail;
    private String secondaryEmail;
    @NotBlank private String aadhaarNumber;

    // Address
    @NotBlank private String addressLine;
    @NotBlank private String pincode;
    @NotBlank private String city;
    @NotBlank private String district;
    @NotBlank private String state;

    // Academic
    @NotBlank private String department;
    @NotBlank private String year;
    @NotBlank private String semester;
    @NotBlank private String registrationNumber;
    @NotBlank private String admissionYear;
    @NotBlank private String admissionType;
    @NotBlank private String educationBoard;
    @NotBlank private String sslcMarks;
    @NotBlank private String religion;
    @NotBlank private String category;
    @NotBlank private String caste;
    private String sspId;
    private String nspId;
    private String apaarId;

    // Parent
    @NotBlank private String fatherName;
    @NotBlank private String motherName;
    @NotBlank private String parentMobile;

    // Upload
    private MultipartFile profileImage;
}
