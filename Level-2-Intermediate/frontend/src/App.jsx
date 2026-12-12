
import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./Login";
import Signup from "./Signup";
import "./App.css";

const API_URL = "http://localhost:5000/students";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [page, setPage] = useState("login");
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch students using JWT token
  const fetchStudents = async (authToken) => {
    try {
      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Unable to load students.");
    }
  };

  // Load students after login
  useEffect(() => {
    if (token) {
      fetchStudents(token);
    }
  }, [token]);

  // Handle successful login
  const handleLogin = (data) => {
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setPage("dashboard");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    setStudents([]);
    setName("");
    setCourse("");
    setEditId(null);
    setPage("login");
  };

  // Add or Update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !course.trim()) {
      alert("Please enter student name and course");
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      if (editId !== null) {
        await axios.put(
          `${API_URL}/${editId}`,
          {
            name: name.trim(),
            course: course.trim()
          },
          config
        );

        alert("Student updated successfully!");
      } else {
        await axios.post(
          API_URL,
          {
            name: name.trim(),
            course: course.trim()
          },
          config
        );

        alert("Student added successfully!");
      }

      setName("");
      setCourse("");
      setEditId(null);

      await fetchStudents(token);
    } catch (error) {
      console.error("Error saving student:", error);
      alert("Unable to save student.");
    }
  };

  // Edit student
  const editStudent = (student) => {
    setEditId(student.id);
    setName(student.name);
    setCourse(student.course);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setName("");
    setCourse("");
  };

  // Delete student
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      await fetchStudents(token);
      alert("Student deleted successfully!");
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Unable to delete student.");
    }
  };

  // Show Signup page
  if (!token && page === "signup") {
    return (
      <Signup onSwitchLogin={() => setPage("login")} />
    );
  }

  // Show Login page
  if (!token) {
    return (
      <Login
        onLogin={handleLogin}
        onSwitchSignup={() => setPage("signup")}
      />
    );
  }

  // Student Dashboard
  return (
    <div className="app">
      <header>
        <h1>Student Management System</h1>
        <p>Manage your student records easily</p>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main>
        <section className="form-section">
          <h2>
            {editId !== null ? "Edit Student" : "Add New Student"}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Enter course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />

            <button type="submit">
              {editId !== null ? "Update Student" : "Add Student"}
            </button>

            {editId !== null && (
              <button
                type="button"
                className="delete-btn"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="student-section">
          <h2>Student Records ({students.length})</h2>

          {students.length === 0 ? (
            <p>No students found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.course}</td>

                    <td>
                      <button onClick={() => editStudent(student)}>
                        Edit
                      </button>

                      {" "}

                      <button
                        className="delete-btn"
                        onClick={() => deleteStudent(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
