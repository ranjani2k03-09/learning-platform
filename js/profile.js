// SKILLUP STUDENT PROFILE SYSTEM

// GET CURRENT STUDENT
let currentUser = JSON.parse(
    localStorage.getItem("skillupCurrentUser") || "null"
);

// PROTECT PROFILE PAGE
if (!currentUser) {
    window.location.href = "login.html";
}

// GET ELEMENTS
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileAvatar = document.getElementById("profileAvatar");

const detailName = document.getElementById("detailName");
const detailEmail = document.getElementById("detailEmail");

const editSection = document.getElementById("editSection");
const profileForm = document.getElementById("profileForm");

// DISPLAY PROFILE
function displayProfile() {

    profileName.textContent = currentUser.name || "Student";
    profileEmail.textContent = currentUser.email || "No email available";

    profileAvatar.textContent =
        (currentUser.name || "S").charAt(0).toUpperCase();

    detailName.textContent = currentUser.name || "Student";
    detailEmail.textContent = currentUser.email || "Not available";

}

// GET LEARNING DATA
function displayStatistics() {

    const enrolledCourses = JSON.parse(
        localStorage.getItem("skillupEnrolledCourses") || "[]"
    );

    const quizHistory = JSON.parse(
        localStorage.getItem("skillupQuizHistory") || "[]"
    );

    const learningProgress = JSON.parse(
        localStorage.getItem("skillupLearningProgress") || "{}"
    );

    // COUNT COMPLETED COURSES
    let completedCourses = 0;

    enrolledCourses.forEach(courseId => {

        const course = skillUpCourses.find(
            item => item.id === courseId
        );

        if (!course) return;

        const completedLessons = learningProgress[courseId];

        if (
            Array.isArray(completedLessons) &&
            completedLessons.length >= course.topics.length
        ) {
            completedCourses++;
        }

    });

    document.getElementById("profileCourses").textContent =
        enrolledCourses.length;

    document.getElementById("profileQuizzes").textContent =
        quizHistory.length;

    document.getElementById("profileCertificates").textContent =
        completedCourses;

}

// OPEN EDIT FORM
document.getElementById("editProfileBtn")
    .addEventListener("click", function() {

        document.getElementById("editName").value =
            currentUser.name || "";

        document.getElementById("editEmail").value =
            currentUser.email || "";

        editSection.hidden = false;

        editSection.scrollIntoView({
            behavior: "smooth"
        });

    });

// SAVE PROFILE CHANGES
profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const updatedName = document.getElementById("editName")
        .value.trim();

    if (!updatedName) {
        alert("Please enter your name.");
        return;
    }

    currentUser.name = updatedName;

    localStorage.setItem(
        "skillupCurrentUser",
        JSON.stringify(currentUser)
    );

    displayProfile();

    editSection.hidden = true;

    alert("Profile updated successfully!");

});

// CANCEL EDIT
document.getElementById("cancelEditBtn")
    .addEventListener("click", function() {

        editSection.hidden = true;

    });

// INITIAL LOAD
displayProfile();
displayStatistics();

console.log("SkillUp Student Profile Loaded Successfully!");