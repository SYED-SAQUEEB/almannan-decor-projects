
/* ALMANNAN DECOR — Why Us page interactions */

document.addEventListener('DOMContentLoaded', function () {

    // 1. AOS SCROLL ANIMATIONS
    // Initialize scroll animations
    if (window.AOS) {
        AOS.init({
            duration: 850,
            easing: 'ease-out-cubic',
            once: true,
            offset: 70,
            disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        });
    }


    // 2. MOBILE NAVBAR MENU
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuButton && mobileMenu) {

        menuButton.addEventListener('click', function () {

            const isOpen = mobileMenu.classList.toggle('active');

            menuButton.setAttribute('aria-expanded', String(isOpen));

            menuButton.setAttribute(
                'aria-label',
                isOpen ? 'Close navigation menu' : 'Open navigation menu'
            );

            menuButton.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });


        // Close menu after clicking a navigation link
        mobileMenu.querySelectorAll('a').forEach(function (link) {

            link.addEventListener('click', function () {

                mobileMenu.classList.remove('active');

                menuButton.setAttribute('aria-expanded', 'false');

                menuButton.setAttribute(
                    'aria-label',
                    'Open navigation menu'
                );

                menuButton.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            });

        });
    }


    // 3. FAQ ACCORDION
    // Only one FAQ item remains open at a time

    document.querySelectorAll('.wu-faq-question').forEach(function (button) {

        button.addEventListener('click', function () {

            const item = button.closest('.wu-faq-item');

            const willOpen = !item.classList.contains('is-open');


            // Close all FAQ items
            document.querySelectorAll('.wu-faq-item').forEach(function (faqItem) {

                faqItem.classList.remove('is-open');

                const trigger = faqItem.querySelector('.wu-faq-question');

                if (trigger) {
                    trigger.setAttribute('aria-expanded', 'false');
                }

            });


            // Open selected FAQ
            if (willOpen) {

                item.classList.add('is-open');

                button.setAttribute('aria-expanded', 'true');

            }

        });

    });


    // 4. INFINITE IMAGE MARQUEE
    // Duplicate items for a seamless continuous animation

    document.querySelectorAll('.wu-marquee__track').forEach(function (track) {

        const originalItems = Array.from(track.children);

        originalItems.forEach(function (item) {

            const clone = item.cloneNode(true);

            clone.setAttribute('aria-hidden', 'true');

            track.appendChild(clone);

        });

    });


    // 5. AUTOMATIC FOOTER YEAR
    const year = document.getElementById('current-year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
