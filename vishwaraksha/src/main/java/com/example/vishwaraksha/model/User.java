package com.example.vishwaraksha.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email; // optional for OTP users, required for admins

    private String password; // optional for OTP users, required for admins

    @Enumerated(EnumType.STRING)
    private UserRole role;  // e.g., USER, ADMIN

    @Column(unique = true, nullable = false)
    private String phone; // mandatory, used for OTP login

    private String address;
    private String city;
    private String pinCode;

    // OTP-related fields
    private String otp;
    private LocalDateTime otpGeneratedAt;

    private LocalDateTime createdAt = LocalDateTime.now();

    // ======================
    // OTP validation
    // ======================
    public boolean isOtpValid(String inputOtp) {
        if (otp == null || otpGeneratedAt == null) return false;

        boolean notExpired = otpGeneratedAt.plusMinutes(5).isAfter(LocalDateTime.now());
        return otp.equals(inputOtp) && notExpired;
    }

    public void clearOtp() {
        this.otp = null;
        this.otpGeneratedAt = null;
    }
}
