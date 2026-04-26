package com.skytrackpro.service;

import com.skytrackpro.dto.FlightDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
@Slf4j
@RequiredArgsConstructor
public class FlightService {

    private final ExternalFlightApiService externalFlightApiService;
    private final ConcurrentHashMap<String, FlightDTO> flightCache = new ConcurrentHashMap<>();

    public void updateCache(List<FlightDTO> flights) {
        flightCache.clear();
        flights.forEach(f -> flightCache.put(f.getIcao24(), f));
    }

    public List<FlightDTO> getLiveFlights() {
        if (flightCache.isEmpty()) {
            List<FlightDTO> flights = externalFlightApiService.fetchLiveFlights();
            updateCache(flights);
        }
        return new ArrayList<>(flightCache.values());
    }

    public Optional<FlightDTO> getFlightByIcao24(String icao24) {
        return Optional.ofNullable(flightCache.get(icao24));
    }

    public List<FlightDTO> searchFlights(String query) {
        String q = query.toLowerCase();
        return flightCache.values().stream()
                .filter(f -> matchesFlight(f, q))
                .collect(Collectors.toList());
    }

    public List<FlightDTO> getFlightsInRegion(double lamin, double lomin, double lamax, double lomax) {
        return flightCache.values().stream()
                .filter(f -> f.getLatitude() != null && f.getLongitude() != null)
                .filter(f -> f.getLatitude() >= lamin && f.getLatitude() <= lamax
                        && f.getLongitude() >= lomin && f.getLongitude() <= lomax)
                .collect(Collectors.toList());
    }

    public Map<String, Long> getFlightsByCountry() {
        return flightCache.values().stream()
                .filter(f -> f.getOriginCountry() != null)
                .collect(Collectors.groupingBy(FlightDTO::getOriginCountry, Collectors.counting()));
    }

    public Map<String, Long> getTopAirlines() {
        return flightCache.values().stream()
                .filter(f -> f.getAirlineName() != null)
                .collect(Collectors.groupingBy(FlightDTO::getAirlineName, Collectors.counting()))
                .entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(10)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (a, b) -> a, LinkedHashMap::new));
    }

    public double getAverageAltitude() {
        return flightCache.values().stream()
                .filter(f -> f.getAltitudeFt() != null && f.getAltitudeFt() > 0)
                .mapToDouble(FlightDTO::getAltitudeFt)
                .average()
                .orElse(0);
    }

    public double getAverageSpeed() {
        return flightCache.values().stream()
                .filter(f -> f.getSpeedKmh() != null && f.getSpeedKmh() > 0)
                .mapToDouble(FlightDTO::getSpeedKmh)
                .average()
                .orElse(0);
    }

    public int getCacheSize() {
        return flightCache.size();
    }

    private boolean matchesFlight(FlightDTO f, String query) {
        return (f.getCallsign() != null && f.getCallsign().toLowerCase().contains(query))
                || (f.getIcao24() != null && f.getIcao24().toLowerCase().contains(query))
                || (f.getOriginCountry() != null && f.getOriginCountry().toLowerCase().contains(query))
                || (f.getAirlineName() != null && f.getAirlineName().toLowerCase().contains(query))
                || (f.getRegistration() != null && f.getRegistration().toLowerCase().contains(query))
                || (f.getOriginAirport() != null && f.getOriginAirport().toLowerCase().contains(query))
                || (f.getDestinationAirport() != null && f.getDestinationAirport().toLowerCase().contains(query));
    }
}
