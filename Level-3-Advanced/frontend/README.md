
# Level 3 - Advanced Student Management System

A full-stack Student Management System developed as part of the Codveda Full Stack Development Internship.

## Features

- Add new student records
- View all student records
- Update student details
- Delete student records
- Search students by name, email, or course
- Dashboard displaying total students
- Pagination for student records
- Backend input validation
- Duplicate email validation
- Export student records to CSV
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- MySQL
- MySQL2
- CORS
- dotenv

## Project Structure

Level-3-Advanced/
- backend/
  - server.js
  - db.js
  - .env
- frontend/
  - src/
  - public/
  - package.json
- README.md

## Database Setup

1. Start MySQL using XAMPP.
2. Open phpMyAdmin.
3. Create a database named `student_management_level3`.
4. Create a table named `students` using the following SQL:

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Backend Setup

Open the backend folder in the terminal:

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5001
```

Start the backend:

```bash
node server.js
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm install axios
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173/

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Internship

Developed as part of the Codveda Full Stack Development Internship.
