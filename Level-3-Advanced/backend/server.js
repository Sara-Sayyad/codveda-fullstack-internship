
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Level 3 Advanced Backend is running!");
});

// Test route
app.get("/test", (req, res) => {
    res.send("Test route is working!");
});

// GET - Fetch all students
app.get("/api/students", (req, res) => {
    const sql = "SELECT * FROM students ORDER BY id DESC";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching students",
                error: err.message
            });
        }

        res.status(200).json(result);
    });
});

// POST - Add new student with validation
app.post("/api/students", (req, res) => {
    let { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "All fields are required!"
        });
    }

    name = name.trim();
    email = email.trim().toLowerCase();
    course = course.trim();

    if (name.length < 2) {
        return res.status(400).json({
            message: "Name must contain at least 2 characters!"
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).json({
            message: "Please enter a valid email address!"
        });
    }

    if (course.length < 2) {
        return res.status(400).json({
            message: "Course must contain at least 2 characters!"
        });
    }

    // Check duplicate email
    const checkSql = "SELECT id FROM students WHERE email = ?";

    db.query(checkSql, [email], (checkError, results) => {
        if (checkError) {
            return res.status(500).json({
                message: "Database error",
                error: checkError.message
            });
        }

        if (results.length > 0) {
            return res.status(409).json({
                message: "This email is already registered!"
            });
        }

        const sql = `
            INSERT INTO students (name, email, course)
            VALUES (?, ?, ?)
        `;

        db.query(sql, [name, email, course], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error adding student",
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Student added successfully!",
                studentId: result.insertId
            });
        });
    });
});

// PUT - Update student with validation
app.put("/api/students/:id", (req, res) => {
    const { id } = req.params;
    let { name, email, course } = req.body;

    if (!/^[1-9]\d*$/.test(id)) {
        return res.status(400).json({
            message: "Invalid student ID!"
        });
    }

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "All fields are required!"
        });
    }

    name = name.trim();
    email = email.trim().toLowerCase();
    course = course.trim();

    if (name.length < 2) {
        return res.status(400).json({
            message: "Name must contain at least 2 characters!"
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).json({
            message: "Please enter a valid email address!"
        });
    }

    if (course.length < 2) {
        return res.status(400).json({
            message: "Course must contain at least 2 characters!"
        });
    }

    // Check whether another student uses this email
    const checkSql = `
        SELECT id FROM students
        WHERE email = ? AND id != ?
    `;

    db.query(checkSql, [email, id], (checkError, results) => {
        if (checkError) {
            return res.status(500).json({
                message: "Database error",
                error: checkError.message
            });
        }

        if (results.length > 0) {
            return res.status(409).json({
                message: "This email is already registered!"
            });
        }

        const sql = `
            UPDATE students
            SET name = ?, email = ?, course = ?
            WHERE id = ?
        `;

        db.query(sql, [name, email, course, id], (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error updating student",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found!"
                });
            }

            res.status(200).json({
                message: "Student updated successfully!"
            });
        });
    });
});

// DELETE - Remove student
app.delete("/api/students/:id", (req, res) => {
    const { id } = req.params;

    if (!/^[1-9]\d*$/.test(id)) {
        return res.status(400).json({
            message: "Invalid student ID!"
        });
    }

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting student",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found!"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully!"
        });
    });
});

// Start server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
