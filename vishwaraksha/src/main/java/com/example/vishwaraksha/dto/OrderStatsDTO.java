package com.example.vishwaraksha.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class OrderStatsDTO {
    private Long totalOrders;
    private Long pendingOrders;
    private Long confirmedOrders;
    private Long shippedOrders;
    private Long deliveredOrders;
    private Long cancelledOrders;
    private BigDecimal totalRevenue;
}
