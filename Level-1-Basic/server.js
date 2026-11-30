
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("frontend"));

// Temporary student data
let students = [
    { id: 1, name: "Sara", course: "BBA(CA)" },
    { id: 2, name: "Ayesha", course: "BCA" }
];

// 1. GET - Display all students
app.get("/students", (req, res) => {
    res.json(students);
});

// 2. GET - Display one student
app.get("/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
});

// 3. POST - Add a student
app.post("/students", (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({ message: "Name and course are required" });
    }

    const newStudent = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name,
        course
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// 4. PUT - Update a student
app.put("/students/:id", (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({ message: "Name and course are required" });
    }

    student.name = name;
    student.course = course;

    res.json(student);
});

// 5. DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
    const index = students.findIndex(s => s.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students.splice(index, 1);
    res.json({ message: "Student deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
