package com.example.vishwaraksha.service;

import com.example.vishwaraksha.dto.RegisterRequest;
import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.model.UserRole;
import com.example.vishwaraksha.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OtpService otpService;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    // ==========================
    // Normalize phone number to E.164
    // ==========================
    private String formatPhone(String phone) {
        if (phone == null || phone.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Phone number cannot be empty");
        }
        return phone.startsWith("+") ? phone : "+91" + phone;
    }

    // ==========================
    // SEND OTP (User login)
    // ==========================
    public String sendOTP(String phone) {
        String formattedPhone = formatPhone(phone);

        // Fetch existing user or create a new one
        User user = userRepository.findByPhone(formattedPhone).orElseGet(() -> {
            User newUser = new User();
            newUser.setPhone(formattedPhone);
            newUser.setRole(UserRole.USER);
            newUser.setCreatedAt(LocalDateTime.now());
            return userRepository.save(newUser);
        });

        try {
            otpService.sendOtp(formattedPhone); // send OTP via Twilio
            return "OTP sent successfully";
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to send OTP: " + e.getMessage());
        }
    }

    // ==========================
    // VERIFY OTP (User login)
    // ==========================
    public User verifyOTP(String phone, String otp) {
        String formattedPhone = formatPhone(phone);

        User user = userRepository.findByPhone(formattedPhone)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (!user.isOtpValid(otp)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid or expired OTP");
        }

        user.clearOtp();
        return userRepository.save(user);
    }

    // ==========================
    // REGISTER USER
    // ==========================
    public User registerUser(RegisterRequest request) {
        if (request == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid registration data");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");
        }

        if (userRepository.existsByPhone(request.getPhone())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Phone already exists");
        }

        User user = new User();
        user.setName(request.getName());
        user.setPhone(formatPhone(request.getPhone()));
        user.setEmail(request.getEmail());
        user.setAddress(request.getAddress());
        user.setCity(request.getCity());
        user.setPinCode(request.getPinCode());
        user.setRole(UserRole.USER);
        user.setCreatedAt(LocalDateTime.now());

        try {
            return userRepository.save(user);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "User already exists");
        }
    }

    // ==========================
    // ADMIN LOGIN (email + password)
    // ==========================
    public User adminLogin(String email, String password) {
        User admin = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Admin not found"));

        if (admin.getRole() != UserRole.ADMIN) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Not an admin account");
        }

        if (!passwordEncoder.matches(password, admin.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid password");
        }

        return admin;
    }

    // ==========================
    // CREATE ADMIN (for setup)
    // ==========================
    public User createAdmin(String name, String email, String password) {
        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Admin already exists");
        }

        User admin = new User();
        admin.setName(name);
        admin.setEmail(email);
        admin.setPassword(passwordEncoder.encode(password));
        admin.setRole(UserRole.ADMIN);
        admin.setCreatedAt(LocalDateTime.now());

        // Admin does not need a real phone number
        admin.setPhone("ADMIN-" + System.currentTimeMillis());
        admin.setAddress("");
        admin.setCity("");
        admin.setPinCode("");

        return userRepository.save(admin);
    }
}
