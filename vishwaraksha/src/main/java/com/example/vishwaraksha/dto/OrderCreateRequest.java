package com.example.vishwaraksha.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderCreateRequest {

    @NotNull(message = "User ID is required")
    private Long userId;

    @NotEmpty(message = "Order items cannot be empty")
    private List<OrderItemRequest> items;

    @NotNull(message = "Total amount is required")
    private BigDecimal totalAmount;

    @NotBlank(message = "Payment method is required")
    private String paymentMethod;

    @NotBlank(message = "Delivery address is required")
    private String address; // matches frontend

    @NotBlank(message = "Delivery city is required")
    private String city; // matches frontend

    @NotBlank(message = "Pin code is required")
    private String pinCode; // matches frontend

    @NotBlank(message = "Delivery phone is required")
    private String phone; // matches frontend
}
