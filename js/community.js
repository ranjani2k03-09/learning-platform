// SKILLUP COMMUNITY SYSTEM

const postStorageKey = "skillupCommunityPosts";

// GET CURRENT STUDENT
const currentUser = JSON.parse(
    localStorage.getItem("skillupCurrentUser") || "null"
);

if (!currentUser) {
    window.location.href = "login.html";
}

// GET SAVED POSTS
function getPosts() {
    return JSON.parse(
        localStorage.getItem(postStorageKey) || "[]"
    );
}

// SAVE POSTS
function savePosts(posts) {
    localStorage.setItem(
        postStorageKey,
        JSON.stringify(posts)
    );
}

// CREATE DISCUSSION
const postForm = document.getElementById("postForm");

postForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("postTitle").value.trim();
    const category = document.getElementById("postCategory").value;
    const content = document.getElementById("postContent").value.trim();

    if (!title || !category || !content) {
        alert("Please complete all fields.");
        return;
    }

    const posts = getPosts();

    const newPost = {
        id: Date.now().toString(),
        title: title,
        category: category,
        content: content,
        author: currentUser.name || "Student",
        authorId: currentUser.email || currentUser.name,
        likes: [],
        date: new Date().toLocaleString()
    };

    posts.unshift(newPost);

    savePosts(posts);

    postForm.reset();

    displayPosts();

    alert("Discussion published successfully!");
});

// DISPLAY DISCUSSIONS
function displayPosts() {

    const discussionList = document.getElementById("discussionList");

    const selectedCategory =
        document.getElementById("categoryFilter").value;

    let posts = getPosts();

    if (selectedCategory !== "All") {
        posts = posts.filter(
            post => post.category === selectedCategory
        );
    }

    discussionList.innerHTML = "";

    if (posts.length === 0) {
        discussionList.innerHTML = `
            <p class="empty-message">
                No discussions yet. Start the first discussion!
            </p>
        `;
        return;
    }

    posts.forEach(post => {

        const postCard = document.createElement("article");
        postCard.className = "post-card";

        const title = document.createElement("h3");
        title.textContent = post.title;

        const category = document.createElement("span");
        category.className = "post-category";
        category.textContent = post.category;

        const content = document.createElement("p");
        content.className = "post-content";
        content.textContent = post.content;

        const meta = document.createElement("p");
        meta.className = "post-meta";
        meta.textContent = `Posted by ${post.author} • ${post.date}`;

        const actions = document.createElement("div");
        actions.className = "post-actions";

        const likeButton = document.createElement("button");
        const liked = post.likes.includes(currentUser.email || currentUser.name);

        likeButton.textContent =
            `${liked ? "❤️" : "🤍"} Like (${post.likes.length})`;

        likeButton.addEventListener("click", function() {
            toggleLike(post.id);
        });

        actions.appendChild(likeButton);

        if (
            post.authorId === (currentUser.email || currentUser.name)
        ) {
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "🗑 Delete";

            deleteButton.addEventListener("click", function() {
                deletePost(post.id);
            });

            actions.appendChild(deleteButton);
        }

        postCard.appendChild(title);
        postCard.appendChild(category);
        postCard.appendChild(content);
        postCard.appendChild(meta);
        postCard.appendChild(actions);

        discussionList.appendChild(postCard);

    });
}

// LIKE / UNLIKE
function toggleLike(postId) {

    const posts = getPosts();

    const post = posts.find(item => item.id === postId);

    if (!post) return;

    if (!Array.isArray(post.likes)) {
        post.likes = [];
    }

    const userId = currentUser.email || currentUser.name;

    if (post.likes.includes(userId)) {
        post.likes = post.likes.filter(id => id !== userId);
    } else {
        post.likes.push(userId);
    }

    savePosts(posts);

    displayPosts();
}

// DELETE DISCUSSION
function deletePost(postId) {

    const confirmed = confirm(
        "Are you sure you want to delete this discussion?"
    );

    if (!confirmed) return;

    const posts = getPosts();

    const updatedPosts = posts.filter(post =>
        !(post.id === postId &&
          post.authorId === (currentUser.email || currentUser.name))
    );

    savePosts(updatedPosts);

    displayPosts();
}

// CATEGORY FILTER
document.getElementById("categoryFilter")
    .addEventListener("change", displayPosts);

// INITIAL LOAD
displayPosts();

console.log("SkillUp Community Loaded Successfully!");