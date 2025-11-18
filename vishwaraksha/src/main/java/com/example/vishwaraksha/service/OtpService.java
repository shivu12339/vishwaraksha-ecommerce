package com.example.vishwaraksha.service;

import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.repository.UserRepository;
import com.example.vishwaraksha.config.TwilioConfig;
import com.twilio.exception.ApiException;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;

@Service
public class OtpService {

    private final Random random = new Random();
    private final UserRepository userRepository;
    private final TwilioConfig twilioConfig;

    public OtpService(UserRepository userRepository, TwilioConfig twilioConfig) {
        this.userRepository = userRepository;
        this.twilioConfig = twilioConfig;
    }

    // ===========================
    // Format phone number to E.164
    // ===========================
    private String formatPhone(String phone) {
        if (phone == null || phone.isBlank()) {
            throw new RuntimeException("Phone number cannot be empty");
        }
        if (!phone.startsWith("+")) {
            return "+91" + phone; // default to India
        }
        return phone;
    }

    // ===========================
    // Generate & Send OTP
    // ===========================
    public String sendOtp(String phone) {
        String formattedPhone = formatPhone(phone);
        String otp = String.format("%06d", random.nextInt(1_000_000));

        // Fetch user
        User user = userRepository.findByPhone(formattedPhone)
                .orElseThrow(() -> new RuntimeException("User not found for OTP"));

        // Save OTP and timestamp
        user.setOtp(otp);
        user.setOtpGeneratedAt(LocalDateTime.now());
        userRepository.save(user);

        // Send via Twilio
        if (!twilioConfig.getFromPhone().isBlank()) {
            try {
                Message.creator(
                        new PhoneNumber(formattedPhone),
                        new PhoneNumber(twilioConfig.getFromPhone()),
                        "Your OTP code is: " + otp
                ).create();
                System.out.println("✅ OTP sent to " + formattedPhone);
            } catch (ApiException e) {
                System.err.println("❌ Failed to send OTP via Twilio: " + e.getMessage());
                throw new RuntimeException("Failed to send OTP via Twilio: " + e.getMessage());
            }
        } else {
            System.out.println("ℹ️ OTP for " + formattedPhone + ": " + otp + " (Twilio not configured)");
        }

        return otp;
    }

    // ===========================
    // Verify OTP
    // ===========================
    public boolean verifyOtp(String phone, String otp) {
        String formattedPhone = formatPhone(phone);

        User user = userRepository.findByPhone(formattedPhone)
                .orElseThrow(() -> new RuntimeException("User not found"));

        boolean isValid = user.isOtpValid(otp);
        if (!isValid) {
            throw new RuntimeException("Invalid or expired OTP");
        }

        // Clear OTP after successful verification
        user.clearOtp();
        userRepository.save(user);

        return true;
    }
}
