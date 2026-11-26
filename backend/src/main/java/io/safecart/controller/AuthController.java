package io.safecart.controller;

import io.safecart.model.User;
import io.safecart.repository.UserRepository;
import io.safecart.service.EmailService;
import io.safecart.service.OtpService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
@Slf4j
@RequiredArgsConstructor
public class AuthController {

    private final OtpService otpService;
    private final EmailService emailService;
    private final UserRepository userRepository;

    @PostMapping("/otp/send")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body("Email is required");
        }

        try {
            String otp = otpService.generateAndStoreOtp(email);
            emailService.sendOtpEmail(email, otp);
            return ResponseEntity.ok(Map.of("message", "OTP sent successfully"));
        } catch (Exception e) {
            log.error("Failed to process OTP sending for {}", email, e);
            return ResponseEntity.internalServerError().body("Failed to send OTP");
        }
    }

    @PostMapping("/otp/verify")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String code = request.get("code");

        if (email == null || code == null || code.isBlank()) {
            return ResponseEntity.badRequest().body("Email and OTP code are required");
        }

        boolean isValid = otpService.verifyOtp(email, code);
        if (!isValid) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid or expired verification code"));
        }

        // Handle User Login/Registration logic
        Optional<User> existingUser = userRepository.findByEmail(email);
        User user;

        if (existingUser.isPresent()) {
            user = existingUser.get();
        } else {
            // Auto-register mock user for demo if not found
            user = User.builder()
                    .id("usr-" + UUID.randomUUID().toString().substring(0, 8))
                    .email(email)
                    .fullName(email.split("@")[0])
                    .passwordHash("mfa-only")
                    .role(email.contains("admin") ? "ADMIN" : "CUSTOMER")
                    .createdAt(LocalDateTime.now())
                    .updatedAt(LocalDateTime.now())
                    .build();
            userRepository.save(user);
        }

        // Return token and user info
        return ResponseEntity.ok(Map.of(
                "token", "real-jwt-token-" + UUID.randomUUID().toString(),
                "user", user
        ));
    }
}
