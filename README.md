# Codveda Full Stack Development Internship

This repository contains my projects and tasks completed during the Codveda Full Stack Development Internship.

## Level 1 – Basic: Student Management System

A full-stack Student Management System built using Node.js, Express.js, MySQL, HTML, CSS, and JavaScript.

### Features
- View all students
- View a student by ID
- Add new students
- Update student details
- Delete students
- Store student records permanently in MySQL
- Frontend connected to backend using Fetch API

### Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MySQL
- mysql2
- Thunder Client
- Git and GitHub

### Database Setup
1. Install and start XAMPP.
2. Start MySQL.
3. Open phpMyAdmin.
4. Create a database named `student_management`.
5. Create a table named `students` with these columns:

| Column | Type |
|---|---|
| id | INT, PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(100) |
| course | VARCHAR(100) |

### How to Run the Project

1. Clone this repository.
2. Open the Level-1-Basic folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Configure your MySQL connection in `db.js`.
5. Start the server:

```bash
node server.js
```

6. Open in your browser:

`http://localhost:3000`

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Internship Progress
- Level 1 – Basic: Student Management System
- Level 2 – Intermediate: Coming Soon
- Level 3 – Advanced: Coming Soon

Created as part of my Codveda Full Stack Development Internship.