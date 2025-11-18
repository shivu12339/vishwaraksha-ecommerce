package com.example.vishwaraksha.controller;

import com.example.vishwaraksha.dto.CartDTO;
import com.example.vishwaraksha.dto.CartRequest;
import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.service.CartService;
import com.example.vishwaraksha.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private UserService userService;

    private User getCurrentUser() {
        // Replace with your real authentication mechanism
        return userService.getUserById(1L);
    }

    // --------------------------
    // Get cart
    // --------------------------
    @GetMapping
    public ResponseEntity<CartDTO> getCart() {
        User user = getCurrentUser();
        return ResponseEntity.ok(cartService.getCartDTOByUser(user));
    }

    // --------------------------
    // Add to cart
    // --------------------------
    @PostMapping("/add")
    public ResponseEntity<CartDTO> addToCart(@RequestBody CartRequest request) {
        User user = getCurrentUser();
        return ResponseEntity.ok(cartService.addToCart(user, request.getProductId(), request.getQuantity()));
    }

    // --------------------------
    // Update cart item quantity
    // --------------------------
    @PutMapping("/update")
    public ResponseEntity<CartDTO> updateCartItem(@RequestBody CartRequest request) {
        User user = getCurrentUser();
        return ResponseEntity.ok(cartService.updateCartItem(user, request.getProductId(), request.getQuantity()));
    }

    // --------------------------
    // Remove item from cart
    // --------------------------
    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<CartDTO> removeFromCart(@PathVariable Long productId) {
        User user = getCurrentUser();
        return ResponseEntity.ok(cartService.removeFromCart(user, productId));
    }

    // --------------------------
    // Clear cart
    // --------------------------
    @DeleteMapping("/clear")
    public ResponseEntity<CartDTO> clearCart() {
        User user = getCurrentUser();
        return ResponseEntity.ok(cartService.clearCart(user));
    }
}
