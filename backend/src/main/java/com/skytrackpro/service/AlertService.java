package com.skytrackpro.service;

import com.skytrackpro.dto.AlertRequest;
import com.skytrackpro.entity.*;
import com.skytrackpro.exception.BadRequestException;
import com.skytrackpro.exception.ResourceNotFoundException;
import com.skytrackpro.repository.AlertRepository;
import com.skytrackpro.repository.NotificationRepository;
import com.skytrackpro.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AlertService {

    private final AlertRepository alertRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    @Transactional
    public Alert createAlert(String email, AlertRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Alert alert = Alert.builder()
                .user(user)
                .icao24(request.getIcao24())
                .flightCallsign(request.getFlightCallsign())
                .alertType(request.getAlertType())
                .isActive(true)
                .isTriggered(false)
                .build();

        return alertRepository.save(alert);
    }

    public List<Alert> getAlerts(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return alertRepository.findByUserId(user.getId());
    }

    @Transactional
    public void deleteAlert(String email, Long id) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Alert alert = alertRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Alert not found"));

        if (!alert.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not authorized");
        }

        alertRepository.delete(alert);
    }

    public List<Notification> getNotifications(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    @Transactional
    public void markNotificationsRead(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        List<Notification> unread = notificationRepository.findByUserIdAndIsReadFalse(user.getId());
        unread.forEach(n -> n.setIsRead(true));
        notificationRepository.saveAll(unread);
    }
}
