# Student Mark Management System

🔗 **Live Demo:** studentmarkmanagementsystem-production-1d777f8e.up.railway.app

A full-stack web application for managing student examination records, built with Java, Spring Boot, REST APIs, MySQL, HTML, CSS, Bootstrap, and JavaScript. Users can create, view, edit, remove, and search marks through a clean interface, and generate reports for minimum marks, subjects, and top performers.

## Key Features

- Create new student mark entries
- Enter the Student ID and Student Name manually
- Auto-generated Mark ID in the database
- Browse all student records in one view
- Filter records by minimum marks
- Filter records by subject
- Generate top scorer reports
- Edit existing student details and marks
- Delete student records
- Choose subjects from a predefined dropdown
- Validation for student names and all input fields
- Marks restricted to the range 0–100
- Duplicate protection for the same Student ID, Subject, and Exam Date
- Centralized error handling with a global exception handler
- Search filters reset automatically when all records are shown
- Responsive layout that works across screen sizes

## Project Structure

```
student-mark-system/
│
├── database/
│   └── schema.sql
│
├── src/
│   └── main/
│       ├── java/com/example/studentmarks/
│       │   ├── controller/
│       │   │   └── MarkController.java
│       │   ├── dto/
│       │   │   └── StudentMarkDTO.java
│       │   ├── entity/
│       │   │   └── StudentMark.java
│       │   ├── exception/
│       │   │   ├── GlobalExceptionHandler.java
│       │   │   └── ResourceNotFoundException.java
│       │   ├── repository/
│       │   │   └── MarkRepository.java
│       │   ├── service/
│       │   │   ├── MarkService.java
│       │   │   └── MarkServiceImpl.java
│       │   └── StudentMarkApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/style.css
│           │   ├── js/app.js
│           │   └── index.html
│           └── application.properties
│
├── screenshots/
├── pom.xml
└── README.md
```

### What Each Part Does

| Folder / File | Purpose |
|---|---|
| `controller/` | Receives and responds to REST API requests |
| `dto/` | Holds data transfer objects and validation rules |
| `entity/` | Maps the student mark table to a Java class |
| `exception/` | Custom exceptions and the global error handler |
| `repository/` | Performs database operations via Spring Data JPA |
| `service/` | Implements the business logic |
| `static/css/` | Stylesheets for the frontend |
| `static/js/` | Frontend logic and API calls |
| `static/index.html` | The main user interface page |
| `application.properties` | Application and database settings |
| `database/schema.sql` | SQL script that creates the database schema |
| `screenshots/` | Images of the UI and API tests |
| `pom.xml` | Maven dependencies and build configuration |

## Tech Stack

**Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript, Fetch API

**Backend:** Java, Spring Boot 3.5.7, Spring Data JPA, Hibernate, REST API

**Database:** MySQL

**Tools:** Eclipse IDE, MySQL Workbench, Postman, Git & GitHub

## Architecture Overview

- **Controller Layer:** exposes REST endpoints and handles HTTP requests
- **Service Layer:** applies business rules, validation, and mark management logic
- **Repository Layer:** talks to MySQL through Spring Data JPA
- **Entity Layer:** represents the student marks table
- **DTO Layer:** carries and validates data between frontend and backend
- **Exception Layer:** returns clear, consistent error responses (for example, when a record is not found)
- **Frontend Layer:** the user interface built with HTML, CSS, Bootstrap, and JavaScript

## REST API Endpoints

**Base URL:** `http://localhost:8080/api/v1/marks`

| Action | Method | Endpoint |
|---|---|---|
| Add a student record | POST | `/` |
| Get all student records | GET | `/` |
| Get a record by ID | GET | `/{id}` |
| Update a record | PUT | `/{id}` |
| Delete a record | DELETE | `/{id}` |
| Search by minimum marks | GET | As configured in `MarkController` |
| Search by subject | GET | As configured in `MarkController` |
| Get top scorers | GET | As configured in `MarkController` |

## Database Setup

**Database name:** `student_marks_db`

1. Install MySQL Server.
2. Open MySQL Workbench.
3. Create the database:
   ```sql
   CREATE DATABASE student_marks_db;
   ```
4. Optionally run `database/schema.sql` to create the tables.
5. Update `application.properties` with your local MySQL credentials.

> **Note:** Never commit real database passwords or other sensitive credentials to GitHub.

## Running Locally

### Prerequisites

- Java JDK 17 or later
- Maven
- MySQL Server
- Eclipse IDE or Spring Tools Suite

### Steps

1. Clone the repository.
2. Open the project in Eclipse or Spring Tools Suite.
3. Create the database `student_marks_db` (see above).
4. Add your local MySQL connection details to `application.properties`.
5. Run `StudentMarkApplication.java`.
6. Visit [`http://localhost:8080/`](http://localhost:8080/) in your browser.

## Screenshots

<img width="1798" height="913" alt="Addingstudentsdetails" src="https://github.com/user-attachments/assets/9aa1d871-50c5-4293-a121-e491c6254ed9" />

<img width="1797" height="752" alt="FindingSubject" src="https://github.com/user-attachments/assets/ea0ddfa3-f366-4d99-b084-786ea04fe977" />

<img width="1872" height="892" alt="MinimumMarks" src="https://github.com/user-attachments/assets/32cb9ef0-ff11-4c1f-ba37-b9303fbcf116" />

<img width="1857" height="915" alt="TopscoreStudent" src="https://github.com/user-attachments/assets/55143e98-b4aa-4338-a6a6-b87f468d6b68" />

## Deployment

The application is hosted on **Railway** with a Spring Boot backend and a MySQL database.

🔗 studentmarkmanagementsystem-production-1d777f8e.up.railway.app

## Author

**Vivek Gupta**
GitHub: [github.com/VIVEKGUPTA07-speed](https://github.com/VIVEKGUPTA07-speed)

This project demonstrates full-stack web development, REST API design, database integration, CRUD operations, data validation, and report generation using Spring Boot and MySQL.
