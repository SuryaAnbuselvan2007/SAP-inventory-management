document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("adminForm");
    const list = document.getElementById("adminList");
    const emptyState = document.getElementById("emptyAdmins");
    const message = document.getElementById("adminMessage");
    const storageKey = "smartstockAdminProfiles";

    function readAdmins() {
        return JSON.parse(localStorage.getItem(storageKey) || "[]");
    }

    function renderAdmins() {
        const admins = readAdmins();
        list.innerHTML = admins.map(function (admin) {
            return "<tr><td>" + escapeHTML(admin.name) + "</td><td>" +
                escapeHTML(admin.username) + "</td><td>" +
                escapeHTML(admin.email) + "</td></tr>";
        }).join("");
        emptyState.hidden = admins.length > 0;
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[character];
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const values = new FormData(form);
        const password = String(values.get("password") || "");
        const confirmPassword = String(values.get("confirmPassword") || "");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        const admins = readAdmins();
        const username = String(values.get("username")).trim();
        if (admins.some(function (admin) {
            return admin.username.toLowerCase() === username.toLowerCase();
        })) {
            message.textContent = "That username already exists.";
            return;
        }

        admins.push({
            name: String(values.get("name")).trim(),
            username: username,
            email: String(values.get("email")).trim()
        });
        localStorage.setItem(storageKey, JSON.stringify(admins));
        form.reset();
        message.textContent = "Administrator profile created.";
        renderAdmins();
    });

    renderAdmins();
});
