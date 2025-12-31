package com.edutrack.controller;

import com.edutrack.entity.TeacherProfile;
import com.edutrack.repository.TeacherProfileRepository;
import com.edutrack.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/teacher")
@PreAuthorize("hasRole('TEACHER')")
public class TeacherController {

    private final TeacherProfileRepository teacherProfileRepository;
    private final UserRepository userRepository;

    public TeacherController(TeacherProfileRepository teacherProfileRepository, UserRepository userRepository) {
        this.teacherProfileRepository = teacherProfileRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/profile")
    public ResponseEntity<TeacherProfile> profile(@AuthenticationPrincipal UserDetails principal) {
        return userRepository.findByEmail(principal.getUsername())
                .map(user -> user.getTeacherProfile() == null ? null : teacherProfileRepository.findById(user.getTeacherProfile().getId()))
                .filter(java.util.Objects::nonNull)
                .flatMap(profileOpt -> profileOpt)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
