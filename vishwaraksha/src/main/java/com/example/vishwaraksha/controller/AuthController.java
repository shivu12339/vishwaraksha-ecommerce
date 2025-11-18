package com.example.vishwaraksha.controller;

import com.example.vishwaraksha.dto.*;
import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.service.AuthService;
import com.example.vishwaraksha.util.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(
        origins = {
                "http://localhost:3000",
                "http://127.0.0.1:3000",
                "http://localhost:5173",
                "http://127.0.0.1:5173"
        },
        allowCredentials = "true"
)
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    // ============================================
    // SEND OTP
    // ============================================
    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOTP(@RequestBody LoginRequest request) {
        try {
            String message = authService.sendOTP(request.getPhone());
            return ResponseEntity.ok(new ApiResponse(true, message));

        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode())
                    .body(new ApiResponse(false, ex.getReason()));

        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse(false, "Failed to send OTP"));
        }
    }

    // ============================================
    // VERIFY OTP LOGIN
    // ============================================
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOTP(@RequestBody OTPRequest request) {
        try {
            User user = authService.verifyOTP(request.getPhone(), request.getOtp());
            if (user == null) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(new ApiResponse(false, "Invalid OTP or user not found"));
            }

            String token = jwtUtil.generateToken(
                    user.getPhone() != null ? user.getPhone() : user.getEmail(),
                    user.getRole().name()
            );

            return ResponseEntity.ok(new AuthResponse(token, user));

        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode())
                    .body(new ApiResponse(false, ex.getReason()));

        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse(false, "Server error while verifying OTP"));
        }
    }

    // ============================================
    // REGISTER USER
    // ============================================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            User savedUser = authService.registerUser(request);

            String token = jwtUtil.generateToken(
                    savedUser.getPhone(),
                    savedUser.getRole().name()
            );

            return ResponseEntity.ok(new AuthResponse(token, savedUser));

        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode())
                    .body(new ApiResponse(false, ex.getReason()));

        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse(false, "Registration failed"));
        }
    }

    // ============================================
    // ADMIN LOGIN (EMAIL + PASSWORD)
    // ============================================
    @PostMapping("/admin-login")
    public ResponseEntity<?> adminLogin(@RequestBody AdminLoginRequest request) {

        try {
            // Validate input
            if (request.getEmail() == null || request.getEmail().isBlank() ||
                request.getPassword() == null || request.getPassword().isBlank()) {

                return ResponseEntity.badRequest()
                        .body(new ApiResponse(false, "Email and password are required"));
            }

            User admin = authService.adminLogin(request.getEmail(), request.getPassword());

            if (admin == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(new ApiResponse(false, "Invalid admin email or password"));
            }

            // Admin → token uses EMAIL
            String token = jwtUtil.generateToken(admin.getEmail(), admin.getRole().name());

            return ResponseEntity.ok(new AuthResponse(token, admin));

        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode())
                    .body(new ApiResponse(false, ex.getReason()));

        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse(false, "Admin login failed"));
        }
    }
}
