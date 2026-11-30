
const API_URL = "http://localhost:3000/students";

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        const students = await response.json();

        studentList.innerHTML = "";

        students.forEach(student => {
            const div = document.createElement("div");
            div.className = "student";

            const details = document.createElement("p");
            details.textContent =
                `ID: ${student.id} | Name: ${student.name} | Course: ${student.course}`;

            // Edit button
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";

            editBtn.onclick = async () => {
                const name = prompt("Enter new name:", student.name);
                if (name === null || !name.trim()) return;

                const course = prompt("Enter new course:", student.course);
                if (course === null || !course.trim()) return;

                await fetch(`${API_URL}/${student.id}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name.trim(),
                        course: course.trim()
                    })
                });

                loadStudents();
            };

            // Delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.style.marginLeft = "10px";

            deleteBtn.onclick = async () => {
                if (confirm("Are you sure you want to delete this student?")) {
                    await fetch(`${API_URL}/${student.id}`, {
                        method: "DELETE"
                    });

                    loadStudents();
                }
            };

            div.appendChild(details);
            div.appendChild(editBtn);
            div.appendChild(deleteBtn);

            studentList.appendChild(div);
        });

    } catch (error) {
        studentList.textContent = "Unable to load students.";
        console.error(error);
    }
}

// Add student
studentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, course })
        });

        if (!response.ok) {
            throw new Error("Unable to add student");
        }

        studentForm.reset();
        loadStudents();

    } catch (error) {
        alert(error.message);
    }
});

loadStudents();
