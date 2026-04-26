package com.skytrackpro.controller;

import com.skytrackpro.dto.AlertRequest;
import com.skytrackpro.entity.Alert;
import com.skytrackpro.entity.Notification;
import com.skytrackpro.service.AlertService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
public class AlertController {

    private final AlertService alertService;

    @PostMapping
    public ResponseEntity<Alert> createAlert(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody AlertRequest request) {
        return ResponseEntity.ok(alertService.createAlert(userDetails.getUsername(), request));
    }

    @GetMapping
    public ResponseEntity<List<Alert>> getAlerts(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alertService.getAlerts(userDetails.getUsername()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAlert(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        alertService.deleteAlert(userDetails.getUsername(), id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/notifications")
    public ResponseEntity<List<Notification>> getNotifications(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(alertService.getNotifications(userDetails.getUsername()));
    }

    @PutMapping("/notifications/read")
    public ResponseEntity<Void> markRead(
            @AuthenticationPrincipal UserDetails userDetails) {
        alertService.markNotificationsRead(userDetails.getUsername());
        return ResponseEntity.noContent().build();
    }
}
