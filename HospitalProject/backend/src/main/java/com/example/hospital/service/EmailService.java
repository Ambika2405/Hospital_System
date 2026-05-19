package com.example.hospital.service;

import org.springframework.stereotype.Service;

@Service
public class EmailService {

    public void sendEmail(String to, String subject, String message) {
        // SIMULATION
        System.out.println("EMAIL SENT TO: " + to);
        System.out.println("SUBJECT: " + subject);
        System.out.println("MESSAGE: " + message);
    }
}