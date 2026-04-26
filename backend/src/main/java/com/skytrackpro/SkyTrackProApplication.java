package com.skytrackpro;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SkyTrackProApplication {
    public static void main(String[] args) {
        SpringApplication.run(SkyTrackProApplication.class, args);
    }
}
