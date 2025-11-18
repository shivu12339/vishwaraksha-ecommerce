package com.example.vishwaraksha.dto;

public class CartItemDTO {

    private Long productId;
    private String name;
    private String image;
    private double price;
    private String weight;
    private int quantity;

    // ⭐ Required for JSON serialization/deserialization
    public CartItemDTO() {
    }

    // ⭐ Main constructor
    public CartItemDTO(Long productId, String name, String image, double price, String weight, int quantity) {
        this.productId = productId;
        this.name = name;
        this.image = image;
        this.price = price;
        this.weight = weight;
        this.quantity = quantity;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getWeight() {
        return weight;
    }

    public void setWeight(String weight) {
        this.weight = weight;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }
}
