
/* =========================================================
   ALMANNAN DECOR
   2x2 GRID CEILING PAGE JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */

    const menuButton =
        document.getElementById("mobile-menu-button");

    const mobileMenu =
        document.getElementById("mobile-menu");

    function closeMobileMenu() {

        if (!menuButton || !mobileMenu) return;

        mobileMenu.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuButton.innerHTML =
            '<i class="fa-solid fa-bars"></i>';
    }

    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", function () {

            const isOpen =
                mobileMenu.classList.contains("active");

            if (isOpen) {

                closeMobileMenu();

            } else {

                mobileMenu.classList.add("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    "true"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Close navigation menu"
                );

                menuButton.innerHTML =
                    '<i class="fa-solid fa-xmark"></i>';
            }

        });

        // Close menu after selecting a link
        mobileMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMobileMenu);

        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                mobileMenu.contains(event.target);

            const clickedButton =
                menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedButton) {

                closeMobileMenu();

            }

        });

        // Close menu with Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMobileMenu();

            }

        });

        // Close menu when switching to desktop
        window.addEventListener("resize", function () {

            if (window.innerWidth >= 768) {

                closeMobileMenu();

            }

        });

    }


    /* =========================================
       2. COPYRIGHT YEAR
    ========================================= */

    const currentYear =
        document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* =========================================
       3. FAQ ACCORDION
    ========================================= */

    const faqItems =
        document.querySelectorAll(".grid-faq-item");

    faqItems.forEach(function (item) {

        const question =
            item.querySelector(".grid-faq-question");

        if (!question) return;

        question.addEventListener("click", function () {

            const isOpen =
                item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("active");

                const otherQuestion =
                    otherItem.querySelector(".grid-faq-question");

                if (otherQuestion) {

                    otherQuestion.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            });

            // Open selected item
            if (!isOpen) {

                item.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });


    /* =========================================
       4. AOS ANIMATIONS
    ========================================= */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 800,

            easing: "ease-out-cubic",

            once: true,

            offset: 70,

            mirror: false

        });

    }


    /* =========================================
       5. SMOOTH SCROLL
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

});
