const pages = {
    materials: {
        title: "Materials",
        description: "Maintain material details, stock levels, and reorder points.",
        columns: ["Material ID", "Description", "Category", "Stock", "Reorder Level", "Status"],
        fields: ["Material ID", "Description", "Category", "Stock", "Reorder Level", "Status"],
        rows: [
            ["MAT-1001", "Steel Sheets", "Raw Material", "12 EA", "50 EA", "Critical"],
            ["MAT-1008", "Copper Wire", "Raw Material", "24 KG", "40 KG", "Low Stock"],
            ["MAT-1015", "Industrial Bolts", "Components", "18 EA", "30 EA", "Low Stock"],
            ["MAT-1022", "Machine Parts", "Components", "175 EA", "40 EA", "In Stock"]
        ]
    },
    vendors: {
        title: "Vendors",
        description: "Manage supplier contacts and purchasing relationships.",
        columns: ["Vendor ID", "Vendor Name", "Contact", "Email", "Lead Time", "Status"],
        fields: ["Vendor ID", "Vendor Name", "Contact", "Email", "Lead Time", "Status"],
        rows: [
            ["VEN-001", "Apex Steel Traders", "+91 98765 43210", "sales@apexsteel.example", "7 days", "Active"],
            ["VEN-002", "Copperline Industries", "+91 98765 43211", "orders@copperline.example", "10 days", "Active"],
            ["VEN-003", "Precision Parts Co.", "+91 98765 43212", "contact@precision.example", "14 days", "Active"]
        ]
    },
    requisitions: {
        title: "Purchase Requisitions",
        description: "Review internal requests for materials and supplies.",
        columns: ["Requisition ID", "Material", "Requested By", "Quantity", "Date", "Status"],
        fields: ["Requisition ID", "Material", "Requested By", "Quantity", "Date", "Status"],
        rows: [
            ["PR-2026-0041", "Steel Sheets", "A. Sharma", "100 EA", "08 Dec 2026", "Pending"],
            ["PR-2026-0042", "Copper Wire", "R. Mehta", "60 KG", "08 Dec 2026", "Pending"],
            ["PR-2026-0043", "Machine Parts", "K. Rao", "25 EA", "07 Dec 2026", "Pending"]
        ]
    },
    orders: {
        title: "Purchase Orders",
        description: "Track purchase orders and their fulfillment status.",
        columns: ["Order ID", "Vendor", "Material", "Order Date", "Delivery Date", "Status"],
        fields: ["Order ID", "Vendor", "Material", "Order Date", "Delivery Date", "Status"],
        rows: [
            ["PO-2026-0034", "Apex Steel Traders", "Industrial Bolts", "05 Dec 2026", "12 Dec 2026", "Processing"],
            ["PO-2026-0033", "Copperline Industries", "Copper Wire", "02 Dec 2026", "12 Dec 2026", "Pending"],
            ["PO-2026-0032", "Precision Parts Co.", "Machine Parts", "28 Nov 2026", "06 Dec 2026", "Completed"]
        ]
    },
    inventory: {
        title: "Stock Overview",
        description: "Review available quantities across inventory locations.",
        columns: ["Material ID", "Material", "Warehouse", "Available", "Reserved", "Status"],
        fields: ["Material ID", "Material", "Warehouse", "Available", "Reserved", "Status"],
        rows: [
            ["MAT-1001", "Steel Sheets", "Central Warehouse", "12 EA", "5 EA", "Critical"],
            ["MAT-1008", "Copper Wire", "North Warehouse", "24 KG", "8 KG", "Low Stock"],
            ["MAT-1015", "Industrial Bolts", "Central Warehouse", "18 EA", "0 EA", "Low Stock"],
            ["MAT-1022", "Machine Parts", "South Warehouse", "175 EA", "20 EA", "In Stock"]
        ]
    },
    "goods-receipt": {
        title: "Goods Receipt",
        description: "Record incoming materials and the warehouse receiving them.",
        columns: ["Document ID", "Material", "Warehouse", "Quantity", "Date", "Reference"],
        fields: ["Document ID", "Material", "Warehouse", "Quantity", "Date", "Reference"],
        rows: [
            ["GR-2026-0012", "Steel Sheets", "Central Warehouse", "+100 EA", "08 Dec 2026", "PO-2026-0031"],
            ["GR-2026-0011", "Machine Parts", "South Warehouse", "+75 EA", "07 Dec 2026", "PO-2026-0032"]
        ]
    },
    "goods-issue": {
        title: "Goods Issue",
        description: "Record materials issued from stock for internal use.",
        columns: ["Document ID", "Material", "Warehouse", "Quantity", "Date", "Issued To"],
        fields: ["Document ID", "Material", "Warehouse", "Quantity", "Date", "Issued To"],
        rows: [
            ["GI-2026-0008", "Copper Wire", "North Warehouse", "-25 KG", "08 Dec 2026", "Production"],
            ["GI-2026-0007", "Industrial Bolts", "Central Warehouse", "-12 EA", "06 Dec 2026", "Assembly"]
        ]
    },
    warehouse: {
        title: "Warehouse",
        description: "View warehouse locations, capacity, and operational status.",
        columns: ["Warehouse ID", "Warehouse", "Location", "Capacity", "Utilization", "Status"],
        fields: ["Warehouse ID", "Warehouse", "Location", "Capacity", "Utilization", "Status"],
        rows: [
            ["WH-01", "Central Warehouse", "Mumbai", "10,000 units", "72%", "Operational"],
            ["WH-02", "North Warehouse", "Delhi", "7,500 units", "58%", "Operational"],
            ["WH-03", "South Warehouse", "Bengaluru", "6,000 units", "84%", "Operational"]
        ]
    },
    reports: {
        title: "Reports",
        description: "Browse the latest inventory and procurement summaries.",
        columns: ["Report", "Description", "Last Updated", "Status"],
        rows: [
            ["Stock Summary", "On-hand quantities grouped by material and warehouse.", "08 Dec 2026", "Ready"],
            ["Procurement Activity", "Purchase orders and requisitions by status.", "08 Dec 2026", "Ready"],
            ["Goods Movement", "Goods receipts and issues for the selected period.", "08 Dec 2026", "Ready"]
        ]
    },
    alerts: {
        title: "Stock Alerts",
        description: "Prioritize materials that are at or below their reorder level.",
        columns: ["Material ID", "Material", "Available", "Reorder Level", "Priority", "Action"],
        rows: [
            ["MAT-1001", "Steel Sheets", "12 EA", "50 EA", "Critical", "Create requisition"],
            ["MAT-1008", "Copper Wire", "24 KG", "40 KG", "Low", "Create requisition"],
            ["MAT-1015", "Industrial Bolts", "18 EA", "30 EA", "Low", "Create requisition"]
        ]
    },
    administration: {
        title: "Administration",
        description: "Create and manage system administrator profiles.",
        customContent: `
            <div class="panel settings-panel">
                <h3>System Administrators</h3>
                <p>Create administrator profiles in the separate admin console.</p>
                <a class="export-btn settings-link" href="system-admin.html">Open Administrator Console</a>
                <p class="form-note">This standalone demo does not authenticate or securely store accounts.</p>
            </div>`
    },
    help: {
        title: "Help Center",
        description: "Quick guidance for common inventory management tasks.",
        columns: ["Topic", "Guide"],
        rows: [
            ["Add a material", "Open Materials and select Add material. Complete the form and save."],
            ["Receive stock", "Open Goods Receipt and enter the document, material, location, and quantity."],
            ["Find a record", "Use the search field in the top bar to filter the visible table."],
            ["Export a table", "Select Export CSV above a table to download its current rows."]
        ]
    },
    profile: {
        title: "My Profile",
        description: "Your current workspace profile.",
        columns: ["Profile Field", "Value"],
        rows: [
            ["Name", "System Admin"],
            ["Role", "Administrator"],
            ["Access", "Inventory and procurement workspace"]
        ]
    },
    settings: {
        title: "Settings",
        description: "Personalize appearance and application preferences.",
        customContent: `
            <div class="panel settings-panel">
                <h3>Appearance</h3>
                <label class="setting-row" for="themeSelect">
                    <span><strong>Color theme</strong><small>Choose light, dark, or high-contrast colors.</small></span>
                    <select id="themeSelect">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="contrast">High contrast</option>
                    </select>
                </label>
                <label class="setting-row" for="compactMode">
                    <span><strong>Compact layout</strong><small>Reduce spacing across dashboard cards and tables.</small></span>
                    <input type="checkbox" id="compactMode">
                </label>
                <h3 class="settings-section-title">Preferences</h3>
                <label class="setting-row" for="notificationsToggle">
                    <span><strong>Notifications</strong><small>Show inventory and purchasing notifications.</small></span>
                    <input type="checkbox" id="notificationsToggle">
                </label>
                <label class="setting-row" for="currencySelect">
                    <span><strong>Default currency</strong><small>Currency used for displayed purchase values.</small></span>
                    <select id="currencySelect">
                        <option value="INR">INR (₹)</option>
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                    </select>
                </label>
                <p class="form-note">Preferences are saved in this browser on this device.</p>
            </div>`
    },
    logout: {
        title: "Logout",
        description: "This standalone demo does not use a signed-in account.",
        columns: ["Session", "Status"],
        rows: [
            ["SmartStock demo session", "No account session is active."]
        ]
    },
    about: {
        title: "About SmartStock",
        description: "Inventory and procurement management dashboard.",
        customContent: `
            <div class="panel settings-panel about-panel">
                <div class="brand-icon">S</div>
                <h3>SmartStock</h3>
                <p>SmartStock is an educational inventory and procurement management demo.</p>
                <dl>
                    <div><dt>Version</dt><dd>1.0.0</dd></div>
                    <div><dt>Modules</dt><dd>Materials, vendors, purchasing, inventory, and reports</dd></div>
                    <div><dt>Data</dt><dd>Sample data only; no server or database is connected</dd></div>
                </dl>
                <a class="settings-link" href="account.html">User sign in and account page</a>
            </div>`
    }
};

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

