package com.task.task_manager.DTO;

import java.time.LocalDate;

public record TaskSendDTO(
    long id,
    String title,
    String description,
    LocalDate dueDate,
    String time,
    String priority,
    String status
) {
}
