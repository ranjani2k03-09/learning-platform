// ==========================================
// SKILLUP MY PROGRESS SYSTEM
// ==========================================

function loadProgress() {

    // GET QUIZ HISTORY
    const quizHistory = JSON.parse(
        localStorage.getItem("skillupQuizHistory") || "[]"
    );

    // GET ENROLLED COURSES
    const enrolledCourses = JSON.parse(
        localStorage.getItem("skillupEnrolledCourses") || "[]"
    );

    // STATISTICS
    const totalQuizzes = quizHistory.length;

    const averageScore = totalQuizzes
        ? Math.round(
            quizHistory.reduce((sum, quiz) => sum + quiz.percentage, 0)
            / totalQuizzes
        )
        : 0;

    const bestScore = totalQuizzes
        ? Math.max(...quizHistory.map(quiz => quiz.percentage))
        : 0;

    // DISPLAY STATISTICS
    document.getElementById("totalQuizzes").textContent = totalQuizzes;

    document.getElementById("averageScore").textContent =
        averageScore + "%";

    document.getElementById("bestScore").textContent =
        bestScore + "%";

    document.getElementById("totalCourses").textContent =
        enrolledCourses.length;


    // ======================================
    // QUIZ PERFORMANCE
    // ======================================

    const performanceList =
        document.getElementById("performanceList");

    if (quizHistory.length === 0) {

        performanceList.innerHTML =
            '<p class="empty-message">No quiz attempts yet.</p>';

    } else {

        performanceList.innerHTML = "";

        quizHistory.forEach(quiz => {

            const item = document.createElement("div");

            item.className = "performance-item";

            item.innerHTML = `
                <div class="performance-info">
                    <strong>${quiz.subject.toUpperCase()}</strong>
                    <span>${quiz.percentage}%</span>
                </div>

                <div class="progress-bar">
                    <div class="progress-fill"
                         style="width: ${quiz.percentage}%"></div>
                </div>
            `;

            performanceList.appendChild(item);

        });

    }


    // ======================================
    // QUIZ HISTORY TABLE
    // ======================================

    const historyBody =
        document.getElementById("quizHistoryBody");

    if (quizHistory.length === 0) {

        historyBody.innerHTML = `
            <tr>
                <td colspan="4">No quiz history available.</td>
            </tr>
        `;

    } else {

        historyBody.innerHTML = "";

        [...quizHistory].reverse().forEach(quiz => {

            const row = document.createElement("tr");

            const subjectCell = document.createElement("td");
            subjectCell.textContent = quiz.subject.toUpperCase();

            const scoreCell = document.createElement("td");
            scoreCell.textContent = `${quiz.score}/${quiz.total}`;

            const percentageCell = document.createElement("td");
            percentageCell.textContent = `${quiz.percentage}%`;

            const dateCell = document.createElement("td");
            dateCell.textContent = quiz.date;

            row.append(
                subjectCell,
                scoreCell,
                percentageCell,
                dateCell
            );

            historyBody.appendChild(row);

        });

    }


    // ======================================
    // COURSE PROGRESS
    // ======================================

    const courseProgressList =
        document.getElementById("courseProgressList");

    if (enrolledCourses.length === 0) {

        courseProgressList.innerHTML =
            '<p class="empty-message">No enrolled courses yet.</p>';

    } else {

        courseProgressList.innerHTML = "";

        enrolledCourses.forEach(courseId => {

            const course = skillUpCourses.find(
                item => item.id === courseId
            );

            if (!course) return;

            const completedLessons = JSON.parse(
                localStorage.getItem("skillupLearningProgress") || "{}"
            );

            const courseCompleted =
                completedLessons[courseId] || [];

            const percentage = Math.round(
                (courseCompleted.length / course.topics.length) * 100
            );

            const item = document.createElement("div");

            item.className = "course-progress-item";

            item.innerHTML = `
                <div class="course-info">
                    <strong>${course.title}</strong>
                    <span>${percentage}% Completed</span>
                </div>

                <div class="progress-bar">
                    <div class="progress-fill"
                         style="width: ${percentage}%"></div>
                </div>
            `;

            courseProgressList.appendChild(item);

        });

    }

}


// LOAD PROGRESS PAGE

document.addEventListener("DOMContentLoaded", loadProgress);

console.log("SkillUp Progress System Loaded Successfully!");