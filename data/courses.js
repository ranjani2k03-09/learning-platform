const skillUpCourses = [
    {
        id: "python",
        title: "Python Programming",
        category: "Programming",
        level: "Beginner",
        duration: "6 Weeks",
        icon: "🐍",
        description: "Learn Python from the basics, including variables, conditions, loops, functions and problem solving.",
        topics: [
            "Introduction to Python",
            "Variables and Data Types",
            "Conditional Statements",
            "Loops",
            "Functions",
            "Basic Projects"
        ]
    },
    {
        id: "java",
        title: "Java Fundamentals",
        category: "Programming",
        level: "Beginner",
        duration: "8 Weeks",
        icon: "☕",
        description: "Understand Java programming, object-oriented concepts, classes, objects and basic applications.",
        topics: [
            "Introduction to Java",
            "Data Types and Variables",
            "Control Statements",
            "Arrays and Strings",
            "Classes and Objects",
            "Object-Oriented Programming"
        ]
    },
    {
        id: "web",
        title: "HTML & CSS",
        category: "Web Development",
        level: "Beginner",
        duration: "4 Weeks",
        icon: "🌐",
        description: "Learn to create attractive and responsive websites using HTML and CSS.",
        topics: [
            "HTML Basics",
            "HTML Forms",
            "CSS Fundamentals",
            "Layouts and Flexbox",
            "Responsive Design",
            "Website Project"
        ]
    },
    {
        id: "javascript",
        title: "JavaScript Essentials",
        category: "Web Development",
        level: "Intermediate",
        duration: "6 Weeks",
        icon: "⚡",
        description: "Make websites interactive using JavaScript, events, functions and DOM manipulation.",
        topics: [
            "JavaScript Basics",
            "Variables and Functions",
            "Arrays and Objects",
            "DOM Manipulation",
            "Events",
            "Mini Projects"
        ]
    },
    {
        id: "ai",
        title: "Artificial Intelligence",
        category: "Artificial Intelligence",
        level: "Beginner",
        duration: "5 Weeks",
        icon: "🤖",
        description: "Explore artificial intelligence, machine learning basics and real-world applications.",
        topics: [
            "Introduction to AI",
            "Types of AI",
            "Machine Learning Basics",
            "AI Applications",
            "Responsible AI",
            "AI Mini Project"
        ]
    },
    {
        id: "python-data",
        title: "Python for Data Science",
        category: "Data Science",
        level: "Intermediate",
        duration: "7 Weeks",
        icon: "📊",
        description: "Discover how Python can be used for data analysis, visualization and working with datasets.",
        topics: [
            "Python Refresher",
            "Introduction to Data",
            "Working with Tables",
            "Data Cleaning Concepts",
            "Data Visualization",
            "Mini Data Project"
        ]
    }
];
// ========================================
// ADMIN AND STUDENT COURSE INTEGRATION
// ========================================

const savedAdminCourses = localStorage.getItem("skillupAdminCourses");

if (savedAdminCourses !== null) {

    try {

        const adminCourses = JSON.parse(savedAdminCourses);

        if (Array.isArray(adminCourses)) {

            const originalCourses = [...skillUpCourses];

            const syncedCourses = adminCourses.map(course => {

                const originalCourse = originalCourses.find(
                    item => item.id === course.id
                );

                return {
                    ...originalCourse,
                    ...course,

                    icon: course.icon || originalCourse?.icon || "📘",

                    topics:
                        course.topics?.length
                            ? course.topics
                            : originalCourse?.topics || [
                                "Introduction",
                                "Basic Concepts",
                                "Important Topics",
                                "Practical Examples",
                                "Practice",
                                "Mini Project"
                            ]
                };

            });

            // UPDATE STUDENT COURSE LIST
            skillUpCourses.splice(
                0,
                skillUpCourses.length,
                ...syncedCourses
            );

        }

    } catch (error) {

        console.error("Course integration error:", error);

    }

}

console.log("Admin and Student Courses Connected!");