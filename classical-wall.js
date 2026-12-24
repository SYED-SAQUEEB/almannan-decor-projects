
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */

    const menuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuButton && mobileMenu) {
        menuButton.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");
            });
        });

        document.addEventListener("click", (event) => {
            if (
                mobileMenu.classList.contains("open") &&
                !mobileMenu.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                mobileMenu.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");
            }
        });
    }


    /* =========================================
       2. HEADER SCROLL EFFECT
       Preserves the shared header animation.
    ========================================= */

    const header = document.querySelector("header");

    if (header) {
        const updateHeader = () => {
            header.classList.toggle("scrolled", window.scrollY > 100);
        };

        updateHeader();

        window.addEventListener("scroll", updateHeader, {
            passive: true
        });
    }


    /* =========================================
       3. FAQ ACCORDION
    ========================================= */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        const question = item.querySelector(
            ".faq-question, button"
        );

        const answer = item.querySelector(
            ".faq-answer"
        );

        if (!question || !answer) return;

        question.setAttribute("aria-expanded", "false");
        answer.hidden = true;

        question.addEventListener("click", () => {
            const isExpanded =
                question.getAttribute("aria-expanded") === "true";

            // Close other FAQ items
            faqItems.forEach((otherItem) => {
                const otherQuestion = otherItem.querySelector(
                    ".faq-question, button"
                );

                const otherAnswer = otherItem.querySelector(
                    ".faq-answer"
                );

                if (otherQuestion && otherAnswer) {
                    otherQuestion.setAttribute("aria-expanded", "false");
                    otherAnswer.hidden = true;
                    otherItem.classList.remove("active");
                }
            });

            // Toggle selected FAQ
            if (!isExpanded) {
                question.setAttribute("aria-expanded", "true");
                answer.hidden = false;
                item.classList.add("active");
            }
        });
    });


    /* =========================================
       4. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".reveal, .service-detail, .materials-finishes, " +
        ".quality-approach, .applications"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            element.classList.add("reveal-ready");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }


    /* =========================================
       5. SMOOTH SCROLL FOR INTERNAL LINKS
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    /* =========================================
       6. CURRENT YEAR IN FOOTER
    ========================================= */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =========================================
       7. IMAGE LOADING FALLBACK
    ========================================= */

    document.querySelectorAll("img").forEach((image) => {
        image.addEventListener("error", () => {
            image.classList.add("image-load-error");
        });
    });

});
