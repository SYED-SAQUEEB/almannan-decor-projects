
/* =========================================================
   ALMANNAN DECOR
   GYPSUM FALSE CEILING PAGE JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */

    const menuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    function closeMobileMenu() {

        if (!menuButton || !mobileMenu) return;

        mobileMenu.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute("aria-label", "Open navigation menu");

        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    function openMobileMenu() {

        if (!menuButton || !mobileMenu) return;

        mobileMenu.classList.add("active");

        menuButton.setAttribute("aria-expanded", "true");

        menuButton.setAttribute("aria-label", "Close navigation menu");

        menuButton.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }

    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", function () {

            const isOpen =
                mobileMenu.classList.contains("active");

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }

        });

        // Close after clicking a navigation link
        mobileMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMobileMenu);

        });

        // Close when pressing Escape
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });

        // Close when clicking outside the mobile menu
        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                mobileMenu.contains(event.target);

            const clickedButton =
                menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedButton) {
                closeMobileMenu();
            }

        });

    }


    /* =========================================
       2. DYNAMIC COPYRIGHT YEAR
    ========================================= */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* =========================================
       3. FAQ ACCORDION
    ========================================= */

    const faqItems =
        document.querySelectorAll(".gypsum-faq-item");

    faqItems.forEach(function (item) {

        const question =
            item.querySelector(".gypsum-faq-question");

        if (!question) return;

        question.addEventListener("click", function () {

            const isCurrentlyOpen =
                item.classList.contains("active");

            // Close all questions
            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("active");

                const otherButton =
                    otherItem.querySelector(".gypsum-faq-question");

                if (otherButton) {

                    otherButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            });

            // Open selected question
            if (!isCurrentlyOpen) {

                item.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });


    /* =========================================
       4. LIVE FAQ SEARCH
    ========================================= */

    const faqSearch =
        document.getElementById("faq-search");

    const faqList =
        document.getElementById("faq-list");

    const faqNoResults =
        document.getElementById("faq-no-results");

    if (faqSearch && faqList) {

        faqSearch.addEventListener("input", function () {

            const searchValue =
                faqSearch.value.trim().toLowerCase();

            let visibleCount = 0;

            faqItems.forEach(function (item) {

                const question =
                    item.querySelector(".gypsum-faq-question");

                const answer =
                    item.querySelector(".gypsum-faq-answer");

                const searchableText = (
                    (question ? question.textContent : "") +
                    " " +
                    (answer ? answer.textContent : "")
                ).toLowerCase();

                const matches =
                    searchableText.includes(searchValue);

                item.hidden = !matches;

                if (matches) {

                    visibleCount++;

                } else {

                    item.classList.remove("active");

                    const button =
                        item.querySelector(".gypsum-faq-question");

                    if (button) {
                        button.setAttribute(
                            "aria-expanded",
                            "false"
                        );
                    }

                }

            });

            if (faqNoResults) {

                faqNoResults.hidden =
                    visibleCount !== 0;

            }

        });

    }


    /* =========================================
       5. AOS SCROLL ANIMATIONS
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
       6. SMOOTH ANCHOR SCROLLING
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

            // Update URL hash without reloading
            history.replaceState(null, "", targetId);

        });

    });


    /* =========================================
       7. CLOSE MENU ON WINDOW RESIZE
    ========================================= */

    window.addEventListener("resize", function () {

        if (window.innerWidth >= 768) {

            closeMobileMenu();

        }

    });

});
