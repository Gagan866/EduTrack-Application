package com.edutrack.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "student_profiles")
public class StudentProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String fullName;
    private LocalDate dateOfBirth;
    private String gender;
    private String phone;
    private String primaryEmail;
    private String secondaryEmail;

    @Column(name = "aadhaar_encrypted")
    private String aadhaarEncrypted;

    private String addressLine;
    private String pincode;
    private String city;
    private String district;
    private String state;

    private String department;
    private String year;
    private String semester;

    @Column(unique = true, nullable = true)
    private String registrationNumber;

    private String admissionYear;
    private String admissionType;
    private String educationBoard;
    private String sslcMarks;
    private String religion;
    private String category;
    private String caste;
    private String sspId;
    private String nspId;
    private String apaarId;

    private String fatherName;
    private String motherName;
    private String parentEmail;
    private String parentMobile;

    private String profileImagePath;
}
