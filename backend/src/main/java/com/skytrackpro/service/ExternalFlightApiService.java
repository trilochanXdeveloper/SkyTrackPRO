package com.skytrackpro.service;

import com.skytrackpro.dto.FlightDTO;
import com.skytrackpro.repository.AircraftInfoRepository;
import com.skytrackpro.repository.AirlineRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Collectors;

@Service
@Slf4j
@RequiredArgsConstructor
public class ExternalFlightApiService {

    private final AircraftInfoRepository aircraftInfoRepository;
    private final AirlineRepository airlineRepository;

    @Value("${app.opensky.base-url}")
    private String openSkyBaseUrl;

    @Value("${app.opensky.enabled}")
    private boolean openSkyEnabled;

    @Value("${app.flight.mock-enabled}")
    private boolean mockEnabled;

    private final RestTemplate restTemplate = new RestTemplate();

    @SuppressWarnings("unchecked")
    public List<FlightDTO> fetchLiveFlights() {
        if (openSkyEnabled) {
            try {
                String url = openSkyBaseUrl + "/states/all";
                Map<String, Object> response = restTemplate.getForObject(url, Map.class);
                if (response != null && response.containsKey("states")) {
                    List<List<Object>> states = (List<List<Object>>) response.get("states");
                    if (states != null) {
                        return states.stream()
                                .map(this::mapStateVector)
                                .filter(f -> f.getLatitude() != null && f.getLongitude() != null)
                                .collect(Collectors.toList());
                    }
                }
            } catch (Exception e) {
                log.warn("OpenSky API call failed: {}. Falling back to mock data.", e.getMessage());
            }
        }

        if (mockEnabled) {
            return generateMockFlights();
        }

        return Collections.emptyList();
    }

    private FlightDTO mapStateVector(List<Object> state) {
        FlightDTO flight = FlightDTO.builder()
                .icao24(getStringValue(state, 0))
                .callsign(getStringValue(state, 1) != null ? getStringValue(state, 1).trim() : null)
                .originCountry(getStringValue(state, 2))
                .timePosition(getLongValue(state, 3))
                .lastContact(getLongValue(state, 4))
                .longitude(getDoubleValue(state, 5))
                .latitude(getDoubleValue(state, 6))
                .baroAltitude(getDoubleValue(state, 7))
                .onGround(getBooleanValue(state, 8))
                .velocity(getDoubleValue(state, 9))
                .trueTrack(getDoubleValue(state, 10))
                .verticalRate(getDoubleValue(state, 11))
                .geoAltitude(getDoubleValue(state, 13))
                .squawk(getStringValue(state, 14))
                .positionSource(getIntValue(state, 16))
                .build();

        flight.computeDerivedFields();
        enrichFlightData(flight);
        return flight;
    }

    private void enrichFlightData(FlightDTO flight) {
        if (flight.getIcao24() != null) {
            aircraftInfoRepository.findByIcao24(flight.getIcao24()).ifPresent(info -> {
                flight.setRegistration(info.getRegistration());
                flight.setAircraftModel(info.getModel());
                flight.setAircraftType(info.getAircraftType());
                flight.setManufacturer(info.getManufacturer());
            });
        }
        if (flight.getCallsign() != null && flight.getCallsign().length() >= 3) {
            String prefix = flight.getCallsign().substring(0, 3);
            airlineRepository.findByIcaoCode(prefix).ifPresent(airline -> {
                flight.setAirlineName(airline.getName());
                flight.setAirlineLogo(airline.getLogoUrl());
            });
        }
    }

    // ===== Mock Data Generation =====
    private static final ConcurrentHashMap<String, FlightDTO> persistentMockFlights = new ConcurrentHashMap<>();
    private static long lastMockGeneration = 0;

    public List<FlightDTO> generateMockFlights() {
        long now = System.currentTimeMillis();
        if (now - lastMockGeneration < 5000 && !persistentMockFlights.isEmpty()) {
            // Update positions slightly for smooth movement
            persistentMockFlights.values().forEach(this::updateMockPosition);
            return new ArrayList<>(persistentMockFlights.values());
        }

        lastMockGeneration = now;
        if (persistentMockFlights.isEmpty()) {
            generateInitialMockFlights();
        } else {
            persistentMockFlights.values().forEach(this::updateMockPosition);
        }
        return new ArrayList<>(persistentMockFlights.values());
    }

