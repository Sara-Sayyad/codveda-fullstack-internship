
# Level 3 - Advanced Student Management System

A full-stack Student Management System developed as part of the Codveda Full Stack Development Internship.

## Features
- Add, view, update and delete students
- Search students by name, email and course
- Dashboard with total student count
- Pagination
- Backend input validation
- Duplicate email validation
- Export student records to CSV
- Responsive user interface

## Technologies Used

**Frontend:** React.js, Vite, Axios, CSS3

**Backend:** Node.js, Express.js, MySQL, MySQL2

## Database
Database name: `student_management_level3`

Table name: `students`

## Backend Setup

```bash
cd backend
npm install
node server.js
```

## Frontend Setup

```bash
cd frontend
npm install
npm install axios
npm run dev
```

## Application URL

http://localhost:5173/

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | View students |
| POST | /api/students | Add student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Internship
Codveda Full Stack Development Internship.
