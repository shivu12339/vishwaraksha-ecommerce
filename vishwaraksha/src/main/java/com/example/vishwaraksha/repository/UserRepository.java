package com.example.vishwaraksha.repository;

import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.model.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // OTP login
    Optional<User> findByPhone(String phone);

    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);

    // Admin login
    Optional<User> findByEmail(String email);

    // Filter by role
    Optional<User> findByRole(UserRole role);
}
