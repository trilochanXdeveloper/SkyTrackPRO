package com.skytrackpro.service;

import com.skytrackpro.dto.DashboardStats;
import com.skytrackpro.dto.UserDTO;
import com.skytrackpro.entity.AdminLog;
import com.skytrackpro.entity.User;
import com.skytrackpro.exception.ResourceNotFoundException;
import com.skytrackpro.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final FavoriteRepository favoriteRepository;
    private final AlertRepository alertRepository;
    private final AirportRepository airportRepository;
    private final AirlineRepository airlineRepository;
    private final AdminLogRepository adminLogRepository;
    private final FlightService flightService;

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserDTO::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public UserDTO toggleUserBlock(String adminEmail, Long userId) {
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setIsActive(!user.getIsActive());
        userRepository.save(user);

        AdminLog log = AdminLog.builder()
                .admin(admin)
                .action(user.getIsActive() ? "UNBLOCK_USER" : "BLOCK_USER")
                .details("User: " + user.getEmail())
                .targetUserId(userId)
                .build();
        adminLogRepository.save(log);

        return UserDTO.from(user);
    }

    public DashboardStats getDashboardStats() {
        return DashboardStats.builder()
                .totalLiveFlights(flightService.getCacheSize())
                .totalUsers(userRepository.count())
                .totalFavorites(favoriteRepository.count())
                .totalAlerts(alertRepository.count())
                .totalAirports(airportRepository.count())
                .totalAirlines(airlineRepository.count())
                .averageAltitude(flightService.getAverageAltitude())
                .averageSpeed(flightService.getAverageSpeed())
                .flightsByCountry(flightService.getFlightsByCountry())
                .topAirlines(flightService.getTopAirlines())
                .build();
    }

    public List<AdminLog> getLogs() {
        return adminLogRepository.findTop50ByOrderByCreatedAtDesc();
    }
}
