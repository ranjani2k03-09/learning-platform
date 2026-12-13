// LEARNING PLATFORM - MANAGE QUIZZES

const storageKey = "skillupAdminQuizzes";

// GET QUIZ DATA
function getQuizData() {
    const savedData = localStorage.getItem(storageKey);

    if (savedData !== null) {
        return JSON.parse(savedData);
    }

    return typeof quizQuestions !== "undefined"
        ? JSON.parse(JSON.stringify(quizQuestions))
        : {};
}

// SAVE QUIZ DATA
function saveQuizData(data) {
    localStorage.setItem(storageKey, JSON.stringify(data));
}

// ELEMENTS
const questionForm = document.getElementById("addQuestionForm");
const quizSubject = document.getElementById("quizSubject");
const quizQuestion = document.getElementById("quizQuestion");

const options = [
    document.getElementById("option1"),
    document.getElementById("option2"),
    document.getElementById("option3"),
    document.getElementById("option4")
];

const correctAnswer = document.getElementById("correctAnswer");
const questionExplanation = document.getElementById("questionExplanation");

const totalQuizSubjects = document.getElementById("totalQuizSubjects");
const totalQuizQuestions = document.getElementById("totalQuizQuestions");

const adminQuizList = document.getElementById("adminQuizList");
const quizSearch = document.getElementById("quizSearch");
const noQuizQuestions = document.getElementById("noQuizQuestions");

const quizMessage = document.getElementById("quizMessage");
const questionSubmitBtn = document.getElementById("questionSubmitBtn");
const cancelQuestionEdit = document.getElementById("cancelQuestionEdit");
const quizFormHeading = document.getElementById("quizFormHeading");

let editingQuestion = null;


// GET ALL QUESTIONS
function getAllQuestions() {
    const data = getQuizData();
    const result = [];

    Object.entries(data).forEach(([subject, questions]) => {
        questions.forEach((question, index) => {
            result.push({
                subject,
                index,
                ...question
            });
        });
    });

    return result;
}


// DISPLAY QUESTIONS
function displayQuestions(searchText = "") {

    const data = getQuizData();
    const allQuestions = getAllQuestions();

    const subjects = Object.keys(data).filter(subject =>
        data[subject].length > 0
    );

    totalQuizSubjects.textContent = subjects.length;

    totalQuizQuestions.textContent = allQuestions.length;

    adminQuizList.innerHTML = "";

    const filteredQuestions = allQuestions.filter(item =>
        item.question.toLowerCase().includes(searchText.toLowerCase()) ||
        item.subject.toLowerCase().includes(searchText.toLowerCase())
    );

    if (filteredQuestions.length === 0) {
        noQuizQuestions.hidden = false;
        return;
    }

    noQuizQuestions.hidden = true;

    filteredQuestions.forEach(item => {

        const card = document.createElement("div");
        card.className = "admin-question-card";

        const heading = document.createElement("h3");
        heading.textContent = item.subject + " - " + item.question;

        const optionsText = document.createElement("p");
        optionsText.textContent =
            "Options: " + item.options.join(" | ");

        const answerText = document.createElement("p");
        answerText.textContent =
            "Correct Answer: " + item.options[item.answer];

        const explanationText = document.createElement("p");
        explanationText.textContent =
            "Explanation: " + (item.explanation || "Not provided");

        const actions = document.createElement("div");
        actions.className = "admin-question-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-question-btn";

        editButton.addEventListener("click", () => {
            editQuestion(item.subject, item.index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-question-btn";

        deleteButton.addEventListener("click", () => {
            deleteQuestion(item.subject, item.index);
        });

        actions.append(editButton, deleteButton);

        card.append(
            heading,
            optionsText,
            answerText,
            explanationText,
            actions
        );

        adminQuizList.appendChild(card);
    });
}


// ADD OR UPDATE QUESTION
questionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const data = getQuizData();

    const subject = quizSubject.value;

    const questionData = {
        question: quizQuestion.value.trim(),

        options: options.map(option => option.value.trim()),

        answer: Number(correctAnswer.value),

        explanation: questionExplanation.value.trim()
    };

    if (!data[subject]) {
        data[subject] = [];
    }

    if (editingQuestion !== null) {

        const oldSubject = editingQuestion.subject;
        const oldIndex = editingQuestion.index;

        if (oldSubject === subject) {

            data[subject][oldIndex] = questionData;

        } else {

            data[oldSubject].splice(oldIndex, 1);
            data[subject].push(questionData);

        }

        quizMessage.textContent = "Question updated successfully!";

    } else {

        data[subject].push(questionData);

        quizMessage.textContent = "Question added successfully!";
    }

    saveQuizData(data);

    resetQuestionForm();

    displayQuestions(quizSearch.value);
});


// EDIT QUESTION
function editQuestion(subject, index) {

    const data = getQuizData();
    const question = data[subject][index];

    if (!question) return;

    editingQuestion = { subject, index };

    quizSubject.value = subject;
    quizQuestion.value = question.question;

    options.forEach((option, i) => {
        option.value = question.options[i] || "";
    });

    correctAnswer.value = String(question.answer);

    questionExplanation.value = question.explanation || "";

    questionSubmitBtn.textContent = "Update Question";
    quizFormHeading.textContent = "Edit Question";
    cancelQuestionEdit.hidden = false;

    quizMessage.textContent = "Editing question...";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// RESET FORM
function resetQuestionForm() {

    questionForm.reset();

    editingQuestion = null;

    questionSubmitBtn.textContent = "Add Question";
    quizFormHeading.textContent = "Add New Question";

    cancelQuestionEdit.hidden = true;
}


// CANCEL EDIT
cancelQuestionEdit.addEventListener("click", function() {

    resetQuestionForm();

    quizMessage.textContent = "";
});


// DELETE QUESTION
function deleteQuestion(subject, index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this question?"
    );

    if (!confirmDelete) return;

    const data = getQuizData();

    data[subject].splice(index, 1);

    saveQuizData(data);

    quizMessage.textContent = "Question deleted successfully!";

    displayQuestions(quizSearch.value);
}


// SEARCH QUESTIONS
quizSearch.addEventListener("input", function() {

    displayQuestions(this.value);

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
displayQuestions();

console.log("Manage Quizzes Loaded Successfully!");