    private void generateInitialMockFlights() {
        String[][] mockData = {
            {"4b1814", "SWR182", "Switzerland", "8.5", "47.3", "11278", "245", "52", "Boeing 777-300ER", "Swiss International", "ZRH", "JFK", "HB-JNA"},
            {"3c6748", "DLH456", "Germany", "10.0", "50.1", "10668", "230", "105", "Airbus A340-600", "Lufthansa", "FRA", "DEL", "D-AIHA"},
            {"406a3b", "BAW117", "United Kingdom", "-0.4", "51.5", "9144", "220", "280", "Boeing 787-9", "British Airways", "LHR", "DXB", "G-ZBKA"},
            {"a1b2c3", "AAL100", "United States", "-73.9", "40.7", "10972", "250", "45", "Boeing 777-200", "American Airlines", "JFK", "LHR", "N751AN"},
            {"c05678", "ACA860", "Canada", "-79.3", "43.7", "11582", "240", "320", "Boeing 787-8", "Air Canada", "YYZ", "NRT", "C-GHPQ"},
            {"800a12", "CES232", "China", "121.4", "31.2", "10058", "235", "190", "Airbus A350-900", "China Eastern", "PVG", "LAX", "B-304N"},
            {"340567", "AFR012", "France", "2.5", "48.9", "11887", "255", "210", "Boeing 777-300ER", "Air France", "CDG", "SIN", "F-GZNA"},
            {"7c1abc", "QFA8", "Australia", "151.2", "-33.9", "12192", "260", "350", "Airbus A380-800", "Qantas", "SYD", "DFW", "VH-OQA"},
            {"800b45", "UAE516", "United Arab Emirates", "55.3", "25.3", "11278", "248", "135", "Airbus A380-800", "Emirates", "DXB", "BOM", "A6-EUA"},
            {"4ca870", "RYR2468", "Ireland", "-6.3", "53.4", "9753", "215", "92", "Boeing 737-800", "Ryanair", "DUB", "BCN", "EI-DWR"},
            {"471f86", "THY33", "Turkey", "28.9", "41.0", "10363", "228", "78", "Boeing 777-300ER", "Turkish Airlines", "IST", "SFO", "TC-JJR"},
            {"710056", "SIA22", "Singapore", "103.9", "1.4", "11582", "252", "355", "Airbus A350-900", "Singapore Airlines", "SIN", "LHR", "9V-SMF"},
            {"800c67", "ETH502", "Ethiopia", "38.7", "9.0", "10668", "232", "165", "Boeing 787-9", "Ethiopian Airlines", "ADD", "DXB", "ET-AUO"},
            {"896021", "JAL006", "Japan", "139.7", "35.7", "11887", "258", "45", "Boeing 777-300ER", "Japan Airlines", "HND", "JFK", "JA735J"},
            {"4d0245", "KLM642", "Netherlands", "4.7", "52.3", "10972", "240", "115", "Boeing 787-10", "KLM", "AMS", "JNB", "PH-BHA"},
            {"a45b12", "UAL870", "United States", "-87.6", "41.9", "9753", "222", "285", "Boeing 787-9", "United Airlines", "ORD", "LHR", "N29961"},
            {"aab234", "DAL42", "United States", "-84.4", "33.6", "10363", "230", "68", "Airbus A330-900", "Delta Air Lines", "ATL", "CDG", "N401DZ"},
            {"800d89", "QTR777", "Qatar", "51.5", "25.3", "12192", "265", "95", "Airbus A350-1000", "Qatar Airways", "DOH", "LAX", "A7-ANA"},
            {"c07856", "ACA015", "Canada", "-123.2", "49.2", "10058", "218", "330", "Boeing 777-200LR", "Air Canada", "YVR", "SYD", "C-FIUJ"},
            {"780abc", "CPA841", "Hong Kong", "113.9", "22.3", "11278", "245", "220", "Airbus A350-900", "Cathay Pacific", "HKG", "LHR", "B-LRA"},
            {"440567", "AUA511", "Austria", "16.3", "48.1", "8534", "198", "140", "Airbus A320neo", "Austrian Airlines", "VIE", "LHR", "OE-LZN"},
            {"4b1815", "SWR340", "Switzerland", "12.3", "45.6", "10668", "235", "175", "Airbus A220-300", "Swiss International", "ZRH", "ATH", "HB-JCR"},
            {"3c6749", "DLH790", "Germany", "35.5", "55.0", "11582", "248", "82", "Airbus A350-900", "Lufthansa", "FRA", "PVG", "D-AIXE"},
            {"406a3c", "BAW256", "United Kingdom", "-20.5", "42.3", "10972", "252", "260", "Airbus A380-800", "British Airways", "LHR", "MIA", "G-XLEA"},
            {"a1b2c4", "AAL934", "United States", "-105.5", "38.9", "10363", "225", "215", "Boeing 737 MAX 8", "American Airlines", "DFW", "SEA", "N301RH"},
            {"890123", "ANA008", "Japan", "145.5", "38.2", "11887", "260", "55", "Boeing 787-10", "All Nippon Airways", "NRT", "SFO", "JA900A"},
            {"800e12", "EK417", "United Arab Emirates", "75.0", "18.5", "11278", "242", "145", "Boeing 777-300ER", "Emirates", "DXB", "MEL", "A6-EGO"},
            {"4ca871", "EIN234", "Ireland", "-8.5", "50.8", "7620", "195", "110", "Airbus A320", "Aer Lingus", "DUB", "JFK", "EI-DVH"},
            {"710057", "SIA351", "Singapore", "85.2", "20.5", "10668", "238", "315", "Boeing 787-10", "Singapore Airlines", "SIN", "MUC", "9V-SCC"},
            {"a67890", "SWA2345", "United States", "-96.5", "32.8", "6096", "180", "195", "Boeing 737-800", "Southwest Airlines", "DAL", "LAS", "N8545V"},
            {"3c674a", "EWG345", "Germany", "7.8", "49.2", "7315", "188", "125", "Airbus A319", "Eurowings", "CGN", "PMI", "D-AGWI"},
            {"800f34", "SAA264", "South Africa", "28.0", "-26.1", "10972", "245", "5", "Airbus A340-300", "South African Airways", "JNB", "LHR", "ZS-SXE"},
            {"500345", "TAP425", "Portugal", "-9.1", "38.7", "9753", "215", "235", "Airbus A321neo", "TAP Portugal", "LIS", "GRU", "CS-TJN"},
            {"760abc", "KAL026", "South Korea", "126.9", "37.5", "11582", "255", "45", "Boeing 777-300ER", "Korean Air", "ICN", "LAX", "HL8275"},
            {"ab1234", "VIR4", "United Kingdom", "-45.5", "48.8", "10363", "232", "275", "Airbus A350-1000", "Virgin Atlantic", "LHR", "JFK", "G-VLUX"},
            {"340568", "AFR680", "France", "25.5", "40.2", "10058", "220", "155", "Airbus A350-900", "Air France", "CDG", "BKK", "F-HTYA"},
            {"800g56", "IBE6275", "Spain", "-3.5", "40.5", "10668", "228", "250", "Airbus A330-200", "Iberia", "MAD", "BOG", "EC-MIL"},
            {"6c0123", "CSN328", "China", "113.5", "23.1", "10972", "238", "18", "Boeing 787-9", "China Southern", "CAN", "AMS", "B-209C"},
            {"ab5678", "JBU524", "United States", "-71.0", "42.4", "7924", "198", "210", "Airbus A321neo", "JetBlue Airways", "BOS", "FLL", "N2002J"},
            {"4b1816", "EZY893", "Switzerland", "6.1", "46.2", "7010", "185", "165", "Airbus A320", "easyJet", "GVA", "LGW", "G-EZWM"},
        };

        for (String[] data : mockData) {
            FlightDTO flight = FlightDTO.builder()
                    .icao24(data[0])
                    .callsign(data[1])
                    .originCountry(data[2])
                    .longitude(Double.parseDouble(data[3]))
                    .latitude(Double.parseDouble(data[4]))
                    .baroAltitude(Double.parseDouble(data[5]))
                    .velocity(Double.parseDouble(data[6]))
                    .trueTrack(Double.parseDouble(data[7]))
                    .onGround(false)
                    .verticalRate(ThreadLocalRandom.current().nextDouble(-2, 2))
                    .lastContact(System.currentTimeMillis() / 1000)
                    .timePosition(System.currentTimeMillis() / 1000)
                    .aircraftModel(data[8])
                    .airlineName(data[9])
                    .originAirport(data[10])
                    .destinationAirport(data[11])
                    .registration(data[12])
                    .build();
            flight.computeDerivedFields();
            persistentMockFlights.put(flight.getIcao24(), flight);
        }
    }

