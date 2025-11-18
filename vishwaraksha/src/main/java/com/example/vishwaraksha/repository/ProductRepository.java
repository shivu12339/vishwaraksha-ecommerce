package com.example.vishwaraksha.repository;

import com.example.vishwaraksha.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Existing methods (unchanged)
    List<Product> findByCategory(String category);
    List<Product> findByNameContainingIgnoreCase(String name);
    List<Product> findByInStockTrue();
    List<Product> findByInStockFalse();
    long countByInStockFalse();

    // -----------------------------
    // New methods for low stock
    // -----------------------------
    List<Product> findByStockLessThan(int stockThreshold);       // for getLowStockProducts()
    long countByStockLessThan(int stockThreshold);               // for getLowStockCount()

    // Optional: find by exact inStock status
    List<Product> findByInStock(boolean inStock);
}
