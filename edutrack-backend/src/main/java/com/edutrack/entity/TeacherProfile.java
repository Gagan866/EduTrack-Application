package com.edutrack.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "teacher_profiles")
public class TeacherProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String fullName;
    private String gender;
    
    @Column(unique = true, nullable = false, length = 7)
    private String employeeId;
    
    private String qualification;
    
    @Column(unique = true, nullable = false, length = 10)
    private String phone;
    
    private String designation;
    private String department;
    private LocalDate dateOfJoining;
    private String email;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "faculty_role")
    private FacultyRole facultyRole;
    
    @ElementCollection(targetClass = CoordinatorRole.class, fetch = FetchType.EAGER)
    @CollectionTable(name = "teacher_coordinator_roles", joinColumns = @JoinColumn(name = "teacher_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "coordinator_role")
    private Set<CoordinatorRole> coordinatorRoles;
}
