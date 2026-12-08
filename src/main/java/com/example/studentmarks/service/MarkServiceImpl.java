package com.example.studentmarks.service;

import com.example.studentmarks.dto.StudentMarkDTO;
import com.example.studentmarks.entity.StudentMark;
import com.example.studentmarks.exception.ResourceNotFoundException;
import com.example.studentmarks.repository.MarkRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MarkServiceImpl implements MarkService {

    private final MarkRepository repository;

    public MarkServiceImpl(MarkRepository repository) {
        this.repository = repository;
    }

    @Override
    public StudentMarkDTO addMark(StudentMarkDTO dto) {
        validate(dto);
        StudentMark entity = new StudentMark();
        copyToEntity(dto, entity);
        return toDTO(repository.save(entity));
    }

    @Override
    public List<StudentMarkDTO> getAllMarks() {
        return toDTOList(repository.findAll());
    }

    @Override
    public StudentMarkDTO getMarkById(Integer studentId) {
        return toDTO(findOrThrow(studentId));
    }

    @Override
    public StudentMarkDTO updateMark(Integer studentId, StudentMarkDTO dto) {
        validate(dto);
        StudentMark entity = findOrThrow(studentId);
        copyToEntity(dto, entity);
        return toDTO(repository.save(entity));
    }

    @Override
    public void deleteMark(Integer studentId) {
        StudentMark entity = findOrThrow(studentId);
        repository.delete(entity);
    }

    @Override
    public List<StudentMarkDTO> getByThreshold(Integer minMarks) {
        if (minMarks == null || minMarks < 0 || minMarks > 100) {
            throw new IllegalArgumentException("minMarks must be between 0 and 100");
        }
        return toDTOList(repository.findByMarksGreaterThanEqual(minMarks));
    }

    @Override
    public List<StudentMarkDTO> getBySubject(String subject) {
        if (subject == null || subject.trim().isEmpty()) {
            throw new IllegalArgumentException("Subject must not be blank");
        }
        return toDTOList(repository.findBySubjectIgnoreCase(subject.trim()));
    }

    @Override
    public List<StudentMarkDTO> getTopScorers(Integer limit) {
        if (limit == null || limit < 1) {
            throw new IllegalArgumentException("limit must be at least 1");
        }
        return toDTOList(repository.findAllByOrderByMarksDesc(PageRequest.of(0, limit)));
    }

    // ---------- helper methods ----------

    private void validate(StudentMarkDTO dto) {
        if (dto.getSubject() == null || dto.getSubject().trim().isEmpty()) {
            throw new IllegalArgumentException("Subject must not be blank");
        }
        if (dto.getMarks() == null || dto.getMarks() < 0 || dto.getMarks() > 100) {
            throw new IllegalArgumentException("Marks must be between 0 and 100");
        }
    }

    private StudentMark findOrThrow(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student record not found with id " + id));
    }

    private void copyToEntity(StudentMarkDTO dto, StudentMark entity) {
        entity.setUsn(dto.getUsn().trim().toUpperCase());
        entity.setStudentName(dto.getStudentName().trim());
        entity.setSubject(dto.getSubject().trim());
        entity.setMarks(dto.getMarks());
        entity.setExamDate(dto.getExamDate());
    }

    private StudentMarkDTO toDTO(StudentMark entity) {
        StudentMarkDTO dto = new StudentMarkDTO();
        dto.setStudentId(entity.getStudentId());
        dto.setUsn(entity.getUsn());
        dto.setStudentName(entity.getStudentName());
        dto.setSubject(entity.getSubject());
        dto.setMarks(entity.getMarks());
        dto.setExamDate(entity.getExamDate());
        return dto;
    }

    private List<StudentMarkDTO> toDTOList(List<StudentMark> list) {
        return list.stream().map(this::toDTO).collect(Collectors.toList());
    }
}
