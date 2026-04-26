package com.skytrackpro.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class FlightDTO {
    private String icao24;
    private String callsign;
    private String originCountry;
    private Double longitude;
    private Double latitude;
    private Double baroAltitude;
    private Double geoAltitude;
    private Boolean onGround;
    private Double velocity;
    private Double trueTrack;
    private Double verticalRate;
    private String squawk;
    private Integer positionSource;
    private Integer category;
    private Long lastContact;
    private Long timePosition;

    // Enriched fields
    private String airlineName;
    private String airlineLogo;
    private String aircraftModel;
    private String aircraftType;
    private String manufacturer;
    private String registration;
    private String originAirport;
    private String destinationAirport;
    private String flightStatus;

    // Computed fields
    private Double speedKmh;
    private Double altitudeFt;
    private String heading;

    public void computeDerivedFields() {
        if (velocity != null) {
            this.speedKmh = Math.round(velocity * 3.6 * 100.0) / 100.0;
        }
        if (baroAltitude != null) {
            this.altitudeFt = Math.round(baroAltitude * 3.28084 * 100.0) / 100.0;
        }
        if (trueTrack != null) {
            this.heading = getCompassDirection(trueTrack);
        }
        if (onGround != null && onGround) {
            this.flightStatus = "On Ground";
        } else if (verticalRate != null && verticalRate > 1) {
            this.flightStatus = "Climbing";
        } else if (verticalRate != null && verticalRate < -1) {
            this.flightStatus = "Descending";
        } else {
            this.flightStatus = "In Flight";
        }
    }

    private String getCompassDirection(double degrees) {
        String[] directions = {"N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
                "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"};
        int index = (int) Math.round(degrees / 22.5) % 16;
        return directions[index];
    }
}
