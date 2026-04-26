package com.skytrackpro.repository;

import com.skytrackpro.entity.Airport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface AirportRepository extends JpaRepository<Airport, Long> {
    Optional<Airport> findByIataCode(String iataCode);
    Optional<Airport> findByIcaoCode(String icaoCode);
    List<Airport> findByCountryIgnoreCase(String country);

    @Query("SELECT a FROM Airport a WHERE LOWER(a.name) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(a.city) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(a.iataCode) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(a.icaoCode) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<Airport> searchAirports(String query);
}
