package com.skytrackpro.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class DashboardStats {
    private long totalLiveFlights;
    private long totalUsers;
    private long totalFavorites;
    private long totalAlerts;
    private long totalAirports;
    private long totalAirlines;
    private double averageAltitude;
    private double averageSpeed;
    private Map<String, Long> flightsByCountry;
    private Map<String, Long> topAirlines;
}
