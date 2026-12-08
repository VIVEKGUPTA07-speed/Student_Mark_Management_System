package com.example.studentmarks.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class StudentMarkDTO {

    private Integer studentId;

    @NotBlank(message = "USN is required")
    @Size(max = 15, message = "USN must be at most 15 characters")
    @Pattern(regexp = "^[A-Za-z0-9]+$", message = "USN can contain only letters and digits")
    private String usn;

    @NotBlank(message = "Student name is required")
    @Size(max = 100, message = "Student name must be at most 100 characters")
    @Pattern(regexp = "^[A-Za-z]+$", message = "Student name can contain only letters")
    private String studentName;

    @NotBlank(message = "Subject is required")
    @Size(max = 50, message = "Subject must be at most 50 characters")
    private String subject;

    @NotNull(message = "Marks are required")
    @Min(value = 0, message = "Marks cannot be less than 0")
    @Max(value = 100, message = "Marks cannot be more than 100")
    private Integer marks;

    @NotNull(message = "Exam date is required")
    @PastOrPresent(message = "Exam date cannot be in the future")
    private LocalDate examDate;

    public StudentMarkDTO() {
    }

    public Integer getStudentId() { return studentId; }
    public void setStudentId(Integer studentId) { this.studentId = studentId; }

    public String getUsn() { return usn; }
    public void setUsn(String usn) { this.usn = usn; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public Integer getMarks() { return marks; }
    public void setMarks(Integer marks) { this.marks = marks; }

    public LocalDate getExamDate() { return examDate; }
    public void setExamDate(LocalDate examDate) { this.examDate = examDate; }
}
