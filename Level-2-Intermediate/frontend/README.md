# Student Management System – Level 2

A full-stack Student Management System built using React.js, Node.js, Express.js, and MySQL. This project includes user authentication, protected APIs, and student CRUD operations.

## Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MySQL
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- CORS

## Features

- User Registration (Signup)
- User Login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected student APIs
- Add new students
- View student records
- Edit student details
- Delete student records
- MySQL database integration
- Logout functionality

## Project Structure

```text
Level-2-Intermediate/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── index.css
│   └── package.json
│
└── backend/
    ├── middleware/
    │   └── authMiddleware.js
    ├── auth.js
    ├── db.js
    ├── server.js
    ├── .env
    └── package.json
```

## Database Setup

1. Start Apache and MySQL using XAMPP.
2. Open phpMyAdmin.
3. Create a database named `student_management_level2`.
4. Create the `students` and `users` tables.

## Installation and Setup

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually:

`http://localhost:5173`

## Authentication APIs

- POST `/api/auth/signup`
- POST `/api/auth/login`

## Student APIs

- GET `/students`
- GET `/students/:id`
- POST `/students`
- PUT `/students/:id`
- DELETE `/students/:id`

All student APIs require a valid JWT token.

## Author

Sara Sayyad

Full Stack Development Internship – Codveda Technologies