package com.example.vishwaraksha.service;

import com.example.vishwaraksha.dto.DashboardStatsDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminDashboardService {

    @Autowired
    private ProductService productService;

    @Autowired
    private OrderService orderService;

    public DashboardStatsDTO getDashboardStatistics() {
        DashboardStatsDTO stats = new DashboardStatsDTO();

        // Product statistics
        stats.setTotalProducts(productService.getTotalProductCount());
        stats.setLowStockProducts(productService.getLowStockCount());

        // Order statistics
        stats.setTotalOrders(orderService.getOrderStatistics().getTotalOrders());
        stats.setTotalRevenue(orderService.getOrderStatistics().getTotalRevenue());

        return stats;
    }
}
