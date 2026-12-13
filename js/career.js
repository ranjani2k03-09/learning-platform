// SKILLUP CAREER GUIDANCE SYSTEM

const careerRoadmaps = {

    developer: {
        title: "💻 Software Developer Roadmap",
        steps: [
            ["Step 1: Programming Basics", "Learn C, Java or Python, variables, loops and functions."],
            ["Step 2: Data Structures", "Understand arrays, strings, stacks, queues and linked lists."],
            ["Step 3: Problem Solving", "Practice coding challenges and logical thinking."],
            ["Step 4: Database", "Learn SQL, DBMS and database management."],
            ["Step 5: Development Projects", "Build real-world applications and upload them to GitHub."],
            ["Step 6: Interview Preparation", "Practice DSA, technical questions and mock interviews."]
        ]
    },

    ai: {
        title: "🤖 AI Engineer Roadmap",
        steps: [
            ["Step 1: Python", "Learn Python programming and its libraries."],
            ["Step 2: Mathematics", "Understand basic statistics, probability and linear algebra."],
            ["Step 3: Data Handling", "Learn NumPy, Pandas and data visualization."],
            ["Step 4: Machine Learning", "Study supervised and unsupervised learning."],
            ["Step 5: Deep Learning", "Explore neural networks and deep learning concepts."],
            ["Step 6: AI Projects", "Build AI applications and create a project portfolio."]
        ]
    },

    data: {
        title: "📊 Data Scientist Roadmap",
        steps: [
            ["Step 1: Python", "Learn Python basics and programming concepts."],
            ["Step 2: Statistics", "Study probability, averages and statistical analysis."],
            ["Step 3: Data Analysis", "Learn NumPy and Pandas."],
            ["Step 4: Visualization", "Explore Matplotlib and data visualization."],
            ["Step 5: Machine Learning", "Understand prediction and classification models."],
            ["Step 6: Portfolio", "Complete data analysis projects and publish them."]
        ]
    },

    web: {
        title: "🌐 Web Developer Roadmap",
        steps: [
            ["Step 1: HTML", "Learn webpage structure, forms and semantic elements."],
            ["Step 2: CSS", "Learn styling, Flexbox, Grid and responsive design."],
            ["Step 3: JavaScript", "Understand functions, events and DOM manipulation."],
            ["Step 4: Git and GitHub", "Learn version control and project management."],
            ["Step 5: Advanced Development", "Explore APIs and frontend frameworks."],
            ["Step 6: Projects", "Build responsive websites and deploy them online."]
        ]
    }

};

// DISPLAY SELECTED ROADMAP

function showCareer(careerName) {

    const career = careerRoadmaps[careerName];

    if (!career) return;

    const roadmapSection = document.getElementById("roadmapSection");
    const roadmapTitle = document.getElementById("roadmapTitle");
    const roadmapContent = document.getElementById("roadmapContent");

    roadmapTitle.textContent = career.title;

    roadmapContent.innerHTML = "";

    career.steps.forEach(step => {

        const stepCard = document.createElement("div");

        stepCard.className = "roadmap-step";

        const heading = document.createElement("h3");
        heading.textContent = step[0];

        const description = document.createElement("p");
        description.textContent = step[1];

        stepCard.appendChild(heading);
        stepCard.appendChild(description);

        roadmapContent.appendChild(stepCard);

    });

    roadmapSection.hidden = false;

    roadmapSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

console.log("SkillUp Career Guidance Loaded Successfully!");