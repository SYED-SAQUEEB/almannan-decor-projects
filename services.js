
/* =========================================================
   ALMANNAN DECOR - SERVICES ACCORDION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const serviceItems = document.querySelectorAll(
        ".premium-service-item"
    );

    serviceItems.forEach(function (item) {

        const heading = item.querySelector(
            ".premium-service-heading"
        );

        const toggle = item.querySelector(
            ".premium-service-toggle"
        );

        function toggleService() {

            const isAlreadyOpen = item.classList.contains("is-active");

            // Close all other services
            serviceItems.forEach(function (otherItem) {

                otherItem.classList.remove("is-active");

                const otherButton = otherItem.querySelector(
                    ".premium-service-toggle"
                );

                if (otherButton) {
                    otherButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            });

            // Open selected service if it was previously closed
            if (!isAlreadyOpen) {

                item.classList.add("is-active");

                toggle.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        }

        // Arrow button interaction
        toggle.addEventListener("click", function (event) {

            event.stopPropagation();
            toggleService();

        });

        // Clicking anywhere on service heading
        heading.addEventListener("click", function (event) {

            if (event.target.closest(".premium-service-toggle")) {
                return;
            }

            toggleService();

        });

        // Keyboard support
        heading.setAttribute("role", "button");
        heading.setAttribute("tabindex", "0");

        heading.addEventListener("keydown", function (event) {

            if (
                event.target === heading &&
                (event.key === "Enter" || event.key === " ")
            ) {

                event.preventDefault();
                toggleService();

            }

        });

    });

});
