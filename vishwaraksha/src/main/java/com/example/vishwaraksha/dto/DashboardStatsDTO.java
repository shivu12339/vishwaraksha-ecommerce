package com.example.vishwaraksha.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class DashboardStatsDTO {
    private Long totalProducts;
    private Long lowStockProducts;
    private Long totalOrders;
    private BigDecimal totalRevenue;
}