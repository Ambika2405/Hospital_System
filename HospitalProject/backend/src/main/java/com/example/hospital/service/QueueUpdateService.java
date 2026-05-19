package com.example.hospital.service;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class QueueUpdateService {

    private final SimpMessagingTemplate messagingTemplate;

    public QueueUpdateService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void sendQueueUpdate(Long doctorId, Object queueData) {
        messagingTemplate.convertAndSend("/topic/queue/" + doctorId, queueData);
    }
}