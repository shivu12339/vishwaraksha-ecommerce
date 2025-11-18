package com.example.vishwaraksha.config;

import com.twilio.Twilio;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;

@Configuration
public class TwilioConfig {

    @Value("${twilio.account-sid:}")
    private String accountSid;

    @Value("${twilio.auth-token:}")
    private String authToken;

    @Value("${twilio.phone-number:}")
    private String fromPhone;

    @PostConstruct
    public void initTwilio() {
        if (!accountSid.isBlank() && !authToken.isBlank()) {
            Twilio.init(accountSid, authToken);
            System.out.println("Twilio initialized successfully.");
        } else {
            System.out.println("Twilio credentials not set. OTP SMS will not be sent.");
        }
    }

    public String getFromPhone() {
        return fromPhone;
    }
}
