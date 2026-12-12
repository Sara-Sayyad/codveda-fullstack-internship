
const express = require("express");
const cors = require("cors");
const db = require("./db");
const authRoutes = require("./auth");
const authMiddleware = require("./middleware/authMiddleware");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

// Protect student routes
app.use("/students", authMiddleware);

// Home route
app.get("/", (req, res) => {
    res.send("Level 2 Student Management Backend is running!");
});

// GET: Fetch all students
app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);
    });
});

// GET: Fetch single student by ID
app.get("/students/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM students WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(results[0]);
    });
});

// POST: Add new student
app.post("/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !name.trim() || !course || !course.trim()) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const sql = "INSERT INTO students (name, course) VALUES (?, ?)";

    db.query(
        sql,
        [name.trim(), course.trim()],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Student added successfully",
                id: result.insertId,
                name: name.trim(),
                course: course.trim()
            });
        }
    );
});

// PUT: Update student
app.put("/students/:id", (req, res) => {
    const { id } = req.params;
    const { name, course } = req.body;

    if (!name || !name.trim() || !course || !course.trim()) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const sql = "UPDATE students SET name = ?, course = ? WHERE id = ?";

    db.query(
        sql,
        [name.trim(), course.trim(), id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            res.json({
                message: "Student updated successfully"
            });
        }
    );
});

// DELETE: Delete student
app.delete("/students/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
