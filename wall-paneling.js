
/* =========================================================
   ALMANNAN DECOR - WALL PANELING PAGE JS
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ================= MOBILE NAVBAR ================= */

    const menuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", function () {

            const isOpen = mobileMenu.classList.toggle("is-open");

            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuButton.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        /* Close menu after selecting a link */

        mobileMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mobileMenu.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

                menuButton.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            });
        });

        /* Close menu when clicking outside */

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = mobileMenu.contains(event.target);
            const clickedButton = menuButton.contains(event.target);

            if (!clickedInsideMenu && !clickedButton) {

                mobileMenu.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");

                menuButton.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            }
        });
    }


    /* ================= PANEL FILTER ================= */

    const filterButtons = document.querySelectorAll(".wp-filter-btn");
    const panelCards = document.querySelectorAll(".wp-panel-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedFilter = button.dataset.filter;

            /* Active button */

            filterButtons.forEach(function (filterButton) {
                filterButton.classList.remove("active");
            });

            button.classList.add("active");

            /* Show matching panel cards */

            panelCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                const shouldShow =
                    selectedFilter === "all" ||
                    cardCategory === selectedFilter;

                if (shouldShow) {
                    card.classList.remove("is-hidden");
                } else {
                    card.classList.add("is-hidden");
                }
            });
        });
    });


    /* ================= FAQ ACCORDION ================= */

    const faqItems = document.querySelectorAll(".wp-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".wp-faq-question");

        if (!question) return;

        question.addEventListener("click", function () {

            const isCurrentlyOpen = item.classList.contains("open");

            /* Close all other FAQ items */

            faqItems.forEach(function (faqItem) {

                faqItem.classList.remove("open");

                const faqButton =
                    faqItem.querySelector(".wp-faq-question");

                if (faqButton) {
                    faqButton.setAttribute("aria-expanded", "false");
                }
            });

            /* Toggle selected FAQ */

            if (!isCurrentlyOpen) {

                item.classList.add("open");

                question.setAttribute("aria-expanded", "true");
            }
        });
    });


    /* ================= SCROLL REVEAL ================= */

    const revealElements = document.querySelectorAll(".wp-reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        /* Fallback for older browsers */

        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });
    }


    /* ================= CURRENT YEAR ================= */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* ================= BACK TO TOP ================= */

    const backToTopButton = document.getElementById("wp-back-to-top");

    if (backToTopButton) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 450) {
                backToTopButton.classList.add("visible");
            } else {
                backToTopButton.classList.remove("visible");
            }
        });

        backToTopButton.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    /* ================= IMAGE FALLBACK ================= */

    document.querySelectorAll(".wp-panel-image img, .wp-design-card img, .wp-hero-image")
        .forEach(function (image) {

            image.addEventListener("error", function () {

                image.style.display = "none";

                const parent = image.parentElement;

                if (parent) {
                    parent.style.background =
                        "linear-gradient(135deg, #064E3B, #A7F3D0)";
                }
            });
        });

});
