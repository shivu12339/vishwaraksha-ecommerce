package com.example.vishwaraksha.service;

import com.example.vishwaraksha.dto.UserOrderStatsDTO;
import com.example.vishwaraksha.dto.UserProfileUpdateRequest;
import com.example.vishwaraksha.exception.ResourceNotFoundException;
import com.example.vishwaraksha.model.OrderStatus;
import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.repository.OrderRepository;
import com.example.vishwaraksha.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

    // ==============================
    // User retrieval & creation
    // ==============================

    public User getUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
    }

    public Optional<User> getUserByEmailOptional(String email) {
        return userRepository.findByEmail(email);
    }

    public Optional<User> getUserByPhone(String phone) {
        return userRepository.findByPhone(phone);
    }

    @Transactional
    public User createUser(User user) {
        return userRepository.save(user);
    }

    public boolean existsByPhone(String phone) {
        return userRepository.existsByPhone(phone);
    }

    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    // ==============================
    // Profile management
    // ==============================

    @Transactional
    public User updateUserProfile(Long userId, UserProfileUpdateRequest request) {
        User user = getUserById(userId);

        user.setName(request.getName());
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());
        user.setCity(request.getCity());
        user.setPinCode(request.getPinCode());

        return userRepository.save(user);
    }

    // ==============================
    // User order statistics
    // ==============================

    public UserOrderStatsDTO getUserOrderStats(Long userId) {
        Long total = orderRepository.countByUserId(userId); // ✅ optimized count
        Long pending = orderRepository.countByUserIdAndStatus(userId, OrderStatus.PENDING);
        Long delivered = orderRepository.countByUserIdAndStatus(userId, OrderStatus.DELIVERED);
        Long cancelled = orderRepository.countByUserIdAndStatus(userId, OrderStatus.CANCELLED);

        BigDecimal totalSpent = orderRepository.getTotalSpentByUser(userId);
        if (totalSpent == null) totalSpent = BigDecimal.ZERO;

        return new UserOrderStatsDTO(total, pending, delivered, cancelled, totalSpent);
    }

    // ==============================
    // Convenience methods for AuthService
    // ==============================

    public User getUserByPhoneOrThrow(String phone) {
        return userRepository.findByPhone(phone)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with phone: " + phone));
    }
}
