

/* =========================================
   1. MOBILE NAVIGATION MENU
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}


/* =========================================
   2. PROFESSIONAL TITLE TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typing-text");

const titles = [
    "Data Analyst",
    "Virtual Assistant",
    "Lead Generation Specialist",
    "Excel & Automation Enthusiast"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {

    if (!typingText) return;

    const currentTitle = titles[titleIndex];

    if (!deleting) {

        typingText.textContent =
            currentTitle.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentTitle.length) {
            deleting = true;
            setTimeout(typeAnimation, 1500);
            return;
        }

    } else {

        typingText.textContent =
            currentTitle.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
        }
    }

    setTimeout(typeAnimation, deleting ? 50 : 100);
}

if (typingText) {
    typeAnimation();
}
