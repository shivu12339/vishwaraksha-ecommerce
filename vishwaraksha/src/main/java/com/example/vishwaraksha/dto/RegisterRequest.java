package com.example.vishwaraksha.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String phone;
    private String email;
    private String address;
    private String city;
    private String pinCode;
}
