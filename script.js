// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    const open = navbar.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", open);
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// HEADER SHADOW + BACK TO TOP
const header = document.querySelector(".header");
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 10);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 500);
});

if (toTop) {
    toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// SCROLL REVEAL
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
    }, { threshold: 0.12 });
    revealItems.forEach(function (el) { io.observe(el); });
} else {
    revealItems.forEach(function (el) { el.classList.add("in"); });
}

// CONTACT FORM (only on contact page)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const note = document.getElementById("formNote");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            note.textContent = "Please complete every field before sending.";
            note.className = "form-note error show";
            return;
        }

        const subject = encodeURIComponent("Message from " + name);
        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        note.textContent = "Opening your email app. If nothing opens, write to maison_z@gmail.com directly.";
        note.className = "form-note show";

        window.location.href =
            "mailto:maison_z@gmail.com?subject=" + subject + "&body=" + body;
    });
}
