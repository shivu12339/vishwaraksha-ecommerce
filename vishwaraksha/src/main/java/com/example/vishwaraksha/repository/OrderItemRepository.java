package com.example.vishwaraksha.repository;

import com.example.vishwaraksha.model.OrderItem;
import com.example.vishwaraksha.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import jakarta.transaction.Transactional; // Use jakarta for Spring Boot 3+

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    // Delete all order items associated with a specific product
    @Modifying
    @Transactional
    @Query("DELETE FROM OrderItem o WHERE o.product = :product")
    void deleteByProduct(@Param("product") Product product);

    // Optional: If you want to delete using productId instead of Product entity
    /*
    @Modifying
    @Transactional
    @Query("DELETE FROM OrderItem o WHERE o.product.id = :productId")
    void deleteByProductId(@Param("productId") Long productId);
    */
}
