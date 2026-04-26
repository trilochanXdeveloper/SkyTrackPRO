package com.skytrackpro.repository;

import com.skytrackpro.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {
    List<Favorite> findByUserId(Long userId);
    Optional<Favorite> findByUserIdAndIcao24(Long userId, String icao24);
    boolean existsByUserIdAndIcao24(Long userId, String icao24);
    long countByUserId(Long userId);
    void deleteByUserIdAndIcao24(Long userId, String icao24);
}
