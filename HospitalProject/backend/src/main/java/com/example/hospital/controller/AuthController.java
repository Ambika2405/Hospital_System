package com.example.hospital.controller;

import java.util.Optional;

import com.example.hospital.dto.AuthRequest;
import com.example.hospital.entity.User;
import com.example.hospital.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        user.setPassword(
                passwordEncoder.encode(user.getPassword()));

        userRepository.save(user);

        return ResponseEntity.ok("User Registered Successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {

        Optional<User> optionalUser = userRepository.findByUsername(request.getUsername());

        if (optionalUser.isEmpty()) {

            return ResponseEntity
                    .badRequest()
                    .body("User Not Found");
        }

        User user = optionalUser.get();

        boolean passwordMatch = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword());

        if (!passwordMatch) {

            return ResponseEntity
                    .badRequest()
                    .body("Invalid Password");
        }

        return ResponseEntity.ok(
                "{\"token\":\"dummy-jwt-token\"}");
    }
}