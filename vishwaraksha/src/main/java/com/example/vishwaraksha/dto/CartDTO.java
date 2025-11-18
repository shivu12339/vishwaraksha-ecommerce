package com.example.vishwaraksha.dto;

import java.util.List;

public class CartDTO {

    private List<CartItemDTO> items;
    private double total;

    // ⭐ Required for JSON serialization/deserialization
    public CartDTO() {
    }

    // ⭐ Main constructor
    public CartDTO(List<CartItemDTO> items, double total) {
        this.items = items;
        this.total = total;
    }

    public List<CartItemDTO> getItems() {
        return items;
    }

    public void setItems(List<CartItemDTO> items) {
        this.items = items;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }
}
