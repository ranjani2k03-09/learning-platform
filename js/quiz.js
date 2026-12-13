// ==========================================
// LEARNING PLATFORM - QUIZ SYSTEM
// ==========================================

let currentSubject = "";
let currentQuestionIndex = 0;
let selectedAnswers = {};
let quizTimer = null;
let timeLeft = 600;
let quizSubmitted = false;


// ==========================================
// GET ADMIN + ORIGINAL QUIZ QUESTIONS
// ==========================================

function getQuizData() {

    const savedQuizzes = localStorage.getItem("skillupAdminQuizzes");

    if (savedQuizzes) {
        try {
            const adminQuizzes = JSON.parse(savedQuizzes);

            if (
                adminQuizzes &&
                typeof adminQuizzes === "object" &&
                Object.keys(adminQuizzes).length > 0
            ) {
                return adminQuizzes;
            }

        } catch (error) {
            console.error("Admin quiz loading error:", error);
        }
    }

    return quizQuestions;
}


// ==========================================
// HTML ELEMENTS
// ==========================================

const quizWelcome = document.getElementById("quizWelcome");
const quizArea = document.getElementById("quizArea");
const quizResult = document.getElementById("quizResult");

const quizSubject = document.getElementById("quizSubject");
const quizTimerDisplay = document.getElementById("quizTimer");

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const questionCounter = document.getElementById("questionCounter");
const questionPercentage = document.getElementById("questionPercentage");
const quizProgressFill = document.getElementById("quizProgressFill");

const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const submitQuizBtn = document.getElementById("submitQuizBtn");


// ==========================================
// START QUIZ
// ==========================================

function startQuiz(subject) {

    const allQuestions = getQuizData();

    if (
        !allQuestions ||
        !Array.isArray(allQuestions[subject]) ||
        allQuestions[subject].length === 0
    ) {
        alert("Questions are not available for this subject.");
        return;
    }

    currentSubject = subject;
    currentQuestionIndex = 0;
    selectedAnswers = {};
    timeLeft = 600;
    quizSubmitted = false;

    quizWelcome.hidden = true;
    quizResult.hidden = true;
    quizArea.hidden = false;

    quizSubject.textContent =
        subject.charAt(0).toUpperCase() + subject.slice(1);

    renderQuestion();
    startTimer();
}


// ==========================================
// DISPLAY QUESTION
// ==========================================

