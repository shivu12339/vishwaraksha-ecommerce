package com.example.vishwaraksha.controller;

import com.example.vishwaraksha.dto.UserOrderStatsDTO;
import com.example.vishwaraksha.dto.UserProfileUpdateRequest;
import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    private final UserService userService;

    // Get user profile
    @GetMapping("/profile/{userId}")
    public ResponseEntity<User> getUserProfile(@PathVariable Long userId) {
        User user = userService.getUserById(userId);  // updated method name
        return ResponseEntity.ok(user);
    }

    // Update user profile
    @PutMapping("/profile/{userId}")
    public ResponseEntity<Map<String, Object>> updateUserProfile(
            @PathVariable Long userId,
            @Valid @RequestBody UserProfileUpdateRequest request) {

        User updatedUser = userService.updateUserProfile(userId, request);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Profile updated successfully");
        response.put("user", updatedUser);

        return ResponseEntity.ok(response);
    }

    // Get user order statistics
    @GetMapping("/order-stats/{userId}")
    public ResponseEntity<UserOrderStatsDTO> getUserOrderStats(@PathVariable Long userId) {
        UserOrderStatsDTO stats = userService.getUserOrderStats(userId);
        return ResponseEntity.ok(stats);
    }
}
