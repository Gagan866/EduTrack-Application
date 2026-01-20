package com.edutrack.config;

import com.edutrack.entity.Role;
import com.edutrack.entity.User;
import com.edutrack.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.event.EventListener;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

/**
 * Initialize admin user on application startup
 */
@Configuration
@RequiredArgsConstructor
public class InitializationConfig {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    @EventListener(ApplicationReadyEvent.class)
    @Transactional
    public void initializeAdmin() {
        try {
            var existingAdmin = userRepository.findByEmail("admin@edutrack.com");
            
            if (existingAdmin.isPresent()) {
                // Update existing admin with fresh password
                User admin = existingAdmin.get();
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setUpdatedAt(Instant.now());
                userRepository.save(admin);
                System.out.println("✓ Admin user password updated!");
            } else {
                // Create new admin
                User admin = User.builder()
                        .email("admin@edutrack.com")
                        .password(passwordEncoder.encode("admin123"))
                        .role(Role.ADMIN)
                        .enabled(true)
                        .createdAt(Instant.now())
                        .updatedAt(Instant.now())
                        .build();
                
                userRepository.save(admin);
                System.out.println("✓ Admin user created successfully!");
            }
            
            System.out.println("  Email: admin@edutrack.com");
            System.out.println("  Password: admin123");
        } catch (Exception e) {
            System.err.println("Failed to initialize admin user: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
