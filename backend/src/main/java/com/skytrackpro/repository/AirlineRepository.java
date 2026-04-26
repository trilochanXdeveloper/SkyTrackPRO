package com.skytrackpro.repository;

import com.skytrackpro.entity.Airline;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AirlineRepository extends JpaRepository<Airline, Long> {
    Optional<Airline> findByIcaoCode(String icaoCode);
    Optional<Airline> findByIataCode(String iataCode);
    Optional<Airline> findByCallsignPrefix(String callsignPrefix);
}
