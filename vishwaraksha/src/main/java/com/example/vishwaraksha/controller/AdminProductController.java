package com.example.vishwaraksha.controller;

import com.example.vishwaraksha.model.Product;
import com.example.vishwaraksha.service.ProductService;
import com.example.vishwaraksha.dto.ApiResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
public class AdminProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private ObjectMapper objectMapper;

    // Get all products
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    // Get single product
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    // Create product (multiple images support)
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Product> createProduct(
            @RequestPart("product") String productJson,
            @RequestPart(value = "images", required = false) MultipartFile[] imageFiles) throws IOException {

        Product product = objectMapper.readValue(productJson, Product.class);

        if (imageFiles != null && imageFiles.length > 0) {
            List<String> imagePaths = productService.saveMultipleImages(imageFiles);
            product.setImages(imagePaths); // List<String>
        }

        Product createdProduct = productService.createProduct(product);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdProduct);
    }

    // Update product (multiple images support)
    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestPart("product") String productJson,
            @RequestPart(value = "images", required = false) MultipartFile[] imageFiles) throws IOException {

        Product product = objectMapper.readValue(productJson, Product.class);

        if (imageFiles != null && imageFiles.length > 0) {
            List<String> imagePaths = productService.saveMultipleImages(imageFiles);
            product.setImages(imagePaths);
        }

        Product updatedProduct = productService.updateProduct(id, product);
        return ResponseEntity.ok(updatedProduct);
    }

    // Update stock
    @PatchMapping("/{id}/stock")
    public ResponseEntity<Product> updateStock(
            @PathVariable Long id,
            @RequestParam Boolean inStock) {

        Product product = productService.getProductById(id);
        product.setInStock(inStock);
        return ResponseEntity.ok(productService.updateProduct(id, product));
    }

    // Update price
    @PatchMapping("/{id}/price")
    public ResponseEntity<Product> updatePrice(
            @PathVariable Long id,
            @RequestParam Double price,
            @RequestParam(required = false) Double originalPrice) {

        Product product = productService.getProductById(id);
        product.setPrice(java.math.BigDecimal.valueOf(price));

        if (originalPrice != null) {
            product.setOriginalPrice(java.math.BigDecimal.valueOf(originalPrice));
        }

        return ResponseEntity.ok(productService.updateProduct(id, product));
    }

    // Delete product
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(new ApiResponse(true, "Product deleted successfully"));
    }

    // Get products by stock status
    @GetMapping("/stock/{status}")
    public ResponseEntity<List<Product>> getProductsByStock(@PathVariable String status) {
        boolean inStock = "in-stock".equalsIgnoreCase(status);
        return ResponseEntity.ok(productService.getProductsByStockStatus(inStock));
    }

    // Get low stock products
    @GetMapping("/low-stock")
    public ResponseEntity<List<Product>> getLowStockProducts() {
        return ResponseEntity.ok(productService.getLowStockProducts());
    }

    // Bulk update stock
    @PatchMapping("/bulk/stock")
    public ResponseEntity<ApiResponse> bulkUpdateStock(
            @RequestBody List<Long> productIds,
            @RequestParam Boolean inStock) {

        productService.bulkUpdateStock(productIds, inStock);
        return ResponseEntity.ok(new ApiResponse(true, "Stock updated for " + productIds.size() + " products"));
    }
}
