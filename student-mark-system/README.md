# Student Mark Management System

Spring Boot 3 (Java 17) + MySQL + Bootstrap 5 / Vanilla JS.

## Run
1. Install JDK 17, Maven and MySQL.
2. (Optional) run `database/schema.sql` in MySQL. The app also creates the table by itself.
3. Set your MySQL password in `src/main/resources/application.properties`
   or set the environment variables DB_USERNAME / DB_PASSWORD.
4. `mvn spring-boot:run`
5. Open http://localhost:8080

## API
| Operation | Method | Path |
|-----------|--------|------|
| Add | POST | /api/v1/marks |
| List | GET | /api/v1/marks |
| Get by id | GET | /api/v1/marks/{studentId} |
| Update | PUT | /api/v1/marks/{studentId} |
| Delete | DELETE | /api/v1/marks/{studentId} |
| Threshold report | GET | /api/v1/marks/reports/threshold?minMarks=50 |
| Subject report | GET | /api/v1/marks/reports/subject?subject=Maths |
| Top scorers | GET | /api/v1/marks/reports/top?limit=3 |