function renderModule(pageId) {
    const dashboard = document.getElementById("dashboard");
    const moduleView = document.getElementById("moduleView");
    const page = pages[pageId];
    const selectedPage = pageId === "dashboard" || !page ? null : page;

    dashboard.hidden = Boolean(selectedPage);
    moduleView.hidden = !selectedPage;

    document.querySelectorAll(".nav-item").forEach(function (item) {
        item.classList.toggle("active", item.getAttribute("href") === "#" + (selectedPage ? pageId : "dashboard"));
    });

    if (!selectedPage) {
        document.querySelector(".breadcrumb strong").textContent = "Dashboard";
        return;
    }

    document.querySelector(".breadcrumb strong").textContent = selectedPage.title;
    document.getElementById("moduleTitle").textContent = selectedPage.title;
    document.getElementById("moduleDescription").textContent = selectedPage.description;
    document.getElementById("moduleDate").textContent = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const content = document.getElementById("moduleContent");
    if (selectedPage.customContent) {
        content.innerHTML = selectedPage.customContent;
        if (pageId === "settings") {
            initializeSettings();
        }
        return;
    }

    const addForm = selectedPage.fields ? `
        <details class="record-form">
            <summary>Add ${escapeHTML(selectedPage.title.replace(/s$/, ""))}</summary>
            <form class="module-add-form">
                <div class="form-fields">
                    ${selectedPage.fields.map(function (field) {
                        return `<label>${escapeHTML(field)}<input name="${escapeHTML(field)}" required></label>`;
                    }).join("")}
                </div>
                <button class="export-btn" type="submit">Save record</button>
            </form>
        </details>` : "";

    content.innerHTML = `
        ${addForm}
        <div class="panel transactions-panel">
            <div class="panel-heading">
                <div>
                    <h3>${escapeHTML(selectedPage.title)} Records</h3>
                    <p>${selectedPage.rows.length} sample records</p>
                </div>
                <button class="export-btn module-export-btn" type="button">↓ Export CSV</button>
            </div>
            <div class="table-wrapper">
                <table class="module-table">
                    <thead><tr>${selectedPage.columns.map(function (column) {
                        return `<th>${escapeHTML(column)}</th>`;
                    }).join("")}</tr></thead>
                    <tbody>${selectedPage.rows.map(function (row) {
                        return `<tr>${row.map(function (value) {
                            return `<td>${escapeHTML(value)}</td>`;
                        }).join("")}</tr>`;
                    }).join("")}</tbody>
                </table>
            </div>
            <div class="table-footer">Sample data for dashboard demonstration</div>
        </div>`;
}

