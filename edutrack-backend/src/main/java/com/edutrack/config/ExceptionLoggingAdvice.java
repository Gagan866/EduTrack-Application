package com.edutrack.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MultipartException;

@Slf4j
@RestControllerAdvice
public class ExceptionLoggingAdvice {

    @ExceptionHandler(MultipartException.class)
    public ResponseEntity<String> handleMultipartException(MultipartException ex) {
        // Log full stack trace so we can see the exact parse failure
        log.error("MultipartException while parsing request", ex);
        return ResponseEntity.badRequest().body("Invalid multipart request: " + ex.getMessage());
    }
}
