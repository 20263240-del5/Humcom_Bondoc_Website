
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navbar.classList.toggle("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // CLOSE MENU AFTER CLICKING A LINK
    document.querySelectorAll(".navbar a").forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// HEADER SHADOW + BACK TO TOP
const header = document.querySelector(".header");
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 10);
    }

    if (toTop) {
        toTop.classList.toggle("show", window.scrollY > 500);
    }
});

if (toTop) {
    toTop.addEventListener("click", function () {
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth"
        });
    });
}

// SCROLL REVEAL
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealItems.forEach(function (item) {
        observer.observe(item);
    });
} else {
    revealItems.forEach(function (item) {
        item.classList.add("in");
    });
}

// CONTACT FORM (DEMO ONLY)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const note = document.getElementById("formNote");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name");
        const message = document.getElementById("message");

        // Prevent spaces-only entries
        name.setCustomValidity(
            name.value.trim() ? "" : "Please enter your name."
        );

        message.setCustomValidity(
            message.value.trim() ? "" : "Please enter your message."
        );

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // This demonstration form does not send or store information
        note.textContent =
            "Thank you, " + name.value.trim() +
            "! This is a demonstration form. Your message has not been sent or stored.";

        note.className = "form-note show";
        note.setAttribute("role", "status");

        name.setCustomValidity("");
        message.setCustomValidity("");
    });

    // Clear custom validation messages while typing
    const nameField = document.getElementById("name");
    const messageField = document.getElementById("message");

    nameField.addEventListener("input", function () {
        nameField.setCustomValidity("");
    });

    messageField.addEventListener("input", function () {
        messageField.setCustomValidity("");
    });
}
