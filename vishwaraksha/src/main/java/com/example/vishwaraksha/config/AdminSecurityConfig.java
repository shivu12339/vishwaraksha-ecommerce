package com.example.vishwaraksha.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class AdminSecurityConfig implements WebMvcConfigurer {
    
    // Add admin authentication interceptor here if needed
    // For now, keeping it open for testing
    
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // registry.addInterceptor(new AdminAuthInterceptor())
        //         .addPathPatterns("/api/admin/**");
    }
}