document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const message = document.getElementById("authMessage");
    const title = document.getElementById("authTitle");
    const description = document.getElementById("authDescription");

    if (new URLSearchParams(window.location.search).has("logout")) {
        sessionStorage.removeItem("smartstockUser");
        message.textContent = "You have been signed out.";
    }

    document.querySelectorAll("[data-auth-tab]").forEach(function (tab) {
        tab.addEventListener("click", function () {
            const isRegister = this.dataset.authTab === "register";
            loginForm.hidden = isRegister;
            registerForm.hidden = !isRegister;
            message.textContent = "";
            title.textContent = isRegister ? "Create your account" : "Welcome back";
            description.textContent = isRegister
                ? "Enter your details to create a demo user profile."
                : "Sign in to continue to your inventory workspace.";
            document.querySelectorAll("[data-auth-tab]").forEach(function (item) {
                item.classList.toggle("active", item === tab);
            });
        });
    });

    function continueToDashboard(form) {
        const formData = new FormData(form);
        const username = String(formData.get("username") || "").trim();
        const email = String(formData.get("email") || "").trim();

        if (!username || !email) {
            message.textContent = "Enter both a username and email address.";
            return;
        }

        sessionStorage.setItem("smartstockUser", JSON.stringify({ username: username, email: email }));
        window.location.href = "index.html#dashboard";
    }

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        continueToDashboard(loginForm);
    });

    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();
        continueToDashboard(registerForm);
    });
});
