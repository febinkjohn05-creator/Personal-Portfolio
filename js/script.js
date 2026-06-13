/* =========================
   SCROLL ANIMATIONS
========================= */

const hiddenElements = document.querySelectorAll(
    ".about, .skill-card, .project-card, .stat-card, .resume, .contact"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.2
    }
);

hiddenElements.forEach((element) => {
    observer.observe(element);
});


/* =========================
   ACTIVE NAVBAR LINKS
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});


/* =========================
   NAVBAR SHADOW ON SCROLL
========================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 4px 20px rgba(0,0,0,0.3)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


/* =========================
   TYPING EFFECT
========================= */

const textArray = [
    "Web Developer",
    "AI & ML Enthusiast",
    "Problem Solver",
    "Software Engineer"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.querySelector(".hero-content h2");

function typeEffect() {

    if (charIndex < textArray[textIndex].length) {

        typingElement.textContent +=
            textArray[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(eraseEffect, 1500);

    }
}

function eraseEffect() {

    if (charIndex > 0) {

        typingElement.textContent =
            textArray[textIndex].substring(
                0,
                charIndex - 1
            );

        charIndex--;

        setTimeout(eraseEffect, 50);

    } else {

        textIndex++;

        if (textIndex >= textArray.length) {

            textIndex = 0;

        }

        setTimeout(typeEffect, 300);

    }
}

typingElement.textContent = "";

typeEffect();


/* =========================
   BACK TO TOP BUTTON
========================= */

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
