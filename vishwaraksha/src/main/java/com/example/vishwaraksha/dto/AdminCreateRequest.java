package com.example.vishwaraksha.dto;

import lombok.Data;

@Data
public class AdminCreateRequest {
    private String name;
    private String email;
    private String password;
}
