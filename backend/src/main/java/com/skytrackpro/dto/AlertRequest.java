package com.skytrackpro.dto;

import com.skytrackpro.entity.AlertType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AlertRequest {
    @NotBlank(message = "ICAO24 is required")
    private String icao24;

    private String flightCallsign;

    @NotNull(message = "Alert type is required")
    private AlertType alertType;
}
