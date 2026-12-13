// REGISTER

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirm = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirm) {
            message.textContent = "Passwords do not match!";
            return;
        }

        if (password.length < 8) {
            message.textContent = "Password must contain at least 8 characters.";
            return;
        }

        const users = JSON.parse(localStorage.getItem("skillupUsers") || "[]");

        if (users.some(user => user.email === email)) {
            message.textContent = "This email is already registered.";
            return;
        }

        // Demo profile only; no password is saved.
        users.push({ name, email });
        localStorage.setItem("skillupUsers", JSON.stringify(users));

        message.textContent = "Account created! Please login.";

        registerForm.reset();
    });
}


// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const users = JSON.parse(localStorage.getItem("skillupUsers") || "[]");
        const user = users.find(item => item.email === email);

        if (!user || !password) {
            message.textContent = "Please register first and enter your password.";
            return;
        }

        localStorage.setItem("skillupCurrentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        window.location.href = "dashboard.html";
    });
}


// FORGOT PASSWORD

const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {
    forgotForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("forgotMessage").textContent =
            "Password reset will be available after Firebase setup.";
    });
}