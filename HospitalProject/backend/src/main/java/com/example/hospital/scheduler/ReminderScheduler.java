package com.example.hospital.scheduler;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class ReminderScheduler {

    @Scheduled(fixedRate = 60000)
    public void remind() {
        System.out.println("🔔 Checking upcoming appointments...");
    }
}