package com.skytrackpro.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "aircraft_info")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AircraftInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String icao24;

    private String registration;
    private String model;

    @Column(name = "aircraft_type")
    private String aircraftType;

    private String manufacturer;

    @Column(name = "owner")
    private String owner;

    @Column(name = "airline_icao")
    private String airlineIcao;
}
