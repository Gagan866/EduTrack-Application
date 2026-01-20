package com.edutrack.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 * Utility to generate BCrypt password hashes for admin setup
 * Run this main method to generate hashes for passwords
 */
public class PasswordHashGenerator {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String password = "admin123";
        String hash = encoder.encode(password);
        
        System.out.println("Password: " + password);
        System.out.println("BCrypt Hash: " + hash);
        System.out.println("\nUse this in your SQL command:");
        System.out.println("INSERT INTO users (email, password, role, enabled, created_at, updated_at)");
        System.out.println("VALUES ('admin@edutrack.com', '" + hash + "', 'ADMIN', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);");
    }
}
