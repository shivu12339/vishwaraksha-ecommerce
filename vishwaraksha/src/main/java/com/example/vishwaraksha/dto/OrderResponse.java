package com.example.vishwaraksha.dto;

import com.example.vishwaraksha.model.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderResponse {
    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private LocalDateTime orderDate;
    private BigDecimal totalAmount;
    private OrderStatus status;
    private String paymentMethod;
    private String paymentStatus;
    private String deliveryAddress;
    private String deliveryCity;
    private String deliveryPinCode;
    private String deliveryPhone;
    private List<OrderItemResponse> items;
    private Integer itemCount;
}