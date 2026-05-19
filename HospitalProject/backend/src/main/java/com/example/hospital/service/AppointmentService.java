package com.example.hospital.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.hospital.entity.Appointment;
import com.example.hospital.repository.AppointmentRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository repo;
    private final QueueUpdateService queueUpdateService;
    private final EmailService emailService;

    public AppointmentService(AppointmentRepository repo,
                               QueueUpdateService queueUpdateService,
                               EmailService emailService) {
        this.repo = repo;
        this.queueUpdateService = queueUpdateService;
        this.emailService = emailService;
    }

    public Appointment bookAppointment(Appointment appointment) {
        Appointment saved = repo.save(appointment);
        emailService.sendEmail(appointment.getEmail(), "Appointment Confirmed",
            "Your appointment has been booked successfully.");
        queueUpdateService.sendQueueUpdate(appointment.getDoctor().getId(),
            getQueue(appointment.getDoctor().getId()));
        return saved;
    }

    public List<Appointment> getQueue(Long doctorId) {
        return repo.findByDoctorIdOrderByIdAsc(doctorId);
    }

    public Page<Appointment> getAll(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public void cancelAppointment(Long id) {
        repo.findById(id).ifPresent(a -> {
            repo.deleteById(id);
            queueUpdateService.sendQueueUpdate(a.getDoctor().getId(),
                getQueue(a.getDoctor().getId()));
        });
    }
}