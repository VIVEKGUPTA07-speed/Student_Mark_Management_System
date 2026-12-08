# 🎓 Student Mark Management System

A full-stack web application to **add, view, update, delete and analyse student marks**. The backend is a layered **Spring Boot 3 REST API** backed by **MySQL**, and the frontend is a lightweight single-page UI built with **Bootstrap 5** and **vanilla JavaScript**.

---

## 📑 Table of Contents
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [API Reference](#-api-reference)
- [Validation Rules](#-validation-rules)
- [Error Handling](#-error-handling)
- [Author](#-author)

---

## ✨ Features

- **Full CRUD** – add, list, view, edit and delete student mark records
- **Result badges** – each mark is labelled automatically:
  - 🟢 **Distinction** – 75 and above
  - 🔵 **Pass** – 40 to 74
  - 🔴 **Fail** – below 40
- **Reports**
  - Students scoring at or above a minimum mark (threshold report)
  - Marks filtered by subject (case-insensitive)
  - Top *N* scorers
- **Input validation** on both the DTO layer and the service layer
- **Centralised error handling** that returns clean, consistent JSON errors
- **Auto table creation** – Hibernate creates or updates the table on startup
- **Cloud-ready** – port and database settings can be supplied through environment variables (e.g. Railway)

---

## 📸 Screenshots

### Adding Student Details
![Adding Student Details](Addingstudentsdetails.png)

### Finding Marks by Subject
![Finding Subject](FindingSubject.png)

### Filtering by Minimum Marks
![Minimum Marks](MinimumMarks.png)

### Top Scoring Students
![Top Score Students](TopscoreStudent.png)

---

## 🛠️ Tech Stack

| Layer      | Technology |
|------------|------------|
| Language   | Java 17 |
| Framework  | Spring Boot 3.3.5 (Web, Data JPA, Validation) |
| Database   | MySQL 8 (via `mysql-connector-j`) |
| ORM        | Hibernate / Spring Data JPA |
| Frontend   | HTML5, Bootstrap 5.3.3, Vanilla JavaScript (Fetch API) |
| Build Tool | Maven |

---

## 📁 Project Structure

```
student-mark-system/
├── database/
│   └── schema.sql                      # Database, table and sample data
├── src/main/java/com/example/studentmarks/
│   ├── StudentMarkApplication.java     # Application entry point
│   ├── controller/
│   │   └── MarkController.java         # REST endpoints
│   ├── service/
│   │   ├── MarkService.java            # Service interface
│   │   └── MarkServiceImpl.java        # Business logic
│   ├── repository/
│   │   └── MarkRepository.java         # Spring Data JPA queries
│   ├── entity/
│   │   └── StudentMark.java            # JPA entity
│   ├── dto/
│   │   └── StudentMarkDTO.java         # Request/response model with validation
│   └── exception/
│       ├── GlobalExceptionHandler.java # Central error handling
│       └── ResourceNotFoundException.java
├── src/main/resources/
│   ├── application.properties          # App and database configuration
│   └── static/
│       ├── index.html                  # Frontend page
│       ├── css/style.css
│       └── js/app.js                   # Frontend logic (API calls, rendering)
├── pom.xml
└── README.md
```

---

## 🗄️ Database Schema

**Database:** `studentdb`  **Table:** `StudentMarks`

| Column        | Type           | Constraints                 |
|---------------|----------------|-----------------------------|
| `StudentID`   | `INT`          | Primary key, auto-increment |
| `StudentName` | `VARCHAR(100)` | Not null                    |
| `Subject`     | `VARCHAR(50)`  | Not null                    |
| `Marks`       | `INT`          | Not null                    |
| `ExamDate`    | `DATE`         | Not null                    |

The script in `database/schema.sql` also inserts a few sample records.

---

## 🚀 Getting Started

### Prerequisites
- **JDK 17** or higher
- **Maven 3.6+**
- **MySQL 8** installed and running

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/VIVEKGUPTA07-speed/Student_Mark_Management_System.git
   cd Student_Mark_Management_System
   ```

2. **(Optional) Set up the database manually**
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   This step is optional because the app creates the database and table by itself on first run.

3. **Configure your MySQL credentials** (see [Configuration](#-configuration)).

4. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

5. **Open the app** in your browser at **http://localhost:8080**

---

## ⚙️ Configuration

Settings live in `src/main/resources/application.properties`. Each value can be overridden with an environment variable, and the value after the colon is the local default.

| Environment Variable | Default      | Purpose            |
|----------------------|--------------|--------------------|
| `PORT`               | `8080`       | Server port        |
| `MYSQLHOST`          | `localhost`  | MySQL host         |
| `MYSQLPORT`          | `3306`       | MySQL port         |
| `MYSQLDATABASE`      | `studentdb`  | Database name      |
| `MYSQLUSER`          | `root`       | Database username  |
| `MYSQLPASSWORD`      | `root`       | Database password  |

Example (Linux/macOS):
```bash
export MYSQLUSER=root
export MYSQLPASSWORD=your_password
mvn spring-boot:run
```

> 🔒 **Tip:** Change the default password before deploying anywhere public, and never commit real credentials to Git.

---

## 📡 API Reference

**Base URL:** `/api/v1/marks`

| Operation        | Method   | Endpoint                                   |
|------------------|----------|--------------------------------------------|
| Add a record     | `POST`   | `/api/v1/marks`                            |
| List all         | `GET`    | `/api/v1/marks`                            |
| Get by ID        | `GET`    | `/api/v1/marks/{studentId}`                |
| Update           | `PUT`    | `/api/v1/marks/{studentId}`                |
| Delete           | `DELETE` | `/api/v1/marks/{studentId}`                |
| Threshold report | `GET`    | `/api/v1/marks/reports/threshold?minMarks=50` |
| Subject report   | `GET`    | `/api/v1/marks/reports/subject?subject=Maths` |
| Top scorers      | `GET`    | `/api/v1/marks/reports/top?limit=3`        |

### Example: create a record

**Request**
```http
POST /api/v1/marks
Content-Type: application/json

{
  "studentName": "Asha Rao",
  "subject": "Maths",
  "marks": 92,
  "examDate": "2026-03-10"
}
```

**Response** – `201 Created`
```json
{
  "studentId": 1,
  "studentName": "Asha Rao",
  "subject": "Maths",
  "marks": 92,
  "examDate": "2026-03-10"
}
```

---

## ✅ Validation Rules

| Field         | Rule                                         |
|---------------|----------------------------------------------|
| `studentName` | Required, maximum 100 characters             |
| `subject`     | Required, maximum 50 characters              |
| `marks`       | Required, between **0** and **100**          |
| `examDate`    | Required, format `yyyy-MM-dd`, cannot be a future date |

Report parameters are checked too: `minMarks` must be 0–100 and `limit` must be at least 1.

---

## 🚨 Error Handling

All errors are returned as JSON with a consistent structure:

```json
{
  "status": 400,
  "message": "Validation failed",
  "errors": {
    "marks": "Marks cannot be more than 100"
  }
}
```

| Status | Cause |
|--------|-------|
| `400`  | Validation failure, malformed JSON, wrong date format, or a missing or invalid request parameter |
| `404`  | Student record not found |

---

## 👤 Author

**Vivek Gupta**
GitHub: [@VIVEKGUPTA07-speed](https://github.com/VIVEKGUPTA07-speed)

---

⭐ If you found this project useful, consider giving it a star!
