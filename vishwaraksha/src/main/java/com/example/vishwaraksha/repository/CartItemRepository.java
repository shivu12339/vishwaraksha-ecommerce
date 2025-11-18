package com.example.vishwaraksha.repository;

import com.example.vishwaraksha.model.Cart;
import com.example.vishwaraksha.model.CartItem;
import com.example.vishwaraksha.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import jakarta.transaction.Transactional; // Correct import for @Transactional

import java.util.List;
import java.util.Optional;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    // Find a cart item by cart and product
    Optional<CartItem> findByCartAndProduct(Cart cart, Product product);

    // Find all cart items for a cart
    List<CartItem> findByCart(Cart cart);

    // Delete all cart items for a cart
    @Modifying
    @Transactional
    void deleteByCart(Cart cart);

    // Delete all cart items associated with a product
    @Modifying
    @Transactional
    @Query("DELETE FROM CartItem c WHERE c.product.id = :productId")
    void deleteByProductId(@Param("productId") Long productId);
}
