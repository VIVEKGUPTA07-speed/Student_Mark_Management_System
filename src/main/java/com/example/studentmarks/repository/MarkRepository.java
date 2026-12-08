package com.example.studentmarks.repository;

import com.example.studentmarks.entity.StudentMark;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MarkRepository extends JpaRepository<StudentMark, Integer> {

    List<StudentMark> findByMarksGreaterThanEqual(Integer minMarks);

    List<StudentMark> findBySubjectIgnoreCase(String subject);

    // Top N scorers: the Pageable (PageRequest.of(0, limit)) decides how many rows come back.
    // Note: "findTopNBy" is not a real Spring Data keyword, so this method uses findAllBy.
    List<StudentMark> findAllByOrderByMarksDesc(Pageable pageable);
}
