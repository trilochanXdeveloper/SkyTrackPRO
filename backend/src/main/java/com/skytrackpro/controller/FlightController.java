package com.skytrackpro.controller;

import com.skytrackpro.dto.FlightDTO;
import com.skytrackpro.exception.ResourceNotFoundException;
import com.skytrackpro.service.FlightService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
public class FlightController {

    private final FlightService flightService;

    @GetMapping("/live")
    public ResponseEntity<List<FlightDTO>> getLiveFlights() {
        return ResponseEntity.ok(flightService.getLiveFlights());
    }

    @GetMapping("/{icao24}")
    public ResponseEntity<FlightDTO> getFlight(@PathVariable String icao24) {
        return flightService.getFlightByIcao24(icao24)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found: " + icao24));
    }

    @GetMapping("/search")
    public ResponseEntity<List<FlightDTO>> searchFlights(@RequestParam String query) {
        return ResponseEntity.ok(flightService.searchFlights(query));
    }

    @GetMapping("/region")
    public ResponseEntity<List<FlightDTO>> getFlightsInRegion(
            @RequestParam double lamin, @RequestParam double lomin,
            @RequestParam double lamax, @RequestParam double lomax) {
        return ResponseEntity.ok(flightService.getFlightsInRegion(lamin, lomin, lamax, lomax));
    }
}