function initializeSettings() {
    const themeSelect = document.getElementById("themeSelect");
    const compactMode = document.getElementById("compactMode");
    const notificationsToggle = document.getElementById("notificationsToggle");
    const currencySelect = document.getElementById("currencySelect");

    themeSelect.value = localStorage.getItem("smartstockTheme") || "light";
    compactMode.checked = localStorage.getItem("smartstockCompact") === "true";
    notificationsToggle.checked = localStorage.getItem("smartstockNotifications") !== "false";
    currencySelect.value = localStorage.getItem("smartstockCurrency") || "INR";

    themeSelect.addEventListener("change", function () {
        applyTheme(this.value);
        localStorage.setItem("smartstockTheme", this.value);
    });
    compactMode.addEventListener("change", function () {
        document.body.classList.toggle("compact-mode", this.checked);
        localStorage.setItem("smartstockCompact", String(this.checked));
    });
    notificationsToggle.addEventListener("change", function () {
        localStorage.setItem("smartstockNotifications", String(this.checked));
    });
    currencySelect.addEventListener("change", function () {
        localStorage.setItem("smartstockCurrency", this.value);
    });
}

function applyTheme(theme) {
    document.body.dataset.theme = theme;
}

function exportTable(table, filename) {
    const rows = Array.from(table.querySelectorAll("tr"));
    const csv = rows.map(function (row) {
        return Array.from(row.querySelectorAll("th, td")).map(function (cell) {
            return '"' + cell.innerText.replace(/"/g, '""') + '"';
        }).join(",");
    }).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 0);
}

