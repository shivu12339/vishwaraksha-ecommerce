package com.example.vishwaraksha.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.List;

@Configuration
public class CorsConfig {

    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();

        config.setAllowCredentials(true);

        // Updated line (important for Spring Boot 3)
        config.setAllowedOriginPatterns(List.of("http://localhost:3000"));

        config.setAllowedHeaders(List.of("*"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();

        // Apply CORS for backend APIs
        source.registerCorsConfiguration("/api/**", config);

        // Allow frontend to load static images
        source.registerCorsConfiguration("/uploads/**", config);
        source.registerCorsConfiguration("/images/**", config);

        // Allow everything (optional but helpful during development)
        source.registerCorsConfiguration("/**", config);

        return new CorsFilter(source);
    }
}
