package com.skytrackpro.controller;

import com.skytrackpro.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
public class FavoriteController {

    private final FavoriteService favoriteService;

    @PostMapping("/{icao24}")
    public ResponseEntity<?> addFavorite(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String icao24) {
        return ResponseEntity.ok(favoriteService.addFavorite(userDetails.getUsername(), icao24));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getFavorites(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(favoriteService.getFavorites(userDetails.getUsername()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeFavorite(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        favoriteService.removeFavorite(userDetails.getUsername(), id);
        return ResponseEntity.noContent().build();
    }
}
