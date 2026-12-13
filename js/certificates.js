// ==========================================
// SKILLUP CERTIFICATE SYSTEM
// ==========================================

function loadCertificates() {

    const enrolledCourses = JSON.parse(
        localStorage.getItem("skillupEnrolledCourses") || "[]"
    );

    const learningProgress = JSON.parse(
        localStorage.getItem("skillupLearningProgress") || "{}"
    );

    const certificateList =
        document.getElementById("certificateList");

    const achievementList =
        document.getElementById("achievementList");

    certificateList.innerHTML = "";

    let completedCount = 0;

    enrolledCourses.forEach(courseId => {

        const course = skillUpCourses.find(
            item => item.id === courseId
        );

        if (!course) return;

        const completedLessons =
            learningProgress[courseId] || [];

        const isCompleted =
            completedLessons.length >= course.topics.length;

        if (isCompleted) {

            completedCount++;

            const card = document.createElement("div");

            card.className = "certificate-card";

            const icon = document.createElement("div");
            icon.className = "certificate-icon";
            icon.textContent = "🏆";

            const title = document.createElement("h3");
            title.textContent = course.title;

            const description = document.createElement("p");
            description.textContent =
                "Congratulations! You have completed this course.";

            const button = document.createElement("button");
            button.textContent = "Generate Certificate";

            button.addEventListener("click", () => {
                generateCertificate(course.title);
            });

            card.append(icon, title, description, button);

            certificateList.appendChild(card);

        }

    });


    if (completedCount === 0) {

        certificateList.innerHTML =
            '<p class="empty-message">Complete all lessons in a course to unlock your certificate.</p>';

    }


    // ACHIEVEMENTS

    const quizHistory = JSON.parse(
        localStorage.getItem("skillupQuizHistory") || "[]"
    );

    const achievements = [];

    if (quizHistory.length >= 1) {
        achievements.push({
            icon: "🎯",
            title: "First Quiz",
            description: "Completed your first quiz."
        });
    }

    if (quizHistory.length >= 5) {
        achievements.push({
            icon: "🔥",
            title: "Quiz Enthusiast",
            description: "Completed five or more quizzes."
        });
    }

    if (quizHistory.some(quiz => quiz.percentage === 100)) {
        achievements.push({
            icon: "⭐",
            title: "Perfect Score",
            description: "Achieved 100% in a quiz."
        });
    }

    if (completedCount >= 1) {
        achievements.push({
            icon: "🏆",
            title: "Course Finisher",
            description: "Completed your first course."
        });
    }

    achievementList.innerHTML = "";

    if (achievements.length === 0) {

        achievementList.innerHTML =
            '<p class="empty-message">Your achievements will appear here as you learn.</p>';

    } else {

        achievements.forEach(achievement => {

            const card = document.createElement("div");

            card.className = "achievement-card";

            const icon = document.createElement("div");
            icon.className = "achievement-icon";
            icon.textContent = achievement.icon;

            const title = document.createElement("h3");
            title.textContent = achievement.title;

            const description = document.createElement("p");
            description.textContent = achievement.description;

            card.append(icon, title, description);

            achievementList.appendChild(card);

        });

    }

}


// ==========================================
// GENERATE CERTIFICATE
// ==========================================

function generateCertificate(courseName) {

    const student = JSON.parse(
        localStorage.getItem("skillupCurrentUser") || "null"
    );

    const studentName =
        student?.name || "SkillUp Student";

    const certificateWindow = window.open("", "_blank");

    if (!certificateWindow) {
        alert("Please allow pop-ups to generate your certificate.");
        return;
    }

    certificateWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>SkillUp Certificate</title>
            <style>
                body {
                    font-family: Georgia, serif;
                    background: #f5f6fc;
                    padding: 35px;
                    text-align: center;
                }

                .certificate {
                    background: white;
                    border: 12px double #6655D9;
                    padding: 55px 25px;
                    max-width: 850px;
                    margin: auto;
                }

                h1 {
                    color: #6655D9;
                    font-size: 42px;
                }

                h2 {
                    font-size: 30px;
                    margin: 25px;
                }

                .student {
                    font-size: 32px;
                    color: #3979E8;
                    margin: 25px;
                }

                p {
                    font-size: 18px;
                    line-height: 1.7;
                }

                button {
                    margin-top: 25px;
                    padding: 12px 25px;
                    background: #6655D9;
                    color: white;
                    border: none;
                    border-radius: 7px;
                    cursor: pointer;
                }

                @media print {
                    body { background: white; padding: 0; }
                    button { display: none; }
                }
            </style>
        </head>

        <body>

            <div class="certificate">

                <h1>SkillUp</h1>

                <h2>Certificate of Completion</h2>

                <p>This certificate is proudly presented to</p>

                <div class="student">${studentName}</div>

                <p>
                    For successfully completing the course
                </p>

                <h2>${courseName}</h2>

                <p>
                    Learn Smarter. Grow Faster.
                </p>

                <p>Date: ${new Date().toLocaleDateString()}</p>

                <button onclick="window.print()">
                    Download / Print Certificate
                </button>

            </div>

        </body>
        </html>
    `);

    certificateWindow.document.close();

}


// ==========================================
// INITIALIZE
// ==========================================

document.addEventListener("DOMContentLoaded", loadCertificates);

console.log("SkillUp Certificate System Loaded!");