package com.example.vishwaraksha.dto;

import com.example.vishwaraksha.model.OrderStatus;
import lombok.Data;

import jakarta.validation.constraints.NotNull;

@Data
public class OrderStatusUpdateRequest {
    
    @NotNull(message = "Status is required")
    private OrderStatus status;
}
