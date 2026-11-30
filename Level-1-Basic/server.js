
const express = require("express");
const db = require("./db");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("frontend"));

// 1. GET - Display all students
app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

// 2. GET - Display one student
app.get("/students/:id", (req, res) => {
    const sql = "SELECT * FROM students WHERE id = ?";

    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(results[0]);
    });
});

// 3. POST - Add a student
app.post("/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const sql = "INSERT INTO students (name, course) VALUES (?, ?)";

    db.query(sql, [name, course], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            id: result.insertId,
            name,
            course
        });
    });
});

// 4. PUT - Update a student
app.put("/students/:id", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    const sql = "UPDATE students SET name = ?, course = ? WHERE id = ?";

    db.query(sql, [name, course, req.params.id], (err) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // Check whether the student exists
        db.query(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id],
            (selectErr, results) => {
                if (selectErr) {
                    return res.status(500).json({
                        error: selectErr.message
                    });
                }

                if (results.length === 0) {
                    return res.status(404).json({
                        message: "Student not found"
                    });
                }

                res.json({
                    message: "Student updated successfully",
                    student: results[0]
                });
            }
        );
    });
});

// 5. DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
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
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
