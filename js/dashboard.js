// ==========================================
// LEARNING PLATFORM - STUDENT DASHBOARD
// ==========================================


// ==========================================
// SAFE LOCAL STORAGE
// ==========================================

function getStorageData(key, fallback) {

    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? fallback;
    } catch (error) {
        console.error("Storage error:", key, error);
        return fallback;
    }

}


// ==========================================
// GET LOGGED-IN STUDENT
// ==========================================

const currentUser = getStorageData("skillupCurrentUser", null);


// ==========================================
// PROTECT DASHBOARD
// ==========================================

if (!currentUser) {

    window.location.href = "login.html";

} else {

    const studentName = currentUser.name || "Student";

    const studentNameElement =
        document.getElementById("studentName");

    const headerStudentName =
        document.getElementById("headerStudentName");

    const studentAvatar =
        document.getElementById("studentAvatar");

    if (studentNameElement) {
        studentNameElement.textContent = studentName;
    }

    if (headerStudentName) {
        headerStudentName.textContent = studentName;
    }

    if (studentAvatar) {
        studentAvatar.textContent =
            studentName.charAt(0).toUpperCase();
    }

}


// ==========================================
// MOBILE SIDEBAR
// ==========================================

const sidebarToggle = document.getElementById("sidebarToggle");
const sidebar = document.getElementById("sidebar");

if (sidebarToggle && sidebar) {

    sidebarToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

}


// ==========================================
// LOGOUT
// ==========================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            localStorage.removeItem("skillupCurrentUser");

            window.location.href = "login.html";

        }

    });

}


// ==========================================
// GET STUDENT DATA
// ==========================================

const enrolledCourses = getStorageData(
    "skillupEnrolledCourses", []
);

const quizHistory = getStorageData(
    "skillupQuizHistory", []
);

const learningProgress = getStorageData(
    "skillupLearningProgress", {}
);


// ==========================================
// GET INTEGRATED ADMIN + STUDENT COURSES
// ==========================================

const allCourses =
    typeof skillUpCourses !== "undefined"
        ? skillUpCourses
        : [];


// ==========================================
// HELPER: GET COURSE
// ==========================================

function findCourse(courseId) {

    return allCourses.find(
        course => course.id === courseId
    );

}


// ==========================================
// HELPER: GET COMPLETED LESSONS
// ==========================================

function getCompletedLessons(courseId) {

    const completed = learningProgress[courseId];

    return Array.isArray(completed) ? completed : [];

}


// ==========================================
// ENROLLED COURSE COUNT
// ==========================================

const totalCoursesElement =
    document.getElementById("totalCourses");

if (totalCoursesElement) {
    totalCoursesElement.textContent =
        enrolledCourses.length;
}


// ==========================================
// COMPLETED QUIZZES
// ==========================================

const completedQuizzesElement =
    document.getElementById("completedQuizzes");

if (completedQuizzesElement) {
    completedQuizzesElement.textContent =
        quizHistory.length;
}


// ==========================================
// CALCULATE LEARNING PROGRESS
// ==========================================

let totalLessons = 0;
let completedLessons = 0;

enrolledCourses.forEach(courseId => {

    const course = findCourse(courseId);

    if (!course) return;

    const topics = Array.isArray(course.topics)
        ? course.topics
        : [];

    totalLessons += topics.length;

    const completed = getCompletedLessons(courseId);

    completedLessons += Math.min(
        completed.length,
        topics.length
    );

});

const overallProgress = totalLessons > 0
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;

const learningProgressElement =
    document.getElementById("learningProgress");

if (learningProgressElement) {
    learningProgressElement.textContent =
        overallProgress + "%";
}


// ==========================================
// COMPLETED COURSE CERTIFICATES
// ==========================================

let certificateCount = 0;

enrolledCourses.forEach(courseId => {

    const course = findCourse(courseId);

    if (!course) return;

    const topics = Array.isArray(course.topics)
        ? course.topics
        : [];

    const completed = getCompletedLessons(courseId);

    if (
        topics.length > 0 &&
        completed.length >= topics.length
    ) {
        certificateCount++;
    }

});

const totalCertificatesElement =
    document.getElementById("totalCertificates");

if (totalCertificatesElement) {
    totalCertificatesElement.textContent =
        certificateCount;
}


// ==========================================
// DISPLAY ENROLLED COURSES
// ==========================================

const dashboardCourses =
    document.getElementById("dashboardCourses");

function displayDashboardCourses() {

    if (!dashboardCourses) return;

    dashboardCourses.innerHTML = "";

    if (enrolledCourses.length === 0) {

        dashboardCourses.innerHTML = `
            <p class="empty-message">
                You haven't enrolled in any courses yet.
                <a href="courses.html">Explore Courses</a>
            </p>
        `;

        return;

    }

    enrolledCourses.forEach(courseId => {

        const course = findCourse(courseId);

        if (!course) return;

        const topics = Array.isArray(course.topics)
            ? course.topics
            : [];

        const completed = getCompletedLessons(courseId);

        const percentage = topics.length > 0
            ? Math.min(
                100,
                Math.round(
                    (completed.length / topics.length) * 100
                )
            )
            : 0;

        const card = document.createElement("article");
        card.className = "learning-card";

        const icon = document.createElement("div");
        icon.className = "learning-icon purple";
        icon.textContent = course.icon || "📘";

        const category = document.createElement("span");
        category.className = "course-category";
        category.textContent =
            (course.category || "General").toUpperCase();

        const title = document.createElement("h3");
        title.textContent = course.title;

        const description = document.createElement("p");
        description.textContent = course.description || "";

        const progressInfo = document.createElement("div");
        progressInfo.className = "progress-info";

        const progressLabel = document.createElement("span");
        progressLabel.textContent = "Progress";

        const progressValue = document.createElement("span");
        progressValue.textContent = percentage + "%";

        progressInfo.append(
            progressLabel,
            progressValue
        );

        const progressTrack = document.createElement("div");
        progressTrack.className = "progress-track";

        const progressFill = document.createElement("div");
        progressFill.className = "progress-fill";
        progressFill.style.width = percentage + "%";

        progressTrack.appendChild(progressFill);

        const link = document.createElement("a");

        link.href =
            `learning-room.html?id=${encodeURIComponent(course.id)}`;

        link.className = "continue-btn";

        link.textContent = percentage === 100
            ? "Review Course →"
            : "Continue Learning →";

        card.append(
            icon,
            category,
            title,
            description,
            progressInfo,
            progressTrack,
            link
        );

        dashboardCourses.appendChild(card);

    });

}

displayDashboardCourses();


// ==========================================
// CONSOLE INFORMATION
// ==========================================

console.log("Learning Platform Dashboard Loaded!");
console.log("Available Courses:", allCourses.length);
console.log("Enrolled Courses:", enrolledCourses.length);
console.log("Quiz Attempts:", quizHistory.length);
console.log("Learning Progress:", overallProgress + "%");
console.log("Certificates:", certificateCount);