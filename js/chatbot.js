// ==========================================
// SKILLUP AI ASSISTANT
// ==========================================

// HTML ELEMENTS

const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const clearChatBtn = document.getElementById("clearChat");
const suggestionButtons = document.querySelectorAll(".suggestion-btn");


// ==========================================
// ADD MESSAGE TO CHAT
// ==========================================

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", sender + "-message");

    if (sender === "bot") {

        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = "🤖";

        messageDiv.appendChild(avatar);
    }

    const content = document.createElement("div");
    content.className = "message-content";
    content.textContent = message;

    messageDiv.appendChild(content);

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// ==========================================
// DEMO AI RESPONSE SYSTEM
// ==========================================

function generateResponse(question) {

    const text = question.toLowerCase();

    // PYTHON

    if (text.includes("python")) {
        return "Python is a beginner-friendly programming language. It is used in AI, Data Science, automation and web development. Example: print('Hello World') displays Hello World.";
    }

    // JAVA

    if (text.includes("java")) {
        return "Java is an object-oriented programming language. It is used to develop applications, web systems and enterprise software. Example: System.out.println('Hello World');";
    }

    // HTML

    if (text.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to create the structure of web pages using elements such as headings, paragraphs, images and links.";
    }

    // CSS

    if (text.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It is used to style websites with colors, layouts, fonts, spacing and responsive designs.";
    }

    // JAVASCRIPT

    if (text.includes("javascript") || text.includes("js")) {
        return "JavaScript makes websites interactive. It can handle button clicks, form submissions, animations and dynamic content.";
    }

    // QUIZ

    if (text.includes("quiz")) {
        return "Let's practise! Which language is commonly used for web page structure? A) CSS  B) HTML  C) Java  D) Python. Try answering!";
    }

    // CAREER

    if (text.includes("career") || text.includes("job")) {
        return "For a career in IT, start with programming fundamentals, problem solving, communication skills and projects. Explore roles like Software Developer, Data Analyst and AI Engineer.";
    }

    // AI

    if (text.includes("artificial intelligence") || text.includes(" ai")) {
        return "Artificial Intelligence (AI) is a field of computer science that develops systems capable of performing tasks that usually require human intelligence, such as understanding language and recognizing patterns.";
    }

    // STUDY HELP

    if (
        text.includes("study") ||
        text.includes("learn") ||
        text.includes("exam")
    ) {
        return "Here is a simple study tip: Choose one topic, understand the basics, practise examples and revise regularly. Consistent practice helps you improve!";
    }

    // GREETING

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {
        return "Hello! Welcome to SkillUp AI. I can help you with programming, studies, quizzes and career guidance. What would you like to explore?";
    }

    // THANK YOU

    if (
        text.includes("thank") ||
        text.includes("thanks")
    ) {
        return "You're welcome! Keep learning and growing with SkillUp. 😊";
    }

    // DEFAULT RESPONSE

    return "That's an interesting question! I'm currently a demo assistant. Try asking me about Python, Java, HTML, CSS, JavaScript, quizzes or career guidance.";
}


// ==========================================
// SEND MESSAGE
// ==========================================

function sendMessage(message) {

    const question = message.trim();

    if (question === "") {
        return;
    }

    // Display user message

    addMessage(question, "user");

    // Clear input

    userInput.value = "";

    // Generate demo response

    setTimeout(() => {

        const response = generateResponse(question);

        addMessage(response, "bot");

    }, 500);
}


// ==========================================
// FORM SUBMISSION
// ==========================================

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendMessage(userInput.value);

});


// ==========================================
// SUGGESTED QUESTIONS
// ==========================================

suggestionButtons.forEach(button => {

    button.addEventListener("click", function() {

        sendMessage(button.textContent);

    });

});


// ==========================================
// CLEAR CHAT
// ==========================================

clearChatBtn.addEventListener("click", function() {

    chatMessages.innerHTML = "";

    addMessage(
        "Hello! Welcome to SkillUp. What would you like to learn today?",
        "bot"
    );

});


// ==========================================
// INITIAL MESSAGE
// ==========================================

console.log("SkillUp AI Assistant loaded successfully!");