package com.example.vishwaraksha.dto;

import lombok.Data;

@Data
public class OTPRequest {
    private String phone;
    private String otp;
}
