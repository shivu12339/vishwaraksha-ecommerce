package com.example.vishwaraksha.service;

import com.example.vishwaraksha.model.Product;
import com.example.vishwaraksha.repository.ProductRepository;
import com.example.vishwaraksha.repository.CartItemRepository;
import com.example.vishwaraksha.repository.OrderItemRepository;
import com.example.vishwaraksha.exception.ResourceNotFoundException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    private final String UPLOAD_DIR = "uploads/";
    private final String BASE_URL = "http://localhost:8082";

    // --------------------------
    // Helper: Convert saved paths → full URLs
    // --------------------------
    private Product mapImageUrls(Product product) {
        if (product.getImages() != null) {
            List<String> updated = product.getImages().stream()
                    .map(img -> img.startsWith("http") ? img : BASE_URL + img)
                    .toList();
            product.setImages(updated);
        }
        return product;
    }

    // --------------------------
    // GET ALL PRODUCTS
    // --------------------------
    public List<Product> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::mapImageUrls)
                .toList();
    }

    // --------------------------
    // GET PRODUCT BY ID
    // --------------------------
    public Product getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return mapImageUrls(product);
    }

    // --------------------------
    // GET PRODUCTS BY CATEGORY
    // --------------------------
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category).stream()
                .map(this::mapImageUrls)
                .toList();
    }

    // --------------------------
    // SEARCH PRODUCTS
    // --------------------------
    public List<Product> searchProducts(String query) {
        return productRepository.findByNameContainingIgnoreCase(query).stream()
                .map(this::mapImageUrls)
                .toList();
    }

    // --------------------------
    // IN STOCK PRODUCTS
    // --------------------------
    public List<Product> getInStockProducts() {
        return productRepository.findByInStockTrue().stream()
                .map(this::mapImageUrls)
                .toList();
    }

    // --------------------------
    // PRODUCTS BY STOCK STATUS
    // --------------------------
    public List<Product> getProductsByStockStatus(boolean inStock) {
        return productRepository.findByInStock(inStock).stream()
                .map(this::mapImageUrls)
                .toList();
    }

    // --------------------------
    // LOW STOCK PRODUCTS
    // --------------------------
    public List<Product> getLowStockProducts() {
        return productRepository.findByStockLessThan(5).stream()
                .map(this::mapImageUrls)
                .toList();
    }

    // --------------------------
    // TOTAL PRODUCT COUNT
    // --------------------------
    public long getTotalProductCount() {
        return productRepository.count();
    }

    // --------------------------
    // LOW STOCK COUNT
    // --------------------------
    public long getLowStockCount() {
        return productRepository.countByStockLessThan(5);
    }

    // --------------------------
    // CREATE PRODUCT
    // --------------------------
    public Product createProduct(Product product) {
        Product saved = productRepository.save(product);
        return mapImageUrls(saved);
    }

    // --------------------------
    // UPDATE PRODUCT
    // --------------------------
    @Transactional
    public Product updateProduct(Long id, Product productDetails) {
        Product product = getProductById(id);

        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setOriginalPrice(productDetails.getOriginalPrice());
        product.setWeight(productDetails.getWeight());
        product.setCategory(productDetails.getCategory());
        product.setImages(productDetails.getImages());
        product.setInStock(productDetails.getInStock());
        product.setIngredients(productDetails.getIngredients());
        product.setRating(productDetails.getRating());
        product.setReviews(productDetails.getReviews());
        product.setStock(productDetails.getStock()); // ensure Product entity has 'stock' field

        return mapImageUrls(productRepository.save(product));
    }

    // --------------------------
    // DELETE PRODUCT
    // --------------------------
    @Transactional
    public void deleteProduct(Long id) {
        Product product = getProductById(id);

        // Remove related cart items
        cartItemRepository.deleteByProductId(product.getId());

        // Remove related order items
        orderItemRepository.deleteByProduct(product);

        // Delete the product itself
        productRepository.delete(product);
    }

    // --------------------------
    // MULTIPLE IMAGE SAVE
    // --------------------------
    public List<String> saveMultipleImages(MultipartFile[] imageFiles) throws IOException {
        List<String> imageUrls = new ArrayList<>();
        if (imageFiles == null || imageFiles.length == 0) return imageUrls;

        Files.createDirectories(Paths.get(UPLOAD_DIR));

        for (MultipartFile img : imageFiles) {
            if (!img.isEmpty()) {
                String fileName = System.currentTimeMillis() + "_" + img.getOriginalFilename();
                Path filePath = Paths.get(UPLOAD_DIR, fileName);
                Files.write(filePath, img.getBytes());
                imageUrls.add("/uploads/" + fileName);
            }
        }

        return imageUrls;
    }

    // --------------------------
    // BULK UPDATE STOCK
    // --------------------------
    @Transactional
    public void bulkUpdateStock(List<Long> productIds, Boolean inStock) {
        List<Product> products = productRepository.findAllById(productIds);
        for (Product p : products) p.setInStock(inStock);
        productRepository.saveAll(products);
    }

    // --------------------------
    // UPDATE STOCK
    // --------------------------
    @Transactional
    public Product updateStock(Long id, Boolean inStock) {
        Product product = getProductById(id);
        product.setInStock(inStock);
        return productRepository.save(product);
    }

    // --------------------------
    // UPDATE PRICE
    // --------------------------
    @Transactional
    public Product updatePrice(Long id, Double price, Double originalPrice) {
        Product product = getProductById(id);
        product.setPrice(java.math.BigDecimal.valueOf(price));
        if (originalPrice != null) product.setOriginalPrice(java.math.BigDecimal.valueOf(originalPrice));
        return productRepository.save(product);
    }
}
