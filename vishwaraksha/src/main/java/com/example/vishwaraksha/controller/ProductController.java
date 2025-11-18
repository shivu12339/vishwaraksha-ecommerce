package com.example.vishwaraksha.controller;

import com.example.vishwaraksha.model.Product;
import com.example.vishwaraksha.service.ProductService;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private ObjectMapper objectMapper;


    // -----------------------------------------------------------
    // GET ALL PRODUCTS
    // -----------------------------------------------------------
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    // -----------------------------------------------------------
    // GET PRODUCT BY ID
    // -----------------------------------------------------------
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }

    // -----------------------------------------------------------
    // GET PRODUCTS BY CATEGORY
    // -----------------------------------------------------------
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Product>> getProductsByCategory(@PathVariable String category) {
        return ResponseEntity.ok(productService.getProductsByCategory(category));
    }

    // -----------------------------------------------------------
    // SEARCH PRODUCTS
    // -----------------------------------------------------------
    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchProducts(@RequestParam String q) {
        return ResponseEntity.ok(productService.searchProducts(q));
    }

    // -----------------------------------------------------------
    // GET IN STOCK PRODUCTS
    // -----------------------------------------------------------
    @GetMapping("/in-stock")
    public ResponseEntity<List<Product>> getInStockProducts() {
        return ResponseEntity.ok(productService.getInStockProducts());
    }

    // -----------------------------------------------------------
    // CREATE PRODUCT WITH MULTIPLE IMAGES
    // -----------------------------------------------------------
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Product> createProduct(
            @RequestPart("product") String productJson,
            @RequestPart(value = "images", required = false) MultipartFile[] imageFiles
    ) throws IOException {

        Product product = objectMapper.readValue(productJson, Product.class);

        // Save multiple images
        if (imageFiles != null && imageFiles.length > 0) {
            List<String> uploadedImages = productService.saveMultipleImages(imageFiles);
            product.setImages(uploadedImages);
        }

        Product savedProduct = productService.createProduct(product);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProduct);
    }

    // -----------------------------------------------------------
    // UPDATE PRODUCT WITH MULTIPLE IMAGES
    // -----------------------------------------------------------
    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestPart("product") String productJson,
            @RequestPart(value = "images", required = false) MultipartFile[] imageFiles
    ) throws IOException {

        Product productUpdates = objectMapper.readValue(productJson, Product.class);

        // If new images uploaded, replace the old ones
        if (imageFiles != null && imageFiles.length > 0) {
            List<String> uploadedImages = productService.saveMultipleImages(imageFiles);
            productUpdates.setImages(uploadedImages);
        }

        Product updatedProduct = productService.updateProduct(id, productUpdates);
        return ResponseEntity.ok(updatedProduct);
    }

    // -----------------------------------------------------------
    // DELETE PRODUCT
    // -----------------------------------------------------------
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok().build();
    }
}
