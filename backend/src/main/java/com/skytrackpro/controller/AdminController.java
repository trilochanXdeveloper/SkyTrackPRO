package com.skytrackpro.controller;

import com.skytrackpro.dto.DashboardStats;
import com.skytrackpro.dto.UserDTO;
import com.skytrackpro.entity.AdminLog;
import com.skytrackpro.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/users")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PutMapping("/users/{id}/toggle-block")
    public ResponseEntity<UserDTO> toggleUserBlock(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        return ResponseEntity.ok(adminService.toggleUserBlock(userDetails.getUsername(), id));
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStats> getStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/logs")
    public ResponseEntity<List<AdminLog>> getLogs() {
        return ResponseEntity.ok(adminService.getLogs());
    }
}
