// ==========================================
// LEARNING PLATFORM - ADMIN REPORTS
// ==========================================


// ==========================================
// SAFE LOCAL STORAGE
// ==========================================

function getReportData(key, fallback) {

    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? fallback;
    } catch (error) {
        console.error("Report storage error:", key, error);
        return fallback;
    }

}


// ==========================================
// GET DATA
// ==========================================

const students = getReportData("skillupUsers", []);

const quizHistory = getReportData("skillupQuizHistory", []);

const savedCourses = getReportData("skillupAdminCourses", null);

const totalCourses = Array.isArray(savedCourses)
    ? savedCourses.length
    : (
        typeof skillUpCourses !== "undefined"
            ? skillUpCourses.length
            : 0
    );


// ==========================================
// DISPLAY STATISTICS
// ==========================================

function updateReportStatistics() {

    const reportStudents =
        document.getElementById("reportStudents");

    const reportCourses =
        document.getElementById("reportCourses");

    const reportAttempts =
        document.getElementById("reportAttempts");

    const reportAverage =
        document.getElementById("reportAverage");

    if (reportStudents) {
        reportStudents.textContent = students.length;
    }

    if (reportCourses) {
        reportCourses.textContent = totalCourses;
    }

    if (reportAttempts) {
        reportAttempts.textContent = quizHistory.length;
    }


    // CALCULATE AVERAGE SCORE

    let averageScore = 0;

    if (quizHistory.length > 0) {

        const totalPercentage = quizHistory.reduce(
            (sum, quiz) =>
                sum + Number(quiz.percentage || 0),
            0
        );

        averageScore = Math.round(
            totalPercentage / quizHistory.length
        );

    }

    if (reportAverage) {
        reportAverage.textContent = averageScore + "%";
    }

}


// ==========================================
// SUBJECT-WISE PERFORMANCE
// ==========================================

function displaySubjectPerformance() {

    const container =
        document.getElementById("subjectPerformance");

    const noData =
        document.getElementById("noReportData");

    if (!container || !noData) return;

    container.innerHTML = "";

    if (quizHistory.length === 0) {

        noData.hidden = false;
        return;

    }

    noData.hidden = true;

    const subjectData = {};

    quizHistory.forEach(quiz => {

        const subject = quiz.subject || "Other";

        if (!subjectData[subject]) {

            subjectData[subject] = {
                total: 0,
                count: 0
            };

        }

        subjectData[subject].total +=
            Number(quiz.percentage || 0);

        subjectData[subject].count++;

    });


    Object.entries(subjectData).forEach(
        ([subject, data]) => {

            const average = Math.round(
                data.total / data.count
            );

            const card = document.createElement("div");
            card.className = "subject-performance-card";

            const heading = document.createElement("h3");
            heading.textContent = subject;

            const bar = document.createElement("div");
            bar.className = "performance-bar";

            const fill = document.createElement("div");
            fill.className = "performance-fill";

            fill.style.width =
                Math.max(0, Math.min(100, average)) + "%";

            const details = document.createElement("div");
            details.className = "performance-details";

            const score = document.createElement("span");
            score.textContent =
                "Average Score: " + average + "%";

            const attempts = document.createElement("span");
            attempts.textContent =
                data.count + " Attempts";

            details.append(score, attempts);

            bar.appendChild(fill);

            card.append(
                heading,
                bar,
                details
            );

            container.appendChild(card);

        }
    );

}


// ==========================================
// RECENT QUIZ ACTIVITY
// ==========================================

function displayRecentActivity() {

    const tableBody =
        document.getElementById("reportActivityBody");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    const recentQuizzes =
        [...quizHistory].reverse().slice(0, 10);

    if (recentQuizzes.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No quiz activity available.";

        row.appendChild(cell);
        tableBody.appendChild(row);

        return;

    }

    recentQuizzes.forEach(quiz => {

        const row = document.createElement("tr");

        const subjectCell = document.createElement("td");
        subjectCell.textContent = quiz.subject || "Unknown";

        const scoreCell = document.createElement("td");
        scoreCell.textContent =
            (quiz.score ?? 0) + " / " + (quiz.total ?? 0);

        const percentageCell = document.createElement("td");
        percentageCell.textContent =
            Number(quiz.percentage || 0) + "%";

        const dateCell = document.createElement("td");
        dateCell.textContent =
            quiz.date || "Not available";

        row.append(
            subjectCell,
            scoreCell,
            percentageCell,
            dateCell
        );

        tableBody.appendChild(row);

    });

}


// ==========================================
// PRINT REPORT
// ==========================================

const printReport =
    document.getElementById("printReport");

if (printReport) {

    printReport.addEventListener("click", () => {
        window.print();
    });

}


// ==========================================
// ADMIN LOGOUT
// ==========================================

const adminLogout =
    document.getElementById("adminLogout");

if (adminLogout) {

    adminLogout.addEventListener("click", () => {

        if (confirm("Are you sure you want to logout?")) {

            window.location.href = "../login.html";

        }

    });

}


// ==========================================
// INITIAL DISPLAY
// ==========================================

updateReportStatistics();

displaySubjectPerformance();

displayRecentActivity();


console.log("Learning Platform Reports Loaded Successfully!");

console.log("Registered Students:", students.length);
console.log("Available Courses:", totalCourses);
console.log("Quiz Attempts:", quizHistory.length);