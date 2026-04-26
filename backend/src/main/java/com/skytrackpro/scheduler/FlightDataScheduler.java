package com.skytrackpro.scheduler;

import com.skytrackpro.dto.FlightDTO;
import com.skytrackpro.service.ExternalFlightApiService;
import com.skytrackpro.service.FlightService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@Slf4j
@RequiredArgsConstructor
public class FlightDataScheduler {

    private final ExternalFlightApiService externalFlightApiService;
    private final FlightService flightService;
    private final SimpMessagingTemplate messagingTemplate;

    @Scheduled(fixedRateString = "${app.flight.fetch-interval-ms}")
    public void fetchFlightData() {
        try {
            List<FlightDTO> flights = externalFlightApiService.fetchLiveFlights();
            flightService.updateCache(flights);

            // Broadcast to all WebSocket subscribers
            messagingTemplate.convertAndSend("/topic/flights", flights);

            log.debug("Updated {} flights and broadcast via WebSocket", flights.size());
        } catch (Exception e) {
            log.error("Error fetching flight data: {}", e.getMessage());
        }
    }
}
