
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5001/api/students";
const STUDENTS_PER_PAGE = 5;

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });

  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      setMessage("Unable to fetch students. Check backend server.");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, formData);
        setMessage("Student updated successfully!");
      } else {
        await axios.post(API_URL, formData);
        setMessage("Student added successfully!");
      }

      setFormData({ name: "", email: "", course: "" });
      setEditId(null);
      setCurrentPage(1);

      await fetchStudents();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong."
      );
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
    });

    setEditId(student.id);
    setMessage("");
  };

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      setMessage("Student deleted successfully!");
      await fetchStudents();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete student."
      );
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setFormData({ name: "", email: "", course: "" });
    setEditId(null);
    setMessage("");
  };

  // Export student records to CSV
  const exportToCSV = () => {
    if (students.length === 0) {
      setMessage("No student records available to export.");
      return;
    }

    const headers = ["ID", "Name", "Email", "Course"];

    const rows = students.map((student) => [
      student.id,
      student.name,
      student.email,
      student.course,
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "student_records.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    setMessage("Student records exported successfully!");
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(
    filteredStudents.length / STUDENTS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * STUDENTS_PER_PAGE;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + STUDENTS_PER_PAGE
  );

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const changePage = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <h1>Student Management System</h1>
        <p>Level 3 - Advanced Full Stack Project</p>
      </header>

      <main className="main-content">
        {/* Dashboard */}
        <section className="dashboard-card">
          <h3>Total Students</h3>
          <h1>{students.length}</h1>
          <p>Registered students</p>
        </section>

        {/* Add Student Form */}
        <section className="form-section">
          <h2>{editId ? "Update Student" : "Add New Student"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter student email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="course"
              placeholder="Enter course"
              value={formData.course}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId ? "Update Student" : "Add Student"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        {/* Student Records */}
        <section className="students-section">
          <h2>Student Records</h2>

          {/* Search */}
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, email or course..."
            value={search}
            onChange={handleSearch}
          />

          {/* Export CSV Button */}
          <button
            type="button"
            className="export-btn"
            onClick={exportToCSV}
          >
            Export Student Records (CSV)
          </button>

          {/* Messages */}
          {message && <p className="message">{message}</p>}

          {/* Student Table */}
          {filteredStudents.length === 0 ? (
            <p>No matching students found.</p>
          ) : (
            <>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Course</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentStudents.map((student) => (
                      <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.course}</td>
                        <td>
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="pagination">
                <button
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    key={page}
                    className={
                      currentPage === page ? "active-page" : ""
                    }
                    onClick={() => changePage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>

              <p className="page-info">
                Page {currentPage} of {totalPages}
              </p>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
