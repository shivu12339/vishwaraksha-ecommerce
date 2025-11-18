package com.example.vishwaraksha.dto;

import com.example.vishwaraksha.model.CartItem;
import lombok.Data;
import java.util.List;

@Data
public class CartResponseDTO {
    private Long cartId;
    private List<CartItem> items;
    private Integer totalItems;
    private Double subtotal;
    private Double shipping;
    private Double total;
}