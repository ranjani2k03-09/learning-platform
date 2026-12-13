// ==========================================
// SKILLUP QUIZ QUESTION DATABASE
// 10 QUESTIONS PER SUBJECT
// ==========================================

const quizQuestions = {

    // ======================================
    // PYTHON – 10 QUESTIONS
    // ======================================

    python: [
        {
            question: "Who developed Python?",
            options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bjarne Stroustrup"],
            answer: 1,
            explanation: "Guido van Rossum created Python."
        },
        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "<!--"],
            answer: 1,
            explanation: "The # symbol is used for single-line comments."
        },
        {
            question: "Which function displays output in Python?",
            options: ["show()", "display()", "print()", "output()"],
            answer: 2,
            explanation: "The print() function displays output."
        },
        {
            question: "Which data type stores True or False?",
            options: ["String", "Integer", "Boolean", "Float"],
            answer: 2,
            explanation: "Boolean stores True or False values."
        },
        {
            question: "Which keyword is used to define a function?",
            options: ["function", "def", "fun", "define"],
            answer: 1,
            explanation: "The def keyword defines a function in Python."
        },
        {
            question: "Which operator is used for exponentiation?",
            options: ["^", "**", "//", "%"],
            answer: 1,
            explanation: "The ** operator performs exponentiation."
        },
        {
            question: "Which collection uses key-value pairs?",
            options: ["List", "Tuple", "Dictionary", "Set"],
            answer: 2,
            explanation: "A dictionary stores data as key-value pairs."
        },
        {
            question: "Which loop is commonly used to iterate over a sequence?",
            options: ["for", "repeat", "do", "switch"],
            answer: 0,
            explanation: "A for loop iterates over sequences."
        },
        {
            question: "What is the output of 5 + 3?",
            options: ["53", "2", "8", "15"],
            answer: 2,
            explanation: "The addition of 5 and 3 is 8."
        },
        {
            question: "Which file extension is used for Python files?",
            options: [".java", ".html", ".py", ".css"],
            answer: 2,
            explanation: "Python source files commonly use the .py extension."
        }
    ],

    // ======================================
    // JAVA – 10 QUESTIONS
    // ======================================

    java: [
        {
            question: "Who developed Java?",
            options: ["James Gosling", "Guido van Rossum", "Dennis Ritchie", "Bill Gates"],
            answer: 0,
            explanation: "James Gosling led the development of Java."
        },
        {
            question: "Which keyword is used to create a class in Java?",
            options: ["function", "class", "define", "object"],
            answer: 1,
            explanation: "The class keyword declares a class."
        },
        {
            question: "Which method is the entry point of a Java application?",
            options: ["start()", "run()", "main()", "execute()"],
            answer: 2,
            explanation: "The main() method is the standard entry point."
        },
        {
            question: "Which data type stores whole numbers?",
            options: ["int", "float", "char", "boolean"],
            answer: 0,
            explanation: "The int data type stores integer values."
        },
        {
            question: "Which keyword creates an object?",
            options: ["class", "new", "this", "static"],
            answer: 1,
            explanation: "The new keyword creates an object."
        },
        {
            question: "Which symbol ends a Java statement?",
            options: [":", ".", ";", ","],
            answer: 2,
            explanation: "Java statements generally end with a semicolon."
        },
        {
            question: "Which concept allows a class to inherit another class?",
            options: ["Encapsulation", "Inheritance", "Abstraction", "Compilation"],
            answer: 1,
            explanation: "Inheritance allows a class to acquire properties and methods from another class."
        },
        {
            question: "Which keyword is used to inherit a class?",
            options: ["implements", "extends", "inherits", "super"],
            answer: 1,
            explanation: "The extends keyword is used for class inheritance."
        },
        {
            question: "Which data type stores a single character?",
            options: ["String", "int", "char", "double"],
            answer: 2,
            explanation: "The char data type stores a single character."
        },
        {
            question: "Which file extension is used for Java source files?",
            options: [".py", ".js", ".java", ".html"],
            answer: 2,
            explanation: "Java source files use the .java extension."
        }
    ],

    // ======================================
    // HTML – 10 QUESTIONS
    // ======================================

    html: [
        {
            question: "What does HTML stand for?",
            options: [
                "HyperText Markup Language",
                "HighText Machine Language",
                "HyperTool Multi Language",
                "HomeText Markup Language"
            ],
            answer: 0,
            explanation: "HTML stands for HyperText Markup Language."
        },
        {
            question: "Which tag creates the largest heading?",
            options: ["<h6>", "<head>", "<h1>", "<heading>"],
            answer: 2,
            explanation: "The h1 element represents the highest-level heading."
        },
        {
            question: "Which tag creates a paragraph?",
            options: ["<para>", "<p>", "<text>", "<pg>"],
            answer: 1,
            explanation: "The p tag defines a paragraph."
        },
        {
            question: "Which tag inserts an image?",
            options: ["<image>", "<img>", "<picturetext>", "<src>"],
            answer: 1,
            explanation: "The img tag embeds an image."
        },
        {
            question: "Which attribute specifies an image location?",
            options: ["href", "alt", "src", "link"],
            answer: 2,
            explanation: "The src attribute specifies the image source."
        },
        {
            question: "Which tag creates a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: 1,
            explanation: "The a tag creates hyperlinks."
        },
        {
            question: "Which tag creates an unordered list?",
            options: ["<ol>", "<li>", "<ul>", "<list>"],
            answer: 2,
            explanation: "The ul tag creates an unordered list."
        },
        {
            question: "Which tag creates a line break?",
            options: ["<break>", "<br>", "<lb>", "<line>"],
            answer: 1,
            explanation: "The br tag creates a line break."
        },
        {
            question: "Which tag defines the page title?",
            options: ["<meta>", "<body>", "<title>", "<header>"],
            answer: 2,
            explanation: "The title tag defines the document title."
        },
        {
            question: "Which tag contains visible page content?",
            options: ["<head>", "<body>", "<title>", "<meta>"],
            answer: 1,
            explanation: "The body element contains the visible page content."
        }
    ],

    // ======================================
    // CSS – 10 QUESTIONS
    // ======================================

    css: [
        {
            question: "What does CSS stand for?",
            options: [
                "Computer Style Sheets",
                "Cascading Style Sheets",
                "Creative Style System",
                "Colorful Style Sheets"
            ],
            answer: 1,
            explanation: "CSS stands for Cascading Style Sheets."
        },
        {
            question: "Which property changes text color?",
            options: ["font-color", "text-color", "color", "background"],
            answer: 2,
            explanation: "The color property changes text color."
        },
        {
            question: "Which property changes the background color?",
            options: ["background-color", "color", "font-style", "border"],
            answer: 0,
            explanation: "The background-color property sets an element's background color."
        },
        {
            question: "Which symbol selects a class in CSS?",
            options: ["#", ".", "*", "&"],
            answer: 1,
            explanation: "A period selects a class."
        },
        {
            question: "Which symbol selects an ID in CSS?",
            options: [".", "#", "@", "$"],
            answer: 1,
            explanation: "The # symbol selects an ID."
        },
        {
            question: "Which property changes text size?",
            options: ["font-size", "text-style", "font-weight", "size"],
            answer: 0,
            explanation: "The font-size property changes text size."
        },
        {
            question: "Which property adds space inside an element's border?",
            options: ["margin", "padding", "outline", "gap"],
            answer: 1,
            explanation: "Padding creates space inside an element's border."
        },
        {
            question: "Which property adds space outside an element's border?",
            options: ["padding", "margin", "width", "height"],
            answer: 1,
            explanation: "Margin creates space outside an element's border."
        },
        {
            question: "Which CSS layout system is one-dimensional?",
            options: ["Grid", "Flexbox", "Table", "Float"],
            answer: 1,
            explanation: "Flexbox is designed for one-dimensional layouts."
        },
        {
            question: "Which property makes text bold?",
            options: ["font-weight", "font-size", "text-align", "font-family"],
            answer: 0,
            explanation: "The font-weight property controls text thickness."
        }
    ],

    // ======================================
    // JAVASCRIPT – 10 QUESTIONS
    // ======================================

    javascript: [
        {
            question: "Which keyword declares a block-scoped variable?",
            options: ["var", "let", "print", "define"],
            answer: 1,
            explanation: "The let keyword declares a block-scoped variable."
        },
        {
            question: "Which function displays a message in the browser console?",
            options: ["print()", "show()", "console.log()", "display()"],
            answer: 2,
            explanation: "console.log() writes messages to the browser console."
        },
        {
            question: "Which symbol is used for single-line comments?",
            options: ["#", "//", "<!--", "**"],
            answer: 1,
            explanation: "Two forward slashes begin a single-line comment."
        },
        {
            question: "Which method selects an element by its ID?",
            options: [
                "getElementById()",
                "getClass()",
                "selectId()",
                "findElement()"
            ],
            answer: 0,
            explanation: "document.getElementById() selects an element by ID."
        },
        {
            question: "Which data type represents True or False?",
            options: ["String", "Number", "Boolean", "Object"],
            answer: 2,
            explanation: "Boolean values are true and false."
        },
        {
            question: "Which operator checks strict equality?",
            options: ["=", "==", "===", "!="],
            answer: 2,
            explanation: "The === operator checks equality without type conversion."
        },
        {
            question: "Which keyword defines a function?",
            options: ["method", "function", "define", "func"],
            answer: 1,
            explanation: "The function keyword declares a function."
        },
        {
            question: "Which method adds an item to the end of an array?",
            options: ["pop()", "shift()", "push()", "remove()"],
            answer: 2,
            explanation: "The push() method adds an item to the end of an array."
        },
        {
            question: "Which event occurs when a user clicks an element?",
            options: ["mouseover", "click", "change", "load"],
            answer: 1,
            explanation: "The click event occurs when an element is clicked."
        },
        {
            question: "Which file extension is commonly used for JavaScript files?",
            options: [".css", ".java", ".js", ".py"],
            answer: 2,
            explanation: "JavaScript files commonly use the .js extension."
        }
    ]

};

console.log("SkillUp Quiz Questions Loaded Successfully!");