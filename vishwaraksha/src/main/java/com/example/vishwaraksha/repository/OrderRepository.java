package com.example.vishwaraksha.repository;

import com.example.vishwaraksha.model.Order;
import com.example.vishwaraksha.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long>, JpaSpecificationExecutor<Order> {

    // Orders by user
    List<Order> findByUserIdOrderByOrderDateDesc(Long userId);

    // Orders between dates
    List<Order> findByOrderDateBetweenOrderByOrderDateDesc(LocalDateTime start, LocalDateTime end);

    // Orders by status
    List<Order> findByStatusOrderByOrderDateDesc(OrderStatus status);

    // Count orders by status
    long countByStatus(OrderStatus status);

    // ====== USER STATISTICS METHODS ======

    // Total orders of a user
    long countByUserId(Long userId);

    // Count by user and status
    long countByUserIdAndStatus(Long userId, OrderStatus status);

    // Total spent by user
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.user.id = :userId")
    BigDecimal getTotalSpentByUser(@Param("userId") Long userId);

    // ====== ADMIN STATISTICS METHODS (FIXED) ======

    // Total revenue
    @Query("SELECT SUM(o.totalAmount) FROM Order o")
    Optional<BigDecimal> sumTotalRevenue();

}
