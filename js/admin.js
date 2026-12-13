// LEARNING PLATFORM - ADMIN DASHBOARD


// GET REGISTERED STUDENTS

const users = JSON.parse(
    localStorage.getItem("skillupUsers") || "[]"
);

document.getElementById("adminStudents").textContent = users.length;


// GET TOTAL COURSES

if (typeof skillUpCourses !== "undefined") {
    document.getElementById("adminCourses").textContent =
        skillUpCourses.length;
}


// GET TOTAL QUIZZES

if (typeof quizQuestions !== "undefined") {

    let totalQuestions = 0;

    Object.values(quizQuestions).forEach(subject => {
        totalQuestions += subject.length;
    });

    document.getElementById("adminQuizzes").textContent =
        totalQuestions;
}


// GET QUIZ ATTEMPTS

const quizHistory = JSON.parse(
    localStorage.getItem("skillupQuizHistory") || "[]"
);

document.getElementById("adminAttempts").textContent =
    quizHistory.length;


// ADMIN LOGOUT

const adminLogout = document.getElementById("adminLogout");

if (adminLogout) {

    adminLogout.addEventListener("click", function() {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {
            window.location.href = "../login.html";
        }

    });

}


console.log("Learning Platform Admin Dashboard Loaded!");