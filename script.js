
// ==========================================================
// MAISON Z. — THE HOUSE OF FASHION
// COMPLETE JAVASCRIPT
// ==========================================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {
        const isOpen = navbar.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after clicking a navigation link
    document.querySelectorAll(".navbar a").forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
        if (
            !navbar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });

    // Close menu on larger screens
    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });
}


// 2. HEADER SHADOW

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 10);
    }
});


// 3. BACK TO TOP BUTTON

const toTop = document.getElementById("toTop");

if (toTop) {

    window.addEventListener("scroll", function () {
        toTop.classList.toggle("show", window.scrollY > 500);
    });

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


// 4. SCROLL REVEAL ANIMATION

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


// 5. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const note = document.getElementById("formNote");
    const nameField = document.getElementById("name");
    const messageField = document.getElementById("message");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Validate name
        if (nameField) {
            nameField.setCustomValidity(
                nameField.value.trim()
                    ? ""
                    : "Please enter your name."
            );
        }

        // Validate message
        if (messageField) {
            messageField.setCustomValidity(
                messageField.value.trim()
                    ? ""
                    : "Please enter your message."
            );
        }

        // Check all HTML form requirements
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Display confirmation
        if (note && nameField) {

            note.textContent =
                "Thank you, " +
                nameField.value.trim() +
                "! This is a demonstration form. Your message has not been sent or stored.";

            note.classList.add("show");
            note.setAttribute("role", "status");
            note.setAttribute("aria-live", "polite");
        }

        // Reset custom validation messages
        if (nameField) {
            nameField.setCustomValidity("");
        }

        if (messageField) {
            messageField.setCustomValidity("");
        }

        // Reset form fields
        contactForm.reset();

    });

    // Clear name validation while typing
    if (nameField) {
        nameField.addEventListener("input", function () {
            nameField.setCustomValidity("");
        });
    }

    // Clear message validation while typing
    if (messageField) {
        messageField.addEventListener("input", function () {
            messageField.setCustomValidity("");
        });
    }

}


// 6. AUTOMATIC HELP / FAQ LINK IN EVERY FOOTER

const footer = document.querySelector(".footer");

if (footer && !footer.querySelector('a[href="contact.html#faq"]')) {

    const faqLink = document.createElement("a");

    faqLink.href = window.location.pathname.includes("/pages/")
    ? "contact.html#faq"
    : "pages/contact.html#faq";
    faqLink.textContent = "HELP / FAQ";
    faqLink.className = "footer-faq-link";

    const footerNavigation = footer.querySelector(
        ".footer-nav, .footer-links, nav"
    );

    if (footerNavigation) {
        footerNavigation.appendChild(faqLink);
    } else {
        footer.appendChild(faqLink);
    }

}


// 7. AUTOMATIC CURRENT YEAR

document.querySelectorAll("[data-current-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
});


// ==========================================================
// END OF MAISON Z. JAVASCRIPT
// ==========================================================
