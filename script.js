
/* ==========================================================
   MAISON Z. — THE HOUSE OF FASHION
   COMPLETE JAVASCRIPT
   ========================================================== */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navbar.classList.toggle("show");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after selecting a navigation link
    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        });
    });

    // Close the menu when clicking outside it
    document.addEventListener("click", function (event) {

        const clickedInsideMenu = navbar.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navbar.classList.remove("show");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }
    });

    // Close mobile navigation when returning to desktop width
    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {

            navbar.classList.remove("show");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });
}


/* 2. HEADER SCROLL EFFECT + BACK TO TOP */

const header = document.querySelector(".header");
const toTop = document.getElementById("toTop");

function handleScroll() {

    const scrollPosition = window.scrollY;

    if (header) {
        header.classList.toggle(
            "scrolled",
            scrollPosition > 10
        );
    }

    if (toTop) {
        toTop.classList.toggle(
            "show",
            scrollPosition > 500
        );
    }
}

window.addEventListener("scroll", handleScroll, {
    passive: true
});

// Apply initial state
handleScroll();


/* 3. BACK TO TOP BUTTON */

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


/* 4. SCROLL REVEAL ANIMATION */

const revealItems = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {

    // Show all content immediately when reduced motion is preferred
    revealItems.forEach(function (item) {
        item.classList.add("in");
    });

} else if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries, observerInstance) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("in");

                    observerInstance.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12
        }
    );

    revealItems.forEach(function (item) {
        observer.observe(item);
    });

} else {

    // Fallback for older browsers
    revealItems.forEach(function (item) {
        item.classList.add("in");
    });
}


/* 5. CONTACT FORM VALIDATION */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const formNote = document.getElementById("formNote");
    const nameField = document.getElementById("name");
    const messageField = document.getElementById("message");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Validate name without accepting spaces-only entries
        if (nameField) {

            nameField.setCustomValidity(
                nameField.value.trim().length >= 2
                    ? ""
                    : "Please enter a name with at least two characters."
            );
        }

        // Validate message without accepting spaces-only entries
        if (messageField) {

            messageField.setCustomValidity(
                messageField.value.trim().length >= 10
                    ? ""
                    : "Please enter a message with at least ten characters."
            );
        }

        // Display browser validation messages when needed
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;
        }

        // Demonstration feedback only
        if (formNote) {

            const submittedName = nameField
                ? nameField.value.trim()
                : "Visitor";

            formNote.textContent =
                "Thank you, " + submittedName +
                "! Your form demonstration was completed successfully. " +
                "No information was sent or stored.";

            formNote.classList.add("show");

            formNote.setAttribute("role", "status");
            formNote.setAttribute("aria-live", "polite");
        }

        contactForm.reset();

        if (nameField) {
            nameField.setCustomValidity("");
        }

        if (messageField) {
            messageField.setCustomValidity("");
        }
    });

    // Clear custom validation messages while typing
    if (nameField) {

        nameField.addEventListener("input", function () {
            nameField.setCustomValidity("");
        });
    }

    if (messageField) {

        messageField.addEventListener("input", function () {
            messageField.setCustomValidity("");
        });
    }
}


/* 6. CURRENT YEAR SUPPORT */

const yearElements = document.querySelectorAll("[data-current-year]");

yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
});


/* ==========================================================
   END OF MAISON Z. JAVASCRIPT
   ========================================================== */
