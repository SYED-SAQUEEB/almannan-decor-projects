document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    if (!menuButton || !mobileMenu) return;

    menuButton.addEventListener("click", function () {

        const isOpen = mobileMenu.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });
    window.addEventListener("scroll", function () {
    const header = document.querySelector(".site-header");

    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }
});

    // Close menu after clicking a navigation link
    mobileMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            mobileMenu.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });

});