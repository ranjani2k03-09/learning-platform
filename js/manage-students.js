// LEARNING PLATFORM - MANAGE STUDENTS

const studentTableBody = document.getElementById("studentTableBody");
const studentSearch = document.getElementById("studentSearch");
const totalStudentCount = document.getElementById("totalStudentCount");
const noStudents = document.getElementById("noStudents");

// GET REGISTERED STUDENTS

function getStudents() {
    return JSON.parse(localStorage.getItem("skillupUsers") || "[]");
}

// DISPLAY STUDENTS

function displayStudents(searchText = "") {

    const students = getStudents();

    totalStudentCount.textContent = students.length;

    studentTableBody.innerHTML = "";

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText.toLowerCase()) ||
        student.email.toLowerCase().includes(searchText.toLowerCase())
    );

    if (filteredStudents.length === 0) {
        noStudents.hidden = false;
        return;
    }

    noStudents.hidden = true;

    filteredStudents.forEach((student, index) => {

        const row = document.createElement("tr");

        const serialCell = document.createElement("td");
        serialCell.textContent = index + 1;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = student.email;

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-student-btn";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.email);
        });

        actionCell.appendChild(deleteButton);

        row.append(
            serialCell,
            nameCell,
            emailCell,
            actionCell
        );

        studentTableBody.appendChild(row);

    });
}


// SEARCH STUDENTS

studentSearch.addEventListener("input", function() {
    displayStudents(this.value);
});


// DELETE STUDENT

function deleteStudent(email) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    const students = getStudents();

    const updatedStudents = students.filter(
        student => student.email !== email
    );

    localStorage.setItem(
        "skillupUsers",
        JSON.stringify(updatedStudents)
    );

    displayStudents(studentSearch.value);

    alert("Student deleted successfully!");
}


// INITIAL DISPLAY

displayStudents();

console.log("Student Management Loaded Successfully!");