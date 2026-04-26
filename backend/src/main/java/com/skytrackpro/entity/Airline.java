package com.skytrackpro.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "airlines")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Airline {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "iata_code", length = 2)
    private String iataCode;

    @Column(name = "icao_code", length = 3, unique = true)
    private String icaoCode;

    @Column(nullable = false)
    private String name;

    private String country;

    @Column(name = "logo_url")
    private String logoUrl;

    @Column(name = "callsign_prefix")
    private String callsignPrefix;

    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;
}
