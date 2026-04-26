package com.skytrackpro.service;

import com.skytrackpro.dto.FlightDTO;
import com.skytrackpro.entity.*;
import com.skytrackpro.exception.BadRequestException;
import com.skytrackpro.exception.ResourceNotFoundException;
import com.skytrackpro.repository.FavoriteRepository;
import com.skytrackpro.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final FlightService flightService;

    @Transactional
    public Favorite addFavorite(String email, String icao24) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (favoriteRepository.existsByUserIdAndIcao24(user.getId(), icao24)) {
            throw new BadRequestException("Flight already in favorites");
        }

        FlightDTO flight = flightService.getFlightByIcao24(icao24).orElse(null);

        Favorite favorite = Favorite.builder()
                .user(user)
                .icao24(icao24)
                .flightCallsign(flight != null ? flight.getCallsign() : null)
                .airlineName(flight != null ? flight.getAirlineName() : null)
                .build();

        return favoriteRepository.save(favorite);
    }

    public List<Map<String, Object>> getFavorites(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return favoriteRepository.findByUserId(user.getId()).stream()
                .map(fav -> {
                    Map<String, Object> result = new java.util.HashMap<>();
                    result.put("id", fav.getId());
                    result.put("icao24", fav.getIcao24());
                    result.put("flightCallsign", fav.getFlightCallsign());
                    result.put("airlineName", fav.getAirlineName());
                    result.put("createdAt", fav.getCreatedAt());

                    // Enrich with live status
                    flightService.getFlightByIcao24(fav.getIcao24()).ifPresent(flight -> {
                        result.put("liveData", flight);
                        result.put("isLive", true);
                    });
                    result.putIfAbsent("isLive", false);

                    return result;
                })
                .collect(Collectors.toList());
    }

    @Transactional
    public void removeFavorite(String email, Long id) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Favorite favorite = favoriteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Favorite not found"));

        if (!favorite.getUser().getId().equals(user.getId())) {
            throw new BadRequestException("Not authorized to remove this favorite");
        }

        favoriteRepository.delete(favorite);
    }
}
