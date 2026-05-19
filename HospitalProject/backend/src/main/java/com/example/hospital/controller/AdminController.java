package com.example.hospital.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.hospital.entity.Doctor;
import com.example.hospital.repository.DoctorRepository;

@RestController
@RequestMapping("/admin")
@CrossOrigin("*")
public class AdminController {

    private final DoctorRepository repo;

    public AdminController(DoctorRepository repo) {
        this.repo = repo;
    }

    // ✅ ADD DOCTOR
    @PostMapping("/doctor")
    public Doctor addDoctor(@RequestBody Doctor doctor) {
        return repo.save(doctor);
    }

    // ✅ GET DOCTORS
    @GetMapping("/doctors")
    public List<Doctor> getDoctors() {
        return repo.findAll();
    }

    // ✅ UPDATE AVAILABILITY (FIXED)
    @PutMapping("/doctor/{id}/availability")
    public Doctor updateAvailability(
            @PathVariable Long id,
            @RequestParam String time
    ) {
        Doctor doctor = repo.findById(id).orElseThrow();

        doctor.setAvailableTime(time);

        return repo.save(doctor);
    }
}