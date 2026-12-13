// SKILLUP LEADERBOARD SYSTEM

// GET CURRENT STUDENT
const currentUser = JSON.parse(
    localStorage.getItem("skillupCurrentUser") || "null"
);

if (!currentUser) {
    window.location.href = "login.html";
}

// GET QUIZ HISTORY
const quizHistory = JSON.parse(
    localStorage.getItem("skillupQuizHistory") || "[]"
);

// GET LEARNING PROGRESS
const learningProgress = JSON.parse(
    localStorage.getItem("skillupLearningProgress") || "{}"
);

// CALCULATE QUIZ POINTS
let quizPoints = 0;

quizHistory.forEach(quiz => {
    quizPoints += Number(quiz.score || 0) * 10;
});

// COUNT COMPLETED LESSONS
let completedLessons = 0;

Object.values(learningProgress).forEach(progress => {
    if (Array.isArray(progress)) {
        completedLessons += progress.length;
    } else if (progress && typeof progress === "object") {
        completedLessons += Object.values(progress).filter(
            value => value === true
        ).length;
    }
});

// CALCULATE TOTAL POINTS
const totalPoints = quizPoints + (completedLessons * 5);

// DISPLAY STUDENT POINTS
document.getElementById("studentPoints").textContent =
    totalPoints + " pts";

// DEMO LEADERBOARD STUDENTS
const students = [
    { name: "Arun", points: 850 },
    { name: "Priya", points: 760 },
    { name: "Kavin", points: 690 },
    { name: "Divya", points: 620 }
];

// ADD CURRENT STUDENT
if (currentUser) {
    students.push({
        name: currentUser.name || "Student",
        points: totalPoints,
        isCurrentUser: true
    });
}

// SORT BY POINTS
students.sort((a, b) => b.points - a.points);

// DISPLAY LEADERBOARD
const leaderboardList = document.getElementById("leaderboardList");

leaderboardList.innerHTML = "";

students.forEach((student, index) => {

    const row = document.createElement("div");
    row.className = "leaderboard-row";

    if (student.isCurrentUser) {
        row.style.background = "#F0EDFF";
    }

    row.innerHTML = `
        <span>${index + 1}</span>
        <span>${student.name}${student.isCurrentUser ? " (You)" : ""}</span>
        <span>${student.points} pts</span>
    `;

    leaderboardList.appendChild(row);

    // DISPLAY CURRENT STUDENT RANK
    if (student.isCurrentUser) {
        document.getElementById("studentRank").textContent =
            "Rank #" + (index + 1);
    }
});

console.log("SkillUp Leaderboard Loaded Successfully!");