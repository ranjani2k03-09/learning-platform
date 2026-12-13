// LEARNING PLATFORM - MANAGE COURSES

const storageKey = "skillupAdminCourses";

// GET COURSES
function getCourses() {
    const savedCourses = localStorage.getItem(storageKey);

    if (savedCourses !== null) {
        return JSON.parse(savedCourses);
    }

    return typeof skillUpCourses !== "undefined"
        ? [...skillUpCourses]
        : [];
}

// SAVE COURSES
function saveCourses(courses) {
    localStorage.setItem(storageKey, JSON.stringify(courses));
}

// ELEMENTS
const courseForm = document.getElementById("addCourseForm");
const courseTitle = document.getElementById("courseTitle");
const courseCategory = document.getElementById("courseCategory");
const courseLevel = document.getElementById("courseLevel");
const courseDuration = document.getElementById("courseDuration");
const courseDescription = document.getElementById("courseDescription");

const totalAdminCourses = document.getElementById("totalAdminCourses");
const adminCourseList = document.getElementById("adminCourseList");
const courseAdminSearch = document.getElementById("courseAdminSearch");
const noAdminCourses = document.getElementById("noAdminCourses");

const courseMessage = document.getElementById("courseMessage");
const courseSubmitBtn = document.getElementById("courseSubmitBtn");
const cancelCourseEdit = document.getElementById("cancelCourseEdit");

let editingCourseId = null;

// DISPLAY COURSES
function displayCourses(searchText = "") {

    const courses = getCourses();

    totalAdminCourses.textContent = courses.length;
    adminCourseList.innerHTML = "";

    const filteredCourses = courses.filter(course =>
        (course.title || "").toLowerCase().includes(searchText.toLowerCase())
    );

    if (filteredCourses.length === 0) {
        noAdminCourses.hidden = false;
        return;
    }

    noAdminCourses.hidden = true;

    filteredCourses.forEach(course => {

        const card = document.createElement("div");
        card.className = "admin-course-card";

        const title = document.createElement("h3");
        title.textContent = course.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + (course.category || "Not specified");

        const level = document.createElement("p");
        level.textContent = "Level: " + (course.level || "Not specified");

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + (course.duration || "Not specified");

        const description = document.createElement("p");
        description.textContent = course.description || "No description available.";

        const actions = document.createElement("div");
        actions.className = "admin-course-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-course-btn";
        editButton.addEventListener("click", () => editCourse(course.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-course-btn";
        deleteButton.addEventListener("click", () => deleteCourse(course.id));

        actions.append(editButton, deleteButton);
        card.append(title, category, level, duration, description, actions);

        adminCourseList.appendChild(card);
    });
}

// ADD OR UPDATE COURSE
courseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const courses = getCourses();

    const courseData = {
        id: editingCourseId || "course-" + Date.now(),
        title: courseTitle.value.trim(),
        category: courseCategory.value,
        level: courseLevel.value,
        duration: courseDuration.value.trim(),
        description: courseDescription.value.trim()
    };

    if (editingCourseId) {

        const index = courses.findIndex(course =>
            course.id === editingCourseId
        );

        if (index !== -1) {
            courses[index] = {
                ...courses[index],
                ...courseData
            };
        }

        courseMessage.textContent = "Course updated successfully!";

    } else {

        courses.push(courseData);
        courseMessage.textContent = "Course added successfully!";
    }

    saveCourses(courses);
    courseForm.reset();

    editingCourseId = null;
    courseSubmitBtn.textContent = "Add Course";
    cancelCourseEdit.hidden = true;

    displayCourses(courseAdminSearch.value);
});

// EDIT COURSE
function editCourse(courseId) {

    const course = getCourses().find(item => item.id === courseId);

    if (!course) return;

    editingCourseId = courseId;

    courseTitle.value = course.title || "";
    courseCategory.value = course.category || "";
    courseLevel.value = course.level || "";
    courseDuration.value = course.duration || "";
    courseDescription.value = course.description || "";

    courseSubmitBtn.textContent = "Update Course";
    cancelCourseEdit.hidden = false;

    courseMessage.textContent = "Editing: " + course.title;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// CANCEL EDIT
cancelCourseEdit.addEventListener("click", function() {

    editingCourseId = null;
    courseForm.reset();

    courseSubmitBtn.textContent = "Add Course";
    cancelCourseEdit.hidden = true;

    courseMessage.textContent = "";
});

// DELETE COURSE
function deleteCourse(courseId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    const updatedCourses = getCourses().filter(course =>
        course.id !== courseId
    );

    saveCourses(updatedCourses);
    displayCourses(courseAdminSearch.value);

    courseMessage.textContent = "Course deleted successfully!";
}

// SEARCH COURSES
courseAdminSearch.addEventListener("input", function() {
    displayCourses(this.value);
});

// ADMIN LOGOUT
const adminLogout = document.getElementById("adminLogout");

if (adminLogout) {
    adminLogout.addEventListener("click", function() {

        if (confirm("Are you sure you want to logout?")) {
            window.location.href = "../login.html";
        }

    });
}

// INITIAL DISPLAY
displayCourses();

console.log("Manage Courses Loaded Successfully!");