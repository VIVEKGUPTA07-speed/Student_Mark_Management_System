CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS StudentMarks (
    StudentID   INT AUTO_INCREMENT PRIMARY KEY,
    USN         VARCHAR(15)  NOT NULL,
    StudentName VARCHAR(100) NOT NULL,
    Subject     VARCHAR(50)  NOT NULL,
    Marks       INT          NOT NULL,
    ExamDate    DATE         NOT NULL
);


INSERT INTO StudentMarks (StudentName, Subject, Marks, ExamDate) VALUES
('Asha Rao',   'Maths',   92, '2026-03-10'),
('Ravi Kumar', 'Maths',   58, '2026-03-10'),
('Meena S',    'Physics', 76, '2026-03-12'),
('Karthik B',  'Physics', 35, '2026-03-12'),
('Divya N',    'Chemistry', 81, '2026-03-15');