function renderQuestion() {

    const questions = getQuizData()[currentSubject];
    const question = questions[currentQuestionIndex];
    const totalQuestions = questions.length;

    questionText.textContent = question.question;

    questionCounter.textContent =
        `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;

    const percentage =
        Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100);

    questionPercentage.textContent = `${percentage}%`;
    quizProgressFill.style.width = `${percentage}%`;

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "option-btn";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        if (selectedAnswers[currentQuestionIndex] === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {

            if (quizSubmitted) return;

            selectedAnswers[currentQuestionIndex] = index;
            renderQuestion();

        });

        optionsContainer.appendChild(button);

    });

    previousBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === totalQuestions - 1) {
        nextBtn.hidden = true;
        submitQuizBtn.hidden = false;
    } else {
        nextBtn.hidden = false;
        submitQuizBtn.hidden = true;
    }

}


// ==========================================
// NEXT QUESTION
// ==========================================

function nextQuestion() {

    const questions = getQuizData()[currentSubject];

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }

}


// ==========================================
// PREVIOUS QUESTION
// ==========================================

function previousQuestion() {

    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }

}


// ==========================================
// TIMER
// ==========================================

function startTimer() {

    clearInterval(quizTimer);

    updateTimerDisplay();

    quizTimer = setInterval(() => {

        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {

            clearInterval(quizTimer);

            alert("Time is up! Your quiz will be submitted.");

            submitQuiz();

        }

    }, 1000);

}


function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    quizTimerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 60) {
        quizTimerDisplay.classList.add("timer-warning");
    } else {
        quizTimerDisplay.classList.remove("timer-warning");
    }

}


// ==========================================
// SUBMIT QUIZ
// ==========================================

function submitQuiz() {

    if (quizSubmitted) return;

    const questions = getQuizData()[currentSubject];

    const unanswered = questions.filter((question, index) =>
        selectedAnswers[index] === undefined
    ).length;

    if (
        unanswered > 0 &&
        timeLeft > 0 &&
        !confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)
    ) {
        return;
    }

    quizSubmitted = true;

    clearInterval(quizTimer);

    showResults();

}


// ==========================================
// SHOW QUIZ RESULTS
// ==========================================

function showResults() {

    const questions = getQuizData()[currentSubject];

    let correct = 0;

    questions.forEach((question, index) => {

        if (selectedAnswers[index] === question.answer) {
            correct++;
        }

    });

    const total = questions.length;
    const wrong = total - correct;
    const percentage = Math.round((correct / total) * 100);

    const quizHistory = JSON.parse(
        localStorage.getItem("skillupQuizHistory") || "[]"
    );

    quizHistory.push({

        subject: currentSubject,
        score: correct,
        total: total,
        wrong: wrong,
        percentage: percentage,
        date: new Date().toLocaleDateString()

    });

    localStorage.setItem(
        "skillupQuizHistory",
        JSON.stringify(quizHistory)
    );

    quizArea.hidden = true;
    quizResult.hidden = false;

    document.getElementById("resultSubject").textContent =
        `${currentSubject.toUpperCase()} Quiz`;

    document.getElementById("finalScore").textContent =
        `${correct}/${total}`;

    document.getElementById("correctAnswers").textContent = correct;

    document.getElementById("wrongAnswers").textContent = wrong;

    document.getElementById("finalPercentage").textContent =
        `${percentage}%`;

    showAnswerReview(questions);

}


// ==========================================
// ANSWER REVIEW
// ==========================================

function showAnswerReview(questions) {

    const reviewContainer = document.getElementById("answerReview");

    reviewContainer.innerHTML = "<h2>Answer Review</h2>";

    questions.forEach((question, index) => {

        const userAnswer = selectedAnswers[index];
        const isCorrect = userAnswer === question.answer;

        const reviewItem = document.createElement("div");

        reviewItem.className = isCorrect
            ? "review-item review-correct"
            : "review-item review-wrong";

        const questionHeading = document.createElement("h3");

        questionHeading.textContent =
            `${index + 1}. ${question.question}`;

        const yourAnswer = document.createElement("p");

        yourAnswer.textContent =
            userAnswer === undefined
                ? "Your answer: Not answered"
                : `Your answer: ${question.options[userAnswer]}`;

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            `Correct answer: ${question.options[question.answer]}`;

        const explanation = document.createElement("p");

        explanation.textContent =
            `Explanation: ${question.explanation || "No explanation available."}`;

        reviewItem.appendChild(questionHeading);
        reviewItem.appendChild(yourAnswer);
        reviewItem.appendChild(correctAnswer);
        reviewItem.appendChild(explanation);

        reviewContainer.appendChild(reviewItem);

    });

}


// ==========================================
// RETRY QUIZ
// ==========================================

function retryQuiz() {
    startQuiz(currentSubject);
}


// ==========================================
// EVENT LISTENERS
// ==========================================

document.querySelectorAll(".subject-card").forEach(button => {

    button.addEventListener("click", () => {

        const subject = button.dataset.subject;

        startQuiz(subject);

    });

});

nextBtn.addEventListener("click", nextQuestion);

previousBtn.addEventListener("click", previousQuestion);

submitQuizBtn.addEventListener("click", submitQuiz);

document.getElementById("retryQuizBtn")
    .addEventListener("click", retryQuiz);


console.log("Learning Platform Quiz System Loaded!");