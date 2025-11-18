package com.example.vishwaraksha;

import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.model.UserRole;
import com.example.vishwaraksha.repository.UserRepository;
import com.example.vishwaraksha.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class AdminSetup implements CommandLineRunner {

    @Autowired
    private AuthService authService;

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        String adminEmail = "vishwassr920@gmail.com";

        // Check if admin already exists
        if (userRepository.findByEmail(adminEmail).isPresent()) {
            System.out.println("Admin already exists: " + adminEmail);
        } else {
            try {
                // Create admin (name, email, password)
                User admin = authService.createAdmin("Vishwas", adminEmail, "Vishwas@1234");
                System.out.println("Admin account created successfully: " + admin.getEmail());
            } catch (Exception e) {
                System.out.println("Error creating admin: " + e.getMessage());
            }
        }
    }
}
