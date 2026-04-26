package com.skytrackpro.service;

import com.skytrackpro.entity.Airport;
import com.skytrackpro.exception.ResourceNotFoundException;
import com.skytrackpro.repository.AirportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AirportService {

    private final AirportRepository airportRepository;

    public List<Airport> getAllAirports() {
        return airportRepository.findAll();
    }

    public Airport getAirportByCode(String code) {
        return airportRepository.findByIataCode(code.toUpperCase())
                .or(() -> airportRepository.findByIcaoCode(code.toUpperCase()))
                .orElseThrow(() -> new ResourceNotFoundException("Airport not found: " + code));
    }

    public List<Airport> searchAirports(String query) {
        return airportRepository.searchAirports(query);
    }
}
