package com.example.vishwaraksha.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserOrderStatsDTO {
    private Long total;
    private Long pending;
    private Long delivered;
    private Long cancelled;
    private BigDecimal totalSpent;
}
