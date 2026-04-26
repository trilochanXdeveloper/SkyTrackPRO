package com.skytrackpro.repository;

import com.skytrackpro.entity.AircraftInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AircraftInfoRepository extends JpaRepository<AircraftInfo, Long> {
    Optional<AircraftInfo> findByIcao24(String icao24);
}