document.addEventListener("DOMContentLoaded", function () {
    const app = document.querySelector(".app");
    const menuBtn = document.getElementById("menuBtn");
    const profileBtn = document.getElementById("profileBtn");
    const profileMenu = document.getElementById("profileMenu");
    const searchInput = document.getElementById("globalSearch");
    const storedTheme = localStorage.getItem("smartstockTheme") || "light";
    const storedCompact = localStorage.getItem("smartstockCompact") === "true";
    const signedInUser = sessionStorage.getItem("smartstockUser");

    applyTheme(storedTheme);
    document.body.classList.toggle("compact-mode", storedCompact);
    if (signedInUser) {
        const user = JSON.parse(signedInUser);
        document.getElementById("profileName").textContent = user.username;
        document.getElementById("profileRole").textContent = "User";
    }

    menuBtn.addEventListener("click", function () {
        if (window.innerWidth <= 760) {
            app.classList.toggle("mobile-open");
        } else {
            app.classList.toggle("sidebar-collapsed");
        }
    });

    document.querySelectorAll(".nav-item").forEach(function (item) {
        item.addEventListener("click", function () {
            if (window.innerWidth <= 760) {
                app.classList.remove("mobile-open");
            }
        });
    });

    document.getElementById("currentDate").textContent = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    profileBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        profileMenu.classList.toggle("show");
    });

    document.addEventListener("click", function (event) {
        if (!profileMenu.contains(event.target) && !profileBtn.contains(event.target)) {
            profileMenu.classList.remove("show");
        }
    });

    document.getElementById("notificationBtn").addEventListener("click", function () {
        if (localStorage.getItem("smartstockNotifications") === "false") {
            return;
        }
        alert("SmartStock Notifications\n\n1. 18 materials require stock monitoring.\n2. 3 purchase requisitions are awaiting approval.\n3. 2 purchase orders are being processed.");
    });

    document.getElementById("logoutLink").addEventListener("click", function () {
        sessionStorage.removeItem("smartstockUser");
    });

    function updatePage() {
        renderModule(window.location.hash.slice(1) || "dashboard");
        searchInput.dispatchEvent(new Event("input"));
    }

    window.addEventListener("hashchange", updatePage);
    updatePage();

    searchInput.addEventListener("input", function () {
        const searchValue = this.value.trim().toLowerCase();
        const visibleView = document.getElementById("moduleView").hidden
            ? document.getElementById("dashboard")
            : document.getElementById("moduleView");

        visibleView.querySelectorAll("tbody tr").forEach(function (row) {
            row.style.display = row.textContent.toLowerCase().includes(searchValue) ? "" : "none";
        });
    });

    document.addEventListener("submit", function (event) {
        if (!event.target.matches(".module-add-form")) {
            return;
        }

        event.preventDefault();
        const pageId = window.location.hash.slice(1);
        const page = pages[pageId];
        const formData = new FormData(event.target);
        const row = page.fields.map(function (field) {
            return String(formData.get(field) || "").trim();
        });

        page.rows.unshift(row);
        renderModule(pageId);
        searchInput.dispatchEvent(new Event("input"));
    });

    document.addEventListener("click", function (event) {
        if (event.target.matches(".module-export-btn")) {
            const title = pages[window.location.hash.slice(1)].title.replace(/[^a-z0-9]+/gi, "_");
            exportTable(event.target.closest(".panel").querySelector("table"), "SmartStock_" + title + ".csv");
        }
    });

    document.getElementById("exportBtn").addEventListener("click", function () {
        exportTable(document.getElementById("transactionTable"), "SmartStock_Transactions.csv");
    });

    const inventoryCanvas = document.getElementById("inventoryChart");
    if (typeof Chart !== "undefined" && inventoryCanvas) {
        const inventoryChart = new Chart(inventoryCanvas, {
            type: "line",
            data: {
                labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                datasets: [
                    {
                        label: "Goods Receipt",
                        data: [450, 520, 480, 650, 720, 850],
                        borderColor: "#287fc1",
                        backgroundColor: "rgba(40,127,193,0.10)",
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: "Goods Issue",
                        data: [320, 410, 390, 500, 550, 610],
                        borderColor: "#e69b42",
                        backgroundColor: "rgba(230,155,66,0.08)",
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: { usePointStyle: true, boxWidth: 7, font: { size: 10 } }
                    }
                },
                scales: {
                    y: { beginAtZero: true, grid: { color: "#edf0f4" }, ticks: { font: { size: 9 } } },
                    x: { grid: { display: false }, ticks: { font: { size: 9 } } }
                }
            }
        });

        new Chart(document.getElementById("purchaseChart"), {
            type: "doughnut",
            data: {
                labels: ["Completed", "Pending", "Processing", "Cancelled"],
                datasets: [{
                    data: [48, 18, 15, 5],
                    backgroundColor: ["#18875b", "#e9a23b", "#287fc1", "#dc6666"],
                    borderWidth: 3,
                    borderColor: "#ffffff"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "72%",
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: { usePointStyle: true, boxWidth: 8, padding: 17, font: { size: 10 } }
                    }
                }
            }
        });

        document.getElementById("movementPeriod").addEventListener("change", function () {
            if (this.value === "weekly") {
                inventoryChart.data.labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
                inventoryChart.data.datasets[0].data = [80, 110, 95, 140, 120, 160];
                inventoryChart.data.datasets[1].data = [50, 75, 60, 90, 85, 105];
            } else {
                inventoryChart.data.labels = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                inventoryChart.data.datasets[0].data = [450, 520, 480, 650, 720, 850];
                inventoryChart.data.datasets[1].data = [320, 410, 390, 500, 550, 610];
            }
            inventoryChart.update();
        });
    } else {
        console.error("Chart.js is unavailable; dashboard charts could not be initialized.");
    }
});
