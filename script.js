
// ===== PROJECT BUTTON =====

const projectsButton = document.querySelector(".projects-btn");

if (projectsButton) {
    projectsButton.addEventListener("click", function() {
        alert("Welcome to my portfolio! ❤️");
    });
}

// ===== SCROLL ANIMATIONS =====

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function() {
    sections.forEach(function(section) {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
});

// ===== MOBILE MENU =====

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function() {
        navLinks.classList.toggle("active");
    });
}

// ===== ACTIVE NAVIGATION =====

const navItems = document.querySelectorAll(".nav-links a");

const currentPage = window.location.pathname.split("/").pop() || "index.html";

navItems.forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});
