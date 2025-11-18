package com.example.vishwaraksha.controller;

import com.example.vishwaraksha.dto.DashboardStatsDTO;
import com.example.vishwaraksha.service.AdminDashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {
    
    @Autowired
    private AdminDashboardService dashboardService;
    
    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats() {
        DashboardStatsDTO stats = dashboardService.getDashboardStatistics();
        return ResponseEntity.ok(stats);
    }
}
