// ==========================================
// LEARNING PLATFORM - COURSE SYSTEM
// ==========================================

const enrolledStorageKey = "skillupEnrolledCourses";


// GET ENROLLED COURSES

function getEnrolledCourses() {
    return JSON.parse(
        localStorage.getItem(enrolledStorageKey) || "[]"
    );
}


// SAVE ENROLLED COURSES

function saveEnrolledCourses(courses) {
    localStorage.setItem(
        enrolledStorageKey,
        JSON.stringify(courses)
    );
}


// GET CURRENT STUDENT

function getCurrentStudent() {
    return JSON.parse(
        localStorage.getItem("skillupCurrentUser") || "null"
    );
}


// GET ALL COURSES

function getAllCourses() {
    return typeof skillUpCourses !== "undefined"
        ? skillUpCourses
        : [];
}


// ==========================================
// ENROLLMENT
// ==========================================

function enrollCourse(courseId) {

    const student = getCurrentStudent();

    if (!student) {
        alert("Please login to enroll in a course.");
        window.location.href = "login.html";
        return;
    }

    const course = getAllCourses().find(
        item => item.id === courseId
    );

    if (!course) {
        alert("Course not found!");
        return;
    }

    const enrolled = getEnrolledCourses();

    if (enrolled.includes(courseId)) {
        alert("You are already enrolled in this course!");
        return;
    }

    enrolled.push(courseId);

    saveEnrolledCourses(enrolled);

    alert("Successfully enrolled!");

    if (document.getElementById("courseGrid")) {
        displayCourses();
        displayEnrolledCourses();
    }

    if (document.getElementById("courseDetails")) {
        displayCourseDetails();
    }
}


// ==========================================
// CREATE COURSE CARD
// ==========================================

function createCourseCard(course) {

    const enrolled = getEnrolledCourses();

    const isEnrolled = enrolled.includes(course.id);

    return `
        <article class="course-item">

            <div class="course-item-icon">
                ${course.icon || "📘"}
            </div>

            <span class="course-item-category">
                ${course.category}
            </span>

            <h3>${course.title}</h3>

            <p>${course.description}</p>

            <div class="course-meta">
                <span>📊 ${course.level}</span>
                <span>⏱ ${course.duration}</span>
            </div>

            <div class="course-actions">

                <a href="course-details.html?id=${encodeURIComponent(course.id)}"
                   class="details-btn">
                    View Details
                </a>

                ${
                    isEnrolled
                    ? `<a href="learning-room.html?id=${encodeURIComponent(course.id)}"
                          class="enroll-btn">
                          Start Learning →
                       </a>`
                    : `<button class="enroll-btn"
                          data-course-id="${course.id}">
                          Enroll Now
                       </button>`
                }

            </div>

        </article>
    `;
}


// ==========================================
// DISPLAY ALL COURSES
// ==========================================

function displayCourses() {

    const grid = document.getElementById("courseGrid");

    if (!grid) return;

    const searchInput = document.getElementById("courseSearch");
    const categoryFilter = document.getElementById("categoryFilter");

    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "All";

    const filteredCourses = getAllCourses().filter(course => {

        const matchesSearch =
            course.title.toLowerCase().includes(searchText) ||
            course.description.toLowerCase().includes(searchText) ||
            course.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            course.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    grid.innerHTML = filteredCourses
        .map(createCourseCard)
        .join("");

    const count = document.getElementById("courseCount");

    if (count) {
        count.textContent = `${filteredCourses.length} Courses`;
    }

    const noCourses = document.getElementById("noCourses");

    if (noCourses) {
        noCourses.hidden = filteredCourses.length !== 0;
    }
}


// ==========================================
// DISPLAY ENROLLED COURSES
// ==========================================

function displayEnrolledCourses() {

    const container = document.getElementById("enrolledCourses");

    if (!container) return;

    const enrolledIds = getEnrolledCourses();

    const enrolledCourses = getAllCourses().filter(course =>
        enrolledIds.includes(course.id)
    );

    if (enrolledCourses.length === 0) {

        container.innerHTML =
            "<p>You haven't enrolled in any courses yet.</p>";

        return;
    }

    container.innerHTML = enrolledCourses.map(course => `

        <div class="enrolled-item">

            ${course.icon || "📘"}

            <strong>${course.title}</strong>

            <a href="learning-room.html?id=${encodeURIComponent(course.id)}">
                Start Learning →
            </a>

        </div>

    `).join("");
}


// ==========================================
// COURSE DETAILS PAGE
// ==========================================

function displayCourseDetails() {

    const container = document.getElementById("courseDetails");

    if (!container) return;

    const courseId = new URLSearchParams(
        window.location.search
    ).get("id");

    const course = getAllCourses().find(
        item => item.id === courseId
    );

    if (!course) {

        container.innerHTML = `
            <h2>Course Not Found</h2>

            <p>Please return to the courses page and select a course.</p>

            <a href="courses.html">Explore Courses</a>
        `;

        return;
    }

    const isEnrolled = getEnrolledCourses().includes(course.id);

    const topics = course.topics || [
        "Introduction",
        "Basic Concepts",
        "Practical Examples",
        "Practice",
        "Important Topics",
        "Mini Project"
    ];

    container.innerHTML = `

        <div class="details-icon">
            ${course.icon || "📘"}
        </div>

        <span class="details-category">
            ${course.category}
        </span>

        <h1>${course.title}</h1>

        <p class="details-description">
            ${course.description}
        </p>

        <div class="details-meta">

            <span>📊 Level: ${course.level}</span>

            <span>⏱ Duration: ${course.duration}</span>

        </div>

        <h2>What You Will Learn</h2>

        <ul class="topics-list">

            ${topics.map(topic => `
                <li>${topic}</li>
            `).join("")}

        </ul>

        ${
            isEnrolled
            ? `<a class="details-enroll"
                  href="learning-room.html?id=${encodeURIComponent(course.id)}">
                  Start Learning →
               </a>`
            : `<button class="details-enroll"
                  id="detailsEnrollBtn">
                  Enroll Now
               </button>`
        }

    `;

    const enrollButton = document.getElementById("detailsEnrollBtn");

    if (enrollButton) {
        enrollButton.addEventListener("click", () => {
            enrollCourse(course.id);
        });
    }
}


// ==========================================
// PAGE INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("courseSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const courseGrid = document.getElementById("courseGrid");

    if (courseGrid) {

        displayCourses();
        displayEnrolledCourses();

        if (searchInput) {
            searchInput.addEventListener("input", displayCourses);
        }

        if (categoryFilter) {
            categoryFilter.addEventListener("change", displayCourses);
        }

        courseGrid.addEventListener("click", event => {

            const button = event.target.closest("[data-course-id]");

            if (button) {
                enrollCourse(button.dataset.courseId);
            }

        });
    }

    displayCourseDetails();

});

console.log("Learning Platform Courses Loaded Successfully!");