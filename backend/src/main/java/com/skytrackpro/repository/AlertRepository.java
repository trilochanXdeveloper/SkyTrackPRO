package com.skytrackpro.repository;

import com.skytrackpro.entity.Alert;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByUserId(Long userId);
    List<Alert> findByIsActiveTrueAndIsTriggeredFalse();
    long countByUserId(Long userId);
}
