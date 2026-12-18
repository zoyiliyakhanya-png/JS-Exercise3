// ============================================================================
// MobiWash Online Booking System - Login & Navigation Module (js/main.js)
// ============================================================================

// Hardcoded credentials for basic authentication (update as needed)
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password123";

// Track sidebar open/closed state
let toggleNavStatus = false;

// ============================================================================
// 1. Initialize Page State (Hide Modal by Default)
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Hide the error modal immediately when the page loads
    const modal = document.querySelector(".modal");
    if (modal) {
        modal.style.display = "none";
    }

    // Prevent the login form from refreshing the page on submit
    const loginForm = document.querySelector("#login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            validateLogin();
        });
    }

    // Attach sidebar toggle listener if the toggle button exists
    const toggleBtn = document.querySelector(".btn-toggle-nav");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", toggleNav);
        toggleBtn.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleNav();
            }
        });
    }
});

// ============================================================================
// 2. Login Form Validation & Basic Authentication
// ============================================================================
function validateLogin() {
    const unameInput = document.querySelector("#uname");
    const pwdInput = document.querySelector("#pwd");
    const modal = document.querySelector(".modal");

    const username = unameInput ? unameInput.value.trim() : "";
    const password = pwdInput ? pwdInput.value : "";

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        window.location.href = "index.html";
    } else if (modal) {
        modal.style.display = "block";
    }
}

// ============================================================================
// 3. Modal Management
// ============================================================================
function dismissModal() {
    const modal = document.querySelector(".modal");
    if (modal) {
        modal.style.display = "none";
    }
}

// ============================================================================
// 4. Navigation Sidebar Toggle
// ============================================================================
function toggleNav() {
    const sidebar = document.querySelector(".nav-sidebar");
    const sidebarList = document.querySelector(".nav-sidebar ul");
    const sidebarLinks = document.querySelectorAll(".nav-sidebar a");
    const toggleBtn = document.querySelector(".btn-toggle-nav");

    if (!sidebar || !sidebarList) return;

    if (!toggleNavStatus) {
        sidebarList.style.visibility = "visible";
        sidebar.style.width = "272px";

        if (toggleBtn) {
            toggleBtn.style.transform = "rotate(90deg)";
            toggleBtn.setAttribute("aria-expanded", "true");
        }

        sidebarLinks.forEach((link) => {
            link.style.opacity = "1";
        });

        toggleNavStatus = true;
    } else {
        sidebar.style.width = "50px";

        if (toggleBtn) {
            toggleBtn.style.transform = "rotate(0deg)";
            toggleBtn.setAttribute("aria-expanded", "false");
        }

        sidebarLinks.forEach((link) => {
            link.style.opacity = "0";
        });

        sidebarList.style.visibility = "hidden";
        toggleNavStatus = false;
    }
}
