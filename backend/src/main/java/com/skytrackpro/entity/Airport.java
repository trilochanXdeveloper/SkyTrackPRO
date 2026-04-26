package com.skytrackpro.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "airports")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Airport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "iata_code", length = 3)
    private String iataCode;

    @Column(name = "icao_code", length = 4, unique = true)
    private String icaoCode;

    @Column(nullable = false)
    private String name;

    private String city;
    private String country;

    private Double latitude;
    private Double longitude;

    private Integer runways;

    @Column(name = "timezone")
    private String timezone;

    @Column(name = "elevation_ft")
    private Integer elevationFt;

    @Column(name = "airport_type")
    private String airportType;
}
