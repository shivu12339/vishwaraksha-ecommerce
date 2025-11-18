package com.example.vishwaraksha.service;

import com.example.vishwaraksha.dto.CartDTO;
import com.example.vishwaraksha.dto.CartItemDTO;
import com.example.vishwaraksha.exception.ResourceNotFoundException;
import com.example.vishwaraksha.model.Cart;
import com.example.vishwaraksha.model.CartItem;
import com.example.vishwaraksha.model.Product;
import com.example.vishwaraksha.model.User;
import com.example.vishwaraksha.repository.CartItemRepository;
import com.example.vishwaraksha.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductService productService;

    private final String BASE_URL = "http://localhost:8082";

    // ------------------------------------------------
    // Get or Create Cart
    // ------------------------------------------------
    public Cart getCartByUser(User user) {
        return cartRepository.findByUser(user)
                .orElseGet(() -> {
                    Cart cart = new Cart();
                    cart.setUser(user);
                    return cartRepository.save(cart);
                });
    }

    // ------------------------------------------------
    // Convert Cart to DTO (FIXED IMAGE)
    // ------------------------------------------------
    public CartDTO getCartDTOByUser(User user) {
        Cart cart = getCartByUser(user);
        List<CartItemDTO> items = new ArrayList<>();

        for (CartItem item : cart.getItems()) {

            Product p = item.getProduct();

            // Force load images (important for JPA)
            if (p.getImages() != null)
                p.getImages().size();

            // ================= IMAGE FIX =================
            String imageUrl;

            if (p.getImages() != null && !p.getImages().isEmpty()) {
                String img = p.getImages().get(0).trim();

                if (img.startsWith("http")) {
                    imageUrl = img;
                } else {
                    imageUrl = BASE_URL + img;   // example: /uploads/p1.jpg
                }
            } else {
                imageUrl =
                        "https://via.placeholder.com/600x600/90EE90/000000?text="
                                + p.getName().replace(" ", "+");
            }

            // Weight as string (frontend expects string)
            String weightStr = p.getWeight() != null
                    ? p.getWeight() + " gm"
                    : "0 gm";

            // Final DTO object
            items.add(new CartItemDTO(
                    p.getId(),
                    p.getName(),
                    imageUrl,
                    p.getPrice() != null ? p.getPrice().doubleValue() : 0.0,
                    weightStr,
                    item.getQuantity()
            ));
        }

        double total = items.stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity())
                .sum();

        return new CartDTO(items, total);
    }

    // ------------------------------------------------
    // Add Item to Cart
    // ------------------------------------------------
    @Transactional
    public CartDTO addToCart(User user, Long productId, Integer quantity) {

        Cart cart = getCartByUser(user);
        Product p = productService.getProductById(productId);

        if (!p.getInStock()) {
            throw new IllegalStateException("Product is out of stock");
        }

        Optional<CartItem> existing = cartItemRepository.findByCartAndProduct(cart, p);

        if (existing.isPresent()) {
            CartItem item = existing.get();
            item.setQuantity(item.getQuantity() + quantity);
            cartItemRepository.save(item);
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(p);
            newItem.setQuantity(quantity);
            cartItemRepository.save(newItem);
        }

        return getCartDTOByUser(user);
    }

    // ------------------------------------------------
    // Update Quantity
    // ------------------------------------------------
    @Transactional
    public CartDTO updateCartItem(User user, Long productId, Integer quantity) {

        Cart cart = getCartByUser(user);
        Product p = productService.getProductById(productId);

        CartItem item = cartItemRepository.findByCartAndProduct(cart, p)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (quantity <= 0) {
            cartItemRepository.delete(item);
        } else {
            item.setQuantity(quantity);
            cartItemRepository.save(item);
        }

        return getCartDTOByUser(user);
    }

    // ------------------------------------------------
    // Remove Item
    // ------------------------------------------------
    @Transactional
    public CartDTO removeFromCart(User user, Long productId) {

        Cart cart = getCartByUser(user);
        Product p = productService.getProductById(productId);

        CartItem item = cartItemRepository.findByCartAndProduct(cart, p)
                .orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        cartItemRepository.delete(item);
        return getCartDTOByUser(user);
    }

    // ------------------------------------------------
    // Clear Cart
    // ------------------------------------------------
    @Transactional
    public CartDTO clearCart(User user) {
        Cart cart = getCartByUser(user);
        cartItemRepository.deleteAll(cart.getItems());
        cart.getItems().clear();
        cartRepository.save(cart);
        return getCartDTOByUser(user);
    }
}
