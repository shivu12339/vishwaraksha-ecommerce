package com.example.vishwaraksha.dto;

import lombok.Data;

@Data
public class OrderRequest {
    private String name;
    private String phone;
    private String email;
    private String address;
    private String city;
    private String pinCode;
    private String paymentMethod;
}