    private void updateMockPosition(FlightDTO flight) {
        if (flight.getTrueTrack() != null && flight.getVelocity() != null) {
            double trackRad = Math.toRadians(flight.getTrueTrack());
            double speedDeg = (flight.getVelocity() * 5) / 111000.0; // ~5 sec movement
            double newLat = flight.getLatitude() + speedDeg * Math.cos(trackRad);
            double newLon = flight.getLongitude() + speedDeg * Math.sin(trackRad);

            // Wrap around coordinates
            if (newLat > 85) newLat = -85;
            if (newLat < -85) newLat = 85;
            if (newLon > 180) newLon = -180;
            if (newLon < -180) newLon = 180;

            flight.setLatitude(newLat);
            flight.setLongitude(newLon);

            // Slight heading variations
            flight.setTrueTrack(flight.getTrueTrack() + ThreadLocalRandom.current().nextDouble(-0.5, 0.5));
            flight.setLastContact(System.currentTimeMillis() / 1000);
            flight.computeDerivedFields();
        }
    }

    private String getStringValue(List<Object> state, int index) {
        return index < state.size() && state.get(index) != null ? state.get(index).toString() : null;
    }

    private Double getDoubleValue(List<Object> state, int index) {
        if (index < state.size() && state.get(index) != null) {
            return ((Number) state.get(index)).doubleValue();
        }
        return null;
    }

    private Long getLongValue(List<Object> state, int index) {
        if (index < state.size() && state.get(index) != null) {
            return ((Number) state.get(index)).longValue();
        }
        return null;
    }

    private Boolean getBooleanValue(List<Object> state, int index) {
        if (index < state.size() && state.get(index) != null) {
            return (Boolean) state.get(index);
        }
        return false;
    }

    private Integer getIntValue(List<Object> state, int index) {
        if (index < state.size() && state.get(index) != null) {
            return ((Number) state.get(index)).intValue();
        }
        return null;
    }
}
