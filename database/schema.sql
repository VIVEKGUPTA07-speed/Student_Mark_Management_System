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

-- If the table already exists WITHOUT the USN column, run this once:
-- ALTER TABLE StudentMarks ADD COLUMN USN VARCHAR(15) NOT NULL DEFAULT '' AFTER StudentID;

-- sample data (optional)
INSERT INTO StudentMarks (USN, StudentName, Subject, Marks, ExamDate) VALUES
('4AL24CS217', 'Rahul',  'Kannada',   78, '2026-03-10'),
('4AL24CS218', 'Abc',    'Kannada',   78, '2026-03-10'),
('4AL24CS123', 'Akash',  'English',   78, '2026-03-12'),
('4AL24CS189', 'Abc',    'Chemistry', 97, '2026-03-12'),
('4AL24CS101', 'Divya',  'Maths',     81, '2026-03-15');
