
/* CONTACT FORM */

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const method = document.getElementById("contactMethod").value;
    const message = document.getElementById("visitorMessage").value.trim();

    const fullMessage =
        "Hello Sakur,\n\n" +
        "My name is " + name + ".\n\n" +
        message;

    if (method === "whatsapp") {
        const whatsappURL =
            "https://wa.me/8801890404983?text=" +
            encodeURIComponent(fullMessage);

        window.open(whatsappURL, "_blank");

    } else if (method === "email") {
        const emailURL =
            "mailto:mdsakurkowser2512@gmail.com" +
            "?subject=" + encodeURIComponent("Portfolio Contact Message") +
            "&body=" + encodeURIComponent(fullMessage);

        window.location.href = emailURL;
    }
});


/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


/* ORANGE CUSTOM CURSOR */

const cursor = document.querySelector(".custom-cursor");

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.18;
    cursorY += (mouseY - cursorY) * 0.18;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();


/* CURSOR HOVER EFFECT */

document.querySelectorAll("a, button, input, textarea, select").forEach(element => {
    element.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
    });

    element.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
    });
});
