// SKILLUP LEARNING ROOM

const progressKey = "skillupLearningProgress";
const enrollmentKey = "skillupEnrolledCourses";

let currentCourse = null;
let currentLessonIndex = 0;


// GET SAVED DATA

function getProgress() {
    return JSON.parse(localStorage.getItem(progressKey) || "{}");
}

function saveProgress(data) {
    localStorage.setItem(progressKey, JSON.stringify(data));
}

function getEnrolled() {
    return JSON.parse(localStorage.getItem(enrollmentKey) || "[]");
}


// FIND SELECTED COURSE

function initializeLearningRoom() {

    const params = new URLSearchParams(window.location.search);
    let courseId = params.get("id");

    const enrolled = getEnrolled();

    // If no course ID is supplied, use the first enrolled course.
    if (!courseId) {
        courseId = enrolled[0];
    }

    currentCourse = skillUpCourses.find(course => course.id === courseId);

    if (!currentCourse) {
        document.querySelector(".learning-content").innerHTML = `
            <div class="lesson-description">
                <h2>No course selected</h2>
                <p>Please enroll in a course before entering the Learning Room.</p>
                <a href="courses.html">Explore Courses →</a>
            </div>
        `;
        return;
    }

    if (!enrolled.includes(currentCourse.id)) {
        document.querySelector(".learning-content").innerHTML = `
            <div class="lesson-description">
                <h2>Enrollment required</h2>
                <p>Please enroll in ${currentCourse.title} before accessing its lessons.</p>
                <a href="course-details.html?id=${encodeURIComponent(currentCourse.id)}">
                    View Course Details →
                </a>
            </div>
        `;
        return;
    }

    document.getElementById("sidebarCourseTitle").textContent =
        currentCourse.title;

    document.getElementById("sidebarCourseCategory").textContent =
        currentCourse.category;

    document.getElementById("courseLevel").textContent =
        currentCourse.level;

    renderLessonList();

    loadLesson(0);
}


// GET COMPLETED LESSONS

function getCompletedLessons() {

    const progress = getProgress();

    return progress[currentCourse.id] || [];
}


// RENDER LESSON LIST

function renderLessonList() {

    const container = document.getElementById("lessonList");

    const completed = getCompletedLessons();

    container.innerHTML = currentCourse.topics.map((topic, index) => {

        const isCompleted = completed.includes(index);

        return `
            <button
                class="lesson-item ${index === currentLessonIndex ? "active" : ""} ${isCompleted ? "completed" : ""}"
                data-lesson-index="${index}">

                <span class="lesson-number">${index + 1}</span>

                <span>${topic}</span>

                <span class="lesson-status">
                    ${isCompleted ? "✓" : ""}
                </span>

            </button>
        `;
    }).join("");

    container.querySelectorAll(".lesson-item").forEach(button => {

        button.addEventListener("click", () => {

            loadLesson(Number(button.dataset.lessonIndex));

        });

    });

    updateProgress();
}


// LOAD A LESSON

function loadLesson(index) {

    if (!currentCourse) return;

    if (index < 0 || index >= currentCourse.topics.length) return;

    currentLessonIndex = index;

    const title = currentCourse.topics[index];

    document.getElementById("lessonTitle").textContent = title;

    document.getElementById("lessonNumber").textContent =
        `Lesson ${index + 1} of ${currentCourse.topics.length}`;

    document.getElementById("lessonDescription").textContent =
        `In this lesson, you will explore ${title} as part of ${currentCourse.title}. Read the study notes, understand the main concepts and practise what you have learned.`;

    document.getElementById("learningPoints").innerHTML = `
        <li>Understand the basics of ${title}.</li>
        <li>Learn important concepts and terminology.</li>
        <li>Explore examples related to ${currentCourse.title}.</li>
        <li>Revise the topic before moving to the next lesson.</li>
    `;

    document.getElementById("lessonNotes").textContent =
        `${title}\n\nCourse: ${currentCourse.title}\n\nKey points to remember:\n- Understand the basic concepts.\n- Read the lesson explanation carefully.\n- Practise the topic with examples.\n- Revise your notes regularly.\n\nThese are starter notes. Detailed lesson material can be added for each topic.`;

    updateNavigation();
    renderLessonList();
    updateProgress();

    // Update the browser URL without reloading.
    const url = new URL(window.location.href);
    url.searchParams.set("id", currentCourse.id);
    url.searchParams.set("lesson", index);
    window.history.replaceState({}, "", url);
}


// PROGRESS CALCULATION

function updateProgress() {

    if (!currentCourse) return;

    const completed = getCompletedLessons();

    const total = currentCourse.topics.length;

    const percentage = total === 0
        ? 0
        : Math.round((completed.length / total) * 100);

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("courseProgressBar").style.width =
        percentage + "%";

    document.getElementById("completedCount").textContent =
        `${completed.length} of ${total} lessons completed`;
}


// LESSON NAVIGATION

function updateNavigation() {

    const previous = document.getElementById("previousLesson");
    const next = document.getElementById("nextLesson");
    const complete = document.getElementById("completeLesson");

    previous.disabled = currentLessonIndex === 0;

    next.disabled =
        currentLessonIndex === currentCourse.topics.length - 1;

    const completed = getCompletedLessons();

    const isCompleted = completed.includes(currentLessonIndex);

    complete.disabled = isCompleted;

    complete.textContent = isCompleted
        ? "Completed ✓"
        : "Mark as Completed ✓";

    complete.onclick = markLessonCompleted;

    previous.onclick = () => {
        loadLesson(currentLessonIndex - 1);
    };

    next.onclick = () => {
        loadLesson(currentLessonIndex + 1);
    };
}


// MARK LESSON COMPLETED

function markLessonCompleted() {

    const progress = getProgress();

    if (!progress[currentCourse.id]) {
        progress[currentCourse.id] = [];
    }

    if (!progress[currentCourse.id].includes(currentLessonIndex)) {

        progress[currentCourse.id].push(currentLessonIndex);

        saveProgress(progress);

        document.getElementById("learningMessage").textContent =
            "Excellent! Your lesson has been completed.";

    }

    renderLessonList();
    updateNavigation();
    updateProgress();
}


// TAB SWITCHING

document.querySelectorAll(".tab-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".tab-btn").forEach(tab => {
            tab.classList.remove("active");
        });

        document.querySelectorAll(".tab-content").forEach(content => {
            content.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById(button.dataset.tab)
            .classList.add("active");

    });

});


// DOWNLOAD STUDY NOTES

document.getElementById("downloadNotes").addEventListener("click", () => {

    if (!currentCourse) return;

    const title = currentCourse.topics[currentLessonIndex];

    const notes = document.getElementById("lessonNotes").textContent;

    const blob = new Blob([notes], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = title.replace(/[^a-z0-9]/gi, "_") + "_Notes.txt";

    link.click();

    URL.revokeObjectURL(link.href);

});


// INITIALIZE

document.addEventListener("DOMContentLoaded", () => {

    if (typeof skillUpCourses === "undefined") {
        alert("Course data could not be loaded.");
        return;
    }

    initializeLearningRoom();

    const params = new URLSearchParams(window.location.search);
    const requestedLesson = Number(params.get("lesson") || 0);

    if (
        currentCourse &&
        requestedLesson >= 0 &&
        requestedLesson < currentCourse.topics.length
    ) {
        loadLesson(requestedLesson);
    }

});

console.log("SkillUp Learning Room loaded!");