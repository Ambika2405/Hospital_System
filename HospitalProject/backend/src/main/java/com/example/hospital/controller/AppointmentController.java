package com.example.hospital.controller;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

import com.example.hospital.entity.Appointment;
import com.example.hospital.entity.Doctor;
import com.example.hospital.service.AppointmentService;

@RestController
@RequestMapping("/appointments")
@CrossOrigin("*")
public class AppointmentController {

    private final AppointmentService service;

    public AppointmentController(AppointmentService service) {
        this.service = service;
    }

    @PostMapping("/book")
    public Appointment book(@RequestBody Appointment appointment,
                            @RequestParam Long doctorId) {
        Doctor doctor = new Doctor();
        doctor.setId(doctorId);
        appointment.setDoctor(doctor);
        return service.bookAppointment(appointment);
    }

    @GetMapping("/queue/{doctorId}")
    public List<Appointment> getQueue(@PathVariable Long doctorId) {
        return service.getQueue(doctorId);
    }

    // Paginated appointment history
    @GetMapping
    public Page<Appointment> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return service.getAll(PageRequest.of(page, size));
    }

    @DeleteMapping("/{id}")
    public void cancel(@PathVariable Long id) {
        service.cancelAppointment(id);
    }
}